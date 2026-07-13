
// Explore Button Animation

const button = document.querySelector("button");

button.addEventListener("click", () => {

    button.innerHTML = "Access Granted ✓";

    button.style.background = "#00ff99";
    button.style.boxShadow = "0 0 40px #00ff99";

    setTimeout(() => {

        button.innerHTML = "Explore";
        button.style.background = "cyan";
        button.style.boxShadow = "0 0 20px cyan";

    },2000);

});


// Cyborg 3D Mouse Effect

const cyborg = document.querySelector(".cyborg");

document.addEventListener("mousemove",(e)=>{

    let x = (window.innerWidth / 2 - e.clientX) / 30;
    let y = (window.innerHeight / 2 - e.clientY) / 30;


    cyborg.style.transform =
    `translateY(-20px) rotateY(${x}deg) rotateX(${y}deg)`;

});


// Random Floating Particles

const hero = document.querySelector(".hero");

for(let i=0;i<40;i++){

    let particle=document.createElement("span");

    particle.className="particle";

    particle.style.left=Math.random()*100+"%";
    particle.style.top=Math.random()*100+"%";

    particle.style.animationDuration=
    (Math.random()*5+3)+"s";


    hero.appendChild(particle);

}