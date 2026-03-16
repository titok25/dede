(async function() {
    const cliente = JSON.parse(localStorage.getItem('cliente_data'));
    const cart = JSON.parse(localStorage.getItem('nikeCloneCart'));

    if (!cliente || !cart) { window.location.href = 'index.html'; return; }

    const subtotal = cart.items.reduce((s, it) => s + (it.price * it.quantity), 0);
    const totalCentavos = Math.round((subtotal * 0.9) * 100);

    const payload = {
        amount: totalCentavos,
        payment_method: "pix",
        customer: {
            name: cliente.nome,
            email: cliente.email,
            document: cliente.cpf,
            phone: cliente.telefone
        },
        items: cart.items.map(it => ({
            title: it.title,
            unit_price: Math.round(it.price * 100),
            quantity: it.quantity
        }))
    };

    try {
        // TENTE ALTERAR PARA 'checkouts' CASO O 'transactions' CONTINUE DANDO 404
        const response = await fetch('https://api.blackcatpay.com.br/v1/transactions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer SUA_API_KEY_AQUI' 
            },
            body: JSON.stringify(payload)
        });

        const data = await response.json();
        if (data.pix_code) {
            document.getElementById('qrCodeImg').src = data.pix_qr_code;
            document.getElementById('pixCodeText').textContent = data.pix_code;
            setInterval(() => verificarStatus(data.id), 5000);
        }
    } catch (e) { 
        console.error("Erro na API:", e);
    }

    async function verificarStatus(id) {
        try {
            const res = await fetch(`https://api.blackcatpay.com.br/v1/transactions/${id}`, {
                headers: { 'Authorization': 'Bearer SUA_API_KEY_AQUI' }
            });
            const s = await res.json();
            if (s.status === 'paid' || s.status === 'succeeded') window.location.href = 'sucesso.html?id=' + id;
        } catch (err) { }
    }
})();