async function buscarEndereco() {
    const cep = document.getElementById('cep').value.replace(/\D/g, '');
    const resultadoDiv = document.getElementById('resultado');

    if (cep.length !== 8) {
        alert("Por favor, digite um CEP válido com 8 dígitos.");
        return;
    }

    try {
        const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await response.json();

        if (data.erro) {
            alert("CEP não encontrado!");
            return;
        }

        // Preenchendo os campos
        document.getElementById('rua').innerText = data.logradouro;
        document.getElementById('bairro').innerText = data.bairro;
        document.getElementById('cidade').innerText = data.localidade;
        document.getElementById('estado').innerText = data.uf;
        document.getElementById('cep-info').innerText = data.cep;

        // Mostrando o card de resultado
        resultadoDiv.classList.remove('hidden');

    } catch (error) {
        console.error("Erro na busca:", error);
        alert("Erro ao buscar o CEP. Tente novamente mais tarde.");
    }
}