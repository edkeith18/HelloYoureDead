import {jungle} from './world.js'
import {hud} from './hud.js'
import * as audio from './audio.js'
const canvas=document.querySelector('canvas'), c=canvas.getContext('2d',{alpha:false})
c.imageSmoothingEnabled=false
function resize(){
 const ratio=Math.min(innerWidth/640,innerHeight/360)
 canvas.style.width=640*(ratio>=1?Math.floor(ratio):ratio)+'px'
}
onresize=resize;resize()
const ready=new Promise(resolve=>window.jungleReady=resolve)
const [,buildUtc]=await Promise.all([Blazor.start(),ready])
const buildLabel='Build date: '+buildUtc
const call=(name,...args)=>DotNet.invokeMethod('Jungle',name,...args)
const paint=await jungle(c,call('Terrain'))
let keys=new Set(),tab=null,paused=false,debug=false,cy=0,idle=true,cam=0,last=performance.now(),debt=0,mean=16.67,s
function advance(n,cmd=''){
 const axis=(a,b)=>Number(keys.has(a))-Number(keys.has(b))
 let next=call('Frame',n,axis('ArrowRight','ArrowLeft'),axis('ArrowUp','ArrowDown'),cmd)
 audio.listen(next,s);s=next
}
advance(0)
function clear(){keys.clear();tab=null}
function pause(){
 clear();paused=!paused;audio.play('button')
 if(paused)canvas.blur();else canvas.focus()
}
function fullscreen(){
 if(document.fullscreenElement)document.exitFullscreen()
 else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen()
 else document.documentElement.webkitRequestFullscreen?.()
}
function hold(now){
 if(tab!==null&&now-tab>=500){tab=null;advance(0,'mode')}
}
canvas.focus()
canvas.onclick=e=>{
 audio.enable();canvas.focus();idle=false
 const r=canvas.getBoundingClientRect(),x=(e.clientX-r.x)*640/r.width
 if(!paused&&x>=440&&x<=470&&(e.clientY-r.y)*360/r.height<40)advance(0,"mode")
 else if((e.clientY-r.y)*360/r.height<40&&x>574){
  if(x<605)audio.mute();else fullscreen()
 }else if(paused)pause()
}
onblur=clear
onkeydown=e=>{
 let k=e.code
 if(e.metaKey||e.altKey||e.ctrlKey)return
 if(paused&&k!=='Escape'&&k!=='KeyR')return
 if(!paused&&document.activeElement!==canvas)return
 if(!['Tab','Space','ArrowRight','ArrowLeft','ArrowUp','ArrowDown','KeyE','KeyR','Escape','F11','F3','KeyM'].includes(k))return
 e.preventDefault()
 if(e.repeat||keys.has(k))return
 idle=false;keys.add(k);audio.enable()
 if(k==='Tab')tab=performance.now()
 if(k==='Escape')pause()
 if(k==='KeyR'){clear();cy=cam=debt=0;paused=debug=false;canvas.focus();advance(0,'reset')}
 if(k==='F3')debug=!debug
 if(k==='F11')fullscreen()
 if(k==='KeyM')audio.mute()
 if(k==='KeyE'||k==='Space')advance(0,k==='KeyE'?'use':'jump')
}
onkeyup=e=>{
 keys.delete(e.code)
 if(e.code==='Tab'&&tab!==null){
  e.preventDefault();hold(performance.now())
  if(tab!==null)advance(0,'swap')
  tab=null
 }
}
function frame(now){
 const dt=Math.max(0,now-last);last=now;mean+=.05*(dt-mean)
 if(!paused&&!idle){
  hold(now)
  debt+=Math.min(dt,250)*.06
  let n=Math.floor(debt);debt-=n
  if(n)advance(n)
  const [x,y,face]=s[5+s[1]],goal=Math.max(0,Math.min(5000,x-320+face*76))
  cy+=(y-282-cy)*(1-Math.exp(-dt*.009))
  cam+=(goal-cam)*(1-Math.exp(-dt*.007))
 }
 paint(s,Math.round(cam),Math.round(cy))
 hud(c,s,{paused,idle,now,muted:audio.muted,progress:tab===null?0:(now-tab)/500,stats:debug&&Math.round(1000/mean)+' FPS   '+mean.toFixed(1)+' ms'})
 // Temporary development overlay. Draw after the HUD, below the hint strip.
 c.save()
 c.font='10px monospace'
 c.textAlign='right'
 c.textBaseline='alphabetic'
 const w=Math.ceil(c.measureText(buildLabel).width)
 c.fillStyle='rgba(4,10,16,0.78)'
 c.fillRect(canvas.width-w-10,canvas.height-13,w+8,12)
 c.fillStyle='#e5edf1'
 c.fillText(buildLabel,canvas.width-6,canvas.height-4)
 c.restore()
 requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
