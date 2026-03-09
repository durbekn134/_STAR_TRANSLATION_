let from_lang = document.querySelector('.from_lang')
let to_lang = document.querySelector('.to_lang')
let input = document.querySelector('.input')
let result = document.querySelector('.result')

let translate = document.querySelector('.translate')
let swap = document.querySelector('.swap')

let voice_input = document.querySelector('.voice_input')
let voice_output = document.querySelector('.voice_output')

function translateText(){

const url = 'https://google-translate113.p.rapidapi.com/api/v1/translator/text'

const options = {
method:'POST',
headers:{
'x-rapidapi-key':'b393414197msh066fe0b49e3d230p1bcbd4jsn33024f27f83a',
'x-rapidapi-host':'google-translate113.p.rapidapi.com',
'Content-Type':'application/json'
},
body:JSON.stringify({
from:from_lang.value,
to:to_lang.value,
text:input.value
})
}

fetch(url,options)
.then(res=>res.json())
.then(data=>{
result.textContent = data.trans
})

}

translate.addEventListener('click',translateText)

/* LIVE TRANSLATE */

input.addEventListener('input',()=>{

if(input.value.length > 2){
translateText()
}

})

/* SWAP LANGUAGE */

swap.addEventListener('click',()=>{

let temp = from_lang.value

from_lang.value = to_lang.value
to_lang.value = temp

})

/* SPEECH INPUT */

const SpeechRecognition =
window.SpeechRecognition || window.webkitSpeechRecognition

const recognition = new SpeechRecognition()

recognition.lang = "auto"

voice_input.addEventListener('click',()=>{
recognition.start()
})

recognition.onresult = (event)=>{

let speech = event.results[0][0].transcript

input.value = speech

translateText()

}

/* VOICE OUTPUT */

voice_output.addEventListener('click',()=>{

let speech = new SpeechSynthesisUtterance(result.textContent)

speech.lang = to_lang.value

speech.rate = 1
speech.pitch = 1

speechSynthesis.speak(speech)

})


let deferredPrompt;
const installBtn = document.getElementById("installBtn");

window.addEventListener("beforeinstallprompt", (e) => {
e.preventDefault();
deferredPrompt = e;
installBtn.style.display = "block";
});

installBtn.addEventListener("click", async () => {
installBtn.style.display = "none";
deferredPrompt.prompt();
const { outcome } = await deferredPrompt.userChoice;
if (outcome === "accepted") {
console.log("App installed");
}
deferredPrompt = null;
});