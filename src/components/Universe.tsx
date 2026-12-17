import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Line, Stars } from '@react-three/drei';
import * as THREE from 'three';

const points:[number,number,number][]=[[0,0,0],[1.85,.65,.15],[-1.8,.8,-.25],[-1.5,-1.25,.6],[1.5,-1.25,-.25],[.25,1.75,-.65]];
const edges:[number,number][]=[[0,1],[0,2],[0,3],[0,4],[0,5],[1,4],[2,3],[2,5],[1,5],[3,4]];
function Network(){
 const group=useRef<THREE.Group>(null);
 const linePoints=useMemo(()=>edges.map(([a,b])=>[new THREE.Vector3(...points[a]),new THREE.Vector3(...points[b])] as [THREE.Vector3,THREE.Vector3]),[]);
 useFrame(({clock,pointer})=>{if(!group.current)return;const t=clock.getElapsedTime();group.current.rotation.y=t*.095+pointer.x*.15;group.current.rotation.x=Math.sin(t*.16)*.08+pointer.y*.1});
 return <group ref={group}>
 {linePoints.map((pair,i)=><Line key={i} points={pair} color={i%3===0?'#67e8f9':'#8b5cf6'} transparent opacity={.52} lineWidth={1.3}/>)}
 {points.map((p,i)=><Float key={i} speed={1.1+i*.08} floatIntensity={.12}><mesh position={p}><icosahedronGeometry args={[i===0?.67:.25,i===0?2:1]}/><meshStandardMaterial color={i===0?'#9d7aff':i%2?'#4de0e1':'#6d5ce8'} emissive={i===0?'#7344cc':'#202963'} emissiveIntensity={.8} metalness={.55} roughness={.22}/></mesh></Float>)}
 <mesh><sphereGeometry args={[.89,32,32]}/><meshBasicMaterial color="#8b5cf6" transparent opacity={.055} depthWrite={false}/></mesh>
 </group>;
}
export default function Universe(){return <div className="universe-canvas" aria-hidden="true"><Canvas dpr={[1,1.55]} camera={{position:[0,0,6.7],fov:46}} gl={{antialias:true,alpha:true,powerPreference:'low-power'}}><ambientLight intensity={1.1}/><pointLight position={[3,4,5]} intensity={16} color="#9f80ff"/><pointLight position={[-4,-3,2]} intensity={9} color="#22d3ee"/><Suspense fallback={null}><Network/><Stars radius={70} depth={40} count={450} factor={2} saturation={0} fade speed={.35}/></Suspense></Canvas></div>}
