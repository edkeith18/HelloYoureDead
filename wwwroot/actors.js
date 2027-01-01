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
  let knee=Math.round(foot/2)+2+h, color=far?'#303045':z?'#405b81':'#656040'
  for(let r of [4,3]){
   line(0,hip,knee,-15-h,r,r===4?ink:color)
   line(knee,-15-h,foot,-5-h,r,r===4?ink:color)
  }
  if(!far){line(3,hip,knee+3,-16-h,0,z?'#83a7bc':'#baa45e');box(knee-3,-19-h,5,5,'#373344');box(knee-3,-19-h,5,1,'#ad8856')}
  box(foot-4,-8-h,8,8,ink);box(foot+3,-4-h,5,4,ink);box(foot-3,-7-h,6,5,'#673b32');box(foot-3,-7-h,7,1,'#bd7141');box(foot+2,-3-h,4,1,'#bf8954')
 }
 leg(a,b,true);leg(d,e,false)
 c.translate(0,bob)
 const shirt=z?'#d5eee7':'#d84321',shade=z?'#63959e':'#8c2231',lite=z?'#fffacc':'#ff9a38'
 function arm(far){
  let swing=far?-s:s, hand=high?13:brace?15:pull?19-Math.floor((36-pull)/6):z&&!state?15:4+swing
  let j=high?-62+(far?14-s:s):brace?-27-Math.round(lift*.82):pull?-29:jump?-52:z&&!state?-38:-27-Math.abs(swing)
  let elbow=high?4:brace?10:pull?8:-4+Math.round(swing*.7)
  let k=brace?-34-Math.round(lift*.25):high?-48:-34
  for(let r of [4,3]){
   line(far?5:-3,-44,elbow,k,r,r===4?ink:far?shade:shirt)
   line(elbow,k,hand,j,r-1,r===4?ink:far?'#ac5441':skin)
  }
  if(!far){box(elbow-3,k-2,6,2,lite);box(hand-2,j-2,5,4,gold)}
 }
 arm(true)
 box(-10,-49,20,22,ink);box(-8,-48,16,18,shade);box(-5,-48,13,16,shirt);box(6,-46,2,12,lite)
 box(-8,-30,17,4,'#392030');box(4,-30,4,3,gold)
 box(-14,-46,9,17,ink);box(-13,-45,7,14,z?'#284967':'#713726');box(-12,-44,6,2,z?'#77ffff':'#dc9040')
 if(z){
  box(-12,-40,4,6,'#42c1d0');box(-11,-52,1,8,ink)
  if(!state&&!pull&&!jump){box(10,-44,11,11,ink);box(12,-43,8,6,'#159399');box(14,-42,5,3,'#70fffc')}
 }else{
  line(-9,-28,-13,-16,2,ink);line(-8,-28,-12,-17,0,'#bf8356')
  for(let i=0;i<3;i++){box(-15+i*2,-42,1,10,gold);box(-14+i*2,-43,1,12,'#bc672c')}
 }
 // Belt pouch, harness and shirt folds
 box(-6,-34,10,2,shade);box(3,-44,3,6,shade)
 box(5,-43,2,1,lite);box(-9,-31,6,6,ink);box(-8,-30,4,3,'#ae6138')
 box(-8,-30,4,1,gold);line(-5,-47,1,-38,1,'#482631')
 arm(false)
 box(-6,-62,14,14,ink);box(-4,-60,11,11,skin);box(2,-58,6,7,gold);box(7,-54,3,2,skin)
 box(-6,-61,7,8,'#472535');box(-2,-54,3,3,skin)
 if(z){
  box(-7,-63,12,6,ink);box(-4,-65,6,3,ink);box(-5,-62,8,2,'#544055');box(-3,-64,4,2,'#644155');box(-6,-60,3,2,'#7a5544')
  box(0,-57,10,4,ink);box(4,-56,4,2,'#87ffff');box(-6,-49,13,3,'#008486')
 }else{
  box(3,-57,4,1,'#56252a');box(4,-56,2,2,ink);box(1,-51,8,3,'#56252a');box(0,-53,2,4,'#56252a')
  box(-8,-65,15,8,ink);box(-7,-64,13,5,'#cf8035');box(-5,-64,10,2,'#ffe28a')
  box(-12,-59,25,3,ink);box(-11,-59,23,1,gold)
 }
 if(selected){
  for(let i=0;i<5;i++){box(-5+i,-78+i,11-2*i,2,ink);box(-4+i,-78+i,9-2*i,1,'#fff181')}
 }
 c.restore()
}
