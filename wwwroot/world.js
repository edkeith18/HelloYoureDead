import {prop} from "./props.js"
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
 const ground=surface(height.length,1100,g=>{
  for(let x=0;x<height.length;x++){
   if(x>1700&&x<2060||x>2260&&x<2460)continue; const y=height[x]+360,u=x%960
   let sx=60+(Math.floor(x/960)%2===0?u:960-u)
   g.drawImage(bank,sx,0,1,78,x,y-56,1,78)
   g.drawImage(bank,sx,78,1,96,x,y+22,1,160)
   g.fillStyle=x<2940?"#251c2a":"#123034";g.fillRect(x,y+182,1,900)
   g.drawImage(bank,sx,105,1,69,x,y+176,1,300)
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
 function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function line(x,y,u,v,w,color){
  c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
 }
 function leaf(x,y,a,w,col){
  c.save();c.translate(round(x),round(y));c.rotate(a)
  for(let i=0;i<w;i+=3){
   let h=round(Math.sin(Math.PI*i/w)*w*.16)
   box(i,-h,3,h+1,col);box(i,0,3,h,'#136544')
  }
  box(0,-1,w,2,'#b3da52');c.restore()
 }
 function rock(x,y,w,col='#615669'){
  for(let i=0;i<w;i+=2){
   const h=round(Math.sqrt(i*(w-i)))
   box(x+i,y-h,2,h+2,col);box(x+i,y-h,2,3,'#b5a08a')
  }
 }
 function flower(x,y){
  for(let j=0;j<6;j++)box(round(x+5*Math.sin(j)),round(y+5*Math.cos(j)),6,6,'#f72547')
  box(x+1,y+1,5,5,'#ffea64')
 }
 function timber(x,y,w,a=0){
  c.save();c.translate(x,y);c.rotate(a)
  c.drawImage(bank,0,213,580,136,0,-4,w,44);c.restore()
 }
 function frond(x,y,h,t){
  for(let i=0;i<h;i+=4){
   let u=round(x+Math.sin(i/h*2+t)*i*.34)
   box(u-4,y-i,9,6,'#226638');box(u,y-i,4,6,'#aed545')
   if(i%20===0)for(let side of [-1,1])leaf(u,y-i,side<0?3.7:-.55,24+round(76*Math.sin(i/h*Math.PI)),i%40?'#58bd37':'#87d933')
  }
 }
 return function draw(s,cam,cy){
  const [t,active,solo,lift,free,len,zeke,,,brace,,stage,scans,,props,,,raised]=s
  const time=t/60
  box(0,0,640,360,'#123b38')
  for(const [speed,img] of [...layers,[.5,forest]]){
   const off=round(cam*speed),w=img.width
   for(let i=Math.floor(off/w);i*w<off+640;i++){
    c.save();c.translate(i*w-off+(i%2?w:0),speed===.5?24+round(3*Math.sin(time)):35)
    c.scale(i%2?-1:1,1);c.drawImage(img,0,0);c.restore()
   }
  }
  c.save();c.globalAlpha=Math.min(.29,Math.max(0,(cam-2400)/1400))
  box(0,40,640,320,'#00dda4');c.restore()
  for(let i=0;i<8;i++){
   let x=(300+i*137-round(cam*.5)%137)+round(Math.sin(time*.5+i)*3)-300
   line(x,40,x-126,290,18,'#fffab513')
  }
  c.save();c.translate(-cam,-cy)
  for(let i=Math.floor(cam/180);i*180<cam+650;i++){
   let x=i*180
   if(x>=1700&&x<=2460)continue
   if(x>=3000&&x<3700)frond(x,height[x],210+i%3*24,i+.03*Math.sin(time))
   fern(x-40,height[x]-70,190)
  }
  c.drawImage(ground,0,-360)
  if(cam<860){
   for(let j=0;j<7;j++)for(let i=0;i<(stage?12:146);i+=3){
    let x=800+j*9+round(13*Math.sin(i/16+j))
    box(x,296-i,6,5,'#19451f');box(x,296-i,2,4,'#a2ba28')
    if(i%39===0&&!stage){leaf(x,296-i,j%2?3.8:-.6,37,'#569831');flower(x,296-i)}
   }
  }
  for(let j=0;j<3;j++){
   let x=1250+j*150
   rock(x-34,296,68,'#884d32')
   if(scans>>j&1){
    box(x-12,244,24,23,'#122332');box(x-9,247,18,16,s[19]===j?'#24e3c8':'#99785a')
    if(s[19]===j){
     box(x-2,254,3,9,'#073a38');leaf(x,256,-.7,10,'#7af446');leaf(x,256,3.9,10,'#7af446')
     box(x-1,267,2,18,'#abddc0')
     continue
    }
    line(x-5,251,x+5,260,2,'#183045');line(x-5,260,x+5,251,2,'#183045')
   }
  }
  if(cam>950&&cam<2510){
   box(1700,536,361,260,'#302135');fern(1760,465,190);fern(1900,475,160)
   box(1700,536,361,7,'#9aca3d')
   for(let x=1695;x<2060;x+=20){box(x,296,19,13,'#663c2d');box(x,296,19,4,'#d8984d')}
   for(let x of [1700,2060]){
    for(let i of [-13,10])box(x+i,278,5,258,'#bd723d')
    for(let i=286;i<536;i+=15)box(x-13,i,28,4,'#ffda85')
   }
   if(!(props&1))prop(c,1,1880,514,1.4)
   for(let x of [2260,2460]){
    box(x-7,240,14,75,'#613329');box(x-5,240,5,75,'#d29649')
    for(let i=0;i<4;i++)box(x-9,248+i*4,18,3,'#ffe59d')
    for(let i=0;i<4;i++)box(x+(x===2260?1:-1)*i*6-7,296+i*i*4,15,9,'#996443')
   }
   if(stage>=3)for(let y of [255,296]){box(2260,y,200,6,'#633923');box(2260,y,200,3,'#ffe38c')}
  }
  if(cam>1980&&cam<3000){
   vine(free?2934:2940,135,free?160:136,!free)
   timber(2754,256-lift,162,lift*.005)
  }
  if(cam>2700&&cam<4200){
   for(let i=0;i<36;i++){
    let x=3450+i*10
    box(x,110+round(Math.sin(i+time*4)*2),10,26,'#098b98')
    for(let j=0;j<5;j++)box(x,114+j*4,10,3,(i+j*5+Math.floor(time*4))%7<3?'#13beba':'#20a9a9')
    box(x,111+round(Math.sin(i+time*4)*2),7,2,'#aefff2')
   }
   fern(3380,99,98)
   for(let j=0;j<4;j++)rock(3660+j*17,136-(stage>=5?0:j%2*14),stage>=5?20:52)
   for(let i=0;i<450;i+=4){
    let y=126+round(Math.sin(i*.04)*5)
    box(3690+i,y,5,9,stage>=5?'#0adacb':'#895431')
    if(stage>=5&&(i+round(time*40))%31<5)box(3690+i,y,5,2,'#dcffff')
   }
   const bloom=stage>=5
   box(4129,-64,11,200,'#53791c')
   for(let i=0;i<7;i++){
    let y=116-i*29
    leaf(4134,y,i%2?Math.PI-(bloom?.09:1.1):bloom?-.09:1.1,76,bloom?'#8eec37':'#aa843c')
    if(bloom)flower(4110,y)
   }
   if(!bloom)rock(4050,136,52,'#a62d68')
  }
  if(cam>3550&&cam<4700){
   timber(4290,-304,346)
   for(let x of [4300,4620]){vine(x,-304,240,false);fern(x-80,-364,164)}
   if(!(props&2))prop(c,2,4460,-333,1.4)
  }
  if(cam>4090){
   rock(4980,-64,100)
   timber(4900,-64,raised?305:280,raised?-.405:0)
   if(stage>=6)vine(5174,-184,120,false)
   else vine(5180,-184,32,false)
  }
  for(let i=0;i<42;i++){
   let x=round(Math.floor(cam/40)*40+(i-1)*18+11*Math.sin(time+i)),y=round(171+112*Math.sin(i*23+time*.22))+cy
   if(Math.sin(time*2+i)>.3)box(x,y,2,2,'#ffffae')
  }
  for(const i of [1-active,active])actor(c,i?zeke:len,i,t,lift,!i&&brace,i===active)
  c.restore()
  for(let i=0;i<5;i++)fern(i*177-100-round(cam*1.2)%177,314+i%3*10+round(Math.sin(time+i)),180+i%3*29)
 }
}
