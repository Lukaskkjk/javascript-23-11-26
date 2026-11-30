/*
Descricao: JavaScript aplicado a Formulários. Técnicas de manipulação de eventos de envio (onsubmit), captura de dados digitados em tempo real e regras de validação customizadas via programação antes do envio final.
nome_arquivo: script.js
nome_exercicio: Aula 15 - JavaScript aplicado a Formulários
nome_aluno: Lucas Samoel Bento de Farias
email_aluno: lucas.farias5@aluno.cps.sp.gov.br
turma: WEBI-ISW028-A
*/
// DESAFIO 1 - CONTADOR DE COMENTÁRIOS

const comentario = document.getElementById("comentario");
const contador = document.getElementById("contador");
const enviarComentario = document.getElementById("enviarComentario");

comentario.addEventListener("input", function() {

    let restante = 140 - comentario.value.length;

    contador.textContent = restante;

    if (restante === 0) {
        contador.classList.add("erro");
    } else {
        contador.classList.remove("erro");
    }

    enviarComentario.disabled = comentario.value.trim() === "";

});

enviarComentario.addEventListener("click", function() {
    document.getElementById("resultadoComentario").textContent =
        "Comentário enviado com sucesso!";
});


// DESAFIO 2 - CONFIRMAÇÃO DE SENHA

const senha = document.getElementById("senha");
const confirmarSenha = document.getElementById("confirmarSenha");
const mensagemSenha = document.getElementById("mensagemSenha");
const cadastrar = document.getElementById("cadastrar");

confirmarSenha.addEventListener("input", function() {

    if (senha.value === confirmarSenha.value &&
        senha.value !== "") {

        mensagemSenha.textContent = "As senhas coincidem";
        mensagemSenha.className = "sucesso";
        cadastrar.disabled = false;

    } else {

        mensagemSenha.textContent = "As senhas são diferentes";
        mensagemSenha.className = "erro";
        cadastrar.disabled = true;

    }

});

senha.addEventListener("input", function() {
    confirmarSenha.dispatchEvent(new Event("input"));
});


// DESAFIO 3 - CALCULADORA DE PEDIDO

const produto = document.getElementById("produto");
const quantidade = document.getElementById("quantidade");
const total = document.getElementById("total");

function calcularTotal() {

    let preco = Number(produto.value);
    let qtd = Number(quantidade.value);

    let resultado = preco * qtd;

    total.textContent = "Total: R$ " +
        resultado.toFixed(2).replace(".", ",");

}

produto.addEventListener("change", calcularTotal);
quantidade.addEventListener("input", calcularTotal);


// DESAFIO 4 - GERAR JSON

const formProduto = document.getElementById("formProduto");

formProduto.addEventListener("submit", function(event) {

    event.preventDefault();

    let produto = {
        nome: document.getElementById("nomeProduto").value,
        categoria: document.getElementById("categoria").value,
        preco: Number(document.getElementById("preco").value)
    };

    let json = JSON.stringify(produto, null, 2);

    document.getElementById("resultadoJSON").textContent = json;

    console.log(produto);

});


// DESAFIO 5 - MÁSCARA DE TELEFONE

const telefone = document.getElementById("telefone");

telefone.addEventListener("keyup", function() {

    let numero = telefone.value.replace(/\D/g, "");

    numero = numero.substring(0, 11);

    if (numero.length > 7) {

        numero = numero.replace(
            /^(\d{2})(\d{5})(\d{1,4}).*/,
            "($1) $2-$3"
        );

    } else if (numero.length > 2) {

        numero = numero.replace(
            /^(\d{2})(\d{1,5})/,
            "($1) $2"
        );

    } else if (numero.length > 0) {

        numero = numero.replace(/^(\d*)/, "($1");

    }

    telefone.value = numero;

});

telefone.addEventListener("input", function() {
    let numero = telefone.value.replace(/\D/g, "").substring(0, 11);

    if (numero.length === 0) {
        telefone.value = "";
    }
});


// DESAFIO 6 - DEPARTAMENTO E FUNCIONÁRIOS

const departamento = document.getElementById("departamento");
const funcionario = document.getElementById("funcionario");

departamento.addEventListener("change", function() {

    funcionario.innerHTML = "";

    let funcionarios = [];

    if (departamento.value === "TI") {

        funcionarios = ["Allan", "Beatriz", "Carlos"];

    } else if (departamento.value === "RH") {

        funcionarios = ["Daniela", "Eduardo"];

    }

    funcionarios.forEach(function(nome) {

        let opcao = document.createElement("option");

        opcao.value = nome;
        opcao.textContent = nome;

        funcionario.appendChild(opcao);

    });

    if (funcionarios.length === 0) {
        let opcao = document.createElement("option");
        opcao.textContent = "Selecione um departamento primeiro";
        opcao.value = "";
        funcionario.appendChild(opcao);
    }

});


// DESAFIO 7 - LISTA DE HABILIDADES

const habilidade = document.getElementById("habilidade");
const adicionar = document.getElementById("adicionar");
const listaHabilidades = document.getElementById("listaHabilidades");

function adicionarHabilidade() {

    let texto = habilidade.value.trim();

    if (texto === "") {
        return;
    }

    let badge = document.createElement("span");
    badge.className = "badge";

    let nome = document.createElement("span");
    nome.textContent = texto;

    let excluir = document.createElement("button");
    excluir.textContent = "X";
    excluir.type = "button";

    excluir.addEventListener("click", function() {
        badge.remove();
    });

    badge.appendChild(nome);
    badge.appendChild(excluir);

    listaHabilidades.appendChild(badge);

    habilidade.value = "";
    habilidade.focus();

}

adicionar.addEventListener("click", adicionarHabilidade);

habilidade.addEventListener("keyup", function(event) {

    if (event.key === "Enter") {
        adicionarHabilidade();
    }

});


// DESAFIO 8 - VERIFICAR IDADE

const nascimento = document.getElementById("nascimento");
const avisoIdade = document.getElementById("avisoIdade");
const finalizar = document.getElementById("finalizar");

nascimento.addEventListener("change", function() {

    if (nascimento.value === "") {
        finalizar.disabled = true;
        avisoIdade.textContent = "";
        return;
    }

    let dataNascimento = new Date(nascimento.value + "T00:00:00");
    let hoje = new Date();

    let idade = hoje.getFullYear() - dataNascimento.getFullYear();

    let mes = hoje.getMonth() - dataNascimento.getMonth();

    if (mes < 0 ||
        (mes === 0 && hoje.getDate() < dataNascimento.getDate())) {

        idade--;

    }

    if (idade >= 18 && dataNascimento <= hoje) {

        avisoIdade.textContent = "Idade permitida!";
        avisoIdade.className = "sucesso";
        finalizar.disabled = false;

    } else {

        avisoIdade.textContent =
            "Apenas para maiores de idade";

        avisoIdade.className = "erro";
        finalizar.disabled = true;

    }

});


// DESAFIO 9 - SELECIONAR TODOS

const selecionarTodos = document.getElementById("selecionarTodos");
const itens = document.querySelectorAll(".item");

selecionarTodos.addEventListener("change", function() {

    itens.forEach(function(item) {

        item.checked = selecionarTodos.checked;

    });

});

itens.forEach(function(item) {

    item.addEventListener("change", function() {

        let todosMarcados = document.querySelectorAll(".item:checked");

        selecionarTodos.checked =
            todosMarcados.length === itens.length;

    });

});


// DESAFIO 10 - MODO ESCURO COM LOCALSTORAGE

const modoEscuro = document.getElementById("modoEscuro");
const tema = document.getElementById("tema");

// Verifica se existe uma preferência salva

if (localStorage.getItem("tema") === "escuro") {

    document.body.classList.add("dark-theme");
    modoEscuro.checked = true;

}

// Altera o tema ao clicar no checkbox

modoEscuro.addEventListener("change", function() {

    if (modoEscuro.checked) {

        document.body.classList.add("dark-theme");
        localStorage.setItem("tema", "escuro");

    } else {

        document.body.classList.remove("dark-theme");
        localStorage.setItem("tema", "claro");

    }

});

// Botão para alternar o tema

tema.addEventListener("click", function() {

    modoEscuro.checked = !modoEscuro.checked;

    modoEscuro.dispatchEvent(new Event("change"));

});
