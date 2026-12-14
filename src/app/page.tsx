'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, RotateCcw, Trophy, Zap } from 'lucide-react';
import manifest from '../../public/sounds/sounds.json';
import situations from '../data/situations.json';

type Sound = (typeof manifest)[number];
type Situation = (typeof situations)[number];
type Round = { situation: Situation; options: Sound[] };
type Phase = 'ready'|'playing'|'result';
const ROUND_SECONDS = 8;
const MAX_ROUNDS = 10;
const shuffle = <T,>(xs:T[]):T[] => { const a=[...xs]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a; };
function makeRound(s:Situation):Round { const right=manifest.find(x=>x.category===s.category)!; return {situation:s,options:shuffle([right,...shuffle(manifest.filter(x=>x.id!==right.id)).slice(0,4)])}; }
function playSynth(id:string,volume:number,speed:number,ctx:AudioContext){ const now=ctx.currentTime;const presets:Record<string,number[]>={shock:[450,820,1100],roast:[360,220,170],victory:[523,659,784,1046],fail:[450,330,180],sad:[440,330,260],awkward:[260,260,220],'desi-bgm':[180,320,180,400]};const notes=presets[id]||[440];notes.forEach((freq,i)=>{const o=ctx.createOscillator();const gain=ctx.createGain();const start=now+i*.12/speed;const end=start+.16/speed;o.type=id==='desi-bgm'?'square':'triangle';o.frequency.setValueAtTime(freq,start);gain.gain.setValueAtTime(0,start);gain.gain.linearRampToValueAtTime(volume*.12,start+.012/speed);gain.gain.exponentialRampToValueAtTime(.001,end);o.connect(gain).connect(ctx.destination);o.start(start);o.stop(end+.01);});}
const faces=['🧔','🤷','📢','🤓','👴','👩‍🦱'];
const names=['Neta Ji','Yuvraj Ji','Chacha Anchor','Sharma Ji ka Beta','Bhakt Uncle','Auntie Network'];
export default function Home(){
 const [phase,setPhase]=useState<Phase>('ready');
 const [round,setRound]=useState<Round|null>(null);
 const [seconds,setSeconds]=useState(ROUND_SECONDS);
 const [count,setCount]=useState(0);
 const [score,setScore]=useState(0);
 const [best,setBest]=useState(0);
 const [streak,setStreak]=useState(0);
 const [feedback,setFeedback]=useState('');
 const [volume,setVolume]=useState(.7);
 const [speed,setSpeed]=useState(1);
 const [muted,setMuted]=useState(false);
 const [spice,setSpice]=useState('Mild');
 const [selected,setSelected]=useState<string|null>(null);
 const [face,setFace]=useState(0);
 const [shake,setShake]=useState(false);
 const deck=useRef<Situation[]>([]);
 const ctx=useRef<AudioContext|null>(null);
 const lastSound=useRef(0);
 const phaseRef=useRef<Phase>('ready');
 const phaseSet=(p:Phase)=>{phaseRef.current=p;setPhase(p);};
 useEffect(()=>{try{setBest(Number(localStorage.getItem('meme-sabha-best')||0));}catch{}},[]);
 const sound=useCallback((id:string)=>{if(muted||Date.now()-lastSound.current<180)return;lastSound.current=Date.now();try{ctx.current??=new AudioContext();if(ctx.current.state==='suspended')void ctx.current.resume();playSynth(id,volume,speed,ctx.current);}catch{}},[muted,volume,speed]);
 const next=useCallback(()=>{if(deck.current.length===0)deck.current=shuffle(situations);const s=deck.current.pop()!;setRound(makeRound(s));setSeconds(ROUND_SECONDS);setSelected(null);setFeedback('');setFace(Math.floor(Math.random()*6));phaseSet('playing');},[]);
 const start=()=>{deck.current=shuffle(situations);setScore(0);setCount(0);setStreak(0);next();};
 const finish=useCallback((id:string|null)=>{if(phaseRef.current!=='playing'||!round)return;phaseSet('result');setSelected(id);const correct=id===manifest.find(x=>x.category===round.situation.category)?.id;const gained=correct?100+seconds*15+streak*20:0;const total=score+gained;setScore(total);setStreak(correct?streak+1:0);setCount(c=>c+1);setFeedback(id===null?'⏰ Time up!':correct?'🔥 Sahi pakde hain! +'+gained:'😂 Arre yaar! Wrong meme!');setShake(!correct);if(correct)sound('victory');else sound('fail');if(total>best){setBest(total);try{localStorage.setItem('meme-sabha-best',String(total));}catch{}}},[round,seconds,streak,score,best,sound]);
 useEffect(()=>{if(phase!=='playing')return;const timer=window.setInterval(()=>setSeconds(s=>{if(s<=1){window.clearInterval(timer);return 0;}return s-1;}),1000);return()=>window.clearInterval(timer);},[phase,round]);
 useEffect(()=>{if(phase==='playing'&&seconds===0)finish(null);},[seconds,phase,finish]);
 useEffect(()=>{if(!shake)return;const t=setTimeout(()=>setShake(false),350);return()=>clearTimeout(t);},[shake]);
 const done=count>=MAX_ROUNDS;
 return <main className="mx-auto max-w-4xl px-4 py-7 sm:py-12">
  <header className="flex items-center justify-between gap-3"><div><div className="text-xs font-black uppercase tracking-[.3em] text-amber-300">Desi Comedy Arcade</div><h1 className="text-4xl sm:text-6xl font-black tracking-tight">MEME <span className="text-amber-300">SABHA</span> 😂</h1><p className="mt-2 text-sm text-white/60">Sound Battle • Fictional parody • Full masti</p></div><div className="rounded-2xl bg-violet-700/40 p-3 text-center"><Trophy className="mx-auto text-amber-300"/><span className="text-xs text-white/60">BEST</span><div className="font-black">{best}</div></div></header>
  <a href="/runner" className="mt-5 flex items-center justify-between rounded-2xl border border-amber-300/30 bg-gradient-to-r from-violet-700/40 to-amber-500/10 p-4 transition hover:border-amber-300"><span><span className="block text-xs font-black tracking-widest text-amber-300">NEW MAIN MODE</span><span className="mt-1 block text-xl font-black">🏃 Sabha Runner</span><span className="text-sm text-white/60">Three lanes. Samosas. Full chaos.</span></span><span className="rounded-xl bg-amber-300 px-4 py-2 font-black text-[#10101c]">PLAY →</span></a>
  <div className="mt-6 grid grid-cols-3 gap-2 text-center"><div className="glass rounded-2xl p-3"><div className="text-xs text-white/50">SCORE</div><div className="text-2xl font-black">{score}</div></div><div className="glass rounded-2xl p-3"><div className="text-xs text-white/50">STREAK</div><div className="text-2xl font-black">🔥 {streak}</div></div><div className="glass rounded-2xl p-3"><div className="text-xs text-white/50">ROUND</div><div className="text-2xl font-black">{count}/{MAX_ROUNDS}</div></div></div>
  <motion.section animate={shake?{x:[-10,10,-7,7,0]}:{x:0}} className="glass relative mt-5 overflow-hidden rounded-3xl p-5 sm:p-8">
   <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-violet-600/20 blur-3xl"/>
   {phase==='ready'?<div className="relative py-10 text-center"><div className="text-7xl">🎤</div><h2 className="mt-4 text-3xl font-black">Sabha shuru karein?</h2><p className="mx-auto mt-3 max-w-md text-white/70">Har round mein 8 seconds. Situation padho, perfect sound chuno aur points kamao!</p><button onClick={start} className="mt-7 rounded-2xl bg-amber-300 px-10 py-4 text-lg font-black text-ink transition hover:scale-105">START BATTLE ⚡</button></div>:<>
   <div className="relative flex items-center justify-between"><span className="rounded-full bg-violet-500/30 px-3 py-1 text-xs font-bold">SOUND BATTLE</span><span className={'text-2xl font-black '+(seconds<=3?'text-red-400':'text-amber-300')}>{seconds}s</span></div>
   <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10"><motion.div animate={{width:(seconds/ROUND_SECONDS*100)+'%'}} transition={{duration:.2}} className="h-full rounded-full bg-amber-300"/></div>
   <AnimatePresence mode="wait"><motion.div key={round?.situation.id} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-20}} className="relative my-6 text-center"><motion.div animate={{rotate:[-4,4,-4],scale:[1,1.04,1]}} transition={{repeat:Infinity,duration:2.4}} className="text-7xl">{faces[face]}</motion.div><p className="mt-2 text-sm font-bold text-violet-300">{names[face]}</p><h2 className="mx-auto mt-5 max-w-2xl text-xl font-extrabold leading-relaxed sm:text-3xl">{round?.situation.caption}</h2></motion.div></AnimatePresence>
   <div className="relative grid grid-cols-1 gap-3 sm:grid-cols-2">{round?.options.map((option,i)=><button key={option.id} disabled={phase!=='playing'} onClick={()=>{sound(option.id);finish(option.id);if(typeof navigator!=='undefined'&&'vibrate'in navigator)navigator.vibrate(30);}} className={'flex min-h-16 items-center gap-3 rounded-2xl border p-4 text-left font-bold transition active:scale-95 disabled:cursor-default '+(selected===option.id?'border-amber-300 bg-amber-300/20':'border-white/15 bg-white/5 hover:border-violet-400 hover:bg-violet-500/20')}><span className="text-2xl">{['🔊','🤣','💥','🎺','🥁'][i]}</span><span>{option.title}</span><span className="ml-auto text-xs text-white/40">{i+1}</span></button>)}</div>
   {phase==='result'&&<div className="mt-6 text-center" aria-live="polite"><div className="text-xl font-black">{feedback}</div><div className="mt-1 text-sm text-white/60">Best fit: {manifest.find(x=>x.category===round?.situation.category)?.title}</div><button onClick={done?start:next} className="mt-4 rounded-xl bg-amber-300 px-7 py-3 font-black text-ink">{done?'PLAY AGAIN 🔁':'NEXT ROUND →'}</button></div>}
   </>}
  </motion.section>
  <section className="glass mt-5 rounded-2xl p-4"><h3 className="flex items-center gap-2 font-bold"><Volume2 size={18}/> Audio Lab</h3><div className="mt-4 flex flex-wrap items-center gap-4"><button aria-label={muted?'Unmute':'Mute'} onClick={()=>setMuted(!muted)} className="rounded-xl bg-white/10 p-3">{muted?<VolumeX/>:<Volume2/>}</button><label className="text-sm">Volume <input aria-label="Volume" className="ml-2 accent-amber-300" type="range" min="0" max="1" step=".05" value={volume} onChange={e=>setVolume(Number(e.target.value))}/></label><label className="text-sm">Speed <select aria-label="Playback speed" className="ml-2 rounded-lg bg-violet-800 p-2" value={speed} onChange={e=>setSpeed(Number(e.target.value))}><option value=".75">0.75×</option><option value="1">1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option></select></label></div><div className="mt-4 flex flex-wrap gap-2">{manifest.map(s=><button key={s.id} onClick={()=>sound(s.id)} className="rounded-full bg-violet-700/50 px-3 py-2 text-xs font-semibold hover:bg-violet-600">{s.title} ▶</button>)}</div></section>
  <section className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm text-white/60"><label>🌶️ Spice Level <select className="ml-2 rounded-lg bg-violet-800 p-2 text-white" value={spice} onChange={e=>setSpice(e.target.value)}><option>Mild</option><option>Medium</option><option>Full Desi</option></select></label><span className="flex items-center gap-1"><Zap size={16}/> More modes coming soon</span></section>
  <footer className="mt-12 border-t border-white/10 pt-5 text-center text-xs text-white/50">Parody. All characters are fictional. • Sounds in this prototype are original procedural tones.</footer>
 </main>;
}
