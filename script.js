const simBtn = document.getElementById("sim");
const naoBtn = document.getElementById("nao");

const resultado = document.getElementById("resultado");
const ursinho = document.getElementById("ursinho");
const titulo = document.getElementById("tituloResultado");
const mensagem = document.getElementById("mensagemResultado");

const envelope = document.getElementById("envelope");
const cartaEnvelope = document.getElementById("cartaEnvelope");

// ==========================
// MENSAGENS
// ==========================

const mensagemSim = `
Meu amor...

Obrigado por acreditar em mim mais uma vez.

Prometo cuidar do seu coração,
te fazer sorrir todos os dias
e nunca mais repetir os mesmos erros.

Você é a pessoa mais importante da minha vida.

Eu te amo infinitamente. ❤️
`;

const mensagemNao = `
Poxa... que pena. 🥺💔

Vai ter que bloquear um gurizinho aí,
porque ele não vai largar do seu pé nunca kkkkk ❤️
`;

// ==========================
// BOTÃO SIM
// ==========================

simBtn.addEventListener("click", () => {

    resultado.style.display = "block";

    ursinho.textContent = "🐻🤍";

    titulo.textContent = "Ela disse SIM! 💖";

    mensagem.textContent = mensagemSim;

    cartaEnvelope.style.display = "flex";

    setTimeout(() => {
        envelope.classList.add("aberto");
    }, 400);

    resultado.scrollIntoView({
        behavior: "smooth"
    });

});

// ==========================
// BOTÃO NÃO
// ==========================

naoBtn.addEventListener("click", () => {

    resultado.style.display = "block";

    ursinho.textContent = "🥺💔";

    titulo.textContent = "Ela disse NÃO...";

    mensagem.textContent = mensagemNao;

    cartaEnvelope.style.display = "none";

    envelope.classList.remove("aberto");

    resultado.scrollIntoView({
        behavior: "smooth"
    });

});

// ==========================
// BOTÃO NÃO FOGE
// ==========================

function moverBotao(){

    const largura = window.innerWidth - naoBtn.offsetWidth - 20;

    const altura = window.innerHeight - naoBtn.offsetHeight - 20;

    naoBtn.style.position = "fixed";

    naoBtn.style.left = Math.random() * largura + "px";

    naoBtn.style.top = Math.random() * altura + "px";

}

// Computador
naoBtn.addEventListener("mouseover", moverBotao);

// Celular
naoBtn.addEventListener("touchstart", (e)=>{

    e.preventDefault();

    moverBotao();

});

// ==========================
// CORAÇÕES INFINITOS
// ==========================

function criarCoracao(){

    const coracao = document.createElement("div");

    coracao.innerHTML = "💖";

    coracao.style.position = "fixed";
    coracao.style.left = Math.random()*window.innerWidth+"px";
    coracao.style.top = "100vh";
    coracao.style.fontSize = (12+Math.random()*18)+"px";
    coracao.style.pointerEvents = "none";
    coracao.style.zIndex = "1";
    coracao.style.opacity = Math.random()*0.5+0.5;
    coracao.style.transition = "all 8s linear";

    document.body.appendChild(coracao);

    setTimeout(()=>{

        coracao.style.transform =
        `translateY(-120vh) translateX(${Math.random()*200-100}px) rotate(${Math.random()*360}deg)`;

        coracao.style.opacity="0";

    },50);

    setTimeout(()=>{

        coracao.remove();

    },8000);

}

setInterval(criarCoracao,250);