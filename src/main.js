import "./style.css"
import { demarrerJoie, arreterJoie } from "./emotions/joie.js"
import { demarrerPeur, arreterPeur } from "./emotions/peur.js"
import { demarrerTristesse, arreterTristesse } from "./emotions/tristesse.js"

const wipe=document.querySelector("#wipe")
const menu=document.querySelector("#menu")
const joie=document.querySelector("#joie")
const peur=document.querySelector("#peur")
const tristesse=document.querySelector("#tristesse")

const startBtn=document.querySelector('[data-action="start"]')
const btnSuiteJoie=document.querySelector("#btnSuiteJoie")
const btnSuitePeur=document.querySelector("#btnSuitePeur")

const confirmModal=document.querySelector("#confirmModal")
const modalYes=document.querySelector("#modalYes")
const modalExit=document.querySelector("#modalExit")

const gameOverModal=document.querySelector("#gameOverModal")
const gameOverExit=document.querySelector("#gameOverExit")

const sonJoie=document.querySelector("#sonJoie")
const sonPeur=document.querySelector("#sonPeur")
const sonPluie=document.querySelector("#sonPluie")
const sonLoup=document.querySelector("#sonLoup")
const sonGameOver=document.querySelector("#sonGameOver")
const sonClick=document.querySelector("#sonClick")
const sonCris=document.querySelector("#sonCris")

let emotionEnCours="menu"

function jouerSon(audio,loop=false){
if(!audio)return
audio.currentTime=0
audio.loop=loop
audio.play().catch(()=>{})
}

function stopSon(audio){
if(!audio)return
audio.pause()
audio.currentTime=0
}

function stopTousLesSons(){
stopSon(sonJoie)
stopSon(sonPeur)
stopSon(sonPluie)
stopSon(sonLoup)
stopSon(sonGameOver)
stopSon(sonCris)
}

function fadeOutSon(audio,duration=800){
if(!audio)return
const step=duration/20
const t=setInterval(()=>{
if(audio.volume>0.06){
audio.volume-=0.05
}else{
clearInterval(t)
audio.pause()
audio.currentTime=0
audio.volume=1
}
},step)
}

const api={
jouerSon,
stopTousLesSons,
ouvrirGameOver,
sons:{
sonJoie,
sonPeur,
sonPluie,
sonLoup,
sonGameOver,
sonClick,
sonCris
}
}

function stopEmotionActuelle(){
if(emotionEnCours==="joie")arreterJoie()
if(emotionEnCours==="peur")arreterPeur()
if(emotionEnCours==="tristesse")arreterTristesse()
}

function demarrerEmotion(id){
if(id==="joie")demarrerJoie(api)
if(id==="peur")demarrerPeur(api)
if(id==="tristesse")demarrerTristesse(api)
emotionEnCours=id
}

function goTo(section){
if(!section)return
jouerSon(sonClick,false)

if(section.id==="menu"){
fadeOutSon(sonJoie)
fadeOutSon(sonPeur)
fadeOutSon(sonPluie)
}else if(section.id==="joie"){
fadeOutSon(sonPeur)
fadeOutSon(sonPluie)
}else if(section.id==="peur"){
fadeOutSon(sonJoie)
}

wipe.classList.add("is-on")
setTimeout(()=>{section.scrollIntoView({behavior:"auto",inline:"start"})},240)
setTimeout(()=>{wipe.classList.remove("is-on")},520)
}

function allerEtDemarrer(sectionId){
const target=document.querySelector("#"+sectionId)
stopEmotionActuelle()
goTo(target)
setTimeout(()=>{demarrerEmotion(sectionId)},280)
}

function ouvrirModal(){
if(!confirmModal)return
jouerSon(sonClick,false)
confirmModal.classList.add("is-visible")
}

function fermerModal(){
if(!confirmModal)return
jouerSon(sonClick,false)
confirmModal.classList.remove("is-visible")
}

function ouvrirGameOver(){
if(!gameOverModal)return
stopTousLesSons()
setTimeout(()=>{jouerSon(sonGameOver,false)},250)
gameOverModal.classList.add("is-visible")
}

function fermerGameOver(){
if(!gameOverModal)return
jouerSon(sonClick,false)
gameOverModal.classList.remove("is-visible")
}

function spawnPapillons(){
document.querySelectorAll(".papillons").forEach(layer=>{
if(layer.dataset.done==="1")return
layer.dataset.done="1"
for(let i=0;i<20;i++){
const b=document.createElement("span")
b.className="papillon"
b.style.left=`${Math.random()*100}%`
b.style.top=`${Math.random()*60}%`
b.style.animationDelay=`${Math.random()*2}s`
layer.appendChild(b)
}
})
}

spawnPapillons()

if(startBtn){
startBtn.addEventListener("click",()=>{
allerEtDemarrer("joie")
})
}

if(btnSuiteJoie){
btnSuiteJoie.addEventListener("click",()=>{
allerEtDemarrer("peur")
})
}

if(btnSuitePeur){
btnSuitePeur.addEventListener("click",()=>{
ouvrirModal()
})
}

if(modalYes){
modalYes.addEventListener("click",()=>{
fermerModal()
goTo(tristesse)
setTimeout(()=>{
stopEmotionActuelle()
demarrerEmotion("tristesse")
},800)
})
}

if(modalExit){
modalExit.addEventListener("click",()=>{
fermerModal()
stopEmotionActuelle()
goTo(menu)
emotionEnCours="menu"
})
}

if(confirmModal){
confirmModal.addEventListener("click",(e)=>{
if(e.target===confirmModal)fermerModal()
})
}

if(gameOverExit){
gameOverExit.addEventListener("click",()=>{
fermerGameOver()
stopEmotionActuelle()
goTo(menu)
emotionEnCours="menu"
})
}

if(gameOverModal){
gameOverModal.addEventListener("click",(e)=>{
if(e.target===gameOverModal){
fermerGameOver()
stopEmotionActuelle()
goTo(menu)
emotionEnCours="menu"
}
})
}

document.addEventListener("DOMContentLoaded",()=>{
if(sonJoie)sonJoie.volume=0.7
if(sonPeur)sonPeur.volume=0.6
if(sonPluie)sonPluie.volume=0.4
if(sonLoup)sonLoup.volume=0.8
if(sonGameOver)sonGameOver.volume=0.7
if(sonClick)sonClick.volume=0.5
if(sonCris)sonCris.volume=0.8
})
