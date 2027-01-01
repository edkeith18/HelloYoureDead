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
  const right=n=>step(n,1),up=n=>step(n,0,1),down=n=>step(n,0,-1)
  const use=()=>cmd('use'),swap=()=>cmd('swap'),mode=()=>cmd('mode')
  for(let run=0;run<3;run++){
   cmd('reset')
   check(right(900)[5][0]===800,'thicket')
   use();right(498);swap()
   for(let i=0;i<3;i++){
    use();if(use()[11]===2)break
    right(150)
   }
   check(step()[11]===2,'monitor')
   right(1700-step()[6][0]);down(240);right(180);use()
   check(step(150)[14]===1,'board')
   // Leave Len on the west ladder, then regroup halfway up the east one.
   step(180,-1);step(300);swap();step(100,-1);mode();swap()
   right(360);up(100);mode()
   check(step(900)[5][0]===2060 && step()[5][1]===436,'opposite ladders')
   up(140);right(400);swap();use()
   check(right(1000)[11]===3,'rope')
   mode();use();check(mode()[2]&&step(36000)[9],'indefinite brace')
   use();use();swap();right(500);use();swap();use();mode()
   right(400);up(160);right(1300)
   check(step()[5][0]===4140,'plant')
   step(450,-1);use();use();right(500);up(200);right(160)
   up(240);right(160);use()
   check(step(150)[14]===3,'pants')
   right(160);down(240);right(500);mode();use();swap();right(700)
   swap();check(use()[17],'unsafe drop');swap()
   const ledge=step()[6][1];check(use()[13]===32000,'score');check(step()[6][1]===ledge,'ledge height');swap();use();mode()
   right(400);up(120);right(110)
   if(!run){
    for(const n of [120,200,160]){
     step(2000,-1);down(n)
    }
    step(3300,-1);check(step(200)[6][0]<100,'backtrack')
    for(const n of [160,200,120]){right(3500);up(n)}
   }
   check(right(800)[10],'finish')
   check(cmd('reset')[13]===0&&!step()[10],'restart')
  }
  return 'Three complete runs, full backtrack, 32000 points'
 }))
 await browser.close()
})().catch(e=>{console.error(e);process.exit(1)})
