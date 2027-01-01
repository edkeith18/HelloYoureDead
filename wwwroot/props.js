export function prop(c,id,x,y,scale=1,spin=1){
 c.save();c.translate(x,y);c.scale(scale*spin,scale)
 function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
 const ink='#231632',cream='#fff3b1',red='#fd4555',blue='#19ded5'
 if(id===1){
  c.rotate(-.35)
  for(let k of [-15,11]){
   box(k,1,6,8,ink);box(k+1,4,4,4,cream)
   box(k*1.4,-6,6,5,ink)
  }
  box(-21,-4,43,7,ink);box(-20,-3,41,4,red);box(-19,-3,38,1,cream)
  for(let i=-10;i<=8;i+=5)box(i,-2,3,3,blue)
 }else{
  for(let j of [-1,1]){
   c.save();c.scale(j,1)
   for(let i=0;i<30;i++){
    let dx=i>>3
    box(dx,i-15,12,1,ink);if(i&&i<29)box(dx+1,i-15,10,1,i<4?cream:'#118caa')
   }
   for(let [a,b] of [[5,-6],[9,1],[6,9]]){
    box(a-1,b-3,3,7,red);box(a-3,b-1,7,3,red);box(a-1,b-1,3,3,cream)
   }
   c.restore()
  }
 }
 c.restore()
}

export function bag(c,n){
 c.save();c.translate(12,77);c.rotate(-.13)
 const h=9+n*3
 function patch(col,...pts){
  c.fillStyle=col;c.beginPath()
  for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1])
  c.closePath();c.fill()
 }
 patch('#261921',0,0,-2,-h+4,5,-h,45,-h-3,55,-h,57,-4,46,3,18,4)
 patch('#955637',1,-1,1,3-h,42,1-h,46,1,19,2)
 patch('#d29356',1,3-h,7,1-h,45,-h-1,54,1-h,42,5-h)
 patch('#643829',44,5-h,53,2-h,55,-5,47,0)
 patch('#bb7648',5,0,13,6-h,27,-1,17,1)
 c.strokeStyle='#422429';c.lineWidth=3;c.beginPath()
 c.moveTo(11,2);c.lineTo(11,-h);c.bezierCurveTo(14,-h-16,31,-h-16,33,-h);c.lineTo(35,2);c.stroke()
 c.restore()
}
