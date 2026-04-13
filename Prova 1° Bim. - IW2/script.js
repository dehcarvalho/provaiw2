//Pegar referências
let botao = document.getElementById("botao-add-tarefa");
let input = document.getElementById("input-tarefa");
let lista = document.getElementById("lista");

//Adicionar evento ao botão
botao.addEventListener("click", function () {

//Pegar texto do input
    let texto = input.value;

//Criar li
    let li = document.createElement("li");
    li.textContent = texto;

//Criar botão de remover
    const btnRemover = document.createElement("button");
    btnRemover.textContent = "Concluir tarefa";

    btnRemover.addEventListener("click", function () {
        li.remove();
    });

//Adicionar o botão dentro da li
    li.appendChild(btnRemover);

    lista.appendChild(li);

//Deixar input vazio
    input.value = "";
});