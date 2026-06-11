// =======================
// LISTA DE OBJETOS
// =======================

const tecnologias = [
    {
        nome: "Irrigação Inteligente",
        beneficio: "Economiza água usando sensores.",
        impacto: "Alto"
    },
    {
        nome: "Sensores de Solo",
        beneficio: "Monitoram a umidade em tempo real.",
        impacto: "Alto"
    },
    {
        nome: "Energia Solar Rural",
        beneficio: "Reduz custos e poluição.",
        impacto: "Médio"
    },
    {
        nome: "Drones Agrícolas",
        beneficio: "Monitoram plantações rapidamente.",
        impacto: "Alto"
    }
];

// =======================
// FUNÇÕES
// =======================

function criarCard(tecnologia){

    return `
        <div class="card">
            <h3>${tecnologia.nome}</h3>
            <p>${tecnologia.beneficio}</p>
            <strong>Impacto: ${tecnologia.impacto}</strong>
        </div>
    `;
}

function exibirTecnologias(){

    const container =
        document.getElementById("listaTecnologias");

    tecnologias.forEach(tecnologia => {
        container.innerHTML += criarCard(tecnologia);
    });
}

function calcularImpacto(){

    const quantidade =
        Number(document.getElementById("produtos").value);

    const resultado =
        document.getElementById("resultado");

    if(quantidade <= 0){

        resultado.textContent =
            "Digite uma quantidade válida.";

        resultado.style.color = "red";

        return;
    }

    const economia = quantidade * 2;

    resultado.textContent =
        `Você ajuda a evitar aproximadamente ${economia} kg de CO₂ por mês.`;

    resultado.style.color = "green";
}

function verificarResposta(correta){

    const resultado =
        document.getElementById("quizResultado");

    if(correta){

        resultado.textContent =
            "✅ Correto! A irrigação inteligente reduz o desperdício de água.";

        resultado.style.color = "green";

    }else{

        resultado.textContent =
            "❌ Resposta incorreta. Tente novamente.";

        resultado.style.color = "red";
    }
}

function mostrarReflexao(){

    document.getElementById("reflexao").innerHTML = `
        A Inteligência Artificial faz parte do meu dia a dia,
        auxiliando nos estudos, pesquisas e organização de tarefas.

        No agronegócio, ela ajuda produtores a prever condições
        climáticas, identificar pragas e utilizar recursos de forma
        mais sustentável.

        Seu uso deve ser responsável, ético e consciente.
    `;
}

function mudarTema(){

    document.body.classList.toggle("modoEscuro");
}

// =======================
// EVENTOS DOM
// =======================

document.addEventListener("DOMContentLoaded", () => {

    exibirTecnologias();

    const titulo =
        document.getElementById("titulo");

    titulo.addEventListener("mouseover", () => {
        titulo.style.color = "yellow";
    });

    titulo.addEventListener("mouseout", () => {
        titulo.style.color = "white";
    });

    document
        .getElementById("btnTema")
        .addEventListener("click", mudarTema);

    document
        .getElementById("btnCalcular")
        .addEventListener("click", calcularImpacto);

    document
        .getElementById("btnReflexao")
        .addEventListener("click", mostrarReflexao);

    const botoesQuiz =
        document.querySelectorAll(".quiz-btn");

    botoesQuiz.forEach(botao => {

        botao.addEventListener("click", () => {

            const correta =
                botao.dataset.correta === "true";

            verificarResposta(correta);

        });

    });

});