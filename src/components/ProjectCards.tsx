import {useEffect,useRef,useState} from 'react';
import {motion,AnimatePresence} from 'framer-motion';
import {ArrowUpRight,CheckCircle2,GitBranch,ChevronRight,X,ShieldCheck} from 'lucide-react';
import {projects,type Project} from '../data/projects';
import AiLab from './AiLab';

type Panel='overview'|'walkthrough'|'evidence';
const flows:Record<string,{title:string;steps:string[];assertion:string}>={
 playwright:{title:'Cross-browser automation journey',steps:['Read synthetic test case and fixture','Prepare page objects and API clients','Execute UI/API assertions across supported browsers','Publish CI results and failure diagnostics'],assertion:'A failed test produces an inspectable test failure; check the linked workflow for actual execution evidence.'},
 agentic:{title:'Deterministic agent evaluation journey',steps:['Receive synthetic user instruction','Route intent through LangGraph','Check tool arguments and authorization','Enforce human-approval checkpoint','Validate simulated ledger or grounded answer'],assertion:'Safety, approval and expected state transitions are asserted by PyTest; default CI uses a simulated model.'},
 banking:{title:'Synthetic payment integrity journey',steps:['Create a payment instruction','Check role permissions and maker-checker','Simulate processing, retries and returns','Validate the resulting journal and reconciliation'],assertion:'Ledger and idempotency checks run in synthetic scenarios, not on real payment rails.'},
 api:{title:'API contract validation journey',steps:['Generate a synthetic API scenario','Send HTTP request to FastAPI test service','Validate JWT, schema and authorization behavior','Compare expected state with PostgreSQL records'],assertion:'Assertions cover responses and test-database integrity; endpoints are synthetic.'},
 cqe:{title:'Continuous quality gate journey',steps:['Inspect the code change','Select relevant checks through impact analysis','Run tests, static/security and performance checks','Evaluate configured release-quality gates'],assertion:'Local synthetic load evidence is not production-scale capacity proof.'},
 excel:{title:'Workbook-driven automation journey',steps:['Read an Excel test row','Map scenario to reusable test keywords','Run browser, API or database validation','Produce test results and reports'],assertion:'Each worksheet-driven example uses synthetic fixtures.'}
};
function ProjectDrawer({project,onClose}:{project:Project;onClose:()=>void}){
 const [panel,setPanel]=useState<Panel>('overview');
 const [step,setStep]=useState(0);
 const closeRef=useRef<HTMLButtonElement>(null);
 useEffect(()=>{const previous=document.body.style.overflow;document.body.style.overflow='hidden';closeRef.current?.focus();const handle=(event:KeyboardEvent)=>{if(event.key==='Escape')onClose()};window.addEventListener('keydown',handle);return()=>{document.body.style.overflow=previous;window.removeEventListener('keydown',handle)}},[onClose]);
 const flow=flows[project.id];
 return <motion.div className="project-overlay" role="presentation" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onMouseDown={e=>{if(e.target===e.currentTarget)onClose()}}>
  <motion.section role="dialog" aria-modal="true" aria-labelledby="project-dialog-title" className="project-drawer" initial={{opacity:0,y:28,scale:.98}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:18,scale:.98}} transition={{duration:.22}}>
   <header className="drawer-header"><div><span className="mono micro">{project.number} / {project.label}</span><h2 id="project-dialog-title">{project.name}</h2></div><button ref={closeRef} type="button" className="drawer-close" onClick={onClose} aria-label="Close project details"><X size={22}/></button></header>
   <nav className="drawer-tabs" aria-label="Project information">{([['overview','Overview'],['walkthrough','Animated explanation'],['evidence','Evidence']] as const).map(([value,label])=><button type="button" key={value} className={panel===value?'active':''} aria-pressed={panel===value} onClick={()=>{setPanel(value);setStep(0)}}>{label}</button>)}</nav>
   <div className="drawer-content">
    {panel==='overview'&&<div className="drawer-section"><p className="drawer-lead">{project.description}</p><div className="tag-row">{project.tags.map(tag=><span className="tag" key={tag}>{tag}</span>)}</div><h3>What this demonstrates</h3><ul className="drawer-list">{project.bullets.map(item=><li key={item}>{item}</li>)}</ul><p className="drawer-note"><ShieldCheck size={16}/> All project examples use synthetic data, not confidential employer code.</p></div>}
    {panel==='walkthrough'&&<div className="drawer-section"><h3>{flow.title}</h3><p className="drawer-muted">Interactive educational sequence. This visualization does not execute Python code, contact a banking system or invoke a live AI model.</p><ol className="drawer-flow" aria-label="Architecture animation steps">{flow.steps.map((item,i)=><li key={item} className={i===step?'current':i<step?'completed':''}><button type="button" aria-current={i===step?'step':undefined} onClick={()=>setStep(i)}><span className="drawer-flow-index">{i<step?'✓':String(i+1).padStart(2,'0')}</span><span>{item}</span></button></li>)}</ol><div className="drawer-flow-actions"><button type="button" className="button secondary" onClick={()=>setStep(s=>s===flow.steps.length-1?0:s+1)}>{step===flow.steps.length-1?'Replay walkthrough':'Next step'} <ChevronRight size={16}/></button></div><p className="drawer-assertion"><strong>Testing assertion:</strong> {flow.assertion}</p>{project.id==='agentic'&&<details className="drawer-lab-disclosure"><summary>Explore agent failure scenarios</summary><div className="drawer-lab-inner"><AiLab/></div></details>}</div>}
    {panel==='evidence'&&<div className="drawer-section"><h3>Source and verification</h3><div className="drawer-evidence"><CheckCircle2 size={20}/><div><strong>GitHub Actions run #{project.runNumber} — success</strong><p>Historical verified workflow reference · {project.runDate}</p><p>Previously reported result: {project.reportedResults}</p></div></div><p className="drawer-note"><strong>Evidence boundary:</strong> {project.caveat}</p><p className="drawer-muted">The successful run conclusion is verifiable from GitHub. Published test counts should be cross-checked against raw logs or test artifacts before being called independently verified.</p><a className="button secondary" href={project.run} target="_blank" rel="noopener noreferrer">Inspect historical CI run <ArrowUpRight size={16}/></a></div>}
   </div>
   <footer className="drawer-footer"><a href={project.repository} target="_blank" rel="noopener noreferrer" className="button primary"><GitBranch size={16}/> View source code <ArrowUpRight size={14}/></a><button type="button" onClick={onClose} className="button secondary">Back to projects</button></footer>
  </motion.section>
 </motion.div>
}
export default function ProjectCards(){
 const [selected,setSelected]=useState<Project|null>(null);
 return <><div className="project-grid">{projects.map((p,i)=><motion.article className={'project-card '+p.accent} key={p.id} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{delay:i*.045,duration:.42}}>
  <div className="project-head"><span className="mono micro">{p.number} / {p.label}</span><span className="project-orb" aria-hidden="true"/></div>
  <h3>{p.name}</h3><p>{p.description}</p><div className="tag-row">{p.tags.slice(0,3).map(t=><span key={t} className="tag">{t}</span>)}</div>
  <div className="project-mini-evidence"><CheckCircle2 size={14}/><span>CI run #{p.runNumber} · Success · {p.runDate}</span></div>
  <button type="button" className="details-toggle project-expand" onClick={()=>setSelected(p)} aria-label={'Explore '+p.name}>Explore Project <ChevronRight size={18}/></button>
 </motion.article>)}</div><AnimatePresence>{selected&&<ProjectDrawer key={selected.id} project={selected} onClose={()=>setSelected(null)}/>}</AnimatePresence></>
}
