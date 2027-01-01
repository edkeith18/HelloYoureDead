const {chromium}=require('playwright')
const assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM})
 const p=await browser.newPage({viewport:{width:640,height:360}})
 await p.addInitScript(()=>{
   const draw=CanvasRenderingContext2D.prototype.fillText
   window.stamps=[]
   CanvasRenderingContext2D.prototype.fillText=function(label,x,y,...args){
     if(String(label).startsWith('Build date: '))window.stamps.push([label,x,y,this.textAlign])
     return draw.call(this,label,x,y,...args)
   }
   const raf=window.requestAnimationFrame
   window.requestAnimationFrame=cb=>{
     if(cb.name!=='frame')return raf.call(window,cb)
     window.paint=cb
   }
 })
 await p.goto('http://127.0.0.1:8175/wwwroot/')
 await p.waitForFunction(()=>!!window.paint)
 const run=(frames=1,hz=60)=>p.evaluate(([n,hz])=>{
  window.t??=performance.now()
  while(n-->0)paint(window.t+=1000/hz)
  return DotNet.invokeMethod('Jungle','Frame',0,0,0,'')
 },[frames,hz])
 const key=p.keyboard, shot=name=>p.screenshot({path:'screenshots/'+name+'.png'})
 await run();await shot('start')
 for(let hz of [30,60,120]){
  await key.press('r');await key.down('ArrowRight')
  let state=await run(hz*3,hz)
  await key.up('ArrowRight')
  assert(Math.abs(state[5][0]-404)<=1)
 }
 await key.press('Escape')
 let paused=await run()
 let clock=()=>p.evaluate(()=>document.querySelector('canvas').getContext('2d').getImageData(351,9,78,22).data.filter((v,i)=>i%4===1&&v>200).length)
 let a=await clock()
 assert.deepEqual(await run(30),paused)
 let b=await clock()
 assert(a!==b&&a*b===0)
 await key.press('Escape');await key.press('r')
 async function move(k,frames){
  await key.down(k);await run(frames,30);await key.up(k);await run(24)
 }
 await move('ArrowRight',300);await shot('trail')
 await p.evaluate(()=>{
  const step=(n=0,h=0,k='')=>DotNet.invokeMethod('Jungle','Frame',n,h,0,k)
  const cmd=k=>step(0,0,k)
  cmd('use');step(498,1);cmd('swap')
  for(let i=0;i<3;i++){
   cmd('use');if(cmd('use')[11]===2)break
   step(150,1)
  }
  step(1500,1);cmd('swap');cmd('use');step(1000,1);cmd('mode');cmd('use')
 })
 await run(60);await shot('brace')
 await key.press('Tab');await move('ArrowRight',60);await key.press('e')
 await key.press('Tab');await key.press('e');await p.mouse.click(455,12)
 await move('ArrowRight',110);await move('ArrowUp',90);await move('ArrowRight',110)
 assert((await run())[6][1]===136);await shot('summit')
 const stamps=await p.evaluate(()=>window.stamps)
 assert(stamps.length>1)
 assert.match(stamps[0][0],/^Build date: \d{4}-\d{2}-\d{2} ([01]\d|2[0-3]):[0-5]\d UTC$/)
 assert(stamps.every(([label,x,y,align])=>label===stamps[0][0]&&x===634&&y===356&&align==='right'))
 console.log('30/60/120 Hz, pause flash and traversal passed')
 await browser.close()
})().catch(e=>{console.error(e);process.exit(1)})
