// =========================
// LOADER
// =========================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        }, 800);

    }, 1500);

});



// =========================
// OPEN INVITATION BUTTON
// =========================

document.getElementById("openBtn").addEventListener("click", () => {

    document.getElementById("invitation").scrollIntoView({

        behavior: "smooth"

    });

});



// =========================
// BACKGROUND MUSIC
// =========================

const music = document.getElementById("bgMusic");

const musicBtn = document.getElementById("musicBtn");

let isPlaying = false;

musicBtn.addEventListener("click", () => {

    if (isPlaying) {

        music.pause();

        musicBtn.innerHTML = "♪";

    }

    else {

        music.play();

        musicBtn.style.display="none";

    }

    isPlaying = !isPlaying;

});

// =========================
// COUNTDOWN
// =========================

const weddingDate = new Date("February 16, 2027 09:00:00").getTime();

setInterval(() => {

    const now = new Date().getTime();

    const distance = weddingDate - now;

    const days =
        Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours =
        Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    const minutes =
        Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    const seconds =
        Math.floor((distance % (1000 * 60)) / 1000);

    animateNumber("days", days);

    animateNumber("hours", hours);

    animateNumber("minutes", minutes);

    animateNumber("seconds", seconds);

}, 1000);
// =========================
// SCROLL ANIMATION
// =========================

const sections = document.querySelectorAll(".section");

window.addEventListener("scroll", () => {

    sections.forEach(section => {

        const top = section.getBoundingClientRect().top;

        if(top < window.innerHeight - 120){

            section.classList.add("show");

        }

    });

});

// =========================
// TOP BUTTON
// =========================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

    if(window.scrollY>500)

        topBtn.style.display="block";

    else

        topBtn.style.display="none";

});

topBtn.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

function animateNumber(id, value){

    const element = document.getElementById(id);

    if(element.innerHTML != value){

        element.style.transform = "scale(1.15)";

        element.innerHTML = value;

        setTimeout(()=>{

            element.style.transform = "scale(1)";

        },200);

    }

}