/*====================================
        TEXTO ANIMADO
====================================*/

const mensaje = 
`No hice esta página solo para decirte "te amo".

La hice para demostrarte que hay alguien que piensa en ti,
que quiere verte feliz y que seguirá caminando contigo
a pesar de cualquier dificultad. ❤️`;


const typing = document.getElementById("typing");

let posicion = 0;


function escribir(){

    if(posicion < mensaje.length){

        typing.innerHTML += mensaje.charAt(posicion);

        posicion++;

        setTimeout(escribir,45);

    }

}


window.addEventListener("load",()=>{

    escribir();

});



/*====================================
        ANIMACIÓN AL SCROLL
====================================*/


const elementos = document.querySelectorAll(".glass");


const observer = new IntersectionObserver((entradas)=>{


    entradas.forEach(entrada=>{


        if(entrada.isIntersecting){


            entrada.target.style.opacity="1";

            entrada.target.style.transform=
            "translateY(0)";


        }


    });


},{

threshold:.25

});



elementos.forEach(elemento=>{


    elemento.style.opacity="0";

    elemento.style.transform=
    "translateY(60px)";


    observer.observe(elemento);


});



/*====================================
        CORAZONES FLOTANDO
====================================*/


function crearCorazon(){


    const corazon=document.createElement("span");


    corazon.innerHTML="❤️";


    corazon.className="floatingHeart";


    corazon.style.left=
    Math.random()*100+"vw";


    corazon.style.animationDuration=
    (3+Math.random()*5)+"s";


    document.body.appendChild(corazon);



    setTimeout(()=>{

        corazon.remove();

    },8000);


}



setInterval(crearCorazon,1200);
/*====================================
        EFECTO DE ESCRITURA EN CARTA
====================================*/


const carta = document.querySelector("#carta .glass");


carta.addEventListener("mouseenter",()=>{

    carta.style.boxShadow =
    "0 30px 90px rgba(255,80,160,.35)";

});


carta.addEventListener("mouseleave",()=>{

    carta.style.boxShadow =
    "0 25px 80px rgba(0,0,0,.45)";

});



/*====================================
        ESTRELLAS INTERACTIVAS
====================================*/


function crearEstrellas(){


    for(let i=0;i<80;i++){


        const estrella =
        document.createElement("div");


        estrella.className="estrella";


        estrella.style.left =
        Math.random()*100+"vw";


        estrella.style.top =
        Math.random()*100+"vh";


        estrella.style.animationDelay =
        Math.random()*5+"s";


        document.body.appendChild(estrella);



        estrella.addEventListener("click",()=>{


            estrella.style.transform=
            "scale(3)";


            estrella.style.opacity="0";


            setTimeout(()=>{


                estrella.remove();


            },500);


        });


    }


}


crearEstrellas();

/*====================================
          MÚSICA
====================================*/


const music = new Audio(
"assets/music/cancion.mp3"
);


music.loop = true;

let reproduciendo = false;



function cambiarMusica(){


    if(reproduciendo){


        music.pause();

        reproduciendo=false;


    }else{


        music.play();

        reproduciendo=true;


    }

}



/*====================================
        BOTÓN DE MÚSICA
====================================*/


const botonMusica =
document.createElement("button");


botonMusica.innerHTML="🎵";


botonMusica.className=
"musicButton";


botonMusica.onclick=()=>{


    cambiarMusica();


    botonMusica.innerHTML =
    reproduciendo ? "⏸️" : "🎵";


};


document.body.appendChild(botonMusica);





/*====================================
       MENSAJE SECRETO
====================================*/


const secreto =
document.createElement("div");


secreto.className="secret";


secreto.innerHTML=
`
<h2>
Mirelly ❤️
</h2>

<p>
Si algún día dudas de cuánto significas para mí,
recuerda esto:

Eres una persona muy especial en mi vida.

Gracias por cada sonrisa,
cada momento y cada recuerdo.

Nunca olvides que alguien siempre estará
apoyándote.

❤️ Nico
</p>
`;



document.body.appendChild(secreto);



let clicks=0;


document.querySelector(".logo")
.addEventListener("click",()=>{


    clicks++;


    if(clicks===5){


        secreto.classList.add("show");


    }


});
/*====================================
          MÚSICA
====================================*/


const music = new Audio();

music.src = "./assets/music/cancion.mp3";

music.volume = 0.5;


music.loop = true;

let reproduciendo = false;



function cambiarMusica(){


    if(reproduciendo){


        music.pause();

        reproduciendo=false;


    }else{


        music.play();

        reproduciendo=true;


    }

}



/*====================================
        BOTÓN DE MÚSICA
====================================*/


const botonMusica =
document.createElement("button");


botonMusica.innerHTML="🎵";


botonMusica.className=
"musicButton";


botonMusica.onclick=()=>{


    cambiarMusica();


    botonMusica.innerHTML =
    reproduciendo ? "⏸️" : "🎵";


};


document.body.appendChild(botonMusica);





/*====================================
       MENSAJE SECRETO
====================================*/


const secreto =
document.createElement("div");


secreto.className="secret";


secreto.innerHTML=
`
<h2>
Mirelly ❤️
</h2>

<p>
Si algún día dudas de cuánto significas para mí,
recuerda esto:

Eres una persona muy especial en mi vida.

Gracias por cada sonrisa,
cada momento y cada recuerdo.

Nunca olvides que alguien siempre estará
apoyándote.

❤️ Nico
</p>
`;



document.body.appendChild(secreto);



let clicks=0;


document.querySelector(".logo")
.addEventListener("click",()=>{


    clicks++;


    if(clicks===5){


        secreto.classList.add("show");


    }


});
