const preguntas = [

{
pregunta:"¿Qué significa ETS?",
opciones:[
"Enfermedad de Transmisión Sexual",
"Estudio Técnico Sanitario",
"Emergencia de Tratamiento Social",
"Evaluación Técnica de Salud"
],
correcta:0
},

{
pregunta:"¿Cuál de las siguientes es una ETS?",
opciones:[
"Gripe",
"VIH",
"Asma",
"Varicela"
],
correcta:1
},

{
pregunta:"¿Cuál es una forma común de transmisión?",
opciones:[
"Dar la mano",
"Compartir comida",
"Relaciones sexuales sin protección",
"Hablar con alguien"
],
correcta:2
},

{
pregunta:"¿Qué puede ayudar a prevenir muchas ETS?",
opciones:[
"Preservativo",
"Gaseosa",
"Vitaminas",
"Dormir más"
],
correcta:0
},

{
pregunta:"¿Las ETS siempre presentan síntomas?",
opciones:[
"Sí",
"No",
"Solo en hombres",
"Solo en mujeres"
],
correcta:1
},

{
pregunta:"¿Cuál es un síntoma frecuente de algunas ETS?",
opciones:[
"Ardor al orinar",
"Crecer más rápido",
"Mejorar la vista",
"Tener más fuerza"
],
correcta:0
},

{
pregunta:"¿Qué puede ocurrir si una ETS no se trata?",
opciones:[
"Nada",
"Desaparece sola",
"Problemas graves de salud",
"Da más energía"
],
correcta:2
},

{
pregunta:"¿Quién puede contraer una ETS?",
opciones:[
"Solo adultos",
"Solo hombres",
"Solo mujeres",
"Cualquier persona sexualmente activa"
],
correcta:3
},

{
pregunta:"¿Qué ayuda a detectar ETS a tiempo?",
opciones:[
"Chequeos médicos",
"Esperar síntomas graves",
"Internet solamente",
"No hacer nada"
],
correcta:0
},

{
pregunta:"¿Compartir agujas puede transmitir algunas ETS?",
opciones:[
"Sí",
"No",
"Nunca",
"Solo en hospitales"
],
correcta:0
},

{
pregunta:"¿Cuál es una conducta responsable?",
opciones:[
"Informarse y prevenir",
"Ignorar riesgos",
"Automedicarse",
"No consultar médicos"
],
correcta:0
},

{
pregunta:"¿La prevención reduce el riesgo de ETS?",
opciones:[
"Sí",
"No",
"Solo en adultos",
"Solo en jóvenes"
],
correcta:0
}

];

let preguntaActual = 0;
let puntuacion = 0;
let vidas = 3;
let tiempo = 15;
let intervalo;

const startBtn = document.getElementById("startBtn");

const startScreen = document.getElementById("startScreen");
const gameScreen = document.getElementById("gameScreen");
const resultScreen = document.getElementById("resultScreen");

const scoreEl = document.getElementById("score");
const livesEl = document.getElementById("lives");
const timerEl = document.getElementById("timer");

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");

const currentQuestionEl =
document.getElementById("currentQuestion");

const totalQuestionsEl =
document.getElementById("totalQuestions");

const progressBar =
document.getElementById("progressBar");

const medal =
document.getElementById("medal");

const finalScore =
document.getElementById("finalScore");

const finalMessage =
document.getElementById("finalMessage");

const finalPoints =
document.getElementById("finalPoints");

const remainingLives =
document.getElementById("remainingLives");

totalQuestionsEl.textContent =
preguntas.length;

startBtn.addEventListener("click", iniciarJuego);

function iniciarJuego(){

startScreen.classList.remove("active");
gameScreen.classList.add("active");

cargarPregunta();

}

function cargarPregunta(){

clearInterval(intervalo);

tiempo = 15;
timerEl.textContent = tiempo;

iniciarTemporizador();

let pregunta =
preguntas[preguntaActual];

questionEl.textContent =
pregunta.pregunta;

currentQuestionEl.textContent =
preguntaActual + 1;

answersEl.innerHTML = "";

pregunta.opciones.forEach((opcion,index)=>{

const boton =
document.createElement("button");

boton.classList.add("answer-btn");

boton.textContent = opcion;

boton.addEventListener("click",()=>{

verificarRespuesta(index);

});

answersEl.appendChild(boton);

});

actualizarBarra();

}

function iniciarTemporizador(){

intervalo = setInterval(()=>{

tiempo--;

timerEl.textContent = tiempo;

if(tiempo <= 0){

clearInterval(intervalo);

vidas--;

livesEl.textContent = vidas;

if(vidas <= 0){
mostrarResultados();
return;
}

siguientePregunta();

}

},1000);

}

function verificarRespuesta(indice){

clearInterval(intervalo);

if(indice === preguntas[preguntaActual].correcta){

puntuacion += 100;

scoreEl.textContent =
puntuacion;

}else{

vidas--;

livesEl.textContent =
vidas;

if(vidas <= 0){

mostrarResultados();
return;

}

}

siguientePregunta();

}

function siguientePregunta(){

preguntaActual++;

if(preguntaActual < preguntas.length){

cargarPregunta();

}else{

mostrarResultados();

}

}

function actualizarBarra(){

let progreso =
(preguntaActual /
preguntas.length) * 100;

progressBar.style.width =
progreso + "%";

}

function mostrarResultados(){

clearInterval(intervalo);

gameScreen.classList.remove("active");
resultScreen.classList.add("active");

finalScore.textContent =
puntuacion + " puntos";

finalPoints.textContent =
puntuacion;

remainingLives.textContent =
vidas;

if(puntuacion >= 1000){

medal.textContent = "🥇";

finalMessage.textContent =
"¡Excelente! Dominas muy bien el tema de las ETS.";

}
else if(puntuacion >= 700){

medal.textContent = "🥈";

finalMessage.textContent =
"¡Muy bien! Tienes buenos conocimientos.";

}
else{

medal.textContent = "🥉";

finalMessage.textContent =
"Sigue aprendiendo sobre prevención y salud sexual.";

}

}
