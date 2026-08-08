let type = document.getElementById("type");

let text = "Hello,I am Mahammad Sharif";
let i = 0;

function typingEffect() {
    if (i < text.length) {
        type.innerHTML += text.charAt(i);
        i++;
        setTimeout(typingEffect, 120);
    } else {
        setTimeout(() => {
            type.innerHTML = "";
            i = 0;
            typingEffect();
        }, 1500); // Wait 1.5 seconds before restarting
    }
}

typingEffect();
let pics=document.querySelector(".pics")
let photo1 = document.getElementById("photo1");

let images = [
    "ali1.webp",
    "ali2.webp",
    "ali3.webp",
];

let index = 0;

setInterval(() => {

    photo1.style.opacity = "0";

    setTimeout(() => {
        index = (index + 1) % images.length;
        photo1.src = images[index];
        photo1.style.opacity = "1";
    }, 400);

}, 3000);
//box2 button
let box2=document.querySelector(".box2");
let informetion=document.querySelector(".informetion");
let educetion=document.getElementById("educetion");
let y=document.getElementById("y");
let learn=document.querySelector(".learn");
let le=document.getElementById("le");
let skill=document.getElementById("skill");
skill.addEventListener("click",()=>{
    learn.style.display="block";
})
le.addEventListener("click",()=>{
    learn.style.display="none";
})
educetion.addEventListener("click",()=>{
    informetion.style.display="block";
})
y.addEventListener("click",()=>{
    informetion.style.display="none";
})


