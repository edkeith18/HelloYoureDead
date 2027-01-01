export function hud(c,s,{paused,now,progress,muted,stats}){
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
 for(let x of [86,232,328,447,567]){rect(x,5,1,29,'#020509');rect(x+1,5,1,29,'#343d44')}
 rect(12,8,62,24,silver);rect(14,10,58,20,'#11161f')
 c.font='italic 900 22px Arial';c.textAlign='center';c.fillStyle=silver;c.fillText('VHS',43,28)
 c.shadowBlur=4;c.shadowColor='#00fdff80';digits('0000000',99,9,2,'#56eaff')
 c.shadowColor='#ff880088'
 for(let x of [242,271,300])for(let [y,row] of ['0110110','1111111','1111111','0111110','0011100','0001000'].entries())
  for(let i=0;i<7;i++)if(row[i]==='1')rect(x+i*3,11+y*3,3,3,amber)
 c.shadowColor='#00ffbc77'
 if(!paused){for(let i=0;i<10;i++)rect(339+i,12+i*.7|0,1,16-Math.floor(i*1.5),cyan)}
 else {rect(338,13,3,14,cyan);rect(345,13,3,14,cyan)}
 let seconds=Math.floor(ticks/60),pad=n=>('0'+n).slice(-2)
 if(!paused||now%1000<500)digits(paused?'12:00':pad(Math.floor(seconds/60))+':'+pad(seconds%60),358,9,2,'#52ffd1')
 c.shadowBlur=0
 for(let i of [0,1]){
  let col=i==solo?(solo?amber:'#70ff89'):'#74808a'
  rect(460,10+i*14,5,5,col);text(i?'INDEPENDENT':'FOLLOW',472,17+i*14,12,col)
 }
 rect(457,34,Math.round(100*progress),2,amber)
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
 if(paused)caption('PAUSED    ESC to resume',184)
 else if(hint)caption(hint,340)
 if(stats)caption(stats+'   '+(index?'ZEKE':'LEN')+'  '+s[5+index].slice(0,2).join(', '),62)
}
