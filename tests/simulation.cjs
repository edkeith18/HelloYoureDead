const {chromium}=require('playwright')
;(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM})
 const p=await browser.newPage({viewport:{width:640,height:360}})
 await p.goto('http://127.0.0.1:8175/wwwroot/')
 await p.waitForFunction(()=>document.activeElement.tagName==='CANVAS')
 await p.keyboard.press('Escape')
 console.log(await p.evaluate(()=>{
  const step=(n=0,h=0,v=0,k='')=>DotNet.invokeMethod('Jungle','Frame',n,h,v,k)
  const cmd=k=>step(0,0,0,k)
  const check=(condition,label)=>{if(!condition)throw Error(label)}
  for(let batch of [1,2,4]){
   cmd('reset')
   for(let i=0;i<480;i+=batch)step(batch,1)
   check(step()[5][0]===704,'batch '+batch)
  }
  step(100,1);step(60,0,1);step(900,1)
  cmd('mode');cmd('use');let pose=step(220)[5]
  cmd('swap');step(100,-1)
  check(step(36000)[9]&&String(step()[5])===String(pose),'brace')
  step(300,1);cmd('use');check(step(120)[4],'free')
  cmd('swap');cmd('use');cmd('mode');step(200,1);step(120,0,1)
  check(step(300,1)[10],'upper trail')
  return 'Batch equivalence, Len lead, independent brace for 10 simulated minutes and reunion passed'
 }))
 await browser.close()
})().catch(e=>{console.error(e);process.exit(1)})
