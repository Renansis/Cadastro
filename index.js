const usuarios = document.getElementById("usuarios");

fetch("https://crudcrud.com/api/7a158c4853a340efacd5ec61ce62b7ec/cadastro")
    .then(resposta => resposta.json())
    .then((dados) => {

        dados.forEach(usuario => {

            const item = document.createElement("li");

            item.innerHTML = `${usuario.usuario} <button>X</button>`;

            usuarios.appendChild(item);

        });

    });

document.getElementById("salvarCadastro").addEventListener("click", () => {

    const salvar = document.getElementById("Email").value;

    fetch("https://crudcrud.com/api/7a158c4853a340efacd5ec61ce62b7ec/cadastro", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            salvar: salvar
        })
    })
    .then(resposta => resposta.json())
    .then((usuarios) => {

    });

});

function deletarUsuario(id, item) {

    fetch(`https://crudcrud.com/api/7a158c4853a340efacd5ec61ce62b7ec/cadastro${id}`, {
        method: "DELETE"
    })
    .then(() => {
        item.remove();
    })
    .catch(erro => console.log(erro));

}
