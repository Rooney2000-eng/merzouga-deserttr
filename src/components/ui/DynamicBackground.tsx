'use client'

import { useEffect, useRef, useCallback, useContext, createContext, useState, type ReactNode } from 'react'
import { useSceneStore } from '@/lib/sceneStore'
import type { Scene } from '@/lib/sceneStore'

const SCENES: Record<Scene, {
  bg: readonly [string, string, string]
  type: 'sand' | 'stars' | 'dust' | 'wave'
  accent: readonly [number, number, number]
  speed: number
  dunes: boolean
}> = {
  home:     { bg: ['#0c0804','#1a0e06','#241408'], type: 'sand',  accent: [200,146,42],  speed: 0.6,  dunes: true  },
  camp:     { bg: ['#080510','#100820','#180e30'], type: 'stars', accent: [180,140,255],  speed: 0.25, dunes: false },
  camel:    { bg: ['#0e0804','#1e1006','#2e1a08'], type: 'wave',  accent: [210,130,50],  speed: 0.4,  dunes: true  },
  quad:     { bg: ['#0e0600','#200800','#320c00'], type: 'dust',  accent: [230,80,20],   speed: 2.2,  dunes: false },
  fourx4:   { bg: ['#040a04','#081408','#0e1e0a'], type: 'dust',  accent: [90,190,70],   speed: 1.6,  dunes: false },
  transfer: { bg: ['#04060e','#07091c','#0a0e2a'], type: 'stars', accent: [70,140,240],  speed: 0.2,  dunes: false },
  tours:    { bg: ['#0c0a02','#1c1604','#2a2008'], type: 'sand',  accent: [220,180,50],  speed: 0.55, dunes: true  },
}

interface Particle {
  x: number; y: number; vx: number; vy: number
  size: number; opacity: number; r: number; g: number; b: number
  life: number; maxLife: number; type: string
}

const rnd = (a: number, b: number) => a + Math.random() * (b - a)
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const parseHex = (hex: string): [number, number, number] => {
  const n = parseInt(hex.replace('#',''), 16)
  return [(n>>16)&255, (n>>8)&255, n&255]
}

export function DynamicBackground() {
  const scene = useSceneStore(s => s.scene)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const stateRef = useRef({
    scene: 'home' as Scene,
    particles: [] as Particle[],
    bg1: [12,8,4], bg2: [26,14,8], bg3: [36,20,12],
    tbg1:[12,8,4], tbg2:[26,14,8], tbg3:[36,20,12],
    time: 0, raf: 0, W: 0, H: 0,
  })

  const spawn = useCallback((sc: Scene): Particle => {
    const s = SCENES[sc]
    const [ar,ag,ab] = s.accent
    const r = Math.max(0,Math.min(255,ar+rnd(-30,30)|0))
    const g = Math.max(0,Math.min(255,ag+rnd(-25,25)|0))
    const b = Math.max(0,Math.min(255,ab+rnd(-25,25)|0))
    const {W,H} = stateRef.current

    if (s.type==='stars') return { x:rnd(0,W),y:rnd(0,H*0.85),vx:rnd(-0.08,0.08),vy:rnd(-0.05,0), size:rnd(0.4,2.8),opacity:rnd(0.2,1),r,g,b,life:0,maxLife:rnd(280,560),type:'stars' }
    if (s.type==='dust')  return { x:rnd(0,W),y:H+10,vx:rnd(-1.2,1.2),vy:rnd(-3.2,-0.8),size:rnd(2,10),opacity:rnd(0.25,0.7),r,g,b,life:0,maxLife:rnd(70,180),type:'dust' }
    if (s.type==='wave')  return { x:W+rnd(0,60),y:rnd(H*0.25,H),vx:rnd(-1.1,-0.2),vy:rnd(-0.18,0.12),size:rnd(5,20),opacity:rnd(0.06,0.38),r,g,b,life:0,maxLife:rnd(220,420),type:'wave' }
    return { x:rnd(-20,W+20),y:rnd(H*0.2,H+20),vx:rnd(0.06,0.5),vy:rnd(-0.3,0.08),size:rnd(0.8,5.5),opacity:rnd(0.06,0.52),r,g,b,life:0,maxLife:rnd(180,360),type:'sand' }
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    const st = stateRef.current

    const resize = () => { st.W = canvas.width = window.innerWidth; st.H = canvas.height = window.innerHeight }
    resize()
    window.addEventListener('resize', resize, {passive:true})

    st.particles = Array.from({length:150}, () => { const p=spawn('home'); p.life=Math.random()*p.maxLife; return p })

    const draw = () => {
      const {W,H,time,particles} = st
      st.time++
      st.bg1=st.bg1.map((v,i)=>lerp(v,st.tbg1[i],0.016))
      st.bg2=st.bg2.map((v,i)=>lerp(v,st.tbg2[i],0.016))
      st.bg3=st.bg3.map((v,i)=>lerp(v,st.tbg3[i],0.016))

      ctx.clearRect(0,0,W,H)

      // BG gradient
      const bg=ctx.createLinearGradient(0,0,W*0.5,H)
      bg.addColorStop(0,`rgb(${st.bg1.map(Math.round).join(',')})`)
      bg.addColorStop(0.5,`rgb(${st.bg2.map(Math.round).join(',')})`)
      bg.addColorStop(1,`rgb(${st.bg3.map(Math.round).join(',')})`)
      ctx.fillStyle=bg; ctx.fillRect(0,0,W,H)

      const sc=SCENES[st.scene]
      const [ar,ag,ab]=sc.accent

      // Glow
      const glow=ctx.createRadialGradient(W*.5,H*.75,0,W*.5,H*.75,W*.7)
      glow.addColorStop(0,`rgba(${ar},${ag},${ab},0.09)`)
      glow.addColorStop(1,'transparent')
      ctx.save(); ctx.fillStyle=glow; ctx.fillRect(0,0,W,H); ctx.restore()

      // Dunes
      if (sc.dunes) {
        [{yBase:0.80,amp:24,freq:0.0045,spd:0.55,op:0.055},{yBase:0.86,amp:15,freq:0.007,spd:0.85,op:0.08},{yBase:0.92,amp:9,freq:0.011,spd:1.2,op:0.11}].forEach(l=>{
          ctx.save(); ctx.globalAlpha=l.op; ctx.fillStyle=`rgb(${ar},${ag},${ab})`
          ctx.beginPath(); ctx.moveTo(0,H)
          for(let x=0;x<=W;x+=3){const y=H*l.yBase+Math.sin(x*l.freq+time*l.spd*0.001*1000)*l.amp+Math.cos(x*l.freq*.65+time*l.spd*0.0007*1000+1.2)*l.amp*.45; ctx.lineTo(x,y)}
          ctx.lineTo(W,H); ctx.closePath(); ctx.fill(); ctx.restore()
        })
      }

      // Speed lines for dust
      if (sc.type==='dust') {
        for(let i=0;i<8;i++){
          const x=((i*157+time*sc.speed*.6)%W+W)%W; const y=H*(0.52+(i/8)*.38); const len=45+i*28
          ctx.save(); ctx.globalAlpha=0.06+(i%2)*.04
          const g=ctx.createLinearGradient(x-len,y,x,y); g.addColorStop(0,'transparent'); g.addColorStop(1,`rgb(${ar},${ag},${ab})`)
          ctx.strokeStyle=g; ctx.lineWidth=1.3; ctx.beginPath(); ctx.moveTo(x-len,y); ctx.lineTo(x,y); ctx.stroke(); ctx.restore()
        }
      }

      // Constellations for stars
      if (sc.type==='stars') {
        const stars=particles.filter(p=>p.type==='stars').slice(0,40); const maxD=Math.min(W,H)*.14
        ctx.save()
        for(let i=0;i<stars.length;i++) for(let j=i+1;j<stars.length;j++){
          const dx=stars[i].x-stars[j].x,dy=stars[i].y-stars[j].y,d=Math.sqrt(dx*dx+dy*dy)
          if(d<maxD){ctx.globalAlpha=(1-d/maxD)*.22; ctx.strokeStyle=`rgb(${ar},${ag},${ab})`; ctx.lineWidth=.6; ctx.beginPath(); ctx.moveTo(stars[i].x,stars[i].y); ctx.lineTo(stars[j].x,stars[j].y); ctx.stroke()}
        }
        ctx.restore()
      }

      // Particles
      particles.forEach((p,i)=>{
        p.life++; p.x+=p.vx; p.y+=p.vy
        const prog=p.life/p.maxLife
        let alpha=prog<.15?(prog/.15)*p.opacity:prog>.75?((1-prog)/.25)*p.opacity:p.opacity
        alpha=Math.max(0,Math.min(1,alpha))
        ctx.save()
        if(p.type==='stars'){
          const tw=.45+.55*Math.sin(time*.038+p.x*.14); ctx.globalAlpha=alpha*tw
          ctx.shadowColor=`rgb(${p.r},${p.g},${p.b})`; ctx.shadowBlur=p.size*4.5
          ctx.fillStyle=`rgb(${p.r},${p.g},${p.b})`; ctx.beginPath(); ctx.arc(p.x,p.y,p.size*.55,0,Math.PI*2); ctx.fill()
        } else if(p.type==='dust'){
          ctx.globalAlpha=alpha*.75
          const gr=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.size); gr.addColorStop(0,`rgb(${p.r},${p.g},${p.b})`); gr.addColorStop(1,'transparent')
          ctx.fillStyle=gr; ctx.beginPath(); ctx.arc(p.x,p.y,p.size,0,Math.PI*2); ctx.fill()
        } else {
          ctx.globalAlpha=alpha; ctx.fillStyle=`rgb(${p.r},${p.g},${p.b})`
          const angle=Math.atan2(p.vy,p.vx); ctx.beginPath(); ctx.ellipse(p.x,p.y,p.size,p.size*.42,angle,0,Math.PI*2); ctx.fill()
        }
        ctx.restore()
        if(p.life>=p.maxLife||p.x<-60||p.x>W+60||p.y<-60||p.y>H+60) st.particles[i]=spawn(st.scene)
      })

      st.raf=requestAnimationFrame(draw)
    }
    st.raf=requestAnimationFrame(draw)
    return()=>{cancelAnimationFrame(st.raf); window.removeEventListener('resize',resize)}
  },[spawn])

  // React to scene changes from context
  useEffect(()=>{
    const st=stateRef.current
    const sc=scene in SCENES ? scene : 'home'
    st.scene=sc
    const s=SCENES[sc]; const c=s.bg.map(parseHex)
    st.tbg1=[...c[0]]; st.tbg2=[...c[1]]; st.tbg3=[...c[2]]
    st.particles.forEach((_,i)=>{if(Math.random()<0.28) st.particles[i]=spawn(sc)})
  },[scene,spawn])

  return <canvas ref={canvasRef} aria-hidden className="fixed inset-0 z-0 pointer-events-none" />
}
