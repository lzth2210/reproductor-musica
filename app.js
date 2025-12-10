const tituloCancion = document.querySelector('.reproductor-musica h1');//definir constante, nombre de variable, igual, document., la forma de obtener el elemento, parentesis y como esta ese elemento en el html
const nombreArtista = document.querySelector('.reproductor-musica p');//como en css, se puede acceder a un elemento por su anidamiento

const progreso = document.getElementById('progreso'); //es diferente la manera de obtener los elementos cuando es clase y cuando es id, con id es getelement, con clase es queryselector
const cancion = document.getElementById('cancion'); 

const iconoControl = document.getElementById('IconoControl');
const botonReproducirPausar = document.querySelector('.controles button.boton-reproducir-pausar');

const botonAtras = document.querySelector('.controles button.atras');//en ese ccaso primero se busca en la clase .controles, y luego se busca un boton que tenla la clase indicada, boton.clase, junto
const botonAdelante = document.querySelector('.controles button.siguiente');

let previousTitle = document.title;

window.addEventListener('blur', function(){
    previousTitle = document.title;
    document.title = canciones[IndiceCancionActual].titulo;
});

window.addEventListener('focus', function(){
    document.title = previousTitle;
});

const canciones = [ //se hace en un array, un array es como una lista en python
    {
        titulo :'Smells Like Teen Spirit',
        nombre:'Nirvana',
        fuente:'music/Smells like teen spirit.mp3'
    },
    {
        titulo :'Tren Al Sur',
        nombre:'Los Prisioneros',
        fuente:'music/Tren al sur.mp3'
    },
    {
        titulo :'Helena',
        nombre:'My Chemical Romance',
        fuente:'music/Helena.mp3'
    },
    {
        titulo :'Deceptacon',
        nombre:'Le Tigre',
        fuente:'music/Deceptacon.mp3'
    },
    {
        titulo :'Boy Division',
        nombre:'My Chemical Romance',
        fuente:'music/Boy Division.mp3'
    }
];

let IndiceCancionActual = 0; //como las listas de python, empieza en 0

function actualizarInfoCancion(){
    tituloCancion.textContent = canciones[IndiceCancionActual].titulo; // con esta estrictura podemos obtener cierta informacion de cierto indice, por ejemplo, como en python, el nombre del array, el indice(que en este caso se puso en la variable indice de cancion) y lo que se quiere obtener con .titulo 
    nombreArtista.textContent = canciones[IndiceCancionActual].nombre;
    cancion.src = canciones[IndiceCancionActual].fuente; //para poner la fuente en vez de text content es src, source, y la estructura no cambia
    cancion.addEventListener('loadeddata', function(){}); //va a estar escuchando a la espera del evento en que el ususario de click al boton de repruducir
};

cancion.addEventListener('loadedmetadata', function(){ //con esta funcion cargamos la duracion de la cancion y evitamos que nuestra barra llegue al final y la cancion no halla acabado aun
    progreso.max = cancion.duration;
    progreso.value = cancion.currentTime;
});

botonReproducirPausar.addEventListener('click', reproducirPausar); //esta escuchanco el click (integrado) y llama a la funcion reproducirpausar

function reproducirPausar(){ //esta funcion manda el dato de que se esta pulsando el boton y que se debe hacer en ese caso
    if(cancion.paused){ // si la cancion esta pausada reprodice, sino, pausa
        reproducirCancion();
    }else{
        pausarCancion();
    };
};

function reproducirCancion(){
    cancion.play(); //funcion integrada, empieza la cancion
    iconoControl.classList.add('bi-pause-fill'); //añade una nueva clase al elemento para cambiar el icono y luego se remueve la existente
    iconoControl.classList.remove('bi-play-fill');
};

function pausarCancion(){
    cancion.pause(); //funcion integrada, la detiene, PAUSE(), no PAUSED, no confundir con la condicion de arriba
    iconoControl.classList.add('bi-play-fill'); //pasa lo mismo pero a la inversa, para asegurarnos de que haya logica play pausa
    iconoControl.classList.remove('bi-pause-fill');
};

cancion.addEventListener('timeupdate', function(){
    if(!cancion.paused){
        progreso.value = cancion.currentTime; //para que el circulo del input progreso avance al ritmo del la cancion
    }
});

cancion.addEventListener('ended', function(){ //evento propio de js, cuando la cancion acabe se desplaza por su cuenta hacia adelante
    IndiceCancionActual = (IndiceCancionActual + 1) % canciones.length;
    actualizarInfoCancion();
    reproducirCancion();
});

progreso.addEventListener('input', function(){
    cancion.currentTime = progreso.value; //para que la cancion se reproduzca desde el valor indicado en el range
});

progreso.addEventListener('change', function(){
    reproducirCancion(); //para que la cancion se reproduzca apenas se sufre un cambio en el range
});

botonAdelante.addEventListener('click', function(){
    IndiceCancionActual = (IndiceCancionActual + 1) % canciones.length; //el porcentaje es para que no sume por ejemplo 6, siendo que no existe la cancion 6, en esta funcion escucha el click y le suma +1 al indicde actual de la cancion, avanzando una
    actualizarInfoCancion();
    reproducirCancion();
});

botonAtras.addEventListener('click', function(){
    IndiceCancionActual = (IndiceCancionActual - 1 + canciones.length) % canciones.length; //en este caso es para retroceder una canción
    actualizarInfoCancion();
    reproducirCancion();
});

actualizarInfoCancion();//hace que esta funcion siempre se ejecute sin necesidad de interaccion del usuario, va al final
