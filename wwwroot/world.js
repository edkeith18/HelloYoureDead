import {actor} from './actors.js'
const round=Math.round
function surface(w,h,paint){
 const el=document.createElement('canvas');el.width=w;el.height=h
 paint(el.getContext('2d'))
 return el
}
async function load(name,w,h){
 const img=new Image()
 img.src=name+'.png'
 await img.decode()
 return surface(w,h,c=>c.drawImage(img,0,0,w,h))
}
export async function jungle(c,height){
 const [vista,forest,bank]=await Promise.all([load('vista',1000,318),load('forest',800,300),load('bank',1086,362)])
 const layers=[[.05,0],[.1,48],[.25,101]].map(([speed,y])=>[speed,surface(1000,318,g=>{
  g.drawImage(vista,0,0)
  if(y){
   g.globalCompositeOperation='destination-in'
   const fade=g.createLinearGradient(0,y-25,0,y+20)
   fade.addColorStop(0,'transparent');fade.addColorStop(1,'black')
   g.fillStyle=fade;g.fillRect(0,0,1000,318)
  }
 })])
 const ground=surface(1921,360,g=>{
  for(let x=0;x<height.length;x++){
   const y=height[x],u=x%960
   let sx=60+(x<960?u:960-u)
   g.drawImage(bank,sx,0,1,78,x,y-56,1,78)
   g.drawImage(bank,sx,78,1,96,x,y+22,1,Math.max(96,338-y))
  }
 })
 function fern(x,y,w){c.drawImage(bank,620,184,460,175,x,y,w,round(w*.38))}
 function vine(x,y,n,bent){
  for(let i=0;i<n;i++){
   const dx=x+round(Math.sin(i*.16)*1.5)-(bent?round(90*(i/n)**2):0)
   c.fillStyle='#212325';c.fillRect(dx-4,y+i,9,2)
   c.fillStyle='#828e1d';c.fillRect(dx-3,y+i,6,1)
   c.fillStyle='#fff26a';c.fillRect(dx-3+i%5,y+i,2,1)
   if(i%17===0){
    c.fillStyle='#41671c';c.fillRect(dx-7,y+i,14,4)
    c.fillStyle='#d9fb38';c.fillRect(dx-6,y+i,11,2)
   }
  }
 }
 return function draw(s,cam){
  const [t,active,solo,lift,free,len,zeke,, ,brace]=s
  let time=Math.floor(t/6)/10
  c.fillStyle='#123b38';c.fillRect(0,0,640,360)
  for(const [speed,img] of layers)c.drawImage(img,-round(cam*speed),35)
  c.drawImage(forest,-round(cam*.5),18)
  c.save();c.translate(1600-round(cam*.5),18);c.scale(-1,1);c.drawImage(forest,0,0);c.restore()
  for(let i=0;i<6;i++){
   let x=300+i*13-round(cam*.5)+round(Math.sin(time*.5+i)*3)
   c.fillStyle='#fffab511';c.beginPath();c.moveTo(x,40);c.lineTo(x+i*3,40);c.lineTo(x-99,277);c.lineTo(x-120,277);c.fill()
  }
  c.save();c.translate(-cam,0)
  for(const [x,y,w] of [[-40,227,190],[352,252,115],[570,205,212],[865,159,234],[1020,193,200],[1120,216,218],[1260,240,146],[1650,101,224]])fern(x,y,w)
  c.drawImage(ground,0,0)
  vine(775,222,74,false);vine(free?1614:1600,168,125,!free)
  c.save();c.translate(1595,296);c.rotate(lift*.013)
  c.drawImage(bank,0,213,580,136,-180,-40,183,43);c.restore()
  for(let i=0;i<90;i++){
   let x=round(i*23+11*Math.sin(time+i)),y=round(161+98*Math.sin(i*23+time*.22))
   if(Math.sin(time*2+i)>.3){c.fillStyle='#fff88466';c.fillRect(x-1,y-1,3,3);c.fillStyle='#ffffac';c.fillRect(x,y,1,1)}
  }
  for(const i of [1-active,active])actor(c,i?zeke:len,i,t,lift,!i&&brace,i===active)
  c.restore()
  for(let i=0;i<14;i++)fern(i*177-85-round(cam*1.2),314+i%3*10+round(Math.sin(time+i)),180+i%3*29)
 }
}
