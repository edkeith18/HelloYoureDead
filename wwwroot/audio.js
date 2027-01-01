let ctx,bus,noise
export let muted=false
export function enable(){
 if(ctx){ctx.resume();return}
 ctx=new AudioContext()
 bus=ctx.createGain();bus.connect(ctx.destination)
 noise=ctx.createBuffer(1,ctx.sampleRate*5,ctx.sampleRate)
 let data=noise.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=2*Math.random()-1
 voice(680,680,5,.035,true,true)
}
export function mute(){muted=!muted;bus.gain.value=muted?0:1}
function voice(a,b,d,v,hiss=false,loop=false){
 if(!ctx)return
 let t=ctx.currentTime,g=ctx.createGain(),src=hiss?ctx.createBufferSource():ctx.createOscillator(),node=src
 if(hiss){
  src.buffer=noise;src.loop=loop;node=ctx.createBiquadFilter();src.connect(node)
 }
 node.frequency.value=a;node.frequency.exponentialRampToValueAtTime(b,t+d)
 node.connect(g);g.connect(bus);g.gain.value=v;src.start()
 if(!loop){g.gain.exponentialRampToValueAtTime(.0001,t+d);src.stop(t+d)}
}
const cues={swap:[790,1540,.13,.05],button:[2200,330,.09,.22,true],lift:[120,310,.55,.09],drop:[550,62,.52,.6,true],free:[550,1970,.55,.06],step:[850,130,.15,.15,true],climb:[430,1400,.2,.09,true]}
export function play(name){if(cues[name])voice(...cues[name])}
export function listen(s,last){
 play(s[8])
 if(s[8]==="prop")trumpet()
 const x=s[5+s[1]][0]
 if(last&&x>3000&&x<4150&&Math.floor(s[0]/60)>Math.floor(last[0]/60))voice(1900,900,2,.12,true)
 if(last&&x>3000&&Math.floor(s[0]/311)>Math.floor(last[0]/311))voice(390,820,.6,.035)
 if(!last)return
 for(let i of [5,6])if(Math.floor(s[i][6]/20)>Math.floor(last[i][6]/20))play(s[i][3]===2?'climb':'step')
 if(Math.floor(s[0]/217)>Math.floor(last[0]/217))voice(1650+Math.random()*600,850,.39,.013)
}

// Short brass pickup cue with a bright attack.
function trumpet(){
 if(!ctx)return
 for(const [i,hz] of [392,523,659,784].entries()){
  const t=ctx.currentTime+i*.115,o=ctx.createOscillator(),g=ctx.createGain()
  o.type='sawtooth';o.frequency.value=hz
  g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.044,t+.02)
  g.gain.exponentialRampToValueAtTime(.001,t+(i===3?.65:.15))
  o.connect(g);g.connect(bus);o.start(t);o.stop(t+.7)
 }
}
