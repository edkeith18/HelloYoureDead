import {prop,bag} from './props.js'
export function hud(c,s,{paused,idle,now,progress,muted,stats}){
 const [ticks,index,solo,,,,,hint]=s
 const cyan='#59fff2',amber='#ffb540',silver='#d9e2e2'
 function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
 function text(str,x,y,size,col,center=false){
  c.font='bold '+size+'px monospace';c.textAlign=center?'center':'left';c.fillStyle=col;c.fillText(str,x,y)
 }
 function digits(str,x,y,k,col){
  for(let d of str){
   if(d===':'){for(let dy of [3,8])rect(x,y+dy*k,k,k,col);x+=3*k;continue}
   let mask=[119,36,93,109,46,107,123,37,127,111][+d]
   for(let [i,[a,b,w,h]] of [[1,0,5,1],[0,1,1,4],[6,1,1,4],[1,5,5,1],[0,6,1,4],[6,6,1,4],[1,10,5,1]].entries())
    rect(x+a*k,y+b*k,w*k,h*k,mask>>i&1?col:'#153032')
   x+=9*k
  }
 }
 rect(0,0,640,40,'#080e14');rect(0,1,640,1,'#b4b9bb');rect(0,3,640,16,'#19212a')
 rect(0,37,640,1,'#657077')
 for(let x of [86,226,324,436,567]){rect(x,5,1,29,'#020509');rect(x+1,5,1,29,'#343d44')}
 for(let y of [5,30])for(let j=0;j<5;j++)for(let x=7;x<79;x++)
  if((x+j)%10<5)rect(x,y+j,1,1,'#ffcb16')
 c.font='900 16px Arial';c.textAlign='center';c.fillStyle='#ffcb16';c.fillText('HAMMER',43,26,72)
 c.shadowBlur=4;c.shadowColor='#00fdff80';digits(String(s[13]).padStart(7,'0'),96,9,2,'#56eaff')
 c.shadowColor='#ff880088'
 for(let x of [233,265,297])for(let [y,row] of ['0110110','1111111','1111111','0111110','0011100','0001000'].entries())
  for(let i=0;i<7;i++)if(row[i]==='1')rect(x+i*3,11+y*3,3,3,amber)
 c.shadowColor='#00ffbc77'
 if(!paused&&!idle){for(let i=0;i<10;i++)rect(333+i,12+i*.7|0,1,16-Math.floor(i*1.5),cyan)}
 else {rect(338,13,3,14,cyan);rect(345,13,3,14,cyan)}
 let seconds=Math.floor(ticks/60),pad=n=>('0'+n).slice(-2)
 if(!paused&&!idle||now%1000<500)digits(paused||idle?'12:00':pad(Math.floor(seconds/60))+':'+pad(seconds%60),351,9,2,'#52ffd1')
 c.shadowBlur=0
 rect(445,4,20,32,silver);rect(446,5,18,30,'#56606a');rect(449,6,12,28,'#04060a')
 let y=solo?28:12
 for(let [r,col] of [[7,'#14171b'],[6,silver],[progress?5:4,'#252933']]){
  c.beginPath();c.arc(455,y,r,0,Math.PI*2);c.fillStyle=col;c.fill()
 }
 text(solo?'FOLLOW OFF':'FOLLOW ON',515,25,15,solo?amber:'#70ff44',true)
 for(let x of [578,608]){rect(x,9,23,22,'#46525a');rect(x+1,10,21,20,'#111820')}
 for(let i=0;i<5;i++)rect(583+i,18-i,2,4+2*i,silver)
 text(muted?'x':')',591,24,13,muted?amber:cyan)
 for(let x of [613,626])for(let y of [14,25]){
  rect(x,y,x===613?5:-5,1,silver);rect(x,y,1,y===14?5:-4,silver)
 }
 function caption(str,y){
  let w=str.length*8+24
  rect(320-w/2,y-16,w,23,'#06121bea');rect(320-w/2,y-16,2,23,amber)
  text(str,320,y,13,'#fff6ce',true)
 }
 const n=(s[14]&1)+(s[14]>>1)
 bag(c,n);c.shadowColor='black';c.shadowBlur=3
 text(pad(n)+'/05 Props',40,94,11,'white',true);c.shadowBlur=0
 if(s[10]){
  rect(0,40,640,320,'#05151dee')
  for(let i=43;i<360;i+=4)rect(0,i,640,1,'#57f6bf12')
  text("HELLO, YOU'RE DEAD!",320,113,32,amber,true)
  text('END OF DEMO',320,162,42,cyan,true)
  text('TIME  '+pad(Math.floor(seconds/60))+':'+pad(seconds%60)+'    SCORE  '+String(s[13]).padStart(7,'0')+'    PROPS  '+n+'/5',320,213,17,silver,true)
  caption('R   Restart expedition',282)
  return
 }
 if(s[15]){
  let id=s[16],u=1-s[15]/150,k=Math.max(0,(u-.75)*4)
  rect(0,40,640,320,'rgba(2,10,19,'+.78*(1-k)+')')
  prop(c,id,320-280*k,175-110*k,1+(id===1?6.5:4.8)*Math.min(1,u*5)*(1-k),Math.cos(u*10*Math.PI))
  caption('Found Hammer Prop: '+(id===1?"Skateboard from Sidewalk Surphin' Mania":"Hawaiian pants from Vacation Hell"),305)
 }
 if(paused)caption('PAUSED    ESC to resume',184)
 else if(hint&&!s[15])caption(hint,340)
 if(stats)caption(stats+'   '+(index?'ZEKE':'LEN')+'  '+s[5+index].slice(0,2).join(', '),62)
}
