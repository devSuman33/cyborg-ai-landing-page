// AI SYSTEM STATUS

let status = document.getElementById("status");


let messages = [

"Scanning Neural System...",
"Analyzing Cybernetic Parts...",
"AI Core Connection Established...",
"Human + Machine Sync Complete 🚀"

];


let index = 0;


setInterval(()=>{


    status.innerHTML = messages[index];


    index++;


    if(index >= messages.length){

        index = 0;

    }


},2000);







// CURSOR GLOW EFFECT


const glow = document.querySelector(".cursor-glow");


document.addEventListener("mousemove",(e)=>{


    glow.style.left = e.clientX - 100 + "px";

    glow.style.top = e.clientY - 100 + "px";


});







// BUTTON EFFECT


const buttons = document.querySelectorAll("button");


buttons.forEach(btn=>{


    btn.addEventListener("click",()=>{


        alert("CYBORG AI SYSTEM ACTIVATED ⚡");


    });


<<<<<<< HEAD
});
=======
});
>>>>>>> cf02ab5 (Update Cyborg AI project)
