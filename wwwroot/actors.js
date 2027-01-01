// Hand-keyed contact, passing and recoil poses. Coordinates relative to boots.
const walk=[[-12,0,11,0,9],[-14,3,7,0,7],[-8,7,3,0,3],[2,6,-2,0,-3],[11,0,-12,0,-9],[7,0,-14,3,-7],[3,0,-8,7,-3],[-2,0,2,6,3]]
const climb=[[1,0,8,10,0],[4,3,8,8,4],[7,7,4,4,9],[8,10,1,0,14],[8,8,4,3,9],[4,4,7,7,4]]
const ink='#171329',skin='#ed9660',gold='#ffcf84'
export function actor(c,pose,z,t,lift,brace,selected){
 let [x,y,face,state,jump,pull,stride]=pose
 const f=Math.floor(stride/5), breath=Math.floor(t/9)%8, high=state===2
 let [a,b,d,e,s]=high?climb[f%6]:jump?[ -9,6,11,11,8 ]:state?walk[f%8]:[-6,0,5,0,0]
 let up=jump?Math.round(38*Math.sin(jump*Math.PI/34)):0
 c.save();c.translate(x,y);c.scale(high?1:face,1)
 function box(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function line(x,y,u,v,r,col){
  let n=Math.max(1,Math.abs(u-x),Math.abs(v-y))
  for(let i=0;i<=n;i++)box(Math.round(x+(u-x)*i/n)-r,Math.round(y+(v-y)*i/n)-r,2*r+1,2*r+1,col)
 }
 if(!high){box(-14,-1,29,3,'#160f2680');box(-9,2,20,1,'#23152a60')}
 c.translate(0,-up)
 const bob=brace?Math.round((24-lift)*.55):pull?Math.floor(pull/6)%3+4:state?f%4===1?2:0:breath<4?0:1
 const hip=-28+bob
 function leg(foot,h,far){
  let knee=Math.round(foot/2)+2+h, color=z?(far?'#201e27':'#383337'):(far?'#b89b81':'#f1ddbf')
  for(let r of [4,3]){
   line(0,hip,knee,-15-h,r,r===4?ink:color)
   line(knee,-15-h,foot,-5-h,r,r===4?ink:color)
  }
  if(!far){line(3,hip,knee+3,-16-h,0,z?'#686061':'#fff2da');box(knee-3,-19-h,5,5,'#373344');box(knee-3,-19-h,5,1,'#ad8856')}
  box(foot-4,-8-h,8,8,ink);box(foot+3,-4-h,5,4,ink);box(foot-3,-7-h,6,5,z?'#211c22':'#ddd0b9');box(foot-3,-7-h,7,1,z?'#574e4b':'#fff2d6');box(foot+2,-3-h,4,1,'#bf8954')
 }
 leg(a,b,true);leg(d,e,false)
 c.translate(0,bob)
 const shirt=z?'#393439':'#d8b58e',shade=z?'#211e26':'#946b50',lite=z?'#665c59':'#ffe0af'
 function arm(far){
  let swing=far?-s:s, hand=high?13:brace?15:pull?19-Math.floor((36-pull)/6):z&&!state?15:4+swing
  let j=high?-62+(far?14-s:s):brace?-27-Math.round(lift*.82):pull?-29:jump?-52:z&&!state?-38:-27-Math.abs(swing)
  let elbow=high?4:brace?10:pull?8:-4+Math.round(swing*.7)
  let k=brace?-34-Math.round(lift*.25):high?-48:-34
  for(let r of [4,3]){
   line(far?5:-3,-44,elbow,k,r,r===4?ink:far?shade:shirt)
   line(elbow,k,hand,j,r-1,r===4?ink:far?shade:shirt)
  }
  if(!far){box(elbow-3,k-2,6,2,lite);if(z)box(hand-4,j-2,3,5,ink);box(hand-2,j-2,5,4,gold)}
 }
 arm(true)
 box(-10,-49,20,22,ink);box(-8,-48,16,18,shade);box(-5,-48,13,16,shirt);box(6,-46,2,12,lite)
 box(-8,-30,17,4,'#392030');box(4,-30,4,3,gold)
 box(-9,-32,17,6,shade);box(-7,-33,14,6,shirt)
 box(2,-48,6,18,'#fff1e0');line(0,-48,4,-39,1,lite)
 if(!z){box(-3,-43,5,6,shade);box(-3,-43,5,2,lite);box(-1,-40,1,1,ink)}
 if(z&&!state&&!jump){box(10,-45,11,10,ink);box(12,-43,8,6,'#159399');box(14,-42,5,3,'#70fffc')}
 if(!z&&pull)line(19,-30,29,-47,1,'#e4eeee')
 arm(false)
 box(-6,-62,14,14,ink);box(-4,-60,11,11,skin);box(2,-58,6,7,gold);box(7,-54,3,2,skin)
 box(4,-57,4,1,'#56252a');box(5,-56,2,2,ink);box(6,-51,2,1,'#934536')
 const hair=z?'#ba844b':'#251e20',shine=z?'#ffdb89':'#514144'
 box(-8,-62,17,6,ink);box(-6,-65,13,4,ink);box(-8,-60,8,9,ink)
 box(-7,-62,15,5,hair);box(-5,-64,11,4,hair);box(-7,-59,6,7,hair)
 for(let a=-5;a<=5;a+=3)line(a,-63,a+(z?(a<2?-3:3):2),z?-58:-61,0,shine)
 box(-2,-55,3,3,skin)
 if(z){line(2,-62,-4,-56,1,hair);line(2,-63,-4,-57,0,shine);box(-6,-53,4,2,hair)}
 else{box(-9,-60,3,5,ink);box(-4,-66,8,2,ink);box(7,-62,3,4,ink)}
 if(selected){
  for(let i=0;i<5;i++){box(-5+i,-78+i,11-2*i,2,ink);box(-4+i,-78+i,9-2*i,1,'#fff181')}
 }
 c.restore()
}
