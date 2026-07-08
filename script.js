/* ==========================================================
        SURPRESA DE ANIVERSÁRIO ❤️
        Desenvolvido com amor
==========================================================*/

/*==========================================================
    ELEMENTOS
==========================================================*/

const loading = document.getElementById("loading");

const music = document.getElementById("bgMusic");

const startButton = document.getElementById("startButton");

const pages = document.querySelectorAll(".page");

const nextButtons = document.querySelectorAll(".nextPage");

const revealElements = document.querySelectorAll(".reveal");

const backTop = document.getElementById("backTop");

/*==========================================================
    LOADING
==========================================================*/

window.addEventListener("load", () => {

    setTimeout(() => {

        loading.style.opacity = "0";

        setTimeout(() => {

            loading.style.display = "none";

        }, 900);

    }, 1800);

});

/*==========================================================
    TROCAR PÁGINA
==========================================================*/

function showPage(id){

    pages.forEach(page => {

        page.classList.remove("active");

    });

    document
        .getElementById(id)
        .classList.add("active");

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}

/*==========================================================
    BOTÃO INICIAL
==========================================================*/

startButton.addEventListener("click", async () => {

    try{

        await music.play();

    }

    catch(error){

        console.log("Navegador bloqueou o áudio:", error);

    }


    showPage("page1");


});

/*==========================================================
    PRÓXIMAS PÁGINAS
==========================================================*/

nextButtons.forEach(button => {

    button.addEventListener("click", () => {

        const destino = button.dataset.next;

        showPage(destino);

    });

});

/*==========================================================
    SCROLL REVEAL
==========================================================*/

function reveal(){

    revealElements.forEach(item => {

        const pos = item.getBoundingClientRect().top;

        const tela = window.innerHeight * 0.85;

        if(pos < tela){

            item.classList.add("show");

        }

    });

}

window.addEventListener("scroll", reveal);

reveal();

/*==========================================================
    BOTÃO VOLTAR AO TOPO
==========================================================*/

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){

        backTop.style.display = "block";

    }

    else{

        backTop.style.display = "none";

    }

});

backTop.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});

/*==========================================================
    UTILIDADES
==========================================================*/

function random(min,max){

    return Math.random() * (max-min) + min;

}
/*==========================================================
        PARTE 3.2
        EFEITOS ESPECIAIS
==========================================================*/

/*==========================================================
    CORAÇÕES FLUTUANTES
==========================================================*/

const heartsContainer = document.getElementById("hearts-container");

function createHeart(){

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤️";

    heart.style.left = random(0,100) + "%";

    heart.style.fontSize = random(16,34) + "px";

    heart.style.animationDuration = random(5,10) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },10000);

}

setInterval(createHeart,700);

/*==========================================================
    PARTÍCULAS
==========================================================*/

const particles = document.getElementById("particles");

function createParticle(){

    const p = document.createElement("div");

    p.className = "particle";

    p.style.left = random(0,100)+"%";

    p.style.animationDuration = random(6,12)+"s";

    particles.appendChild(p);

    setTimeout(()=>{

        p.remove();

    },12000);

}

setInterval(createParticle,500);

/*==========================================================
    ESTRELAS
==========================================================*/

function createStar(){

    const star = document.createElement("div");

    star.className = "star";

    star.style.left = random(0,100)+"%";

    star.style.top = random(0,100)+"%";

    star.style.animationDelay = random(0,3)+"s";

    document.body.appendChild(star);

}

for(let i=0;i<35;i++){

    createStar();

}

/*==========================================================
    PÉTALAS
==========================================================*/

function createPetal(){

    const petal = document.createElement("div");

    petal.className = "petal";

    petal.innerHTML = "🌸";

    petal.style.left = random(0,100)+"%";

    petal.style.animationDuration = random(8,15)+"s";

    document.body.appendChild(petal);

    setTimeout(()=>{

        petal.remove();

    },15000);

}

setInterval(createPetal,2500);

/*==========================================================
    CARTA (MÁQUINA DE ESCREVER)
==========================================================*/

/*
=========================================
ALTERE SUA CARTA AQUI ❤️
=========================================
*/

const letter = `

Meu amor,

Hoje é um dos dias mais especiais da minha vida,
porque é o em que estamos comemorando
 mais um mes amor quase chegando a um ano.

Obrigado por existir.

Obrigado por cada sorriso.

Obrigado por cada abraço.

Obrigado por nunca desistir da gente.

Você faz os meus dias mais felizes,
mais leves
e muito mais bonitos.

Espero estar ao seu lado em todos
os anos das nossas vidas


Eu amo cada detalhe em você.

te amo amor.

❤️
`;

const typedText = document.getElementById("typedText");

let index = 0;

let typingStarted = false;

function typeLetter(){

    if(index < letter.length){

        typedText.innerHTML += letter.charAt(index);

        index++;

        setTimeout(typeLetter,35);

    }

}

/*==========================================================
    INICIAR CARTA AO CHEGAR NA PÁGINA 3
==========================================================*/

const observer = new MutationObserver(()=>{

    const page3 = document.getElementById("page3");

    if(page3.classList.contains("active") && !typingStarted){

        typingStarted = true;

        typeLetter();

    }

});

observer.observe(document.body,{

    attributes:true,

    subtree:true,

    attributeFilter:["class"]

});


/*==========================================================
        PARTE 3.3
        FINAL CINEMATOGRÁFICO
==========================================================*/

/*==========================================================
    EXPLOSÃO DE CORAÇÕES
==========================================================*/

const heartExplosion = document.getElementById("heartExplosion");

function explodeHearts() {

    for (let i = 0; i < 120; i++) {

        setTimeout(() => {

            const heart = document.createElement("div");

            heart.className = "heart";

            heart.innerHTML = "❤️";

            heart.style.left = random(0, 100) + "%";

            heart.style.bottom = "-40px";

            heart.style.fontSize = random(18, 40) + "px";

            heart.style.animationDuration = random(3, 6) + "s";

            heartsContainer.appendChild(heart);

            setTimeout(() => {

                heart.remove();

            }, 6000);

        }, i * 25);

    }

}

heartExplosion.addEventListener("click", explodeHearts);

/*==========================================================
    CONTADOR DO NAMORO
==========================================================*/

/*
==========================================
ALTERE A DATA AQUI ❤️
Formato:
ANO, MÊS-1, DIA

Exemplo:
2025, 6, 8 = 08/07/2025
==========================================
*/

const datingDate = new Date(2025,11,8);

function updateCounter(){

    const now = new Date();

    const diff = now - datingDate;

    const seconds = Math.floor(diff/1000);

    const days = Math.floor(seconds/86400);

    const hours = Math.floor((seconds%86400)/3600);

    const minutes = Math.floor((seconds%3600)/60);

    const secs = seconds%60;

    let counter = document.getElementById("loveCounter");

    if(!counter){

        counter = document.createElement("div");

        counter.id = "loveCounter";

        counter.style.marginTop = "40px";

        counter.style.fontSize = "1.1rem";

        counter.style.lineHeight = "2";

        counter.innerHTML = "";

        document.querySelector(".love-letter").appendChild(counter);

    }

    counter.innerHTML = `

❤️ Estamos juntos há...

<br><br>

<b>${days}</b> dias

<br>

<b>${hours}</b> horas

<br>

<b>${minutes}</b> minutos

<br>

<b>${secs}</b> segundos

`;

}

setInterval(updateCounter,1000);

updateCounter();

/*==========================================================
    MENSAGEM FINAL
==========================================================*/

heartExplosion.addEventListener("click",()=>{

    setTimeout(()=>{

        alert("❤️ Feliz aniversário, meu amor! Eu te amo infinitamente. ❤️");

    },3500);

});

/*==========================================================
    INICIALIZAÇÃO
==========================================================*/

console.log("❤️ Projeto carregado com sucesso!");

console.log("Feliz aniversário ❤️");
document.addEventListener("DOMContentLoaded", () => {

    const startButton = document.getElementById("startButton");

    const music = document.getElementById("bgMusic");


    if(!startButton){

        console.log("Botão não encontrado ❌");

        return;

    }


    startButton.addEventListener("click", () => {


        console.log("Botão clicado ❤️");


        // tenta iniciar música
        if(music){

            music.play().catch(error => {

                console.log("Áudio bloqueado pelo navegador:", error);

            });

        }


        // esconde a introdução
        document.getElementById("intro")
        .classList.remove("active");


        // abre página 1
        document.getElementById("page1")
        .classList.add("active");


    });


}); 