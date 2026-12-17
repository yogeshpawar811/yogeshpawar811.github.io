import {useState} from 'react';
import {motion} from 'framer-motion';
import {ArrowUpRight,CheckCircle2,GitBranch,ChevronDown} from 'lucide-react';
import {projects} from '../data/projects';
export default function ProjectCards(){const [expanded,setExpanded]=useState<string|null>(null);return <div className="project-grid">{projects.map((p,i)=><motion.article className={'project-card '+p.accent} key={p.id} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.15}} transition={{delay:i*.045,duration:.42}}>
 <div className="project-head"><span className="mono micro">{p.number} / {p.label}</span><span className="project-orb" aria-hidden="true"/></div><h3>{p.name}</h3><p>{p.description}</p><div className="tag-row">{p.tags.map(t=><span key={t} className="tag">{t}</span>)}</div>
 <div className="evidence"><div className="evidence-title"><CheckCircle2 size={16}/><span>GitHub Actions #{p.runNumber} · Success</span></div><strong>{p.reportedResults}</strong><small>Historical site-reported result · {p.runDate}</small><a href={p.run} target="_blank" rel="noopener noreferrer">Inspect workflow evidence <ArrowUpRight size={13}/></a></div>
 <button className="details-toggle" aria-expanded={expanded===p.id} aria-controls={'details-'+p.id} onClick={()=>setExpanded(expanded===p.id?null:p.id)}>Engineering details <ChevronDown className={expanded===p.id?'flipped':''} size={16}/></button>
 {expanded===p.id&&<div id={'details-'+p.id} className="project-details"><ul>{p.bullets.map(b=><li key={b}>{b}</li>)}</ul><p className="caveat"><strong>Evidence boundary:</strong> {p.caveat}</p></div>}
 <a className="project-link" href={p.repository} target="_blank" rel="noopener noreferrer"><GitBranch size={16}/> View source repository <ArrowUpRight size={16}/></a>
 </motion.article>)}</div>}
