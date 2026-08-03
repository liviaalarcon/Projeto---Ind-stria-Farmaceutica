// ===============================
// PharmaLife - JavaScript
// ===============================

// Botão do banner
function saibaMais() {
    document.getElementById("produtos").scrollIntoView({
        behavior: "smooth"
    });
}

// Envio do formulário
function enviarFormulario() {

    const nome = document.querySelector('input[type="text"]').value;
    const email = document.querySelector('input[type="email"]').value;
    const mensagem = document.querySelector("textarea").value;

    if (nome === "" || email === "" || mensagem === "") {
        alert("Por favor, preencha todos os campos.");
        return;
    }

    alert(
        "Mensagem enviada com sucesso!\n\nObrigado pelo contato, " +
        nome +
        ". Nossa equipe responderá em breve."
    );

    document.querySelector("form").reset();
}

// ===============================
// Botão Voltar ao Topo
// ===============================

const botaoTopo = document.createElement("button");

botaoTopo.innerHTML = "↑";

botaoTopo.id = "topo";

document.body.appendChild(botaoTopo);

// Estilo do botão
botaoTopo.style.position = "fixed";
botaoTopo.style.bottom = "25px";
botaoTopo.style.right = "25px";
botaoTopo.style.width = "50px";
botaoTopo.style.height = "50px";
botaoTopo.style.borderRadius = "50%";
botaoTopo.style.border = "none";
botaoTopo.style.background = "#0b5ed7";
botaoTopo.style.color = "white";
botaoTopo.style.fontSize = "22px";
botaoTopo.style.cursor = "pointer";
botaoTopo.style.display = "none";
botaoTopo.style.boxShadow = "0 5px 10px rgba(0,0,0,.3)";

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        botaoTopo.style.display = "block";
    } else {
        botaoTopo.style.display = "none";
    }

});

botaoTopo.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ===============================
// Efeito nos Cards
// ===============================

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-10px) scale(1.03)";
        card.style.transition = "0.3s";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0) scale(1)";

    });

});

// ===============================
// Ano automático no rodapé
// ===============================

const footer = document.querySelector("footer p");

footer.innerHTML = `© ${new Date().getFullYear()} PharmaLife Indústria Farmacêutica`;