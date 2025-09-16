import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, SunMedium, Moon, Briefcase, Code2, Cpu, GitBranch, Shield, GraduationCap, Award, Lock, Brain } from 'lucide-react'
function useTheme(){const [theme,setTheme]=useState<'light'|'dark'>('light');const toggle=()=>setTheme(t=>t==='dark'?'light':'dark');return {theme,toggle}}
const SlideChrome=({children,theme,isIntro=false}:{children:React.ReactNode,theme:'light'|'dark',isIntro?:boolean})=>(
  <motion.div whileHover={{scale:1.02}} transition={{type:'spring',stiffness:200,damping:15}} className='relative mx-auto max-w-6xl px-6 py-16'>
    {isIntro&&(<div className='pointer-events-none absolute inset-0 -z-10'><div className={`absolute left-1/2 top-1/3 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl ${theme==='dark'?'bg-sky-400/25':'bg-sky-400/50'}`}/><div className={`absolute right-10 bottom-10 h-72 w-72 rounded-full blur-3xl ${theme==='dark'?'bg-fuchsia-400/20':'bg-fuchsia-400/40'}`}/></div>)}
    <motion.div whileHover={{scale:1.01,boxShadow:theme==='dark'?'0px 10px 40px rgba(255,255,255,0.12), 0 0 0 1px rgba(255,255,255,0.06)':'0px 14px 44px rgba(59,130,246,0.25), 0 0 0 1px rgba(0,0,0,0.06)'}} transition={{type:'spring',stiffness:250,damping:20}} className={`relative rounded-3xl border shadow-2xl backdrop-blur-xl ${theme==='dark'?'border-white/10 bg-white/[0.03]':'border-black/10 bg-white/90'}`}><div className='p-10'>{children}</div></motion.div>
  </motion.div>
)
const Surface=({children,theme,className='' }:{children:React.ReactNode,theme:'light'|'dark',className?:string})=>(
  <motion.div className={`rounded-2xl border p-6 ${theme==='dark'?'border-white/10 bg-white/5':'border-black/10 bg-white/70'} ${className}`} whileHover={{scale:1.025,boxShadow:theme==='dark'?'0 12px 40px rgba(255,255,255,0.08)':'0 12px 40px rgba(0,0,0,0.12)'}} whileTap={{scale:0.995}} transition={{type:'spring',stiffness:260,damping:20}}>{children}</motion.div>
)
type Slide=
 |{id:'intro',title:string,content:JSX.Element}
 |{id:'impact',title:string,blocks:{label:string,value:string}[]}
 |{id:'tiaa-impact',title:string,spotlight:{headline:string,body:string,metrics:string[]}[]}
 |{id:'experience',title:string,timeline:{company:string,period:string,role:string,highlight:string}[]}
 |{id:'vr-innovation',title:string,intro:string,bullets:string[]}
 |{id:'stack',title:string,grid:{icon:JSX.Element,label:string}[]}
 |{id:'strengths',title:string,bullets:string[]}
 |{id:'future',title:string,lanes:{title:string,desc:string,icon:JSX.Element,focus?:string[]}[]}
 |{id:'education',title:string,edu:{school:string,year:string,extras:string[]},awards:string[]}
const baseSlides:Slide[]=[
 {id:'intro',title:'Intro',content:(<motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:0.6,ease:'easeOut'}} className='space-y-6 text-center'><div className='text-4xl font-semibold leading-tight'>Vignesh Nagarajan</div><div className='text-lg opacity-80'>A professional overview</div></motion.div>)},
 {id:'impact',title:'Impact at a glance',blocks:[{label:'Years in fintech',value:'9+'},{label:'Value adds',value:'4'},{label:'Libraries built',value:'2'}]},
 {id:'tiaa-impact',title:'TIAA – what I built',spotlight:[{headline:'Fee Provisioning Platform',body:'Redesigned PRISM platform to a microservices platform (Spring Boot + Angular) with REST APIs, dynamic UI modules, and environment config management. CI/CD via Jenkins; shipped on OpenShift with smooth rollout and scale.',metrics:['Delivered ahead of schedule','Cross-functional team leadership','High code quality gates']},{headline:'Unified Workflow Modernization',body:'Re-platformed legacy Spring MVC + jQuery to a maintainable Angular frontend consuming REST from multiple backends; hardened security and improved UX for enterprise workflows.',metrics:['SME for 6+ years','Supports 5,000+ users','Performance optimized']}]},
 {id:'experience',title:'Experience',timeline:[{company:'TIAA',period:'Nov 2023 – Present',role:'Technical Solutions Architect',highlight:'Architected and delivered scalable fee provisioning and workflow modernization platforms.'},{company:'Société Générale',period:'Dec 2022 – Nov 2023',role:'Specialist Software Engineer',highlight:'Led loan securitization platform across multiple microservices; on-time with budget savings.'},{company:'NTT Data',period:'Aug 2016 – Dec 2022',role:'Software Development Specialist',highlight:'Modernized legacy mainframe stack to Java + Angular and enhanced Unified Workflow platform integrations.'}]},
 {id:'vr-innovation',title:'Innovation: Virtual Reality',intro:'Delivery Excellence Award for pioneering VR within enterprise contexts at NTT Data.',bullets:['Prototyped immersive workflows for complex enterprise tasks','Demonstrated measurable UX gains in training/visualization scenarios','Recognized for innovation and client value']},
 {id:'stack',title:'Core toolkit',grid:[{icon:<Code2 className='h-6 w-6' />,label:'Java (6–17) / Kotlin'},{icon:<Cpu className='h-6 w-6' />,label:'Spring Boot / MVC'},{icon:<GitBranch className='h-6 w-6' />,label:'Microservices'},{icon:<Code2 className='h-6 w-6' />,label:'Angular (8–16)'},{icon:<Cpu className='h-6 w-6' />,label:'Oracle • MySQL • Postgres'},{icon:<GitBranch className='h-6 w-6' />,label:'Mule • Kong • F5 • PingFed'},{icon:<Cpu className='h-6 w-6' />,label:'Jenkins • GitHub/GitLab • JIRA'},{icon:<Shield className='h-6 w-6' />,label:'Nmap • Nessus • Burp • Metasploit'}]},
 {id:'strengths',title:'Strengths',bullets:['Solution design & architecture','Team leadership','Legacy modernization','Requirements discovery & client value']},
 {id:'future',title:'Where I’m heading next',lanes:[{title:'Cybersecurity',desc:'Leveling up from intermediate tooling to platform security leadership.',icon:<Lock className='h-6 w-6' />,focus:['Threat modeling','DevSecOps','API security','Vuln mgmt']},{title:'LLMs in the enterprise',desc:'Applying LLMs to developer productivity and ops.',icon:<Brain className='h-6 w-6' />,focus:['RAG for docs','Prompt/response controls','Observability','Agentic test data']}]},
 {id:'education',title:'Education & awards',edu:{school:'Anna University — BE, Computer Science',year:'2015',extras:['Google Student Ambassador','Student Council IT Coordinator']},awards:['Delivery Excellence Award (Innovation – Virtual Reality), NTT Data','Multiple client appreciations']},
]
export default function App(){
  const [index,setIndex]=useState(0)
  const {theme,toggle}=useTheme()
  const go=(dir:number)=>setIndex(i=>(i+dir+baseSlides.length)%baseSlides.length)
  useEffect(()=>{const onKey=(e:KeyboardEvent)=>{if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)};window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey)},[])
  const current=baseSlides[index] as any
  return (<div className={`${theme==='dark'?'bg-black text-white':'bg-neutral-50 text-neutral-900'} min-h-screen w-full transition-colors`}>
    <div className='mx-auto flex max-w-6xl items-center justify-between px-6 pt-8'>
      <div className={`text-sm ${theme==='dark'?'text-zinc-400':'text-neutral-500'}`}>Portfolio • Overview</div>
      <div className='flex items-center gap-2'>
        <button onClick={toggle} className={`rounded-full border p-2 transition ${theme==='dark'?'border-white/10 hover:bg-white/5':'border-black/10 hover:bg-black/5'}`} aria-label='Toggle theme' title='Toggle theme'>{theme==='dark'?<SunMedium className='h-4 w-4' />:<Moon className='h-4 w-4' />}</button>
        <button onClick={()=>go(-1)} className={`rounded-full border p-2 ${theme==='dark'?'border-white/10 hover:bg-white/5':'border-black/10 hover:bg-black/5'}`}><ArrowLeft className='h-4 w-4' /></button>
        <button onClick={()=>go(1)} className={`rounded-full border p-2 ${theme==='dark'?'border-white/10 hover:bg-white/5':'border-black/10 hover:bg-black/5'}`}><ArrowRight className='h-4 w-4' /></button>
      </div>
    </div>
    <AnimatePresence mode='wait'>
      <motion.section key={current.id} initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-16}} transition={{duration:0.5}}>
        <SlideChrome theme={theme} isIntro={current.id==='intro'}>
          <div className='mb-8'>
            <div className={`text-sm uppercase tracking-widest ${theme==='dark'?'text-zinc-400':'text-neutral-500'}`}>{current.id}</div>
            <h1 className='mt-2 text-5xl font-semibold leading-tight'><span className={`bg-gradient-to-r bg-clip-text text-transparent ${theme==='dark'?'from-zinc-100 to-zinc-300':'from-neutral-900 to-sky-700'}`}>{current.title}</span></h1>
            {current.id==='intro'&&(<div className='mx-auto mt-3 h-[3px] w-28 rounded-full bg-gradient-to-r from-sky-400 to-indigo-500'/>)}
          </div>
          {current.id==='intro'&&current.content}
          {current.id==='impact'&&(<div className='grid grid-cols-2 gap-6 md:grid-cols-3'>{current.blocks.map((b:any)=>(
            <Surface key={b.label} theme={theme} className='text-center'><div className={`text-4xl font-semibold tracking-tight ${theme==='dark'?'text-white':'text-neutral-900'}`}>{b.value}</div><div className={`mt-1 text-sm ${theme==='dark'?'text-zinc-400':'text-neutral-600'}`}>{b.label}</div></Surface>
          ))}</div>)}
          {current.id==='tiaa-impact'&&(<div className='grid grid-cols-1 gap-6 md:grid-cols-2'>{current.spotlight.map((s:any,i:number)=>(
            <Surface key={i} theme={theme}><div className='mb-2 flex items-center gap-2 text-lg font-medium'><Briefcase className='h-5 w-5 opacity-80'/>{s.headline}</div><p className={`opacity-90 ${theme==='dark'?'text-zinc-300':'text-neutral-700'}`}>{s.body}</p><div className='mt-4 flex flex-wrap gap-2'>{s.metrics.map((m:string)=>(<span key={m} className={`px-2.5 py-1 text-xs rounded-full border ${theme==='dark'?'border-white/10 bg-white/5 text-zinc-300':'border-black/10 bg-white text-neutral-700'}`}>{m}</span>))}</div></Surface>
          ))}</div>)}
          {current.id==='experience'&&(<div className='space-y-8'>{current.timeline.map((t:any,i:number)=>(
            <div key={i} className='grid grid-cols-[24px_1fr] items-start gap-6'><div className={`mt-2 h-6 w-6 rounded-full ring-2 ${theme==='dark'?'bg-white/20 ring-white/30':'bg-black/10 ring-black/20'}`}/><Surface theme={theme}><div className='flex flex-wrap items-center gap-3'><span className={`text-sm ${theme==='dark'?'text-zinc-400':'text-neutral-500'}`}>{t.period}</span><span className={`rounded-full px-2.5 py-1 text-xs ${theme==='dark'?'bg-white/5 text-zinc-300':'bg-black/5 text-neutral-700'}`}>{t.company}</span></div><div className='mt-2 text-xl font-medium'>{t.role}</div><p className={`mt-2 max-w-4xl ${theme==='dark'?'text-zinc-300':'text-neutral-700'}`}>{t.highlight}</p></Surface></div>
          ))}</div>)}
          {current.id==='vr-innovation'&&(<Surface theme={theme} className='p-8'><div className='mb-4 flex items-center gap-3 text-lg font-medium'><Award className='h-5 w-5'/> Delivery Excellence — Virtual Reality</div><p className={`mb-4 ${theme==='dark'?'text-zinc-300':'text-neutral-700'}`}>{current.intro}</p><ul className='grid grid-cols-1 gap-3 md:grid-cols-3'>{current.bullets.map((b:string)=>(<Surface key={b} theme={theme} className='text-sm'>• {b}</Surface>))}</ul></Surface>)}
          {current.id==='stack'&&(<div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3'>{current.grid.map((g:any,i:number)=>(<Surface key={i} theme={theme}><div className='mb-3 flex items-center gap-3'><div className={`rounded-xl p-2 ${theme==='dark'?'bg-white/10':'bg-black/5'}`}>{g.icon}</div><div className='text-lg'>{g.label}</div></div></Surface>))}</div>)}
          {current.id==='strengths'&&(<ul className='grid list-none grid-cols-1 gap-4 md:grid-cols-2'>{current.bullets.map((b:string,i:number)=>(<Surface key={i} theme={theme}><div className={`${theme==='dark'?'text-zinc-300':'text-neutral-700'}`}>{b}</div></Surface>))}</ul>)}
          {current.id==='future'&&(<div className='grid grid-cols-1 gap-6 md:grid-cols-2'>{current.lanes.map((lane:any)=>(<Surface key={lane.title} theme={theme}><div className='mb-2 flex items-center gap-2 text-lg font-medium'>{lane.icon}{lane.title}</div><p className={`${theme==='dark'?'text-zinc-300':'text-neutral-700'}`}>{lane.desc}</p><div className='mt-4 flex flex-wrap gap-2'>{(lane.focus??[]).map((m:string)=>(<span key={m} className={`px-2.5 py-1 text-xs rounded-full border ${theme==='dark'?'border-white/10 bg-white/5 text-zinc-300':'border-black/10 bg-white text-neutral-700'}`}>{m}</span>))}</div></Surface>))}</div>)}
          {current.id==='education'&&(<div className='grid grid-cols-1 gap-10 md:grid-cols-2'><Surface theme={theme}><div className='flex items-center gap-3'><GraduationCap className='h-6 w-6'/><div className='text-lg font-medium'>{current.edu.school}</div></div><div className={`mt-2 text-sm ${theme==='dark'?'text-zinc-400':'text-neutral-600'}`}>{current.edu.year}</div><ul className={`mt-4 space-y-2 ${theme==='dark'?'text-zinc-300':'text-neutral-700'}`}>{current.edu.extras.map((e:string)=>(<li key={e}>• {e}</li>))}</ul></Surface><Surface theme={theme}><div className='mb-3 flex items-center gap-3'><Award className='h-6 w-6'/><div className='text-lg font-medium'>Awards & recognition</div></div><ul className={`space-y-2 ${theme==='dark'?'text-zinc-300':'text-neutral-700'}`}>{current.awards.map((a:string)=>(<li key={a}>• {a}</li>))}</ul></Surface></div>)}
        </SlideChrome>
      </motion.section>
    </AnimatePresence>
    <div className='mx-auto mt-6 flex max-w-6xl items-center justify-between px-6 pb-10'>
      <div className='flex gap-2'>
        {baseSlides.map((s:any,i:number)=>(<button key={s.id} onClick={()=>setIndex(i)} className={`h-2 w-8 rounded-full transition ${i===index?(theme==='dark'?'bg-white':'bg-neutral-900'):(theme==='dark'?'bg-white/20 hover:bg-white/40':'bg-neutral-400/40 hover:bg-neutral-500/60')}`} aria-label={`Go to ${s.id}`}/>))}
      </div>
      <div className={`text-xs ${theme==='dark'?'text-zinc-500':'text-neutral-500'}`}>Use ← / → to navigate</div>
    </div>
  </div>)
}
