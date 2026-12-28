'use client'
import { useEffect, useRef } from 'react'

/* Red silk behind the closing call to action and the footer: a WebGL shader of slow satin folds in 100Bold red (#C8102E).
   Runs only while on screen, draws one still frame for people who turn motion off, and falls back to the CSS gradient
   on .pr-end when WebGL is missing. */
const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'
const FS = `precision mediump float;uniform vec2 r;uniform float t;
const vec3 RED=vec3(.784,.063,.180);
float h(vec2 u){return sin(u.x*2.2+t*.25+sin(u.y*1.6-t*.18)*1.8)+.6*sin(u.x*1.1-u.y*2.4+t*.15)+.35*sin(u.y*3.1+u.x*.7+t*.32);}
void main(){vec2 c=gl_FragCoord.xy/r;vec2 u=vec2(c.x*r.x/r.y,(1.-c.y)*1.15);
 float e=.004;float a=h(u),bx=h(u+vec2(e,0.)),by=h(u+vec2(0.,e));vec3 n=normalize(vec3((a-bx)/e*.22,(a-by)/e*.22,1.));
 vec3 L=normalize(vec3(-.4,.5,.75));float d=max(dot(n,L),0.);float s=pow(max(dot(reflect(-L,n),vec3(0.,0.,1.)),0.),14.);
 float band=smoothstep(-1.6,1.8,a);float k=pow(band*d,1.3);
 vec3 col=RED*(.05+.8*k+.3*s*band);
 col=min(col,RED*1.05);
 col*=1.-.5*exp(-pow((c.x-.5)/.32,2.)-pow((c.y-.66)/.22,2.));
 col*=mix(.45,1.,smoothstep(0.,.5,c.y));
 gl_FragColor=vec4(col,1.);}`

export default function Silk() {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current
    const gl = cv && cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' })
    if (!gl) return
    const sh = (type, src) => { const o = gl.createShader(type); gl.shaderSource(o, src); gl.compileShader(o); return o }
    const pr = gl.createProgram()
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr)
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return
    gl.useProgram(pr)
    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(pr, 'p')
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
    const uR = gl.getUniformLocation(pr, 'r'), uT = gl.getUniformLocation(pr, 't')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let t = 4, last = 0, raf = 0, on = false
    const size = () => {
      const k = Math.min(window.devicePixelRatio || 1, 1.5)
      cv.width = Math.round(cv.clientWidth * k); cv.height = Math.round(cv.clientHeight * k)
      gl.viewport(0, 0, cv.width, cv.height)
    }
    const draw = () => { gl.uniform2f(uR, cv.width, cv.height); gl.uniform1f(uT, t); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4) }
    const loop = (n) => { if (!on) return; t += Math.min(0.05, (n - (last || n)) / 1000); last = n; draw(); raf = requestAnimationFrame(loop) }
    size(); draw(); cv.dataset.on = '1'
    const ro = new ResizeObserver(() => { size(); draw() }); ro.observe(cv)
    const io = new IntersectionObserver(([e]) => {
      if (still) return
      on = e.isIntersecting; last = 0
      cancelAnimationFrame(raf); if (on) raf = requestAnimationFrame(loop)
    })
    io.observe(cv)
    return () => { on = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); gl.getExtension('WEBGL_lose_context')?.loseContext() }
  }, [])
  return <canvas ref={ref} className="pr-silk" aria-hidden="true" />
}
