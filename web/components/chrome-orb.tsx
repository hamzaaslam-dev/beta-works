'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

// Ashima 3D simplex noise (MIT), used to ripple the surface.
const NOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
  float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;
  return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
uniform float uTime;
uniform float uAmp;
vec3 warp(vec3 p){
  vec3 n=normalize(p);
  float d=snoise(n*.9+vec3(0.,0.,uTime*.18))*.6+snoise(n*1.8-uTime*.12)*.18;
  return n*(1.+d*uAmp);
}
`

/** A liquid chrome form that reflects the brand cobalt, ripples over time and leans toward the pointer. */
export function ChromeOrb({ className = '' }: { className?: string }) {
  const holder = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = holder.current!
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      return // No WebGL: the hero is complete without it.
    }
    const small = window.innerWidth < 768
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 1.75))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    el.appendChild(renderer.domElement)

    // Reflection environment: a studio room plus two cobalt light panels and one warm one.
    const room = new RoomEnvironment()
    const panel = (color: number, intensity: number, pos: [number, number, number], size: [number, number]) => {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(...size),
        new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(intensity), side: THREE.DoubleSide })
      )
      m.position.set(...pos)
      m.lookAt(0, 0, 0)
      room.add(m)
    }
    panel(0x4566ff, 9, [-6, 1, 2], [6, 10])
    panel(0x2a3cff, 6, [5, -3, -4], [8, 4])
    panel(0xffe6c8, 3, [3, 6, 3], [3, 3])
    const pmrem = new THREE.PMREMGenerator(renderer)
    const envMap = pmrem.fromScene(room, 0.03).texture

    const scene = new THREE.Scene()
    scene.environment = envMap
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50)
    camera.position.set(0, 0, 7)

    const uniforms = { uTime: { value: 0 }, uAmp: { value: 0.26 } }
    const material = new THREE.MeshPhysicalMaterial({
      color: 0xe8ecff,
      metalness: 1,
      roughness: 0.08,
      clearcoat: 1,
      clearcoatRoughness: 0.12,
    })
    material.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms)
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', `#include <common>\n${NOISE}`)
        .replace(
          '#include <beginnormal_vertex>',
          // Rebuild the normal from two nearby warped points so reflections follow the ripples.
          `vec3 wn = normalize(position);
           vec3 wt = normalize(cross(wn, abs(wn.y) > .99 ? vec3(1.,0.,0.) : vec3(0.,1.,0.)));
           vec3 wb = cross(wn, wt);
           vec3 w0 = warp(position);
           vec3 objectNormal = normalize(cross(warp(position + wt * .01) - w0, warp(position + wb * .01) - w0));`
        )
        .replace('#include <begin_vertex>', 'vec3 transformed = w0;')
    }
    const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(1, small ? 48 : 96), material)
    scene.add(orb)

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 }
    let visible = true
    let raf = 0
    const clock = new THREE.Clock()

    const layout = () => {
      const { clientWidth: w, clientHeight: h } = el
      if (!w || !h) return
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      // Desktop: sits right of the headline. Phone: centred in the top half.
      const wide = w / h > 1
      orb.position.set(wide ? 1.55 : 0, wide ? 0.1 : 0.15, 0)
      orb.scale.setScalar(wide ? 1.25 : 0.95)
    }

    const render = () => {
      const t = reduced ? 4 : clock.getElapsedTime()
      uniforms.uTime.value = t
      pointer.x += (pointer.tx - pointer.x) * 0.05
      pointer.y += (pointer.ty - pointer.y) * 0.05
      orb.rotation.y = t * 0.12 + pointer.x * 0.6
      orb.rotation.x = pointer.y * 0.4
      // Scrolling away melts the form a little more.
      const scroll = Math.min(window.scrollY / window.innerHeight, 1)
      uniforms.uAmp.value = 0.26 + scroll * 0.2
      renderer.render(scene, camera)
    }
    const loop = () => {
      render()
      raf = requestAnimationFrame(loop)
    }
    const play = () => {
      cancelAnimationFrame(raf)
      if (visible && !reduced) loop()
      else render()
    }

    const ro = new ResizeObserver(() => {
      layout()
      render()
    })
    ro.observe(el)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      play()
    })
    io.observe(el)
    const move = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', move, { passive: true })
    el.classList.add('opacity-100')

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', move)
      orb.geometry.dispose()
      material.dispose()
      envMap.dispose()
      pmrem.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return (
    <div
      ref={holder}
      aria-hidden
      className={`opacity-0 transition-opacity duration-[1.6s] ease-out-expo [&>canvas]:block [&>canvas]:h-full [&>canvas]:w-full ${className}`}
    />
  )
}
