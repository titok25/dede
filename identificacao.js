// Validador de CPF
function validarCPF(cpf) {
    cpf = cpf.replace(/\D/g, '');
    if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false;
    let soma = 0, resto;
    for (let i = 1; i <= 9; i++) soma += parseInt(cpf.substring(i-1, i)) * (11 - i);
    resto = (soma * 10) % 11;
    if ((resto == 10) || (resto == 11)) resto = 0;
    if (resto != parseInt(cpf.substring(9, 10))) return false;
    soma = 0;
    for (let i = 1; i <= 10; i++) soma += parseInt(cpf.substring(i-1, i)) * (12 - i);
    resto = (soma * 10) % 11;
    if ((resto == 10) || (resto == 11)) resto = 0;
    if (resto != parseInt(cpf.substring(10, 11))) return false;
    return true;
}

// Busca CEP
document.getElementById('cep').addEventListener('blur', async function() {
    const cep = this.value.replace(/\D/g, '');
    if (cep.length === 8) {
        const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await res.json();
        if (!data.erro) {
            document.getElementById('logradouro').value = `${data.logradouro}, ${data.bairro} - ${data.localidade}/${data.uf}`;
            document.getElementById('numero').focus();
        }
    }
});

document.getElementById('checkoutForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const cpfVal = document.getElementById('cpf').value;
    if (!validarCPF(cpfVal)) {
        document.getElementById('cpfError').style.display = 'block';
        return;
    }
    const cliente = {
        nome: document.getElementById('nome').value,
        email: document.getElementById('email').value,
        cpf: cpfVal.replace(/\D/g, ''),
        telefone: document.getElementById('phone').value.replace(/\D/g, ''),
        endereco: document.getElementById('logradouro').value + " n " + document.getElementById('numero').value
    };
    localStorage.setItem('cliente_data', JSON.stringify(cliente));
    window.location.href = 'pagamento.html';
});