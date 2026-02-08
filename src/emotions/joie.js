let walkTimer=null
let moveTimer=null
let typeTimer=null

function stopTimers(){
if(walkTimer)clearInterval(walkTimer)
if(moveTimer)clearInterval(moveTimer)
if(typeTimer)clearInterval(typeTimer)
walkTimer=null
moveTimer=null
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

export function demarrerJoie(api){
stopTimers()

const section=document.querySelector("#joie")
const chaperon=document.querySelector("#chaperonJoie")
const sprite=document.querySelector("#spriteChaperonJoie")
const story=document.querySelector("#storyJoie")
const btn=document.querySelector("#btnSuiteJoie")
const bg=document.querySelector("#joieBg")

if(api&&api.stopTousLesSons)api.stopTousLesSons()
if(api&&api.jouerSon)api.jouerSon(api.sons?.sonJoie,true)

if(bg)bg.style.left="0%"
if(btn)btn.classList.remove("is-visible")
if(story){
story.classList.remove("is-visible")
story.textContent=""
}

let x=12
let frame=0
let storyShown=false
let btnShown=false
let bgPos=0

walkTimer=setInterval(()=>{
frame=1-frame
if(sprite)sprite.src="/img/chaperon"+(frame?"2":"1")+".png"
},100)

moveTimer=setInterval(()=>{
x+=0.5
const clamped=Math.min(x,100)
if(chaperon)chaperon.style.left=`${clamped}%`

bgPos-=0.5
if(bg)bg.style.left=`${bgPos}%`
if(bgPos<=-200)bgPos=0

if(!storyShown&&clamped>=30){
storyShown=true
if(story)story.classList.add("is-visible")
typeText(story,"Grand-mère dois sûrement avoir très faim, il faut que je me dépêche.",20)
}

if(clamped>=100&&!btnShown){
btnShown=true
if(btn)btn.classList.add("is-visible")
}
},50)
}

export function arreterJoie(){
stopTimers()
}
