// Bouton du menu
const menuBtn = document.getElementById("menu-btn");

// Menu
const menu = document.getElementById("menu");

// Ouvrir/Fermer le menu
menuBtn.addEventListener("click", () => {

    menu.classList.toggle("active");

    document.body.classList.toggle("menu-open");

    if(menu.classList.contains("active")){
        menuBtn.innerHTML = "✖";
    }else{
        menuBtn.innerHTML = "☰";
    }

});

// Fermer le menu après un clic sur un lien
const liens = document.querySelectorAll("#menu a");

liens.forEach(lien => {

    lien.addEventListener("click", () => {

        menu.classList.remove("active");

        document.body.classList.remove("menu-open");

        menuBtn.innerHTML = "☰";

    });

});/* ===== PARTICULES ===== */

particlesJS("particles-js", {

    particles: {

        number: {
            value: 60
        },

        color: {
            value: "#ffffff"
        },

        shape: {
            type: "circle"
        },

        opacity: {
            value: 0.5
        },

        size: {
            value: 4
        },

        move: {
            enable: true,
            speed: 2
        }

    }

});/* ===== TEXTE ANIMÉ ===== */

const textes = [
    "Développeur Web",
    "Développeur Front-end",
    "Créateur de sites modernes",
    "Freelance"
];

let texteIndex = 0;
let caractereIndex = 0;

const typing = document.getElementById("typing");

function ecrireTexte(){

    if(!typing) return;

    if(caractereIndex < textes[texteIndex].length){

        typing.textContent += textes[texteIndex].charAt(caractereIndex);

        caractereIndex++;

        setTimeout(ecrireTexte,80);

    }else{

        setTimeout(effacerTexte,1800);

    }

}

function effacerTexte(){

    if(caractereIndex>0){

        typing.textContent=textes[texteIndex].substring(0,caractereIndex-1);

        caractereIndex--;

        setTimeout(effacerTexte,40);

    }else{

        texteIndex++;

        if(texteIndex>=textes.length){

            texteIndex=0;

        }

        setTimeout(ecrireTexte,300);

    }

}

ecrireTexte();/*==========================
COMPTEURS ANIMÉS
==========================*/

const counters = document.querySelectorAll(".counter");

const startCounters = () => {

counters.forEach(counter=>{

const target = +counter.dataset.target;

let count = 0;

const increment = Math.max(1, Math.ceil(target/100));

const update = ()=>{

count += increment;

if(count >= target){

counter.textContent = target;

}else{

counter.textContent = count;

requestAnimationFrame(update);

}

};

update();

});

};

const stats = document.querySelector("#stats");

const observerStats = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

startCounters();

observerStats.unobserve(stats);

}

});

});

observerStats.observe(stats);/*==========================
BARRES DE COMPÉTENCES
==========================*/

const skillSection = document.querySelector("#skills");
const bars = document.querySelectorAll(".progress-bar");

const skillObserver = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            bars.forEach(bar=>{

                bar.style.width = getComputedStyle(bar).getPropertyValue("--width");

            });

            skillObserver.unobserve(skillSection);

        }

    });

});

skillObserver.observe(skillSection);/*==========================
MODE SOMBRE
==========================*/

const themeToggle = document.getElementById("theme-toggle");

// Restaurer le thème enregistré
if(localStorage.getItem("theme") === "dark"){
    document.body.classList.add("dark");
    themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", ()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        themeToggle.textContent = "☀️";
        localStorage.setItem("theme","dark");
    }else{
        themeToggle.textContent = "🌙";
        localStorage.setItem("theme","light");
    }

});/*==========================
LOADER
==========================*/

window.addEventListener("load", ()=>{

    const loader = document.getElementById("loader");

    setTimeout(()=>{

        loader.style.opacity="0";

        setTimeout(()=>{

            loader.style.display="none";

        },800);

    },1500);

});/*==========================
BARRE DE PROGRESSION
==========================*/

window.addEventListener("scroll",()=>{

const scrollTop=document.documentElement.scrollTop;

const scrollHeight=document.documentElement.scrollHeight-document.documentElement.clientHeight;

const progress=(scrollTop/scrollHeight)*100;

document.getElementById("progress-bar").style.width=progress+"%";

});/*==========================
RETOUR EN HAUT
==========================*/

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if(window.scrollY > 400){
        backToTop.style.display = "flex";
    }else{
        backToTop.style.display = "none";
    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});