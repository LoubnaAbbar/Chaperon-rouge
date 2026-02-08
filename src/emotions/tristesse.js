let walkTimer=null
let moveTimer=null
let loupTimer=null
let texteTimer=null

function stopTimers(){
if(walkTimer)clearInterval(walkTimer)
if(moveTimer)clearInterval(moveTimer)
if(loupTimer)clearInterval(loupTimer)
if(texteTimer)clearInterval(texteTimer)
walkTimer=null
moveTimer=null
loupTimer=null
texteTimer=null
}

function startRainFor(container,amount=160){
if(!container)return
container.innerHTML=""
for(let i=0;i<amount;i++){
const drop=document.createElement("span")
drop.style.left=Math.random()*100+"%"
drop.style.animationDuration=0.8+Math.random()*0.6+"s"
drop.style.animationDelay=Math.random()*2+"s"
container.appendChild(drop)
}
}

function typeText(el,text,speed){
if(!el)return
el.textContent=""
let i=0
texteTimer=setInterval(()=>{
el.textContent+=text[i]||""
i+=1
if(i>=text.length){
clearInterval(texteTimer)
texteTimer=null
}
},speed)
}

export function demarrerTristesse(api){
stopTimers()

const bg=document.querySelector("#tristesseBg")
const pluie=document.querySelector("#pluieTristesse")

const chaperon=document.querySelector("#chaperonTristesse")
const spriteChaperon=document.querySelector("#spriteChaperonTristesse")

const loup=document.querySelector("#loupTristesse")
const spriteLoup=document.querySelector("#spriteLoupTristesse")

const chaperonMort=document.querySelector("#chaperonMort")
const loupSang=document.querySelector("#loupSang")

const story=document.querySelector("#storyTristesse")

if(api&&api.stopTousLesSons)api.stopTousLesSons()
if(api&&api.jouerSon){
api.jouerSon(api.sons?.sonPeur,true)
setTimeout(()=>api.jouerSon(api.sons?.sonPluie,true),300)
}

startRainFor(pluie,160)

if(bg)bg.style.left="0%"

if(story){
story.classList.remove("is-visible")
story.textContent=""
}

if(chaperon){
chaperon.style.opacity="1"
chaperon.style.bottom="18vh"
chaperon.style.left="12%"
}

if(chaperonMort){
chaperonMort.classList.remove("is-visible")
chaperonMort.style.bottom="10vh"
}

if(loupSang){
loupSang.classList.remove("is-visible")
loupSang.style.bottom="15vh"
loupSang.style.left="50%"
}

if(loup){
loup.classList.add("is-visible")
loup.style.bottom="12vh"
loup.style.left="-12%"
}

let heroX=12
let loupX=-12
let bgPos=0

if(chaperon)chaperon.style.left=`${heroX}%`
if(loup)loup.style.left=`${loupX}%`

let hf=0
walkTimer=setInterval(()=>{
hf=1-hf
if(spriteChaperon)spriteChaperon.src="/img/chaperon"+(hf?"2":"1")+".png"
},140)

let wf=0
loupTimer=setInterval(()=>{
wf=1-wf
if(spriteLoup)spriteLoup.src="/img/loup"+(wf?"2":"1")+".png"
},70)

let loupSpeed=0.22
let texteFait=false

moveTimer=setInterval(()=>{
heroX+=0.26
loupSpeed=Math.min(loupSpeed+0.003,0.45)
loupX+=loupSpeed

bgPos-=0.28
if(bg)bg.style.left=`${bgPos}%`
if(bgPos<=-200)bgPos=0

const heroPos=Math.min(heroX,100)
const loupPos=Math.min(loupX,100)

if(chaperon)chaperon.style.left=`${heroPos}%`
if(loup)loup.style.left=`${loupPos}%`

if(!texteFait&&loupPos>=10){
texteFait=true
if(story){
story.classList.add("is-visible")
typeText(story,"Oh non... un loup !",26)
}
}

if(loupPos>=heroPos-2){
stopTimers()

if(api&&api.jouerSon)api.jouerSon(api.sons?.sonLoup,false)
setTimeout(()=>{
if(api&&api.jouerSon)api.jouerSon(api.sons?.sonCris,false)
},200)

if(chaperon)chaperon.style.opacity="0"
if(loup)loup.classList.remove("is-visible")

if(loupSang){
const sangPos=Math.max(loupPos+5,0)
loupSang.style.left=`${sangPos}%`
loupSang.classList.add("is-visible")
}

if(chaperonMort){
chaperonMort.style.left=`${heroPos}%`
chaperonMort.classList.add("is-visible")
}

setTimeout(()=>{
if(api&&api.ouvrirGameOver)api.ouvrirGameOver()
},1500)
}
},60)
}

export function arreterTristesse(){
stopTimers()
}
