let walkTimer=null
let moveTimer=null
let loupTimer=null
let typeTimer=null

function stopTimers(){
if(walkTimer)clearInterval(walkTimer)
if(moveTimer)clearInterval(moveTimer)
if(loupTimer)clearInterval(loupTimer)
if(typeTimer)clearInterval(typeTimer)
walkTimer=null
moveTimer=null
loupTimer=null
typeTimer=null
}

function typeText(el,text,speed){
if(!el)return
el.textContent=""
let i=0
typeTimer=setInterval(()=>{
el.textContent+=text[i]||""
i+=1
if(i>=text.length){
clearInterval(typeTimer)
typeTimer=null
}
},speed)
}

function startRainFor(container,amount=120){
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

export function demarrerPeur(api){
stopTimers()

const section=document.querySelector("#peur")
const chaperon=document.querySelector("#chaperonPeur")
const spriteChaperon=document.querySelector("#spriteChaperonPeur")
const story=document.querySelector("#storyPeur")
const btn=document.querySelector("#btnSuitePeur")

const bg=document.querySelector("#peurBg")
const pluie=document.querySelector("#pluiePeur")

const loup=document.querySelector("#loupPeur")
const spriteLoup=document.querySelector("#spriteLoupPeur")

if(api&&api.stopTousLesSons)api.stopTousLesSons()
if(api&&api.jouerSon){
api.jouerSon(api.sons?.sonPeur,true)
setTimeout(()=>api.jouerSon(api.sons?.sonPluie,true),500)
}

startRainFor(pluie,140)

if(bg)bg.style.left="0%"
if(btn)btn.classList.remove("is-visible")
if(story){
story.classList.remove("is-visible")
story.textContent=""
}
if(loup)loup.classList.remove("is-visible")

let x=12
let frame=0
let storyShown=false
let loupShown=false
let btnShown=false
let bgPos=0

walkTimer=setInterval(()=>{
frame=1-frame
if(spriteChaperon)spriteChaperon.src="/img/chaperon"+(frame?"2":"1")+".png"
},100)

moveTimer=setInterval(()=>{
x+=0.45
const clamped=Math.min(x,100)
if(chaperon)chaperon.style.left=`${clamped}%`

bgPos-=0.35
if(bg)bg.style.left=`${bgPos}%`
if(bgPos<=-200)bgPos=0

if(!storyShown&&clamped>=15){
storyShown=true
if(story)story.classList.add("is-visible")
typeText(story,"La forêt est devenue silencieuse... je dois avancer, mais j'ai peur.",22)
}

if(!loupShown&&clamped>=50){
loupShown=true
if(loup)loup.classList.add("is-visible")

setTimeout(()=>{
if(api&&api.jouerSon)api.jouerSon(api.sons?.sonLoup,false)
},300)

let wx=18
if(loup)loup.style.left=`${wx}%`
let wf=0

loupTimer=setInterval(()=>{
wf=1-wf
if(spriteLoup)spriteLoup.src="/img/loup"+(wf?"2":"1")+".png"
if(wx<32){
wx+=0.25
if(loup)loup.style.left=`${wx}%`
}
},120)
}

if(clamped>=100&&!btnShown){
btnShown=true
if(btn)btn.classList.add("is-visible")
}
},60)
}

export function arreterPeur(){
stopTimers()
}
