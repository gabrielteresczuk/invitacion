
document.body.classList.add('no-scroll');

const btn = document.getElementById('btnEntrar');

const pantalla = document.getElementById('pantalla-inicio');

btn.addEventListener('click',()=>{

    pantalla.classList.add('abrir');
    musica.play();
    document.getElementById('btnEntrar').style.display='none';
    document.body.classList.remove('no-scroll');

        setTimeout(()=>{

        pantalla.style.display='none';

        //document.body.classList.remove('no-scroll');

    },2000);

});



// FECHA OBJETIVO
const fechaObjetivo = new Date("August 22, 2026 00:00:00").getTime();

function actualizarContador(){

    const ahora = new Date().getTime();

    const diferencia = fechaObjetivo - ahora;

    // calculos

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));

    const horas = Math.floor(
        (diferencia % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    const minutos = Math.floor(
        (diferencia % (1000 * 60 * 60))
        / (1000 * 60)
    );

    const segundos = Math.floor(
        (diferencia % (1000 * 60))
        / 1000
    );

    // mostrar

    document.getElementById("dias").innerText =
        String(dias).padStart(2,'0');

    document.getElementById("horas").innerText =
        String(horas).padStart(2,'0');

    document.getElementById("minutos").innerText =
        String(minutos).padStart(2,'0');

    document.getElementById("segundos").innerText =
        String(segundos).padStart(2,'0');

}

setInterval(actualizarContador,1000);

actualizarContador();


const elementos = document.querySelectorAll('.animar-scroll');

const observer = new IntersectionObserver((entradas)=>{

    entradas.forEach((entrada)=>{

        if(entrada.isIntersecting){

            entrada.target.classList.add('visible');

        }

    });

},{
    threshold:0.2
});

elementos.forEach((elemento)=>{

    observer.observe(elemento);

});


const musica = document.getElementById('musica');

document.addEventListener('visibilitychange',()=>{

    if(document.hidden){

        musica.pause();

    }else{

        musica.play();

    }

});