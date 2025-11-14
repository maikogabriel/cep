// ============================
//   RESTAURAR DADOS SALVOS
// ============================
window.addEventListener("load", () => {
    const campos = ["nome", "email", "cep", "endereco", "bairro", "cidade", "estado"];

    campos.forEach(campo => {
        const valorSalvo = localStorage.getItem(campo);
        if (valorSalvo) {
            document.getElementById(campo).value = valorSalvo;
        }
    });
});


// ============================
//   SALVAR DADOS AO DIGITAR
// ============================
const inputs = document.querySelectorAll("input");

inputs.forEach(input => {
    input.addEventListener("input", () => {
        localStorage.setItem(input.id, input.value);
    });
});


// ============================
//   BUSCAR ENDEREÇO PELO CEP
// ============================
document.getElementById("cep").addEventListener("input", async function () {
    const cep = this.value;

    if (cep.length === 8) {
        try {
            const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

            const dados = await resposta.json();

            if (dados.erro) {
                alert("CEP não encontrado!");
                return;
            }

            // Preenchendo campos automaticamente
            document.getElementById("endereco").value = dados.logradouro;
            document.getElementById("bairro").value = dados.bairro;
            document.getElementById("cidade").value = dados.localidade;
            document.getElementById("estado").value = dados.uf;

            // Salvar no localStorage também
            localStorage.setItem("endereco", dados.logradouro);
            localStorage.setItem("bairro", dados.bairro);
            localStorage.setItem("cidade", dados.localidade);
            localStorage.setItem("estado", dados.uf);

        } catch (erro) {
            console.log("Erro ao consultar o CEP:", erro);
        }
    }
});


// ============================
//   SUBMIT DO FORMULÁRIO
// ============================
document.getElementById("cadastroForm").addEventListener("submit", function (evento) {
    evento.preventDefault(); 
    alert("Cadastro salvo com sucesso! Os dados foram armazenados no navegador.");
});
