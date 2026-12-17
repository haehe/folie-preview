var Jl=Object.defineProperty;var Xl=(e,t,r)=>t in e?Jl(e,t,{enumerable:!0,configurable:!0,writable:!0,value:r}):e[t]=r;var ie=(e,t,r)=>Xl(e,typeof t!="symbol"?t+"":t,r);import{d3 as p,d4 as jo,d5 as ti,d6 as Q,d7 as U,d8 as ri,d9 as Sr,da as eo,db as Ql,dc as oi,dd as It,de as es,df as to,dg as Ze,dh as ts,di as ta,dj as Vr,dk as rs,dl as pt,dm as To,dn as os,dp as as,dq as co,dr as ai,ds as ns,dt as is,du as ls,dv as Ot,dw as We,dx as ro,dy as ss,dz as us,dA as fs,dB as oo,dC as ni,dD as ii,dE as cs,dF as ps,dG as ms,dH as ut,dI as hs,dJ as ds,dK as gs,dL as ka,dM as po,dN as Ca,dO as Sa,dP as _s,dQ as Ea,dR as ra,dS as vs,dT as oa,dU as bs,dV as $s,dW as ws,dX as xs,dY as Mo,dZ as Er,d_ as ys,d$ as zs,e0 as ks,e1 as Cs,e2 as li,e3 as Ss,e4 as Es,e5 as Ls}from"./compute-engine-chunk-UMF7DJYD-I3sCI8Nv.js";import{Z as si}from"./compute-engine-chunk-EPQBOIX4-V4QUKRGs.js";import{az as Ps,K as Fs}from"./compute-engine-chunk-GWH7EXMQ-BOemhCwH.js";import{T as qo}from"./compute-engine-chunk-7SGWDGIK-CEsGxtZC.js";import{c as _,aY as Is,b as k,O as ar,T as V,aI as ao,aZ as Ge,cN as ui,jR as Ns,aS as At,bx as As,bj as fi,aP as js,aQ as aa,b7 as ci,a2 as Ts,b0 as La,w as Ms,aR as na}from"./compute-engine-chunk-3ML7YZCG-BwNbZgdx.js";import{Z as pi}from"./compute-engine-chunk-GRCAVB6X-DrzFJxRH.js";import{n as Pa}from"./compute-engine-chunk-PYWK5YJO-Bi1RvOE0.js";import{c as B,a4 as nr,g as Ve,P as ir,aY as K,h as Mt,aZ as rt,a_ as mi,$ as Or,av as no,F as er,W as xt,G as qs,al as Rs,bd as Gs,bf as Vs,Y as Os,x as Bs}from"./compute-engine-chunk-MZ7EMIZ4-K0aECDQP.js";import{o as se,J as Xt,q as Us,a5 as Hs,l as Ds}from"./compute-engine-chunk-PSQZ3JCG-CDzJteAQ.js";var Fa=2**24,Br=new WeakMap;function Lr(e,t){return Number.isInteger(e)&&Number.isInteger(t)&&e>=-Fa&&t<=Fa&&e<=t}function Ia(e,t,r,o,a){if(!e.boundVars||!Lr(r,o))return;let n=Br.get(e.boundVars);n||Br.set(e.boundVars,n=new Map);let i=e.var(t);i!==void 0&&n.set(t,{min:r,max:o,code:a,reference:i})}function Na(e){e.boundVars&&Br.delete(e.boundVars)}function hi(e,t,r,o=0){var s;if(o>32)return;if(V(e))return!e.isComplex&&Lr(e.re,e.re)?{min:e.re,max:e.re,code:String(e.re)}:void 0;if(k(e)){let f=t.boundVars?(s=Br.get(t.boundVars))==null?void 0:s.get(e.symbol):void 0;return f&&f.reference===t.var(e.symbol)?f:void 0}if(!_(e)||to(e)||!r(e.operator)||!["Add","Subtract","Negate","Multiply"].includes(e.operator))return;let a=e.ops.map(f=>hi(f,t,r,o+1));if(a.some(f=>f===void 0))return;let n=a;if(e.operator==="Negate"&&n.length===1){let f=n[0];return{min:-f.max,max:-f.min,code:`(-(${f.code}))`}}if(e.operator==="Subtract"&&n.length===2){let[f,u]=n,c=f.min-u.max,m=f.max-u.min;return Lr(c,m)?{min:c,max:m,code:`(${f.code} - ${u.code})`}:void 0}if(!["Add","Multiply"].includes(e.operator)||n.length===0)return;let i=e.operator==="Multiply",l=n[0];for(let f of n.slice(1)){let u=i?[l.min*f.min,l.min*f.max,l.max*f.min,l.max*f.max]:[l.min+f.min,l.max+f.max],c=Math.min(...u),m=Math.max(...u);if(!Lr(c,m))return;l={min:c,max:m,code:`(${l.code} ${i?"*":"+"} ${f.code})`}}return l}var Ws=new Set(["Add","Subtract","Negate","Multiply","Divide","Rational","Power","Sqrt","Root"]);function di(e){if(V(e))return!e.isComplex&&e.isFinite===!0;if(!_(e)||!Ws.has(e.operator))return!1;if(e.operator==="Power"){let t=e.ops[1];if(t===void 0||!V(t)||!(Math.abs(t.re)<=4096))return!1}return e.ops.every(di)}function tr(e){if(!di(e))return;let t=V(e)?e:e.evaluate();return V(t)&&!t.isComplex&&t.isFinite===!0?t:void 0}function Ur(e){if(!V(e))return;let t=e.numericValue,r=typeof t=="number"?new se(t):t.bignumRe;return r!==void 0&&r.isFinite()?r:void 0}function gi(e,t,r){let o=()=>{let n=se.ZERO;for(let i of e){let l=Ur(i);if(l===void 0)return;n=n.add(l)}if(t.length>0){let i=se.ZERO;for(let l of t){let s=Ur(l);if(s===void 0)return;i=i.add(s)}n=n.add(i.mul(se.PI))}return n},a=se.precision;try{se.precision=50;let n=o();if(n===void 0)return;if(n.isZero())return r(n);let i=n.significand<0n?-n.significand:n.significand,l=n.exponent+i.toString().length;if(l>1e4)return;se.precision=Math.max(50,l+30);let s=o();return s===void 0?void 0:r(s)}finally{se.precision=a}}var Zs=26e6,Ys=5e4,Ks=1e-4,Js=`
uniform highp uint _gpu_zero_u;
highp float _gpu_opq(highp float v) {
  return uintBitsToFloat(floatBitsToUint(v) ^ _gpu_zero_u);
}

highp vec2 _gpu_two_sum(highp float fa, highp float fb) {
  highp float a = _gpu_opq(fa);
  highp float b = _gpu_opq(fb);
  highp float s = _gpu_opq(a + b);
  highp float bb = _gpu_opq(s - a);
  return vec2(s, _gpu_opq(a - _gpu_opq(s - bb)) + _gpu_opq(b - bb));
}

highp vec2 _gpu_two_prod(highp float fa, highp float fb) {
  highp float a = _gpu_opq(fa);
  highp float b = _gpu_opq(fb);
  highp float p = _gpu_opq(a * b);
  highp uint ua = floatBitsToUint(a);
  highp uint ub = floatBitsToUint(b);
  if (!(abs(p) >= 1e-30 && abs(p) <= 1e30) || (ua & 0x7F800000u) == 0u || (ub & 0x7F800000u) == 0u) return vec2(p, 0.0);
  highp uint up = floatBitsToUint(p);
  highp uint ma = (ua & 0x7FFFFFu) | 0x800000u;
  highp uint mb = (ub & 0x7FFFFFu) | 0x800000u;
  highp uint mp = (up & 0x7FFFFFu) | 0x800000u;
  highp int sc = int((ua >> 23) & 0xFFu) + int((ub >> 23) & 0xFFu) - 300;
  highp int s = int((up >> 23) & 0xFFu) - 150 - sc;
  highp uint a1 = ma >> 12;
  highp uint a0 = ma & 0xFFFu;
  highp uint b1 = mb >> 12;
  highp uint b0 = mb & 0xFFFu;
  highp uint lo = a0 * b0 + ((a1 * b0 + a0 * b1) << 12) + ((a1 * b1) << 24);
  highp uint d = lo - (mp << uint(s));
  highp int r = (d & 0x80000000u) != 0u ? -int(~d + 1u) : int(d);
  highp float sgn = ((ua ^ ub) & 0x80000000u) != 0u ? -1.0 : 1.0;
  highp int h = sc / 2;
  return vec2(p, sgn * float(r) * uintBitsToFloat(uint(h + 127) << 23) * uintBitsToFloat(uint(sc - h + 127) << 23));
}

highp vec4 _gpu_xred_fix(highp vec4 a) {
  highp float r = a.x;
  highp float lo = a.y;
  highp float k = floor(_gpu_opq((r + lo) * 0.636619772) + 0.5);
  highp vec2 t = _gpu_two_sum(r, -(k * 1.5703125));
  r = t.x;
  lo += t.y;
  t = _gpu_two_sum(r, -(k * 4.8375129699707031e-4));
  r = t.x;
  lo += t.y;
  lo -= k * 7.5495336204767227e-8 + k * 2.5632829192545614e-12;
  highp float q = a.z + k;
  return vec4(r, lo, q - 4.0 * floor(q / 4.0), a.w);
}

highp vec4 _gpu_xred(highp float x, highp float khi, highp float klo, highp float xmax) {
  highp vec2 pe = _gpu_two_prod(x, khi);
  highp vec2 qe = _gpu_two_prod(x, klo);
  highp float p = pe.x;
  highp float k = floor(_gpu_opq(p * 0.636619772) + 0.5);
  highp float kh = floor(k / 4096.0);
  highp float kl = k - kh * 4096.0;
  highp vec2 s = _gpu_two_sum((kh * 1.5703125) * 4096.0, kl * 1.5703125);
  highp float r = _gpu_opq(p - s.x);
  highp vec2 t = _gpu_two_sum(r, -(kh * 4.8375129699707031e-4) * 4096.0);
  r = t.x;
  highp float lo = t.y;
  t = _gpu_two_sum(r, -(kl * 4.8375129699707031e-4));
  r = t.x;
  lo += t.y;
  t = _gpu_two_sum(r, -(kh * 7.5495336204767227e-8) * 4096.0);
  r = t.x;
  lo += t.y;
  t = _gpu_two_sum(r, -(kl * 7.5495336204767227e-8));
  r = t.x;
  lo += t.y;
  lo -= k * 2.5632829192545614e-12 + k * 6.1230317691118863e-17;
  t = _gpu_two_sum(r, -s.y);
  r = t.x;
  lo += t.y;
  t = _gpu_two_sum(r, pe.y);
  r = t.x;
  lo += t.y;
  t = _gpu_two_sum(r, qe.x);
  r = t.x;
  lo += t.y + qe.y;
  return _gpu_xred_fix(vec4(r, lo, k, abs(x) <= xmax ? 1.0 : 0.0));
}

highp vec4 _gpu_xred_add(highp vec4 a, highp vec4 b) {
  highp vec2 s = _gpu_two_sum(a.x, b.x);
  return _gpu_xred_fix(vec4(s.x, a.y + b.y + s.y, a.z + b.z, a.w * b.w));
}

highp vec2 _gpu_xsin(highp vec4 a) {
  highp vec2 rr = _gpu_two_sum(a.x, a.y);
  highp float rh = rr.x;
  highp float rl = rr.y;
  highp float r2 = rh * rh;
  highp float ts = (rh * r2) * (-0.166666667 + r2 * (8.33333333e-3 + r2 * (-1.98412698e-4 + r2 * 2.75573192e-6)));
  highp vec2 sn = _gpu_two_sum(rh, (rl - 0.5 * rl * r2) + ts);
  highp vec2 p2 = _gpu_two_prod(rh, rh);
  highp float tc = (p2.x * p2.x) * (4.16666667e-2 + p2.x * (-1.38888889e-3 + p2.x * (2.48015873e-5 + p2.x * -2.75573192e-7)));
  highp vec2 c1 = _gpu_two_sum(1.0, -0.5 * p2.x);
  highp vec2 cs = _gpu_two_sum(c1.x, c1.y + (-0.5 * (p2.y + 2.0 * rh * rl) + tc));
  if (a.z == 0.0) return sn;
  if (a.z == 1.0) return cs;
  if (a.z == 2.0) return -sn;
  return -cs;
}

highp float _gpu_xfract(highp vec2 s, highp float ohi, highp float olo, highp float ok) {
  highp float sx = _gpu_opq(s.x);
  highp float sy = _gpu_opq(s.y);
  highp vec2 pe = _gpu_two_prod(sx, ohi);
  highp vec2 a = _gpu_two_sum(pe.x, -floor(pe.x));
  highp float small = a.y + (pe.y + sy * ohi + sx * olo);
  highp float h = _gpu_opq(a.x + small);
  if (h >= 1.0) {
    highp float d = _gpu_opq(a.x - 1.0) + small;
    h = d >= 0.0 ? d : 0.99999994;
  }
  if (h < 0.0) {
    h = _gpu_opq(h + 1.0);
    if (h >= 1.0) h = 0.99999994;
  }
  return ok > 0.5 ? h : uintBitsToFloat(0x7FC00000u);
}

highp float _gpu_xhash_sin(highp vec4 a, highp float ohi, highp float olo) {
  return _gpu_xfract(_gpu_xsin(a), ohi, olo, a.w);
}

highp float _gpu_xhash_cos(highp vec4 a, highp float ohi, highp float olo) {
  highp float q = a.z + 1.0;
  return _gpu_xfract(_gpu_xsin(vec4(a.x, a.y, q - 4.0 * floor(q / 4.0), a.w)), ohi, olo, a.w);
}
`,Ro=new WeakMap;function Aa(e){let t=e.naming;if(t===void 0)return;let r=Ro.get(t);return r===void 0&&(r={bounds:[],warnings:[]},Ro.set(t,r)),r}function Xs(e,t){let r=e.naming===void 0?void 0:Ro.get(e.naming),o=[],a=[];if(r===void 0)return{bounds:o,warnings:a};for(let{bound:n,text:i}of r.bounds)t.includes(i)&&!o.some(l=>l.operand===n.operand&&l.maxAbs===n.maxAbs)&&o.push({...n});for(let{warning:n,text:i}of r.warnings)t.includes(i)&&!a.some(l=>l.code===n.code&&l.value===n.value)&&a.push({...n});return{bounds:o,warnings:a}}var Qs=new Set(["Sin","Cos","Tan","Cot","Sec","Csc"]);function Hr(e){let t=tr(e);return t===void 0?void 0:t.re}function _i(e){if(!_(e))return!1;let t=r=>{let o=Hr(r);return o!==void 0&&Math.abs(o)>=1e3};if(e.operator==="Multiply"&&e.ops.some(t))return!0;if(e.operator==="Divide"){let r=e.ops[1]===void 0?void 0:Hr(e.ops[1]);if(r!==void 0&&r!==0&&Math.abs(r)<=.001)return!0}return e.operator==="Dot"&&e.ops.some(r=>(_(r,"List")||_(r,"Tuple"))&&r.ops.some(t))?!0:e.ops.some(_i)}function eu(e){let t=(r,o,a)=>{if(!_(r))return!1;if(Qs.has(r.operator))return a||r.ops.some(_i)||r.ops.some(n=>t(n,!1,!1));if(!o)return r.ops.some(n=>t(n,!1,!1));switch(r.operator){case"Multiply":{let n=r.ops.some(i=>{let l=Hr(i);return l!==void 0&&Math.abs(l)>=1e3});return r.ops.some(i=>t(i,!0,a||n))}case"Divide":{let n=r.ops[1]===void 0?void 0:Hr(r.ops[1]),i=n!==void 0&&n!==0&&Math.abs(n)<=.001;return t(r.ops[0],!0,a||i)||r.ops[1]!==void 0&&t(r.ops[1],!1,!1)}case"Negate":case"Add":case"Subtract":case"Abs":return r.ops.some(n=>t(n,!0,a));default:return r.ops.some(n=>t(n,!1,!1))}};return t(e,!0,!1)}function vi(e,t){return t===void 0||t.size===0||!_(e)?!1:t.has(e.operator)||e.ops.some(r=>vi(r,t))}function bi(e,t){var r,o;return k(e)?((r=t.varsKeys)==null?void 0:r.has(e.symbol))===!0?!0:((o=t.boundVars)==null?void 0:o.has(e.symbol))===!0?!1:e.value===void 0:!1}function Go(e,t){if(k(e))return e.type.matches("integer")?2**24:bi(e,t)?1/0:void 0;let r=a=>{if(V(a)){if(a.isComplex)return;let n=a.re;return Number.isInteger(n)&&Math.abs(n)<2**24?1:Number.isInteger(n*256)&&Math.abs(n)<2**16?256:void 0}if(k(a))return a.type.matches("integer")?1:void 0;if(_(a)){if(["Floor","Ceil","Round","Truncate"].includes(a.operator))return a.nops===1&&a.ops[0]!==void 0&&Go(a.ops[0],t)!==void 0?1:void 0;if(["Add","Subtract","Negate"].includes(a.operator)){let n=1;for(let i of a.ops){let l=r(i);if(l===void 0)return;l===256&&(n=256)}return n}if(a.operator==="Multiply")return a.ops.every(n=>r(n)===1)?1:void 0}},o=r(e);if(o!==void 0)return o===1?2**24:2**16}function tu(e,t,r){let o,a=e;if(_(e,"Multiply")&&e.nops===2){let[d,g]=V(e.ops[0])?[e.ops[0],e.ops[1]]:[e.ops[1],e.ops[0]];if(!V(d)||d.isComplex||!Number.isFinite(d.re)||Math.abs(d.re)>Ys)return;o=d,a=g}if(!_(a,"Sin")&&!_(a,"Cos")||p.isComplexValued(a))return;let n=a.ops[0];if(n===void 0)return;let i=[],l=[],s=[],f=d=>V(d)&&!d.isComplex&&Number.isFinite(d.re),u=d=>r(d)==="scalar"&&!p.isComplexValued(d),c=e.engine,m=(d,g,v)=>{if(!u(v))return!1;let b=Go(v,t);return b===void 0?!1:(i.push({k:d,pi:g,x:v,exactBelow:b}),!0)},h=d=>{let g=tr(d);if(g!==void 0)return l.push(g),!0;let v=p.piMultiple(d),b=v===void 0?void 0:tr(v);if(b!==void 0)return s.push(b),!0;let $=v!==void 0,z=v??d;if(_(z,"Negate")&&z.ops[0]!==void 0)return m(c.number(-1),$,z.ops[0]);if(_(z,"Multiply")){let P=z.ops.findIndex(f);if(P>=0){let N=z.ops.filter((j,x)=>x!==P);return N.length!==1?!1:m(z.ops[P],$,N[0])}}if(!$&&_(z,"Dot")&&z.nops===2){let[P,N]=z.ops,[j,x]=_(N,"List")||_(N,"Tuple")?[P,N]:[N,P];if(!(_(x,"List")||_(x,"Tuple"))||!x.ops.every(f)||r(j)!==x.nops||j.isPure===!1)return!1;let w=I=>{if(k(j))return bi(j,t)?1/0:void 0;if(_(j,"List")||_(j,"Tuple")){let S=j.ops[I];return S===void 0?void 0:Go(S,t)}};for(let I=0;I<x.nops;I++){if(x.ops[I].re===0)continue;let S=w(I);if(S===void 0)return!1;i.push({k:x.ops[I],pi:!1,x:{vector:j,index:I},exactBelow:S})}return!0}return m(c.One,$,z)};if((_(n,"Add")?n.ops:[n]).every(h)&&!(i.length===0||i.length>4))return{outer:o,trig:a.operator,terms:i,literals:l,piFactors:s}}function ja(e,t){if(e===void 0)return{hi:1,lo:0,residual:0};let r=se.precision;try{se.precision=50;let o=Ur(e)??new se(e.re);t&&(o=o.mul(se.PI));let a=Math.fround(o.toNumber()),n=o.sub(new se(a)),i=Math.fround(n.toNumber()),l=Math.abs(n.sub(new se(i)).toNumber());return{hi:a,lo:i,residual:l}}finally{se.precision=r}}function ru(e){if(!Number.isFinite(e))return e;let t=Math.fround(e);return t>e&&(t=Math.fround(t*(1-2**-24))),t}var ou=["x","y","z","w"];function ia(e,t,r,o,a,n,i){if(vi(t,a.foldExcludedOps)||!eu(t))return;let l=b=>{var z;let $=i();return(z=Aa(a))==null||z.warnings.push({text:$,warning:{code:"float32-unsafe-argument",kind:"correctness",value:t.toString(),message:`The operand of \`${e}\` amplifies a trigonometric value by a constant of magnitude 1000 or more, so its float32 value on ${a.language??"a shader"} can have no relation to the exact value (a sine hash such as \`fract(43758.5·sin(12.9898·x))\`). ${b}`}}),$},s=a.language==="glsl"&&r&&n(t)==="scalar"?tu(t,a,n):void 0;if(s===void 0)return l(a.language==="glsl"?"The exact form covers `Mod(O·sin(Σ K·x + c), 1)` (or `cos`, or a `Dot` with a list of numbers) with |O| ≤ 50000 and each x an input or an integer-valued expression.":"This target has no exact form.");let f;if(s.literals.length+s.piFactors.length>0&&(f=gi(s.literals,s.piFactors,b=>{let $=se.PI.div(2),z=b.div($).round(),P=b.sub(z.mul($)),N=z.sub(z.div(4).floor().mul(4)).toNumber(),j=Math.fround(P.toNumber()),x=Math.fround(P.sub(new se(j)).toNumber());return{hi:j,lo:x,q:N}}),f===void 0))return l("The constant term of the trigonometric argument is too large to reduce exactly.");let u=t.engine,c=ja(s.outer,!1),m=[],h=[];for(let b of s.terms){let $=ja(b.k,b.pi),z,P;if("vector"in b.x){let j=b.x.vector,x=_(j,"List")||_(j,"Tuple")?j.ops[b.x.index]:void 0;z=x!==void 0?o(x):`(${o(j)}).${ou[b.x.index]}`,P=u.function("At",[b.x.vector,u.number(b.x.index+1)]).toString()}else z=o(b.x),P=b.x.toString();let N=ru(Math.min(Zs/Math.abs($.hi),$.residual>0?Ks/(Math.abs(c.hi)*$.residual):1/0,b.exactBelow));m.push(`_gpu_xred(${z}, ${U($.hi,"glsl")}, ${U($.lo,"glsl")}, ${U(N,"glsl")})`),h.push({operand:P,maxAbs:N})}f!==void 0&&(f.hi!==0||f.lo!==0||f.q!==0)&&m.push(`vec4(${U(f.hi,"glsl")}, ${U(f.lo,"glsl")}, ${U(f.q,"glsl")}, 1.0)`);let d=m.reduce((b,$)=>`_gpu_xred_add(${b}, ${$})`),g=`_gpu_xhash_${s.trig==="Sin"?"sin":"cos"}(${d}, ${U(c.hi,"glsl")}, ${U(c.lo,"glsl")})`,v=Aa(a);for(let b of h)v==null||v.bounds.push({bound:b,text:g});return g}var $i=new Set([..."abs acos acosh all any arrayLength asin asinh atan atan2 atanh".split(" "),..."atomicAdd atomicAnd atomicCompareExchangeWeak atomicExchange atomicLoad atomicMax atomicMin atomicOr atomicStore atomicSub atomicXor".split(" "),..."bitcast ceil clamp cos cosh countLeadingZeros countOneBits countTrailingZeros cross degrees determinant distance dot dot4I8Packed dot4U8Packed dpdx dpdxCoarse dpdxFine dpdy dpdyCoarse dpdyFine exp exp2 extractBits faceForward firstLeadingBit firstTrailingBit floor fma fract frexp fwidth fwidthCoarse fwidthFine insertBits inverseSqrt ldexp length log log2 max min mix modf normalize pack2x16float pack2x16snorm pack2x16unorm pack4x8snorm pack4x8unorm pack4xI8 pack4xI8Clamp pack4xU8 pack4xU8Clamp pow quadBroadcast quadSwapDiagonal quadSwapX quadSwapY quantizeToF16 radians reflect refract reverseBits round saturate select sign sin sinh smoothstep sqrt step storageBarrier subgroupAdd subgroupAll subgroupAnd subgroupAny subgroupBallot subgroupBroadcast subgroupBroadcastFirst subgroupElect subgroupExclusiveAdd subgroupExclusiveMul subgroupInclusiveAdd subgroupInclusiveMul subgroupMax subgroupMin subgroupMul subgroupOr subgroupShuffle subgroupShuffleDown subgroupShuffleUp subgroupShuffleXor subgroupXor tan tanh textureBarrier textureDimensions textureGather textureGatherCompare textureLoad textureNumLayers textureNumLevels textureNumSamples textureSample textureSampleBaseClampToEdge textureSampleBias textureSampleCompare textureSampleCompareLevel textureSampleGrad textureSampleLevel textureStore transpose trunc unpack2x16float unpack2x16snorm unpack2x16unorm unpack4x8snorm unpack4x8unorm unpack4xI8 unpack4xU8 workgroupBarrier workgroupUniformLoad".split(" "),..."bool f16 f32 i32 u32 array atomic ptr sampler sampler_comparison buffer_view".split(" "),...[2,3,4].flatMap(e=>["","f","h","i","u"].map(t=>`vec${e}${t}`)),...[2,3,4].flatMap(e=>[2,3,4].flatMap(t=>["","f","h"].map(r=>`mat${e}x${t}${r}`))),..."texture_1d texture_2d texture_2d_array texture_3d texture_cube texture_cube_array texture_depth_2d texture_depth_2d_array texture_depth_cube texture_depth_cube_array texture_depth_multisampled_2d texture_external texture_multisampled_2d texture_storage_1d texture_storage_2d texture_storage_2d_array texture_storage_3d".split(" ")]);function au(e,t,r,o){let a=o===1?"f32":`vec${o}f`,n=o===1?4:o===2?8:16;return{symbol:e,name:t,struct:`CE_List_${a}`,group:r.group,binding:r.binding,element:a,components:o,lengthOffset:0,dataOffset:n,stride:n,minBindingSize:2*n}}function nu(e){let t=new Set,r=`
`;for(let o of e)t.has(o.struct)||(t.add(o.struct),r+=`struct ${o.struct} { len: u32, data: array<${o.element}> }
`);for(let o of e)r+=`@group(${o.group}) @binding(${o.binding}) var<storage, read> ${o.name}: ${o.struct};
`;return r}function wi(e,t){return t===1?`_gpu_sbat_${e}`:`_gpu_sbatp${t}_${e}`}function xi(e,t){return`_gpu_sb${e}_${t}`}function iu(e){return`f32(min(${e}.len, arrayLength(&${e}.data)))`}function lu(e,t){return new RegExp(`(?<![\\w$.])${t}\\.(len|data)\\b`).test(e)}function su(e){let t=new Set,r="",o=new RegExp("(?<![\\w$])_gpu_sb(at|atp[234]|sum|prod|max|min|mean)_([A-Za-z_]\\w*)\\s*\\(","g"),a;for(;(a=o.exec(e))!==null;){let n=`${a[1]}_${a[2]}`;if(t.has(n))continue;t.add(n);let i=a[1],l=a[2];i==="at"?r+=Ta(l,1):i.startsWith("atp")?r+=Ta(l,Number(i.slice(3))):r+=uu(i,l)}return r}function Ta(e,t){let r=t===1?"f32":`vec${t}f`,o=t===1?"_gpu_nan()":`${r}(_gpu_nan())`;return`
fn ${wi(e,t)}(_gpu_i: f32) -> ${r} {
  // 1-based; negative counts from the end; anything else → NaN. The list
  // has ${e}.len elements, and a len above the elements that the buffer
  // holds gives NaN. The float guard runs before the int cast; the int
  // guard catches the rounding of f32(len) above 2^24.
  let _gpu_n = ${e}.len;
  let _gpu_b = f32(_gpu_n);
  if (_gpu_n > arrayLength(&${e}.data) || _gpu_isnonfinite(_gpu_i) || !(_gpu_i >= -_gpu_b && _gpu_i <= _gpu_b) || _gpu_i != floor(_gpu_i) || _gpu_i == 0.0) {
    return ${o};
  }
  let _gpu_k = i32(_gpu_i);
  let _gpu_j = select(i32(_gpu_n) + _gpu_k, _gpu_k - 1, _gpu_k > 0);
  if (_gpu_j < 0 || u32(_gpu_j) >= _gpu_n) {
    return ${o};
  }
  return ${e}.data[_gpu_j];
}
`}function uu(e,t){let r=`fn ${xi(e,t)}() -> f32 {
  // A len above the elements that the buffer holds gives NaN.
  let _gpu_n = ${t}.len;`,o=(l,s)=>`  for (var _gpu_k = ${l}; _gpu_k < _gpu_n; _gpu_k++) {
    ${s}
  }`,a=`${t}.data[_gpu_k]`,n=`_gpu_n > arrayLength(&${t}.data)`;if(e==="max"||e==="min")return`
${r}
  if (_gpu_n == 0u || ${n}) {
    return _gpu_nan();
  }
  var _gpu_a = ${t}.data[0];
${o("1u",`_gpu_a = _gpu_${e}(_gpu_a, ${a});`)}
  return _gpu_a;
}
`;if(e==="mean")return`
${r}
  if (_gpu_n == 0u || ${n}) {
    return _gpu_nan();
  }
  var _gpu_a = 0.0;
${o("0u",`_gpu_a += ${a};`)}
  return _gpu_a / f32(_gpu_n);
}
`;let i=e==="sum";return`
${r}
  if (${n}) {
    return _gpu_nan();
  }
  var _gpu_a = ${i?"0.0":"1.0"};
${o("0u",`_gpu_a ${i?"+=":"*="} ${a};`)}
  return _gpu_a;
}
`}var fu=1e4,cu=1e6,pu=8,mu=2e3,Ma=100;function hu(e,t,r){var l;if(t.userFunctions===void 0||!ui(e))return e;let o=e.engine,a=new _u(o,t,r);if(!a.mentionsUserCall(e))return e;let n;try{n=a.expand(e,yi,du,new Set)}catch(s){if(s===Nt)return e;throw s}if(n===e||!a.sharesACallAcrossBodies())return e;let i=pu*a.sourceSize(e);if(a.writtenSize(n)>i||gu(n,i)>i||n.isValid!==!0)return e;for(let s of a.substituted)(l=t.symbolDeps)==null||l.add(s);return n}var yi=new Set,du="";function gu(e,t){let r=[],o=new Set,a=c=>{if(!o.has(c)){if(o.add(c),_(c))for(let m of c.ops)a(m);r.push(c)}};a(e),r.reverse();let n=[-1],i=new Map,l=(c,m,h)=>{let d=`${c}:${m}:${h}`,g=i.get(d);return g===void 0&&(g=n.length,n.push(c),i.set(d,g)),g},s=new Map;r.forEach((c,m)=>s.set(c,m));let f=new Map([[e,new Set([0])]]),u=0;for(let c of r){let m=f.get(c);if(u+=m.size,u>t)return u;if(!_(c))continue;let h=new Set(ii(c).map(d=>d.index));c.ops.forEach((d,g)=>{let v=f.get(d);if(v===void 0&&f.set(d,v=new Set),h.has(g))for(let b of m)v.add(l(b,s.get(c),g));else for(let b of m)v.add(b)})}return u}var Nt=Symbol("over budget"),_u=class{constructor(e,t,r){ie(this,"engine");ie(this,"target");ie(this,"options");ie(this,"calls",new Map);ie(this,"bodiesOf",new Map);ie(this,"nodes",new WeakMap);ie(this,"frames",[]);ie(this,"mentions",new WeakMap);ie(this,"ids",new WeakMap);ie(this,"idOfSpelling",new Map);ie(this,"paths",new WeakMap);ie(this,"distinctNodes",0);ie(this,"pureSeen",new Set);ie(this,"substituted",new Set);ie(this,"substitutions",0);this.engine=e,this.target=t,this.options=r}isShaderScalar(e){var r,o;let t=(o=(r=this.target).loweredSymbolType)==null?void 0:o.call(r,e);return t==="f32"||t==="float"}isHeadOverridden(e){var t,r,o;return this.options.isOverridden(e)||((t=this.target.unrollSkipHeads)==null?void 0:t.has(e))===!0||((o=(r=this.target).overridesHead)==null?void 0:o.call(r,e))===!0}isUserFunction(e){return this.isHeadOverridden(e)?!1:p.userFunctionLiteral(this.engine,e)!==void 0}sourceSize(e){let t=Sr(e),r=new Set,o=new Set,a=[e];for(;a.length>0;){let n=a.pop();if(o.has(n)||!_(n))continue;o.add(n),a.push(...n.ops);let i=n.operator;if(r.has(i)||!this.isUserFunction(i))continue;r.add(i);let l=p.userFunctionLiteral(this.engine,i);l!==void 0&&(t+=Sr(l.ops[0]),a.push(l.ops[0]))}return t}writtenSize(e){let t=new Map,r=[e],o=new Set;for(;r.length>0;){let s=r.pop();if(!o.has(s)&&(o.add(s),!!_(s)))for(let f of s.ops)t.set(f,(t.get(f)??0)+1),r.push(f)}let a=s=>(t.get(s)??0)>=2&&this.pathCount(s)>=cs,n=new Map,i=s=>{let f=n.get(s);if(f!==void 0)return f;let u=1;if(_(s))for(let c of s.ops)u+=a(c)?1:i(c);return n.set(s,u),u},l=i(e);for(let s of o)a(s)&&(l+=i(s));return l}charge(e){this.pathCount(e)}pathCount(e){let t=this.paths.get(e);if(t!==void 0)return t;let r=1;if(_(e)){for(let o of e.ops)if(r+=this.pathCount(o),r>cu)throw Nt}if(this.paths.set(e,r),this.distinctNodes+=1,this.distinctNodes>fu)throw Nt;return r}checkPure(e){if(!ui(e,this.pureSeen))throw Nt}idOf(e){let t=this.ids.get(e);if(t!==void 0)return t;let r=_(e)?`${e.operator}(${e.ops.map(a=>this.idOf(a)).join(",")})`:JSON.stringify(e.json),o=this.idOfSpelling.get(r);return o===void 0&&(o=this.idOfSpelling.size,this.idOfSpelling.set(r,o)),this.ids.set(e,o),o}callKey(e,t){return`${e}(${t.map(r=>this.idOf(r)).join(",")})`}mentionsUserCall(e){if(!_(e))return!1;let t=this.mentions.get(e);if(t!==void 0)return t;let r=this.isUserFunction(e.operator)||e.ops.some(o=>this.mentionsUserCall(o));return this.mentions.set(e,r),r}sharesACallAcrossBodies(){for(let e of this.bodiesOf.values())if(e.size>1)return!0;return!1}expand(e,t,r,o){if(!_(e)||!this.mentionsUserCall(e)||e.operator==="Function"||this.isHeadOverridden(e.operator))return e;if(t.size>0){let s=this.expandNode(e,t,r,o);return this.charge(s),s}let a=this.nodes.get(e);if(a!==void 0){for(let s of a.keys)this.record(s,r);return a.result}let n={body:r,keys:new Set};this.frames.push(n);let i;try{i=this.expandNode(e,t,r,o)}finally{this.frames.pop()}this.charge(i),this.nodes.set(e,{result:i,keys:n.keys});let l=this.frames[this.frames.length-1];if(l!==void 0&&l.body===r)for(let s of n.keys)l.keys.add(s);return i}record(e,t){let r=this.bodiesOf.get(e);r===void 0&&(r=new Set,this.bodiesOf.set(e,r)),r.add(t);let o=this.frames[this.frames.length-1];o!==void 0&&o.body===t&&o.keys.add(e)}expandNode(e,t,r,o){let a=this.unrolledClause(e,t,r,o);if(a!==void 0)return a;let n=At(e);if((e.operator==="Sum"||e.operator==="Product")&&n.length>0)throw Nt;if(n.length>0){if(e.localScope===void 0)return e;let s=new Set([...t,...n]),f=e.ops.map(c=>this.expand(c,s,r,o));if(f.every((c,m)=>c===e.ops[m]))return e;let u=As(e.localScope,this.engine,e.operator,f);return u===void 0?e:this.engine.function(e.operator,f,{scope:u})}let i=e.ops.map(s=>this.expand(s,t,r,o)),l=e.operator;if(this.isUserFunction(l)&&!t.has(l)&&!o.has(l)){let s=this.callKey(l,i);this.record(s,r);let f=t.size===0,u=f?this.calls.get(s):void 0;if(u!==void 0)return u;for(let m of i)this.checkPure(m);let c=p.substitutedUserFunctionBody(this.engine,l,i,this.target,t.size>0?vu(t):void 0,m=>this.isShaderScalar(m));if(c!==void 0){if(this.substitutions+=1,this.substitutions>mu)throw Nt;o.add(l);let m;try{m=this.expand(c,t,s,o)}finally{o.delete(l)}return this.substituted.add(l),f&&this.calls.set(s,m),m}}if(i.every((s,f)=>s===e.ops[f]))return e;if(l==="Which"){let s=this.nestedWhich(i);if(s!==void 0)return s}return this.engine.function(l,i)}nestedWhich(e){if(e.length<6||e.length%2!==0)return;let t=e[e.length-2];if(!k(t)||t.symbol!=="True")return;let r=this.engine.function("Which",e.slice(e.length-4),{form:"structural"});for(let o=e.length-6;o>=0;o-=2)r=this.engine.function("Which",[e[o],e[o+1],this.engine.True,r],{form:"structural"});return r}unrolledClause(e,t,r,o){let a=e.operator;if(a!=="Sum"&&a!=="Product"||e.nops!==2)return;let[n,i]=e.ops;if(!_(i,"Limits")||i.nops!==3)return;let[l,s,f]=i.ops;if(!this.mentionsUserCall(n)||!k(l))return;let u=l.symbol;if(!V(s)||!V(f))return;let c=s.re,m=f.re;if(!Number.isSafeInteger(c)||!Number.isSafeInteger(m)||m<c)return;let h=m-c+1;if(h>Ma||!ri(h,Sr(n),Ma)||n.isPure!==!0||(this.checkPure(n),p.isComplexValuedUnderIndices(n,[u]))||fi(n).has(u))return;let d=[];for(let g=c;g<=m;g++){let v=n.subs({[u]:this.engine.number(g)});d.push(this.expand(v,t,r,o))}return d.length===1?d[0]:this.engine.function(a==="Sum"?"Add":"Multiply",d,{form:"structural"})}};function vu(e){return{scalarNames:yi,localNames:e}}var Qe=5e4;function mo(e,t,r=Qe){let o=new Map,a=new Map,n=[],i=[],l=new Set,s=[[e,0,qa(e,t==null?void 0:t.isCallerMapped)]];for(;s.length>0;){let C=s[s.length-1],[E,T,R]=C;if(T<R.length){C[1]=T+1;let X=R[T];o.has(X)||s.push([X,0,qa(X,t==null?void 0:t.isCallerMapped)]);continue}if(s.pop(),o.has(E))continue;let q=R.map(X=>o.get(X)),Z=_(E)&&R.length!==E.nops,Y=_(E)?`${Z?`R${E.nops}`:""}${E.operator}(${q.join(",")})`:k(E)?`S${E.symbol}`:`L${JSON.stringify(E.json)}`,J=a.get(Y);J===void 0&&(J=n.length,a.set(Y,J),n.push(E),i.push(q),Z&&l.add(J)),o.set(E,J)}let f=o.get(e),u=n.length,c=new Map,m=C=>{let E=c.get(C);if(E===void 0){let T=n[C];E=_(T)&&!l.has(C)?bu(T):new Array(i[C].length).fill(void 0),c.set(C,E)}return E},h=new Map,d=C=>{let E=h.get(C);if(E===void 0){let T=n[C];E=_(T)&&!l.has(C)?fs(T):i[C].map((R,q)=>q),h.set(C,E)}return E},g=new Map,v=C=>{let E=g.get(C);if(E===void 0){E=new Set;let T=n[C];k(T)&&E.add(T.symbol);for(let R of i[C])for(let q of v(R))E.add(q);g.set(C,E)}return E},b=[new Set],$=[-1],z=[void 0],P=(C,E)=>{for(let T=E;T>=0;T=$[T]){if(b[T].has(C))return!0;let R=z[T];if(R!==void 0){if(R.opaque)return!1;if(R.boundNames.length>0){let q=v(C);if(R.boundNames.some(Z=>q.has(Z)))return!1}}}return!1},N=C=>{var E;for(let T=C;T>=0;T=$[T])if(((E=z[T])==null?void 0:E.inert)===!0)return!0;return!1},j=0,x=[[f,0,0]];for(b[0].add(f),j=1;x.length>0;){let C=x[x.length-1],[E,T,R]=C,q=d(E);if(R>=q.length){x.pop();continue}C[2]=R+1;let Z=q[R],Y=i[E][Z],J=T,X=m(E)[Z];if(X!==void 0&&(J=b.length,b.push(new Set),$.push(T),z.push(X)),j+=1,j>r)return j;if(!N(J)){if(P(Y,J))continue;b[J].add(Y)}x.push([Y,J,0])}let w=new Array(u);for(let C=0;C<u;C++)w[C]=t!==void 0&&t.isCallerMapped(n[C]);let I=new Array(u).fill(0);I[f]=1;for(let C=u-1;C>=0;C--)if(!w[C])for(let E of i[C])I[E]=Math.min(2,I[E]+I[C]);let S=new Array(u);for(let C=0;C<u;C++)S[C]=t!==void 0&&t.share!==!1&&C!==f&&I[C]>=2&&t.mayRecord(n[C]);let L=new Array(u),F=new Array(u),M=0;for(let C=0;C<u;C++){let E=1;for(let R of i[C])E+=L[R];L[C]=E;let T=1;if(w[C])T=E;else for(let R of i[C])T+=S[R]?1:F[R];F[C]=T,S[C]&&(M+=T)}return Math.max(j,M+F[f])}function bu(e){var a;let t=new Array(e.nops).fill(void 0),r=e.operator;if(r==="Block"){let n=At(e);for(let i=0;i<e.nops;i++)t[i]={inert:!1,opaque:!1,boundNames:n};return t}if(r==="Function"||r==="Loop"){let n=At(e);for(let i=0;i<e.nops;i++)t[i]=i===0?{inert:!1,opaque:!0,boundNames:n}:{inert:!0,opaque:!1,boundNames:n};return t}let o=e.operatorDefinition;if((o==null?void 0:o.scoped)===!0){let n=Number.POSITIVE_INFINITY;try{for(let l of((a=o.bindingSites)==null?void 0:a.call(o,e.ops,"post"))??[])l.path.length>0&&(n=Math.min(n,l.path[0]))}catch{n=Number.POSITIVE_INFINITY}Number.isFinite(n)||(n=0);let i=At(e);for(let l=0;l<e.nops;l++)t[l]=l<n?{inert:!1,opaque:!0,boundNames:i}:{inert:!0,opaque:n===0,boundNames:i}}for(let n of ii(e)){let i=t[n.index];t[n.index]={inert:n.inert||((i==null?void 0:i.inert)??!1),opaque:(i==null?void 0:i.opaque)??!1,boundNames:(i==null?void 0:i.boundNames)??[]}}return t}function qa(e,t){if(!_(e))return[];if(e.operator==="When"&&e.nops===2&&(t==null?void 0:t(e))!==!0){if(k(e.ops[1],"True"))return[e.ops[0]];if(k(e.ops[1],"False"))return[]}return e.ops}var yt={__proto__:null,Add:["+",11],Negate:["-",14],Subtract:["-",11],Multiply:["*",12],Divide:["/",13],Equal:["==",8],NotEqual:["!=",8],LessEqual:["<=",9],GreaterEqual:[">=",9],Less:["<",9],Greater:[">",9],And:["&&",4],Or:["||",3],Not:["!",14]},qt=256;function io(e,t){if(!(t<=qt))throw new oa({code:"inline-collection-too-large",kind:"capability",message:`Could not compile \`${e}\`: a constant collection of ${t} elements is above the ${qt} elements a shader array constructor takes on this target. Ship the collection as a texture (a \`storage: sampler2D\` input, read with \`At\`) instead.`})}var $u=new Set(["attribute","const","uniform","varying","buffer","shared","coherent","volatile","restrict","readonly","writeonly","layout","centroid","flat","smooth","noperspective","patch","sample","in","out","inout","precision","invariant","precise","subroutine","lowp","mediump","highp","struct","break","continue","do","for","while","switch","case","default","if","else","discard","return","void","bool","int","uint","float","double","vec2","vec3","vec4","dvec2","dvec3","dvec4","bvec2","bvec3","bvec4","ivec2","ivec3","ivec4","uvec2","uvec3","uvec4","mat2","mat3","mat4","mat2x2","mat2x3","mat2x4","mat3x2","mat3x3","mat3x4","mat4x2","mat4x3","mat4x4","dmat2","dmat3","dmat4","sampler2D","sampler3D","samplerCube","sampler2DArray","sampler2DShadow","samplerCubeShadow","isampler2D","usampler2D","atomic_uint","image2D","true","false","filter","texture","asm","class","union","enum","typedef","template","this","packed","goto","inline","noinline","public","static","extern","external","interface","long","short","half","fixed","unsigned","superp","input","output","hvec2","hvec3","hvec4","fvec2","fvec3","fvec4","sizeof","cast","namespace","using"]),wu=new Set(["alias","break","case","const","const_assert","continue","continuing","default","diagnostic","discard","else","enable","false","fn","for","if","let","loop","override","requires","return","struct","switch","true","var","while","bool","f16","f32","i32","u32","vec2","vec3","vec4","vec2f","vec3f","vec4f","vec2i","vec3i","vec4i","vec2u","vec3u","vec4u","mat2x2","mat2x3","mat2x4","mat3x2","mat3x3","mat3x4","mat4x2","mat4x3","mat4x4","array","atomic","ptr","sampler","sampler_comparison","texture_1d","texture_2d","texture_2d_array","texture_3d","texture_cube","texture_cube_array","texture_multisampled_2d","function","private","workgroup","uniform","storage","read","write","read_write","texture","sample","filter","as","async","attribute","auto","binding","cast","compile","do","enum","extern","external","inline","instance","interface","match","namespace","new","null","of","operator","public","reference","self","set","shared","static","super","template","this","typedef","union","unless","using","virtual","where"]);function xu(e){return e==="wgsl"?wu:e==="glsl"?$u:new Set}function He(e,t){if(xu(t).has(e))throw new Error(`"${e}" is a reserved word in ${t??"this shader language"} and cannot be used as a variable name. Rename it before compiling to a GPU target (fail closed, D6).`);return e}function ho(e,t,r){if(!/\breturn\b/.test(t))return;let o=t.split(`
`),a=o.length===1;for(let n of o){let i=n.length-n.trimStart().length;for(let l of n.matchAll(/\breturn\b/g))if(!(!a&&l.index===i))throw new Error(`Could not compile ${We(e)}: an early \`Return\` here has no ${r.toUpperCase()} lowering — the emitted source would place a \`return\` where the language requires an expression (\`${n.trim()}\`). A shader function returns once, at the end of its body, so a \`Return\` inside a conditional — or one that IS the body's final value — cannot be emitted. Rewrite it as a conditional VALUE, or evaluate instead.`)}}function Ra(e,t,r){let o=t.includes(`
`);if(!o&&!/\breturn\b/.test(t))return;let a=r.toUpperCase(),n=(o?t.split(`
`)[0]:t).trim();throw new Error(`Could not compile ${We(e)}: this route emits a single ${a} EXPRESSION, but the body lowers to ${o?"a statement sequence":"a bare `return` statement"} (\`${n}${o?"…":""}\`). ${a} has no expression-level block or immediately-invoked function to wrap statements in, so there is no valid emission for this position. Compile a statement body with compile() instead — that route emits a function body.`)}function Rt(e,t,r){let o=Ot(t);if(o===void 0)return;let a=r.toUpperCase();if(o==="Assign"){if(r!=="wgsl")return;throw new Error(`Could not compile ${We(e)}: this route emits a single WGSL EXPRESSION, but the body is an assignment. WGSL assignment is a STATEMENT (unlike GLSL, where it is an operator), so the emitted \`… = <target> = <value>\` is not valid source. Compile a statement body with compile() instead — that route emits a function body.`)}throw new Error(`Could not compile ${We(e)}: this route emits a single ${a} EXPRESSION, but the body is a declaration. A declaration is a STATEMENT in ${a}, so the emitted \`${r==="wgsl"?"var s: f32":"float s"}\`-shaped source is not valid in an expression position — and it carries no initializer, so the declared value would be silently DROPPED. Compile a statement body with compile() instead — that route emits a function body.`)}function oe(e){return(e==null?void 0:e.language)==="wgsl"?"vec2f":"vec2"}function Ga(e,t,r){let o=ts(e,t);return`${oe(r)}(${U(o.re,r==null?void 0:r.language)}, ${U(o.im,r==null?void 0:r.language)})`}function Ae(e){return(e==null?void 0:e.language)==="wgsl"?"vec3f":"vec3"}function Va(e,t,r){var o,a;if(_(e)&&["Rgb","Hsv","Hsl","Tuple"].includes(e.operator)&&!to(e,(o=r.cse)==null?void 0:o.harvestOptions)&&!((a=r.foldExcludedOps)!=null&&a.has(e.operator))){let n="_gpu_srgb_to_oklch(";if(t.startsWith(n)&&t.endsWith(")"))return`_gpu_srgb_roundtrip(${t.slice(n.length,-1)})`}return`_gpu_oklch_to_srgb(${t})`}var yu=new Set(["Rgb","Hsv","Hsl","Oklab","Oklch"]),zu=new Set(["oklch","oklab","lab","rgb","hsl","hsv"]);function Oa(e,t,r){let o=e.slice(0,3),a=`${Ae(r)}(${o.map(n=>t(n)).join(", ")})`;return o.every(n=>V(n)&&n.im===0&&Number.isFinite(n.re))?a:`_gpu_finite_color(${a})`}function Fe(e,t,r,o){var n;if(_(t,"List"))throw new Error(`Could not compile \`${e}\`: a list is not a color — a color operand must be a color, a color string or a tuple of 3 or 4 components.`);if(!_(t)||t.operator!=="Tuple"){if(eo(t))throw new Error(`Could not compile \`${e}\`: this operator takes a COLOR, and a tuple is color COMPONENTS, not a color. Build a color from the components first — \`AsRgb((r, g, b))\` reads them as 0-1 sRGB, and \`ColorFromColorspace(components, space)\` reads them in any named space.`);if(Ql(t))throw new Error(`Could not compile \`${e}\`: cannot settle the color space of the operand at compile time — it holds a converted color at one of the positions its value comes from, and a shader color is a bare vector with no run-time tag, so the channels cannot be converted back to OKLCh.`);return k(t)&&(o==null?void 0:o.loweredSymbolType)!==void 0&&((n=il.get(o.loweredSymbolType))==null||n.add(t.symbol)),ku(r(t),oi(t))}let a=t.ops;if(a.length<3||a.length>4)throw new Error(`Could not compile \`${e}\`: a tuple of ${a.length} components is not a color — a color tuple has 3 components, or 4 with the fourth read as alpha.`);return et(e,a),Bt(a.slice(0,3),Ae(o)),`_gpu_srgb_to_oklch(${Ae(o)}(${a.slice(0,3).map(i=>r(i)).join(", ")}))`}function Et(e,t,r,o){if(!(_(t)&&t.operator==="Tuple")&&eo(t)){let a=p.aggregateComponentCount(t);if(a===4&&zi(e),a!==void 0&&a!==3)throw new Error(`Could not compile \`${e}\`: a tuple of ${a} components is not a color — color components are 3 channels, or 4 with the fourth read as alpha.`);return`_gpu_srgb_to_oklch(${r(t)})`}return Fe(e,t,r,o)}function ku(e,t){switch(t){case"rgb":return`_gpu_srgb_to_oklch(${e})`;case"oklab":return`_gpu_oklab_to_oklch(${e})`;case"hsl":return`_gpu_srgb_to_oklch(_gpu_hsl_to_rgb(${e}))`;case"hsv":return`_gpu_srgb_to_oklch(_gpu_hsv_to_rgb(${e}))`;default:return e}}function et(e,t){t.length<=3||zi(e)}function zi(e){throw new Error(`Could not compile \`${e}\`: an alpha (4th) operand is not representable on the GPU target — color values are \`vec3\` (OKLCh) end to end, with no alpha channel. Drop the alpha operand and pass it separately (e.g. as a uniform) at the framebuffer boundary.`)}function ge(e,t){var o;let r=(o=t[0])==null?void 0:o.engine;if(r===void 0)return!1;try{let a=r.function(e,[...t],{form:"structural"}).type;return rt(mi(a.type))}catch{return!1}}function go(e,t){if(bs(e,t)==="complex")throw new Error(`Could not compile \`${e}\`: its value is not real for these operands, and the shader targets have no complex lane for it`)}function _e(e,t,r){return p.isComplexValued(e)?t(e):(It(void 0,e),`${oe(r)}(${t(e)}, 0.0)`)}function de(e,t,r,o,a=!1){if(!p.foldValueImpure(t))return r(t);if(!p.canHoist(o)||!a&&G(t)!=="scalar")throw new Error(`Could not compile \`${e}\`: an impure (Random) operand cannot be bound to a temporary at this position — a repeated draw would shift every later value in the shader.`);De(e,[t],o);let n=p.tempVar(o),i=a?oe(o):o.language==="wgsl"?"f32":"float",l=o.language==="wgsl"?`var ${n}: ${i}`:`${i} ${n}`;return p.hoistStatement(o,`${l} = ${r(t)};`),qe([t],o),n}function ki(e){var r;let t=(r=e.hoist)==null?void 0:r.unit;if(t!==void 0)return _(t,"Assign")?t.ops[1]:_(t,"Declare")?p.declareValueOperand(t.ops):t}var _t;function Cu(e,t){let r=0;for(;r<e.length&&r<t.length&&e[r]===t[r];)r+=1;if(r===t.length)return!0;if(r===e.length||r===0)return!1;let o=e[r-1];if(!_(o))return!1;let a=(s,f)=>s===f||k(s)&&s.engine._getSymbolValue(s.symbol)===f,n=o.ops,i=n.findIndex(s=>a(s,e[r])),l=-1;for(let s=n.length-1;s>=0&&l<0;s--)a(n[s],t[r])&&(l=s);return i>=0&&l>=0&&i<l}var Ci=Symbol("gpuDrawOrder");function lo(e){let t=new Error(e);return t[Ci]=!0,t}function Su(e){let t=new Set,r=o=>{if(t.has(o))return!1;if(t.add(o),k(o)){if(!p.foldValueImpure(o))return!1;let a=o.engine._getSymbolValue(o.symbol);return a!==void 0&&r(a)}if(!_(o))return!1;if(sa(o)){let a=o.engine.lookupDefinition(o.operator);if(!ao(a)||a.operator.isUserFunctionDefinition||a.operator.drawsRandom!==!0)return!0}return o.ops.some(r)};return r(e)}function cr(e){return _t!==void 0&&p.foldValueImpure(e)}function Eu(e,t,r){if(_t!==void 0||!(e instanceof Error)||e[Ci]!==!0||r===void 0||Su(r))return;let o={inline:!1,reordered:!1};_t=o;let a;try{a=t()}finally{_t=void 0}if(o.reordered)throw e;return a}var Vo=new WeakMap;function De(e,t,r){if(_t!==void 0)return;let o=()=>{throw lo(`Could not compile \`${e}\`: an operand that draws a random value would be bound to a temporary ahead of the rest of its statement, and a draw written before it would then come after it.`)},a=r.hoist,n=ki(r),i=a===void 0?void 0:Vo.get(a),l=t.find(v=>p.foldValueImpure(v))??t[0],s=1,f=2,u=new Map,c=v=>{let b=u.get(v);if(b!==void 0)return b;let $=0;if(v===l)$=s;else if(i!=null&&i.has(v))$=0;else if(k(v))$=p.foldValueImpure(v)?f:0;else if(_(v)){for(let z of v.ops)if($=c(z),$!==0)break;$===0&&sa(v)&&($=f)}return u.set(v,$),$},m=()=>{if(n===void 0)return!1;let v=new Map,b=t.reduce(($,z)=>$+rr(z,v),0);return rr(n,v)===b},h=(v,b)=>{let $=b.get(v);if($!==void 0)return $;let z=v===l?1:0;if(_(v))for(let P of v.ops)z+=h(P,b);return b.set(v,z),z},d=n===void 0?0:c(n);d===f&&o();let g=n!==void 0&&h(n,new Map)>1;(d===0||g)&&!m()&&o()}function qe(e,t){let r=t.hoist;if(r===void 0)return;let o=Vo.get(r)??new Set;for(let a of e)o.add(a);Vo.set(r,o)}var Dr=[2,3,4];function Si(e){return(e?[["_gpu_fmod","f32"],...Dr.map(t=>[`_gpu_fmod${t}`,`vec${t}f`])]:[["_gpu_fmod","float"],...Dr.map(t=>[`_gpu_fmod${t}`,`vec${t}`])]).map(([t,r])=>e?`fn ${t}(x: ${r}, y: ${r}) -> ${r} {
  let r = x % y;
  let p = sign(r) * sign(y);
  return (r - y * ((p - abs(p)) * 0.5)) % y;
}`:`${r} ${t}(${r} x, ${r} y) {
  ${r} r = mod(mod(x, y), y);
  r = r + y * (1.0 - step(0.0, r * sign(y)));
  return r - y * step(abs(y), r * sign(y));
}`).join(`
`)}var Lu=`
${Si(!1)}
`,Pu=`
${Si(!0)}
`;function Ei(e,t,r,o){if(p.isComplexValued(e)||p.isComplexValued(t))return;let a=o.language==="wgsl",n=G(e),i=G(t),l=m=>m==="scalar"||typeof m=="number";if(!l(n)||!l(i))return;if(n==="scalar"&&i==="scalar")return`_gpu_fmod(${r(e)}, ${r(t)})`;if(typeof n=="number"&&typeof i=="number"&&n!==i)return;let s=typeof n=="number"?n:i,f=ce(s,a),u=n==="scalar"?`${f}(${r(e)})`:r(e),c=i==="scalar"?`${f}(${r(t)})`:r(t);return`_gpu_fmod${s}(${u}, ${c})`}var Fu=`
fn _gpu_tanh(x: f32) -> f32 {
  return select(tanh(x), sign(x), abs(x) > 10.0);
}
${Dr.map(e=>`fn _gpu_tanh${e}(x: vec${e}f) -> vec${e}f {
  return select(tanh(x), sign(x), abs(x) > vec${e}f(10.0));
}`).join(`
`)}
`;function Ba(e,t,r){if(r.language!=="wgsl")return`tanh(${t(e)})`;let o=G(e);return o==="scalar"?`_gpu_tanh(${t(e)})`:typeof o=="number"?`_gpu_tanh${o}(${t(e)})`:`tanh(${t(e)})`}function Li(e){let t="0x7FFFFFFFu",r="0x7F800000u",o=[1,...Dr],a=f=>f===1?"":`${f}`,n=(f,u)=>`_gpu_isnan${a(f)}(${u})`,i=(f,u,c,m)=>e?`select(${u}, ${c}, ${m})`:f===1?`(${m} ? ${c} : ${u})`:`mix(${u}, ${c}, ${m})`,l=[];for(let f of o){let u=e?f===1?"f32":`vec${f}f`:f===1?"float":`vec${f}`;for(let[c,m,h]of[["_gpu_isnan",">","greaterThan"],["_gpu_isnonfinite",">=","greaterThanEqual"]]){let d=`${c}${a(f)}`;if(e){let g=f===1?"u32":`vec${f}u`,v=f===1?"bool":`vec${f}<bool>`,b=$=>f===1?$:`${g}(${$})`;l.push(`fn ${d}(x: ${u}) -> ${v} {
  return (bitcast<${g}>(x) & ${b(t)}) ${m} ${b(r)};
}`)}else f===1?l.push(`bool ${d}(float x) {
  return (floatBitsToUint(x) & ${t}) ${m} ${r};
}`):l.push(`bvec${f} ${d}(vec${f} x) {
  return ${h}(floatBitsToUint(x) & ${t}, uvec${f}(${r}));
}`)}}let s=(f,u,c,m)=>e?`fn ${f}(${u.map(h=>`${h}: ${c}`).join(", ")}) -> ${c} {
  return ${m};
}`:`${c} ${f}(${u.map(h=>`${c} ${h}`).join(", ")}) {
  return ${m};
}`;for(let f of o){let u=e?f===1?"f32":`vec${f}f`:f===1?"float":`vec${f}`,c=a(f);for(let v of["max","min"])l.push(s(`_gpu_${v}${c}`,["a","b"],u,i(f,i(f,`${v}(a, b)`,"b",n(f,"b")),"a",n(f,"a"))));l.push(s(`_gpu_clamp${c}`,["x","lo","hi"],u,i(f,i(f,i(f,"min(max(x, lo), hi)","hi",n(f,"hi")),"lo",n(f,"lo")),"x",n(f,"x")))),l.push(s(`_gpu_sign${c}`,["x"],u,i(f,"sign(x)","x",n(f,"x"))));for(let v of["sin","cos"]){let b=`_gpu_isnonfinite${c}(x)`;if(e){let $=f===1?"bitcast<f32>(bits)":`${u}(bitcast<f32>(bits))`;l.push(`fn _gpu_${v}${c}(x: ${u}) -> ${u} {
  let bits = 0x7fc00000u;
  return select(${v}(x), ${$}, ${b});
}`)}else{let $=f===1?"intBitsToFloat(0x7FC00000)":`${u}(intBitsToFloat(0x7FC00000))`;l.push(s(`_gpu_${v}${c}`,["x"],u,i(f,`${v}(x)`,$,b)))}}let m=v=>f===1?v:`${u}(${v})`;l.push(s(`_gpu_hermite${c}`,["t"],u,`t * t * (${m("3.0")} - 2.0 * t)`));let h=e||f===1?"e0 == e1":"equal(e0, e1)",d=e||f===1?"x < e0":"lessThan(x, e0)",g=i(f,`_gpu_hermite${c}(min(max((x - e0) / (e1 - e0), ${m("0.0")}), ${m("1.0")}))`,i(f,m("1.0"),m("0.0"),d),h);l.push(s(`_gpu_smoothstep${c}`,["e0","e1","x"],u,i(f,i(f,i(f,g,"x",n(f,"x")),"e1",n(f,"e1")),"e0",n(f,"e0"))))}return l.join(`
`)}function Xe(e,t,r,o){if(ju.test(r)||nt(t,o))return`${e}(${r})`;let a=G(t);return a==="scalar"?`_gpu_${e}(${r})`:typeof a=="number"?`_gpu_${e}${a}(${r})`:`${e}(${r})`}var _o=34028234663852886e22;function Pi(e){let t=G(e);return t==="scalar"?e.type.matches("finite_real"):typeof t!="number"?!1:e.type.matches("list<finite_real>")||e.type.matches(`tuple<${Array(t).fill("finite_real").join(", ")}>`)}var Iu=new Set(["Add","Subtract","Negate","Sin","Cos","Tanh","Arctan","Abs","Floor","Ceil","Round","Truncate","Fract","Sign","Clamp","Min","Max","ElementMin","ElementMax","Mod","Smoothstep","Random"]);function nt(e,t){var o;let r=!1;if(!Pi(e)){let a=t.gpuParameterFacts;if(a===void 0||a.size===0||G(e)!=="scalar")return!1;r=!0}return((o=Fi(t,r))==null?void 0:o.finite(e))===!0}function Fi(e,t){var h;let r=(h=e.cse)==null?void 0:h.harvestOptions;if(r===void 0)return;let o=e.gpuParameterFacts,a=e.userFunctions===void 0?void 0:Ni.get(e.userFunctions),n=d=>a==="all"||(a==null?void 0:a.has(d))===!0,i=new Map,l=new Set,s=d=>{var g,v;return((g=e.varsKeys)==null?void 0:g.has(d))===!0||((v=r.isVarsKey)==null?void 0:v.call(r,d))===!0},f=d=>{var g;if(!(s(d.symbol)||((g=e.boundVars)==null?void 0:g.has(d.symbol))===!0)&&e.var(d.symbol)===void 0)return d.engine._getSymbolValue(d.symbol)},u=d=>{var b,$,z,P,N;let g=i.get(d);if(g!==void 0)return g;let v=!1;if(V(d))v=d.type.matches("finite_real")&&d.im===0&&Math.abs(d.re)<=_o;else if(k(d)&&((b=o==null?void 0:o.get(d.symbol))==null?void 0:b.finite)===!0)v=!0;else if(k(d)&&n(d.symbol))v=!1;else if(k(d)){let j=f(d),x=j??d.engine._getSymbolValue(d.symbol),w=s(d.symbol),I=w&&(($=d.valueDefinition)==null?void 0:$.isConstant)!==!0&&(e.var(d.symbol)===d.symbol||((z=e.hostInputVars)==null?void 0:z.has(d.symbol))===!0);v=(j!==void 0||((P=d.valueDefinition)==null?void 0:P.inferredType)!==!0)&&(!t||j!==void 0||Pi(d))&&(!w||I)&&(x===void 0||!l.has(d.symbol)&&(l.add(d.symbol),u(x))),l.delete(d.symbol)}else if(_(d)&&((N=r.isOverriddenOperator)==null?void 0:N.call(r,d.operator))!==!0&&d.ops.every(u)){if(d.unknowns.length===0){let j=d.N(),x=j.re;if(Number.isFinite(x)&&Math.abs(x)<=_o&&(!t||j.im===0))return i.set(d,!0),!0}d.operator==="Multiply"?v=m(d.ops):d.operator==="List"||d.operator==="Tuple"?v=!0:d.operator==="Divide"?v=V(d.op2)&&d.op2.isSame(0)===!1:o!==void 0&&(d.operator==="Mod"||d.operator==="Smoothstep")&&!d.type.matches("finite_real")?v=d.operator==="Mod"?V(d.op2)&&d.op2.isSame(0)===!1:V(d.op1)&&V(d.op2)&&!d.op1.isSame(d.op2):v=Iu.has(d.operator)}return i.set(d,v),v},c=(d,g=0)=>{if(V(d))return d.im===0&&Number.isFinite(d.re)?Math.abs(d.re):void 0;if(_(d)&&(d.operator==="List"||d.operator==="Tuple")){let P=0;for(let N of d.ops){let j=c(N,g+1);if(j===void 0)return;P=Math.max(P,j)}return P}if(k(d)){let P=o==null?void 0:o.get(d.symbol);if((P==null?void 0:P.finite)===!0)return P.magnitude;if(n(d.symbol))return;let N=f(d);if(N!==void 0&&g<8)return c(N,g+1)}else if(_(d)&&(d.operator==="Sin"||d.operator==="Cos"||d.operator==="Tanh")&&(d.type.matches("real")||t&&u(d.op1)))return 1;let v=d.type.type;if(typeof v!="object"||v.kind!=="numeric")return;let{lower:b,upper:$}=v;if(b===void 0||$===void 0)return;let z=Math.max(Math.abs(b),Math.abs($));return Number.isFinite(z)?z:void 0},m=d=>{let g=0,v=1;for(let b of d){let $=c(b);$===void 0?g+=1:v*=Math.max(1,$)}return g>1?!1:Number.isFinite(v)&&v<=_o/2};return{finite:u,magnitude:d=>c(d)}}var Ii=new WeakMap,Ni=new WeakMap;function Ai(e){let t=new Set,r=(o,a)=>{if(_(o)){if(!a)for(let n of At(o))t.add(n);(o.operator==="Assign"||o.operator==="Declare")&&k(o.op1)&&t.add(o.op1.symbol);for(let n of o.ops)r(n,!1)}};return r(e,!0),t}function Nu(e,t){var I;let r=t.userFunctions,o=(I=t.cse)==null?void 0:I.harvestOptions;if(r===void 0||o===void 0)return;let a=e.engine,n=S=>{var L,F,M;return((L=o.isOverriddenOperator)==null?void 0:L.call(o,S))===!0||((F=t.unrollSkipHeads)==null?void 0:F.has(S))===!0||((M=t.overridesHead)==null?void 0:M.call(t,S))===!0},i=new Set,l=!1,s=new Map,f=S=>{if(s.has(S))return s.get(S);let L;if(!n(S))try{L=p.userFunctionLiteral(a,S)}catch(F){if(F instanceof Error&&F.name==="CancellationError")throw F;l=!0}return s.set(S,L),L},u=[],c=new Map,m=new Set,h=new Set,d=new Map,g=0,v=[[e,void 0]],b=(S,L)=>{if(c.has(S)||!_(L,"Function"))return;let F=L.ops[0],M=Ai(F),C=L.ops.slice(1),E=C.map(T=>aa(T));c.set(S,{names:E,stable:C.map((T,R)=>!ci(T)&&E[R]!==""&&!M.has(E[R]))}),v.push([F,S])},$=(S,L,F)=>{if(k(S)){let q=S.symbol;if(F.has(q)||L!==void 0&&c.get(L).names.includes(q))return;let Z=f(q);if(Z!==void 0)m.add(q),b(q,Z);else if(!h.has(q)){h.add(q);let Y=a._getSymbolValue(q);Y!==void 0&&v.push([Y,void 0])}return}if(!_(S)||l)return;if(++g>1e5){l=!0;return}if(F.size===0){let q=d.get(L);if(q===void 0&&d.set(L,q=new Set),q.has(S))return;q.add(S)}let M=S.operator;(M==="Assign"||M==="Declare")&&k(S.op1)&&i.add(S.op1.symbol);let C=f(M);C!==void 0&&(F.has(M)?m.add(M):u.push({caller:L,callee:M,args:S.ops,bound:F}),b(M,C));let E=L===void 0?[]:c.get(L).names,T=At(S).filter(q=>!E.includes(q));for(let q of T){let Z=f(q);Z!==void 0&&(m.add(q),b(q,Z))}let R=T.length===0?F:new Set([...F,...T]);for(let q of S.ops)$(q,L,R)};for(;v.length>0;){let[S,L]=v.pop();$(S,L,new Set)}if(Ni.set(r,l?"all":i),l||c.size===0)return;let z=new Map;for(let[S,{stable:L}]of c)z.set(S,L.map(F=>F&&!m.has(S)));for(let S of u)S.args.length!==c.get(S.callee).names.length&&z.get(S.callee).fill(!1);let P=new Map;for(let[S,{names:L}]of c)P.set(S,L.map(()=>{}));let N=S=>{if(S.caller===void 0)return t;let{names:L}=c.get(S.caller),F=new Map;L.forEach((C,E)=>{C!==""&&F.set(C,{finite:z.get(S.caller)[E],magnitude:P.get(S.caller)[E]})});let M=new Set(t.boundVars??[]);for(let C of L)C!==""&&M.add(C);return{...t,boundVars:M,gpuParameterFacts:F}},j=(S,L)=>L.size===0?!1:k(S)?L.has(S.symbol):_(S)?L.has(S.operator)||S.ops.some(F=>j(F,L)):!1,x=!0;for(;x;){x=!1;for(let S of u){let L=z.get(S.callee);if(!L.some(M=>M))continue;let F=N(S);S.args.forEach((M,C)=>{L[C]&&(j(M,S.bound)||!nt(M,F))&&(L[C]=!1,x=!0)})}}for(let S=0;S<=c.size;S++){let L=new Map;for(let[F,{names:M}]of c)L.set(F,M.map(()=>-1));for(let F of u){let M=z.get(F.callee),C=L.get(F.callee),E=M.some(T=>T)?Fi(N(F),!0):void 0;F.args.forEach((T,R)=>{let q=M[R]?E==null?void 0:E.magnitude(T):void 0,Z=C[R];C[R]=q===void 0||Z===void 0?void 0:Math.max(Z,q)})}for(let F of L.values())F.forEach((M,C)=>{M===-1&&(F[C]=void 0)});for(let[F,M]of L)P.set(F,M)}let w=new Map;for(let[S,L]of z)w.set(S,L.map((F,M)=>({finite:F,magnitude:F?P.get(S)[M]:void 0})));Ii.set(r,w)}function Au(e,t,r,o,a,n){var f;let i=a.userFunctions===void 0||(f=Ii.get(a.userFunctions))==null?void 0:f.get(e);if(i===void 0)return;let l=Ai(o),s=new Map;return t.forEach((u,c)=>{if(r[c]!==(n?"f32":"float")||l.has(u))return;let m=i[c];(m==null?void 0:m.finite)===!0&&s.set(u,m)}),s.size===0?void 0:s}var ju=/^\(?-?\d+(?:\.\d*)?(?:e[-+]?\d+)?\)?$/,Tu=["sin","cos","sign"],Mu=`
${Li(!1)}
`,qu=`
${Li(!0)}
`;function Ua(e,t,r,o,a){if(r.length!==3||r.some(f=>f==null)||r.some(f=>p.isComplexValued(f)))return;let n=r.map(G);if(e==="clamp"&&n.every(f=>f==="scalar")&&r.every(f=>nt(f,a))){let[f,u,c]=r.map(m=>o(m));return`min(max(${f}, ${u}), ${c})`}if(n.every(f=>f==="scalar"))return`_gpu_${e}(${r.map(f=>o(f)).join(", ")})`;let i=n[t];if(typeof i!="number"||!n.every(f=>f==="scalar"||f===i))return;let l=ce(i,a.language==="wgsl"),s=r.map((f,u)=>n[u]==="scalar"?`${l}(${o(f)})`:o(f));return e==="clamp"&&r.every(f=>nt(f,a))?`min(max(${s[0]}, ${s[1]}), ${s[2]})`:`_gpu_${e}${i}(${s.join(", ")})`}function Pe(e,t,r){return Wr(e,t(e),r)}function Wr(e,t,r){var o;return _(e)?(((o=r==null?void 0:r.operators)==null?void 0:o.call(r,e.operator))??yt[e.operator])===void 0?t:`(${t})`:t}function pr(e,t,r,o){return`${e}(${_e(t,r,o)})`}function Ce(e){return Ze(NaN,e==null?void 0:e.language)}function Ha(e){return e=K(e),rt(mi(e))?!1:Ve(e,"number")}function Ru(e){var r;if(_(e,"List")||_(e,"Tuple"))return e.ops.every(o=>!p.isNonScalarShape(o));if(p.isComplexValued(e))return!0;if(k(e)&&p.localShapeFrameOf(e.symbol)!==void 0){let o=lt(e);return(o==null?void 0:o.value)===void 0||o.value.element==="f"}let t=ee(e);return typeof t=="string"?!0:t.kind==="tuple"?t.elements.every(o=>Ha(o.type)):t.kind==="list"&&((r=t.dimensions)==null?void 0:r.length)===1?Ha(t.elements):!1}function Re(e){let t=p.vectorComponentCount(e);if(t!==void 0)return Ru(e)?t:void 0}function la(e){if(e.length===0)return;let t;for(let r of e){if(!p.isNonScalarShape(r))return;let o=p.aggregateComponentCount(r);if(o===void 0||o<2||o>4||t!==void 0&&o!==t)return;t=o}return t}function Bt(e,t){if(e.length===0)throw new Error(`Could not compile \`${t}\`: an empty tuple/list has no GPU lowering — neither GLSL nor WGSL has a zero-length array type.`);for(let[r,o]of e.entries()){if(!p.isNonScalarShape(o))continue;let a=p.aggregateComponentCount(o),n=a===void 0?"a matrix/tensor value":`${a} component${a===1?"":"s"} — a complex value or a nested tuple/list`;throw new Error(`Could not compile \`${t}\`: element ${r+1} (\`${o.toString()}\`) is itself vector-valued (${n}) and has no GPU lowering; a ${t} constructor takes scalar components.`)}}function Pr(e,t){let r=Re(e);return r===void 0?Ce(t):`${(t==null?void 0:t.language)==="wgsl"?`vec${r}f`:`vec${r}`}(${Ce(t)})`}var vt=new WeakSet,Zr=new WeakSet;function mt(e){let t=new Set,r=o=>{if(t.has(o))return!1;if(t.add(o),k(o)){let n=o.engine._getSymbolValue(o.symbol);return n!==void 0&&r(n)}if(!_(o))return!1;let a=o.operator;return a==="Sum"||a==="Product"||a==="Block"||a==="Loop"?!0:o.ops.some(r)};return r(e)}function Da(e,t){var a,n,i,l;let r=e.engine.lookupDefinition(t),o=[];return ao(r)?o.push((a=r.operator.signature)==null?void 0:a.type):Ge(r)&&o.push((n=r.value.type)==null?void 0:n.type,(l=(i=r.value.value)==null?void 0:i.type)==null?void 0:l.type),o.some(s=>{let f=Os(s);return f==="any"||(f==null?void 0:f.includes("scope"))===!0||(f==null?void 0:f.includes("state"))===!0})}function Gu(e,t,r){if(!_(e))return!1;let o=new Set;return e.ops.some(a=>{if(_(a,"Declare")){let n=a.ops[0];if(k(n))o.add(n.symbol);else if(_(n,"Tuple")||_(n,"List")||_(n,"Delimiter")||_(n,"Sequence"))for(let l of n.ops)k(l)&&o.add(l.symbol);let i=p.declareValueOperand(a.ops);return i!==void 0&&bt(i,t,r)}if(_(a,"Assign")){let n=a.ops[0];return!k(n)||!o.has(n.symbol)?!0:bt(a.ops[1],t,r)}return bt(a,t,r)})}function bt(e,t,r=new Set){if(t.has(e))return!1;if(k(e)){if(Da(e,e.symbol))return!0;if(!p.foldValueImpure(e)||r.has(e.symbol))return!1;let a=e.engine._getSymbolValue(e.symbol);if(a===void 0)return!0;r.add(e.symbol);try{return bt(a,t,r)}finally{r.delete(e.symbol)}}if(!_(e)||!p.foldValueImpure(e))return!1;if(e.operator==="Block")return Gu(e,t,r);let o=e.operator;return o==="Assign"||o==="Declare"||o==="Assume"||e.ops.some(a=>bt(a,t,r))?!0:Da(e,o)}function sa(e){if(!_(e)||e.operator==="WithRandomSeed"||!p.foldValueImpure(e))return!1;if(!e.ops.some(r=>p.foldValueImpure(r)))return!0;let t=e.engine.lookupDefinition(e.operator);return ao(t)?t.operator.drawsRandom||t.operator.isUserFunctionDefinition:Ge(t)}function rr(e,t=new Map){let r=t.get(e);if(r!==void 0)return r;let o=0;if(k(e))o=p.foldValueImpure(e)?1:0;else if(_(e)){for(let a of e.ops)o+=rr(a,t);sa(e)&&(o+=1)}return t.set(e,o),o}function Fr(e,t,r){if(!p.canHoist(r)||vt.has(r.hoist))return;let o=ki(r);if(o===void 0)return;if(e.some(p.hasObservableEffect)){if(e.some($=>bt($,new Set)))return;if(_t===void 0){let $=new Map,z=e.map(N=>rr(N,$)),P=z.reduce((N,j)=>N+j,0);if(rr(o,$)!==P||z.some(N=>N>1)){if(e.some(mt))throw lo("Could not compile the selection: a clause needs statements and draws a random value, and a draw of the rest of the statement could then change places with its draws.");return}}}if(bt(o,new Set(e)))return;let a=r.language==="wgsl",n=e.filter(($,z)=>z%2===1),i=Yr("Which",e),l=n.map($=>i&&G($)==="scalar"?ce(2,a):ye($,a));if(l.some($=>$===void 0)||new Set(l).size!==1)return;let s=l[0];if(!/^(float|vec[234]|f32|vec[234]f)$/.test(s)&&!k(e[e.length-2],"True"))return;let f=r.hoist,u=($,z)=>{let P=f.stmts.length;z&&Zr.add(f);let N;try{N=$()}finally{Zr.delete(f)}let j=f.stmts.splice(P).map(x=>x.replace(/;\s*$/,""));return{code:N,stmts:j}},c=$=>$.map(z=>`  ${z.replace(/\n/g,`
  `)}`),m=$=>/[;{}]\s*$/.test($)?$:`${$};`,h=p.tempVar(r),d=n.find($=>Re($))??null,g=i?`${oe(r)}(${Ce(r)})`:Pr(d,r),v=$=>{if($>=e.length)return[`${h} = ${g}`];let z=e[$],P=e[$+1];if(k(z,"True")){let w=u(()=>t(P,$+1),!0);return[...w.stmts,`${h} = ${w.code}`]}let N=u(()=>t(z,$),$>0),j=u(()=>t(P,$+1),!0),x=[...j.stmts,`${h} = ${j.code}`];return[...N.stmts,`if (${N.code}) {`,...c(x),"} else {",...c(v($+2)),"}"]},b=v(0);return p.hoistStatement(r,a?`var ${h}: ${s};`:`${s} ${h};`,b.map(m).join(`
`)),h}function Vu(e,t,r){if(!t.some(n=>mt(n.body)||n.guard!==void 0&&mt(n.guard))||p.hasObservableEffect(e))return;let o=e.engine,a=t.flatMap(n=>[n.test===void 0?o.True:n.guard===void 0||k(n.guard,"True")?o.False:n.guard,n.body]);if(!Yr("Which",a))return Fr(a,(n,i)=>{let l=t[Math.floor(i/2)];if(i%2===1)return je("Match",l.compileBody,r);let s=l.test;return i===0?s():je("Match",s,r)},r)}function jt(e){return p.canHoist(e)&&!vt.has(e.hoist)}function mr(e){let t=new Set,r=new Set,o=!1,a=n=>{if(!o){if(k(n)){let i=n.symbol;if(r.has(i))return;let l=n.engine._getSymbolValue(i);if(l===void 0)return;r.add(i),a(l),r.delete(i);return}if(_(n)){if(t.has(n)){o=!0;return}t.add(n);for(let i of n.ops)a(i)}}};return a(e),o}var Ou=new Set(["Zeta","HurwitzZeta","LerchPhi","PolyLog","PolyGamma","Digamma","Trigamma","BesselJ","FresnelC","FresnelS","GCD","LCM","Mandelbrot","Julia"]);function hr(e,t){if(t.language!=="wgsl")return!1;let r=new Set,o=new Set,a=n=>{if(k(n)){let l=n.symbol;if(o.has(l))return!1;let s=n.engine._getSymbolValue(l);if(s===void 0)return!1;o.add(l);let f=a(s);return o.delete(l),f}if(!_(n)||r.has(n))return!1;if(r.add(n),Ou.has(n.operator)||p.foldValueImpure(n)&&!n.ops.some(l=>p.foldValueImpure(l)))return!0;let i=n.engine.lookupDefinition(n.operator);return Ge(i)||ao(i)&&i.operator.isUserFunctionDefinition?!0:n.ops.some(a)};return a(e)}function je(e,t,r){let o=p.canHoist(r)?r.hoist:void 0;if(o!==void 0&&Zr.has(o))return Zr.delete(o),t();let a=(o==null?void 0:o.stmts.length)??0,n=o!==void 0&&vt.has(o);o!==void 0&&vt.add(o);let i;try{i=t()}finally{o!==void 0&&!n&&vt.delete(o)}if(o!==void 0&&o.stmts.length>a)throw o.stmts.length=a,lo(`Could not compile \`${e}\`: a conditionally-evaluated branch contains a multi-statement construct (a loop-form Sum/Product, or an impure operand bound to a hoisted temporary). Hoisting it out of the branch would run it unconditionally — a shader conditional is an expression, not a statement — which changes the result whenever the branch draws from the random stream.`);return i}function ft(e,t,r,o){let a=(o==null?void 0:o.language)==="wgsl";return t==="1.0"&&r==="0.0"?`${a?"f32":"float"}(${e})`:a?`select(${r}, ${t}, ${e})`:`((${e}) ? (${t}) : (${r}))`}function vo(e){return(e==null?void 0:e.language)==="wgsl"?"atan2":"atan"}var ji={Less:"lessThan",LessEqual:"lessThanEqual",Greater:"greaterThan",GreaterEqual:"greaterThanEqual",Equal:"equal",NotEqual:"notEqual"},Bu={Less:"<",LessEqual:"<=",Greater:">",GreaterEqual:">=",Equal:"==",NotEqual:"!="};function ua(e,t){return(t==null?void 0:t.language)==="wgsl"?`vec${e}<bool>`:`bvec${e}`}function ot(e,t){return(t==null?void 0:t.language)==="wgsl"?`vec${e}f`:`vec${e}`}function ee(e){return K(e.type.type)}function Ti(e){if(_(e,"Tuple"))return!0;let t=ee(e);return typeof t!="string"&&t.kind==="tuple"}function Wa(e,t){for(let r of t)if(r!=null&&!(!_(r,"List")&&!_(r,"Tuple"))&&G(r)==="array")throw new Error(`Could not compile \`${e}\`: the value \`${r.toString()}\` lowers to a shader ARRAY, and a selection (a GLSL ternary, a WGSL \`select\`) chooses between scalars or vectors only.`)}function bo(e,t,r){if(r.language!=="wgsl")return;let o=a=>_(a)&&a.operator!=="Function"&&(a.operator==="Return"||a.ops.some(o));if(!t.some(o)&&t.some(a=>p.foldValueImpure(a)))throw lo(`Could not compile \`${e}\`: a branch draws a random value, and the WGSL selection \`select(…)\` computes every branch, so a branch that is not taken would still advance the random stream and shift every later draw in the shader.`)}function $o(e,t,r){if(r.language!=="wgsl")return;let o=a=>n=>_(n)&&n.operator!=="Function"&&n.operator!=="Block"&&(n.operator===a||n.ops.some(o(a)));if(!t.some(o("Return"))&&t.some(o("Assign")))throw new Error(`Could not compile \`${e}\`: a branch assigns a variable, and the WGSL selection \`select(…)\` takes expressions, where an assignment is a statement in WGSL. Such a selection compiles as an \`if\` statement only where its value is discarded: a statement of a block that is not the block's value, or a loop body.`)}function me(e){throw new Error(`Could not compile \`Which\`: ${e}`)}function Yr(e,t){return p.liveSelectionArms({operator:e,ops:t}).some(r=>p.isComplexValued(r))}function dr(e,t,r,o,a){if(!o||p.isComplexValued(t))return r;let n=G(t)==="scalar";if(!n||!Ve(t.type.type,"number"))throw new Error(`Could not compile \`${e}\`: the value \`${t.toString()}\` is not a ${n?"number":"scalar"}, and another value of the selection is complex.`);return`${oe(a)}(${r}, 0.0)`}function Mi(e){if(k(e,"True")||k(e,"False"))return;if(_(e,"List")){for(let n of e.ops)k(n,"True")||k(n,"False")||p.isBooleanValued(n)&&!p.isComplexValued(n)&&!p.isNonScalarShape(n)||me(`a literal list condition needs provably boolean scalar cells (\`True\`/\`False\` or a scalar comparison); the cell \`${n.toString()}\` is not one, and the interpreter only selects when every cell evaluates to a boolean.`);let a=e.nops;return(a<2||a>4)&&me(`a ${a}-element list condition has no GPU vector lowering (only vec2–vec4 are shader values).`),a}let t=e.operator,r=_(e)?e.ops:[];if(pi(t)){let a;for(let n of r){p.isComplexValued(n)&&me(`a complex-valued operand (\`${n.toString()}\`) in an element-wise condition is lowered as a \`vec2\` of (re, im), which has no cell meaning in a selection.`),Ti(n)&&me(`a tuple operand (\`${n.toString()}\`) in an element-wise condition has no element-wise reading — the interpreter binds a tuple atomically.`);let i=Re(n);if(i===void 0){p.isNonScalarShape(n)&&me(`the condition operand \`${n.toString()}\` is not a shader scalar and has no static vec2–vec4 shape (an unknown-length list, a matrix, or a 5+-element list).`);continue}a!==void 0&&a!==i&&me(`an element-wise condition mixes vec${a} and vec${i} operands.`),a=i}return a===void 0?void 0:((t==="Equal"||t==="NotEqual")&&r.length>2&&me(`an n-ary \`${t}\` over a collection operand has no faithful element-wise lowering — the interpreter's n-ary form switches shape on how many operands are collections at run time, so no pairwise conjunction matches it.`),ji[t]===void 0&&me(`the relation \`${t}\` has no componentwise shader form.`),a)}if(t==="And"||t==="Or"||t==="Not"){let a;for(let n of r){let i=Mi(n);i!==void 0&&(a!==void 0&&a!==i&&me(`an element-wise \`${t}\` mixes vec${a} and vec${i} operands.`),a=i)}return a}if(p.isComplexValued(e))return;let o=p.vectorComponentCount(e);if(o!==void 0)return e.type.matches("indexed_collection<boolean>")||me(`the condition \`${e.toString()}\` is a collection of \`${e.type.toString()}\`, not of booleans.`),o;p.isNonScalarShape(e)&&me(`the condition \`${e.toString()}\` is not a shader scalar and has no static vec2–vec4 shape.`)}function Za(e,t,r){if(e.length===1)return e[0];if(r.language==="wgsl")return`(${e.join(" & ")})`;let o=ot(t,r);return`${ua(t,r)}(${e.map(a=>`${o}(${a})`).join(" * ")})`}function Uu(e,t,r){if(e.length===1)return e[0];if(r.language==="wgsl")return`(${e.join(" | ")})`;let o=ot(t,r);return`${ua(t,r)}(${e.map(a=>`${o}(${a})`).join(" + ")})`}function qi(e,t,r,o){let a=ua(t,o),n=ot(t,o);if(k(e,"True"))return`${a}(true)`;if(k(e,"False"))return`${a}(false)`;if(_(e,"List"))return`${a}(${e.ops.map(s=>k(s,"True")?"true":k(s,"False")?"false":r(s)).join(", ")})`;let i=e.operator,l=_(e)?e.ops:[];if(pi(i)){let s=o.language==="wgsl"?Bu[i]:ji[i];s===void 0&&me(`the relation \`${i}\` has no componentwise shader form.`);let f=(h,d)=>{let g=d?de(i,h,r,o):r(h);return Re(h)===void 0?`${n}(${g})`:g},u=l.some((h,d)=>d>=1&&d<=l.length-2&&h.isPure===!1),c=l.map(h=>f(h,u&&h.isPure===!1)),m=[];for(let h=0;h<c.length-1;h++)m.push(o.language==="wgsl"?`((${c[h]}) ${s} (${c[h+1]}))`:`${s}(${c[h]}, ${c[h+1]})`);return Za(m,t,o)}if(i==="And"||i==="Or"||i==="Not"){let s=l.map(f=>qi(f,t,r,o));if(i==="Not"){if(s.length!==1)throw new Error("Could not compile `Not`: expected one argument");return o.language==="wgsl"?`(!(${s[0]}))`:`not(${s[0]})`}return i==="And"?Za(s,t,o):Uu(s,t,o)}return!p.isComplexValued(e)&&p.vectorComponentCount(e)!==void 0?r(e):`${a}(${r(e)})`}function Hu(e,t,r){let o;for(let s=0;s<e.length;s+=2){let f=Mi(e[s]);f!==void 0&&(o!==void 0&&o!==f&&me(`the conditions of an element-wise selection mix vec${o} and vec${f}.`),o=f)}if(o===void 0)return null;let a=o,n=ot(a,r),i=s=>{p.isComplexValued(s)&&me(`an element-wise selection cannot have a complex-valued arm (\`${s.toString()}\`) — a compiled complex value is a \`vec2\` of (re, im), which has no cell convention inside a selection.`),Ti(s)&&me(`an element-wise selection cannot have a tuple arm (\`${s.toString()}\`) — a lifted point would be a list of points, which is not a GPU value.`),(k(s,"True")||k(s,"False")||s.type.matches("boolean")||s.type.matches("indexed_collection<boolean>"))&&me(`an element-wise selection cannot have a boolean-valued arm (\`${s.toString()}\`) — a GPU selection produces one numeric vector, and there is no boolean-cell convention. Use numeric arms (e.g. 1 and 0) instead.`);let f=Re(s);if(f===a)return t(s);if(f===void 0&&!p.isNonScalarShape(s))return`${n}(${t(s)})`;me(`the arm \`${s.toString()}\` does not fit the vec${a} shape of the element-wise conditions (the interpreter answers \`incompatible-dimensions\`).`)},l=`${n}(${Ce(r)})`;for(let s=e.length-2;s>=0;s-=2){let f=i(e[s+1]);if(k(e[s],"True")){l=f;continue}let u=qi(e[s],a,t,r);l=r.language==="wgsl"?`select(${l}, ${f}, ${u})`:`mix(${l}, ${f}, ${u})`}return l}function Du(e,t,r,o){let a=d=>{throw new Error(`Could not compile \`${e}\`: ${d}`)};p.isComplexValued(t)&&a(`a complex-valued operand (\`${t.toString()}\`) is lowered as a \`vec2\` of (re, im), which has no element-wise reading — a componentwise shader builtin would treat its real and imaginary parts as two independent elements.`),Re(t)===void 0&&a(`the operand \`${t.toString()}\` has no static vec2–vec4 shape (an unknown-length list, a matrix, or a 5+-element list), so it is not a shader vector and the componentwise builtins do not apply to it.`);let n=r.collection(),i=t.isPure===!1&&!/^[A-Za-z_]\w*$/.test(n);if(e==="Square")return/^[A-Za-z_]\w*$/.test(n)?`(${n} * ${n})`:Kt(n,2,G(t));let l=r.element(n),s=`_gpu_tanh(${n})`;if(l===s||l===`(1.0 / ${s})`)return l.replace(s,`_gpu_tanh${Re(t)}(${n})`);let f=Re(t),u=nt(t,o),c=l,m=l;for(let d of Tu){let g=`_gpu_${d}(${n})`;c=c.split(g).join(u?`${d}(${n})`:`_gpu_${d}${f}(${n})`),m=m.split(g).join(n)}i&&c.split(n).length>2&&a(`the operand \`${t.toString()}\` draws a random value, and the lowering \`${l}\` uses it more than once, so each use would draw again.`);let h=Ri(m.split(n).join("_operand"),"_operand");return h!==void 0&&a(`the scalar shader lowering \`${l}\` is not componentwise — ${h} A shader has no element loop, so a non-componentwise lowering cannot be broadcast over a \`vecN\` at all.`),c}function Ri(e,t){let r=/_gpu_[A-Za-z0-9_]+\s*\(/.exec(e);if(r!==null)return`it calls the preamble helper \`${r[0].slice(0,-1).trim()}\`, which is declared with scalar float/f32 parameters.`;if(t!==void 0){if(/\?|[<>]=?|[=!]=/.test(e))return"it branches on a comparison, which a shader requires to be a scalar bool.";if(!e.includes(t))return"it does not use the operand at all, so its result is a scalar."}}function wo(e,t){if(e===null)return;let r=p.piMultiple(e);return r!==void 0&&G(r)==="scalar"?Ne(r,t,!1):void 0}function Lt(e,t){if(e===null)return;let r=p.imaginaryPiMultiple(e);return r!==void 0&&G(r)==="scalar"?Ne(r,t,!1):void 0}function Ne(e,t,r,o){if(p.isComplexValued(e)||G(e)!=="scalar")return e;if(_(e,"Multiply")&&e.nops===2){let[a,n]=V(e.ops[0])?[e.ops[0],e.ops[1]]:[e.ops[1],e.ops[0]];if(!V(a)||!_(n,"Add"))return e;let i=Ya(n,t,r,a,o);return i===n?e:e.engine.function("Multiply",[a,i])}return _(e,"Add")?Ya(e,t,r,void 0,o):e}function Wu(e,t){if(!_(e)||t.constantFold===!1||e.isPure!==!0||e.unknowns.length>0)return;let r=e.engine;if(!e.symbols.every(l=>r.symbol(l).isConstant)||p.reachesExcludedName(e,t))return;let o=l=>V(l)&&!l.isComplex&&l.isFinite===!0,a=e.evaluate();if(o(a)&&V(a)&&a.isExact)return a;let n=e.N();if(!o(n))return;let i=Math.max(1,Math.ceil(Math.log10(Math.abs(n.re)+1)));return r.precision>=i+12?n:void 0}function Ya(e,t,r,o,a){if(!_(e,"Add"))return e;let n=[],i=[],l=[];for(let u of e.ops){let c=tr(u);if(c!==void 0){n.push(c);continue}if(r){let h=p.piMultiple(u),d=h===void 0?void 0:tr(h);if(d!==void 0){i.push(d);continue}}let m=a===void 0?void 0:Wu(u,a);if(m!==void 0){n.push(m);continue}l.push(u)}if(n.length+i.length===0)return e;let s=gi(n,i,u=>{let c=r?se.PI.mul(t):new se(t);if(o!==void 0){let m=Ur(o);if(m===void 0||m.isZero())return;c=c.div(m.abs())}if(!(u.abs().cmp(c.div(2))<=0))return u.sub(u.div(c).round().mul(c)).toNumber()});if(s===void 0)return e;let f=e.engine;return s===0?l.length===0?f.Zero:l.length===1?l[0]:f.function("Add",l):f.function("Add",[...l,f.number(s)])}function G(e){var o;if(p.isComplexValued(e)||!p.isNonScalarShape(e)&&!Zu(e))return"scalar";let t=Re(e);if(t!==void 0)return t;if((_(e,"List")||_(e,"Tuple"))&&la(e.ops)!==void 0)return"array";if(_(e,"Matrix"))return"matrix";let r=ee(e);return typeof r!="string"&&r.kind==="list"&&(((o=r.dimensions)==null?void 0:o.length)??0)>=2?"matrix":"array"}function Zu(e){let t=ee(e);return B(t,nr)&&!B(t,"string")}function Te(e){return typeof e=="number"?`vec${e}`:e}function Ka(e,t){if(e==null||t===null||t===void 0)return;let r=G(e),o=G(t);if(typeof r=="number")return o==="scalar"||o===r?r:void 0;if(typeof o=="number")return r==="scalar"?o:void 0}function Ja(e,t,r,o){return t===void 0||G(e)!=="scalar"?r(e):`${ot(t,o)}(${r(e)})`}function fa(e){if(_(e,"Matrix")){let r=e.ops[0];if(!_(r)||r.nops===0)return;let o=r.ops,a=_(o[0])?o[0].nops:0;return a>0&&o.every(n=>_(n)&&n.nops===a)?[o.length,a]:void 0}let t=ee(e);if(typeof t!="string"&&t.kind==="list"){let r=t.dimensions;if((r==null?void 0:r.length)===2&&r[0]>0&&r[1]>0)return[r[0],r[1]]}}var xo=/(?:array|[iub]?vec[234]|mat[234]x[234]|atomic|ptr)\s*</y;function Ie(e){let t=e.trim(),r=/^([A-Za-z_]\w*(?:\s*<[^<>()]*>)?(?:\s*\[\d+\])?)\s*\(/.exec(t);if(r===null)return;let o=0,a=r[0].length,n=[];for(let i=r[0].length-1;i<t.length;i++){if((i===0||!/[\w$]/.test(t[i-1]))&&(xo.lastIndex=i,xo.test(t))){let l=1,s=xo.lastIndex;for(;s<t.length&&l>0;s++)t[s]==="<"?l++:t[s]===">"&&l--;if(l>0)return;i=s-1;continue}if(t[i]==="(")++o===1&&(a=i+1);else if(t[i]===","&&o===1)n.push(t.slice(a,i).trim()),a=i+1;else if(t[i]===")"&&--o===0){if(i!==t.length-1)return;let l=t.slice(a,i).trim();return(l!==""||n.length>0)&&n.push(l),{callee:r[1].trim(),argCount:n.length,operands:n}}}}var Ut=/^(?:[iub]?vec[234]|mat[234]|array\s*<|(?:float|f32|int|i32|uint|u32|bool)\s*\[)/,Yu=/^(?:[iub]?vec[234]\s*\[|array\s*<\s*vec)/,Ku=/\b(?:[iub]?vec[234]|mat[234]|array\s*<|(?:float|f32|int|i32|uint|u32|bool)\s*\[)/;function Ju(e,t){let r=new RegExp(`(?:^|\\n)[^\\S\\n]*(?:fn[^\\S\\n]+|[A-Za-z_]\\w*(?:\\[\\d+\\])?[^\\S\\n]+)${e}[^\\S\\n]*\\(([^)]*)\\)`).exec(t);return r===null?!1:!/[iub]?vec[234]|mat[234]|array\s*<|\[\s*\d+\s*\]/.test(r[1])}var Xu=["dot","length","distance","determinant","any","all"];function Qu(e){let t=new RegExp(`\\b(?:${Xu.join("|")})\\s*\\(`,"g"),r="",o=0,a;for(;(a=t.exec(e))!==null;){let n=0,i=-1;for(let l=a.index+a[0].length-1;l<e.length;l++)if(e[l]==="(")n++;else if(e[l]===")"&&--n===0){i=l;break}if(i<0)break;r+=e.slice(o,a.index)+"0.0",o=i+1,t.lastIndex=o}return r+e.slice(o)}function Xa(e){let t=/\b([iub]?vec[234][fhiu]?)\s*\(/g,r;for(;(r=t.exec(e))!==null;){let o=0;for(let a=r.index+r[0].length-1;a<e.length;a++)if(e[a]==="(")o++;else if(e[a]===")"&&--o===0){let n=Qu(e.slice(r.index+r[0].length,a)),i=/\b(?:[iub]?vec[234]|mat[234]|array\s*<|(?:float|f32)\s*\[)/.exec(n);if(i!==null)return`it packs its operands into a \`${r[1]}\` constructor, which has no room for the aggregate \`${i[0].trim()}\` value standing in each slot.`;break}}}function yo(e){let t=0;for(let r of e)if(r==="("||r==="[")t++;else if(r===")"||r==="]")t--;else if(r===" "&&t===0)return`(${e})`;return e}function Ye(e){let t=e.trim();return/^[A-Za-z_]\w*(?:\.\w+|\[\d+\])*$/.test(t)||/^[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?$/.test(t)}function ef(e){return e==null?void 0:e.gpuShapeRules}var Gi=new WeakMap;function tf(e){let t=e[0];return e.length===1&&t!==void 0&&(_(t,"Tuple")||_(t,"PointList"))&&jo(t)}function we(e,t=()=>!0){return typeof e=="function"&&Gi.set(e,t),e}var Vi=new WeakMap;function Ht(e,t){return typeof e=="function"&&Vi.set(e,t),e}function ca(e,t,r){return(o,a)=>{let n=o[t];if(o.length!==2||n===null||n===void 0||Q(n)!==r)return;let i=Ie(a);if(!((i==null?void 0:i.callee)!==e||i.argCount!==1))return new Set([t])}}var Qa=e=>e.length===1&&_(e[0],"List"),en=e=>e.length===1;function Qt(e){let t=[...e].sort((r,o)=>r-o).map(r=>`${r+1}`);return t.length===0?"nowhere":t.length===1?`in argument ${t[0]}`:`in arguments ${t.slice(0,-1).join(", ")} and ${t[t.length-1]}`}function Oi(e,t){let r=Ie(e);return r===void 0?!1:Ut.test(r.callee)?!Yu.test(r.callee):t.has(r.callee)?r.operands.some(o=>Oi(o,t)):!1}function rf(e){if(e===void 0)return;let t=Ie(e);if(t===void 0)return;let r=/^vec([234])f?$/.exec(t.callee);return r===null?void 0:Number(r[1])}function Bi(e,t){let r=Ie(e);if(r===void 0)return;let o=t.get(r.callee);if(o!==void 0){let a=r.operands.map(n=>Oi(n,t));if(a.some(n=>n)){let n=a.findIndex((i,l)=>!i&&!o.has(l));if(n>=0)return`the shader builtin \`${r.callee}\` takes a scalar only ${Qt(o)}, but the emitted call \`${e.trim()}\` has a scalar in argument ${n+1}, where the overload requires the \`vecN\` genType; the scalar is not promoted to a vector.`}}for(let a of r.operands){let n=Bi(a,t);if(n!==void 0)return n}}var of=new Set(["Variance","Hypot","Arctan2","Haversine","GammaLn","Beta","Erf","Erfc","ErfInv","Heaviside","Sinc","FresnelC","FresnelS","BesselJ","Arccot","Arcsch","InverseHaversine","Gamma","Factorial","Digamma","Trigamma","PolyGamma","Zeta","HurwitzZeta","LerchPhi","PolyLog","Sign","Smoothstep"]);function af(e,t){return p.REAL_ONLY_BY_DEFINITION.has(e)||of.has(e)||p.stringHelperIsRealOnly(e,t)}function Ui(e,t,r,o,a,n){var P,N,j;let i=t.map(G);if(typeof n=="function"){if(((P=Gi.get(n))==null?void 0:P(t))===!0)return;let x=(N=Vi.get(n))==null?void 0:N(t,r);if(x!==void 0&&x.size>0)return Ui(e,t.filter((w,I)=>!x.has(I)),r,o,a)}let l=x=>{throw new Error(`Could not compile \`${e}\`: ${x}`)},s=Ie(r),f=()=>{if(s===void 0||s.argCount!==t.length)return;let x=o.vectorOnlySlots.get(s.callee);if(x===void 0)return;let w=i.findIndex((I,S)=>x.has(S)&&I==="scalar");w>=0&&l(`the shader builtin \`${s.callee}\` is declared over the \`vecN\` genType ${Qt(x)} in this language — it has no scalar overload there — but argument ${w+1} lowers to a scalar; the scalar is not promoted to a vector.`)};if(i.every(x=>x==="scalar")){f();return}let u=new Set(i.filter(x=>typeof x=="number")),c=()=>{u.size>1&&l(`its operands lower to shader vectors of different widths (${[...u].map(x=>`vec${x}`).join(", ")}); the componentwise builtins and operators require ONE genType.`)},m=i.includes("matrix"),h=i.includes("array"),d=s;if(d===void 0){let x=(j=yt[e])==null?void 0:j[0];if(x===void 0||!/^[-+*/]$/.test(x)){if(Ye(r))return;(h||m)&&l(`the compound shader lowering \`${r}\` is built from the genType-polymorphic builtins and operators, which have no ${m?"`matN`":"array"} reading, so the operand shapes (${i.map(Te).join(", ")}) have no lowering.`),c();let F=Xa(r);F!==void 0&&l(`the shader lowering \`${r}\` cannot take the non-scalar operand shapes (${i.map(Te).join(", ")}) — ${F}`);return}if(h&&l("an operand lowers to a shader ARRAY (`float[N]` / `array<f32, N>`), which has no arithmetic operators — only scalars, `vecN` and `matN` values do."),!m){c();return}let w=[];for(let F=0;F<i.length;F++){let M=i[F];if(M!=="matrix"){w.push(M);continue}let C=fa(t[F]);if(C!==void 0&&C[1]===1&&C[0]>=2&&C[0]<=4&&_(t[F],"Matrix")){w.push(C[0]);continue}(C===void 0||C[0]!==C[1]||C[0]<2||C[0]>4)&&l(`its operand \`${t[F].toString()}\` lowers to a matrix with no native square \`matN\` (N = 2–4) shader type`+(C!==void 0?` (its dimensions are ${C[0]}×${C[1]})`:" (its dimensions are not statically known)")+`, so the shader operator \`${x}\` has no overload for it.`),w.push({mat:C[0]})}let I=F=>typeof F=="number"?`vec${F}`:F==="scalar"?F:`mat${F.mat}`,S=`(${w.map(I).join(", ")})`,L=new Set(w.flatMap(F=>F==="scalar"?[]:[typeof F=="number"?F:F.mat]));if(!w.some(F=>typeof F=="object")){L.size>1&&l(`its operands lower to shader vectors of different widths ${S}; the componentwise operators require ONE genType.`);return}if(t.length===1){o.matrixNegate||l(`the shader unary \`-\` is declared over scalars and \`vecN\` only in this language; it has no overload for the ${I(w[0])} operand.`);return}if(x!=="*"){w.some(F=>typeof F=="number")&&l(`a \`matN\` and a \`vecN\` operand combine only under \`*\` (matrix-vector product), not \`${x}\`.`),o.matrixArithmetic(x,w.every(F=>typeof F=="object"))||l(`the shader operator \`${x}\` has no overload for the operand shapes ${S}.`),L.size>1&&l(`the componentwise \`${x}\` requires matrices of the SAME dimensions, but the operand shapes are ${S}.`);return}L.size>1&&l(`under \`*\` the matrix and vector dimensions must agree (\`matCxR * vecC\`, \`matKxR * matCxK\`), but the operand shapes ${S} do not.`);return}let{callee:g,argCount:v}=d;if(Ut.test(g))return;if(g.startsWith("_gpu_")){if(v!==t.length||!Ju(g,a(`${g}(`)))return;let x=Ri(r);x!==void 0&&l(`the shader lowering \`${r}\` cannot take the non-scalar operand shapes (${i.map(Te).join(", ")}) — ${x}`);return}(m||h)&&l(`the shader builtin \`${g}\` is declared over scalar and \`vecN\` genTypes; it has no ${m?"`matN`":"array"} overload, so the operand shapes (${i.map(Te).join(", ")}) have no lowering.`),c();let b=Xa(r);b!==void 0&&l(`the shader lowering \`${r}\` cannot take the non-scalar operand shapes (${i.map(Te).join(", ")}) — ${b}`);let $=i.map((x,w)=>x!=="scalar"||v!==t.length?x:rf(d.operands[w])??x);if(u.size===1&&$.includes("scalar")){let x=o.scalarGenTypeSlots.get(g);if(x===void 0&&l(`the shader builtin \`${g}\` requires MATCHING genType arguments, but it is applied to a vec${[...u][0]} operand and a scalar one; the scalar is not promoted to a vector.`),v===t.length){let I=$.findIndex((S,L)=>S==="scalar"&&!x.has(L));I>=0&&l(`the shader builtin \`${g}\` takes a scalar only ${Qt(x)}, but here the scalar stands in argument ${I+1}, where the overload requires the vec${[...u][0]} genType; the scalar is not promoted to a vector.`)}let w=Bi(r,o.scalarGenTypeSlots);w!==void 0&&l(w)}let z=o.mandatoryScalarSlots.get(g);if(z!==void 0&&v===t.length){let x=i.findIndex((w,I)=>z.has(I)&&w!=="scalar");x>=0&&l(`the shader builtin \`${g}\` requires a SCALAR ${Qt(z)} — that argument is not genType-polymorphic, so there is no overload with a ${Te(i[x])} standing there — but argument ${x+1} lowers to a ${Te(i[x])}.`)}f()}function nf(e,t,r,o,a,n){if(r.length===0)throw new Error(`Could not compile \`${e}\`: needs at least one argument`);if(r.length===1)return Pe(r[0],o,n);let i=r.map(G),l=a==null?void 0:a.scalarGenTypeSlots.get(e),s=l!==void 0&&r.length>2,f=`${e}(${o(r[0])}, ${o(r[1])})`,u=i[0];for(let c=1;c<r.length;c++){if(c>1&&(f=`${e}(${f}, ${o(r[c])})`),s){let m=[u,i[c]],h=m.findIndex((d,g)=>d==="scalar"&&!l.has(g)&&m[1-g]!=="scalar");if(h>=0)throw new Error(`Could not compile \`${t}\`: the shader builtin \`${e}\` takes a scalar only ${Qt(l)}, but the emitted call \`${f}\` has a scalar in argument ${h+1}, where the overload requires the \`vecN\` genType; the scalar is not promoted to a vector.`)}u==="scalar"&&(u=i[c])}return f}function tn(e,t,r,o,a){let n=()=>nf(e,t,r,o,ef(a),a);if(r.length<2||r.some(d=>p.isComplexValued(d)))return n();let i=r.map(G),l=r.every(d=>nt(d,a));if(l&&new Set(i).size===1&&(i[0]==="scalar"||typeof i[0]=="number")||!i.every(d=>d==="scalar"||typeof d=="number"))return n();let s=new Set(i.filter(d=>typeof d=="number"));if(s.size>1)return n();let f=s.size===1?[...s][0]:void 0,u=f===void 0?"":ce(f,a.language==="wgsl"),c=r.map((d,g)=>f!==void 0&&i[g]==="scalar"?`${u}(${o(d)})`:o(d)),m=l?e:`_gpu_${e}${f??""}`,h=c[0];for(let d=1;d<c.length;d++)h=`${m}(${h}, ${c[d]})`;return h}function pa(e,t,r){let o=Ie(t);if(o!==void 0&&Ut.test(o.callee))return o.operands.some(u=>Ku.test(u))?void 0:o.operands.length>0?o.operands:void 0;let a=G(e);if(typeof a!="number")return;let n=["x","y","z","w"].slice(0,a);if(/^[A-Za-z_]\w*$/.test(t))return n.map(u=>`${t}.${u}`);if(!p.canHoist(r))return;let i=p.foldValueImpure(e);i&&De(e.operator,[e],r);let l=p.tempVar(r),s=r.language==="wgsl"?`vec${a}f`:`vec${a}`,f=r.language==="wgsl"?`var ${l}: ${s}`:`${s} ${l}`;return p.hoistStatement(r,`${f} = ${t};`),i&&qe([e],r),n.map(u=>`${l}.${u}`)}function rn(e,t,r,o,a){if(r.length===0)throw new Error(`Could not compile \`${t}\`: needs at least one argument`);let n=r.map(G),i=r.map(c=>c.isCollection&&c.count===0),l=r.map((c,m)=>i[m]?"":o(c)),s=l.map((c,m)=>{if(i[m]||n[m]!=="scalar")return!0;let h=Ie(c);return h!==void 0&&Ut.test(h.callee)}),f=c=>{let m=c[0];for(let h=1;h<c.length;h++)m=`_gpu_${e}(${m}, ${c[h]})`;return m};if(!s.some(c=>c))return l.length===1?Wr(r[0],l[0],a):r.every(c=>nt(c,a))?l.slice(1).reduce((c,m)=>`${e}(${c}, ${m})`,l[0]):f(l);let u=[];for(let c=0;c<r.length;c++){if(i[c])continue;if(!s[c]){u.push(l[c]);continue}let m=pa(r[c],l[c],a);if(m===void 0)throw new Error(`Could not compile \`${t}\`: the operand \`${r[c].toString()}\` lowers to a shader ${Te(n[c])} with no compile-time component list, so there is nothing for the reduction to fold over — a shader has no dynamic iteration here, and the \`${e}\` builtin is componentwise, not a reduction.`);u.push(...m)}return u.length===0?`(${Ce(a)})`:r.every((c,m)=>i[m]||nt(c,a))?`(${u.slice(1).reduce((c,m)=>`${e}(${c}, ${m})`,u[0])})`:`(${f(u)})`}function on(e,t,r,o){let a=e==="GCD"?"_gpu_gcd":"_gpu_lcm",n=[];for(let l of t){if(l==null)throw new Error(`Could not compile \`${e}\`: missing argument`);if(l.isCollection&&l.count===0)continue;let s=r(l),f=Ie(s);if(!(G(l)!=="scalar"||f!==void 0&&Ut.test(f.callee))){n.push(s);continue}let u=pa(l,s,o);if(u===void 0)throw new Error(`Could not compile \`${e}\`: the operand \`${l.toString()}\` lowers to a shader ${Te(G(l))} with no compile-time component list, so there is nothing for the fold to run over.`);n.push(...u)}if(n.length===0)return U(e==="GCD"?0:1,o.language);if(n.length===1)return`abs(${n[0]})`;let i=n[0];for(let l=1;l<n.length;l++)i=`${a}(${i}, ${n[l]})`;return i}function Oo(e){let t=ee(e);return t==="tuple"||typeof t!="string"&&(t.kind==="tuple"||t.kind==="union")?!1:e.type.matches("indexed_collection<any>")}function lf(e,t,r,o){if(!_(e,"PointList"))return{decline:"the operand is not a symbolic `PointList` application, and only that shape has a statically known point count"};let a=e.ops;if(t>=a.length)return{decline:`the points have arity ${a.length}, so there is no coordinate ${t+1}`};let n;for(let u=0;u<a.length;u++){let c=a[u];if(Oo(c)){let m=p.aggregateComponentCount(c);if(m===void 0)return{decline:`source component ${u+1} (type \`${c.type.toString()}\`) has no statically known length, and a shader vector must have one`};if(m<2||m>4)return{decline:`source component ${u+1} has ${m} elements, and a shader vector holds 2 to 4`};n=n===void 0?m:Math.min(n,m)}else if(!B(ee(c),"number"))return{decline:`component ${u+1} (type \`${c.type.toString()}\`) is neither a list source nor a provably scalar numeric slot, so it has no \`vecN\` broadcast`}}if(n===void 0)return{decline:"no component is a list source, so this is not a point LIST"};for(let u=0;u<a.length;u++)if(u!==t&&!a[u].isPure)return{decline:`component ${u+1} is impure, and the projection would discard it unevaluated`};let i=a[t];if(!Oo(i))return`${o.language==="wgsl"?`vec${n}f`:`vec${n}`}(${r(i)})`;let l=p.aggregateComponentCount(i),s=r(i);if(l===n)return s;let f="xyzw".slice(0,n);return Ye(s)?`${s}.${f}`:`(${s}).${f}`}function sf(e,t){var n;let r=t(e).trim();if(r===Ze(NaN))return r;let o=ee(e),a=typeof o!="string"?o.kind==="tuple"?o.elements.every(i=>B(i.type,"number"))?o.elements.length:void 0:o.kind==="list"&&((n=o.dimensions)==null?void 0:n.length)===1&&o.elements!==void 0&&B(o.elements,"number")?o.dimensions[0]:void 0:void 0;if(a!==void 0&&a>=2&&a<=4)return Ue(r,"xyzw"[a-1]);throw new Error("Could not compile `Last`: the operand must be a point or a list of 2 to 4 numbers of known length (a `vec2`/`vec3`/`vec4`).")}function zo(e,t,r,o){var l;let a=ee(e),n=t==="x"?0:t==="y"?1:2,i=typeof a!="string"?a.kind==="tuple"?a.elements.length:a.kind==="list"&&((l=a.dimensions)==null?void 0:l.length)===1&&a.dimensions[0]>=2&&a.dimensions[0]<=4&&a.elements!==void 0&&B(a.elements,"number")?a.dimensions[0]:void 0:void 0;if(i===void 0&&e.type.matches("indexed_collection<any>")){let s=lf(e,n,r,o);if(typeof s=="string")return s;throw new Error(`Could not compile \`Point${t.toUpperCase()}\`: a list of points has no GPU lowering (a point must be a single vec2/vec3/vec4): ${s.decline}.`)}if(i!==void 0&&i<=n)throw new Error(`Could not compile \`Point${t.toUpperCase()}\`: the point has arity ${i} — no ${["first","second","third"][n]} coordinate.`);return Ue(r(e),t)}function Ue(e,t){let r=e.trim();if(r===Ze(NaN))return t.length===1?r:`vec${t.length}(${r})`;if(Ye(r))return`${r}.${t}`;let o=/^[A-Za-z_]\w*\(/.exec(r);if(o!==null&&r.endsWith(")")){let a=0,n=!0;for(let i=o[0].length-1;i<r.length;i++)if(r[i]==="(")a+=1;else if(r[i]===")"&&(a-=1,a===0&&i!==r.length-1)){n=!1;break}if(n)return`${r}.${t}`}return`(${r}).${t}`}function ma(e){if(_(e,"List")||_(e,"Tuple")){let r=e.ops;for(let o=0;o<r.length;o++){if(p.isNonScalarShape(r[o]))return`element ${o+1} of the base is itself an aggregate (type \`${r[o].type.toString()}\`), so it is not one component of a shader vector`;if(!B(ee(r[o]),"number"))return`element ${o+1} of the base (type \`${r[o].type.toString()}\`) is not provably scalar numeric, and a shader value has no other element domain here`}return}let t=ee(e);if(typeof t!="string"){if(t.kind==="tuple"){for(let r=0;r<t.elements.length;r++)if(!it(t.elements[r].type))return`slot ${r+1} of the base tuple (type \`${Mt(t.elements[r].type)}\`) is not a REAL scalar — a shader vector's components are single floats, and a shader value has no other element domain here`;return}if(t.kind==="list")return it(t.elements)?void 0:`the base's element type \`${Mt(t.elements)}\` is not a REAL scalar — a shader vector's components are single floats, and a shader value has no other element domain here`}return`the base (type \`${e.type.toString()}\`) states no element type, so its elements are not provably scalar numeric`}function uf(e){if(!k(e)||p.localShapeFrameOf(e.symbol)===void 0)return"unframed";let t=lt(e);if((t==null?void 0:t.value)!==void 0&&t.value.element!=="f")return`the base is declared "${t.spelling}" by the caller, whose components are not floats — a positional shader access reads one float component, and neither language converts between the component types`}function ha(e){let t=lt(e);if(t===void 0){if(k(e)&&p.isLocalBoolean(e.symbol))return{decline:"the index is a shader `bool`, and a positional access indexes by a number — neither language converts a boolean to one"};if(k(e)&&p.localShapeFrameOf(e.symbol)){let o=p.aggregateComponentCount(e);if(o!==void 0)return{decline:`the index is the local name "${e.symbol}", which holds an aggregate of ${o} components, not a scalar number — a positional shader access indexes by a float, and neither language converts an aggregate to one`}}return}let r=t.value;return r===void 0||r.width>1||r.element==="b"?{decline:`the index is declared "${t.spelling}" by the caller, which is not a scalar number — a positional shader access indexes by a float, and neither language converts to one implicitly`}:r.element==="f"||lr(r)?void 0:{cast:!0}}function ff(e,t){let r=e.symbol,o=t==="uniform-struct"?`the base "${r}" is a list parameter of the uniform parameter struct`:`the base "${r}" is ${t}-backed (storage hint)`;if(p.localShapeFrameOf(r)!==void 0)return{decline:`${o}, but here "${r}" is a declared or local name whose shape comes from its declaration, not from the engine type the hint applies to — a name with a storage hint must be a free symbol of the expression`};let a=ir(e.type.type),n=e.type.toString();if(typeof a=="string"||a.kind!=="list")return{decline:`${o}, which requires a one-dimensional fixed-length list of numbers, but its type is \`${n}\``};let i=a.dimensions??[];if(i.length>1)return{decline:`${o}, which requires a ONE-dimensional list laid out in the texture, but its type \`${n}\` is ${i.length}-dimensional`};let l=i[0]??-1;if(l<0)return{decline:`${o}, but its type \`${n}\` states no static length, and the texture read bounds the index by the list's declared length`};if(l===0)return{decline:`${o}, but its type \`${n}\` is an empty list, which has no element to read`};let s=ma(e);return s!==void 0?{decline:`${o}, and ${s}`}:{count:l,storage:t}}function cf(e,t){var l,s;if(e===null)return{decline:"it has no base operand"};if(k(e)){let f=(l=t.storage)==null?void 0:l.get(e.symbol);if(f!==void 0)return ff(e,f)}let r=ee(e);if(k(e,"Missing")||k(e,"Undefined")||r==="missing")return{decline:"the base is the absence marker (`Missing` or `Undefined`), which has no shader value to index into"};if(!_(e,"List")&&!_(e,"Tuple")&&p.isComplexValued(e))return{decline:"the base is a complex value (lowered as `vec2(re, im)` by the complex convention), not an indexable collection"};if(_(e,"Dictionary")||typeof r!="string"&&(r.kind==="dictionary"||r.kind==="record"))return{decline:`the base is a dictionary (type \`${e.type.toString()}\`) and a shader has no keyed lookup — only positional access into a value of static shape`};if(r==="tuple")return{decline:"the base is an unparameterized `tuple`, which states no arity, so there is no static element count to index against"};let o=p.aggregateComponentCount(e),a=!1;if(o===void 0&&_(e)&&e.operator!=="List"&&e.operator!=="Tuple"){let f=e.type.type,u=p.typeWithFreeInputsAsNumbers(e,t);u!==f&&(o=so(u),a=o!==void 0)}if(o===void 0){if(k(e)){let f=lt(e);if(f!==void 0&&f.value===void 0)return{decline:`the base is the caller-declared name "${e.symbol}", whose declared shader type \`${f.spelling}\` is not one this target reads — it parses the scalar spellings and the two-to-four component vector spellings of both languages (\`vec3\`, \`ivec3\`, \`vec3f\`, \`vec3<f32>\`), and no array, matrix or struct type. The declaration decides the shape of a declared name, so no static element count reaches the analysis (the engine type \`${e.type.toString()}\` is not consulted for a declared name)`}}return typeof r!="string"&&r.kind==="list"?(((s=r.dimensions)==null?void 0:s.length)??0)>=2?{decline:`the base (type \`${e.type.toString()}\`) is multi-axis; only a one-dimensional base has a positional shader lowering`}:{decline:`the base (type \`${e.type.toString()}\`) has no statically known length, and a shader value must have one`}:{decline:`the base (type \`${e.type.toString()}\`) is not a statically counted collection`}}if(o<0)return{decline:`the base (type \`${e.type.toString()}\`) has no statically known length, and a shader value must have one`};if(o===0)return{decline:"the base is empty, and neither shader language has a zero-length value type"};if(o===1)return{decline:"the base has 1 element: there is no `vec1`, and a 1-element aggregate has no shader value shape of its own"};if(a)return{count:o};let n=uf(e);if(n!=="unframed")return n===void 0?{count:o}:{decline:n};let i=ma(e);return i!==void 0?{decline:i}:{count:o}}function Bo(e,t){if(!Number.isInteger(e)||e===0)return null;let r=e>0?e-1:t+e;return r>=0&&r<t?r:null}function da(e,t,r,o){if(_(e,"List")||_(e,"Tuple"))return o(e.ops[t]);let a=o(e),n=r<=4?`.${"xyzw"[t]}`:`[${t}]`;return Ye(a)?`${a}${n}`:`(${a})${n}`}function Hi(e,t,r){return!(_(e,"List")||_(e,"Tuple"))&&r<=4&&t.every(o=>o!==null)}function pf(e,t,r){return Hi(e,t,r)?1:t.filter(o=>o!==null).length}function mf(e,t,r,o,a){if(Hi(e,t,r)){let l=o(e),s=t.map(f=>"xyzw"[f]).join("");return Ye(l)?`${l}.${s}`:`(${l}).${s}`}let n=a.language==="wgsl"?`vec${t.length}f`:`vec${t.length}`,i=t.map(l=>l===null?Ce(a):da(e,l,r,o));return`${n}(${i.join(", ")})`}function hf(e){return k(e,"True")||k(e,"False")?"bool":V(e)?!e.isComplex&&Number.isInteger(e.re)?"int":"other-literal":ar(e)||k(e,"Missing")||k(e,"Undefined")||_(e,"List")||_(e,"Tuple")||_(e,"Dictionary")?"other-literal":B(ee(e),"boolean")?"dyn-bool":"dyn"}function df(e,t,r){let o=r.language==="wgsl",a=u=>o?`vec${u}f`:`vec${u}`,n=(u,c,m)=>o?`array<vec${u}f, ${c}>(${m.join(", ")})`:`vec${u}[${c}](${m.join(", ")})`;if(_(e,"PointList")){let u=e.ops;if(u.length<2||u.length>4)return{decline:`the points of the base have ${u.length} coordinates, and a shader vector holds 2 to 4`};let c,m=[];for(let g=0;g<u.length;g++){let v=u[g];if(Oo(v)){let b=p.aggregateComponentCount(v);if(b===void 0||b<1)return{decline:`source component ${g+1} of the point list (type \`${v.type.toString()}\`) has no statically known length, and a shader array must have one`};let $=ma(v);if($!==void 0)return{decline:`in source component ${g+1}, ${$}`};if(!v.isPure)return{decline:`source component ${g+1} of the point list is impure, and the array of points references it once per point`};m.push(b),c=c===void 0?b:Math.min(c,b)}else{if(!B(ee(v),"number")||p.isComplexValued(v))return{decline:`component ${g+1} of the point list (type \`${v.type.toString()}\`) is neither a list source nor a provably real scalar`};if(!v.isPure)return{decline:`component ${g+1} of the point list is impure, and the array of points references it once per point`};m.push(void 0)}}if(c===void 0)return{decline:"no component is a list source, so this is not a point LIST"};let h=c,d=g=>`${a(u.length)}(${u.map((v,b)=>m[b]===void 0?t(v):da(v,g,m[b],t)).join(", ")})`;return{m:u.length,n:h,point:d,source:()=>n(u.length,h,Array.from({length:h},(g,v)=>d(v)))}}let i=ee(e);if(typeof i=="string"||i.kind!=="list")return;let l=K(i.elements);if(typeof l=="string"||l.kind!=="tuple")return;let s=l.elements.length;if(s<2||s>4)return{decline:`the points of the base have ${s} coordinates, and a shader vector holds 2 to 4`};for(let u=0;u<s;u++)if(!it(l.elements[u].type))return{decline:`coordinate ${u+1} of the points of the base (type \`${Mt(l.elements[u].type)}\`) is not a REAL scalar — a shader vector's components are single floats`};let f=_(e,"List")?e.nops:p.aggregateComponentCount(e);return f===void 0||f<1?{decline:`the base (type \`${e.type.toString()}\`) has no statically known number of points, and a shader array must have one`}:{m:s,n:f,point:u=>{if(_(e,"List"))return t(e.ops[u]);let c=t(e);return Ye(c)?`${c}[${u}]`:`(${c})[${u}]`},source:()=>t(e)}}function gf(e,t,r,o,a,n){let{m:i,n:l}=e,s=a.language==="wgsl",f=`${s?`vec${i}f`:`vec${i}`}(${Ce(a)})`;if((_(r,"List")||B(ee(r),nr))&&n("the index is a collection, so the result is a list of points, which has no shader value shape here"),k(r,"Missing")||k(r,"Undefined")||B(ee(r),"missing"))return t.isPure||n("the access folds to a vector of NaN components, which would DISCARD the impure base unevaluated"),f;if((p.isComplexValued(r)||!Ve(ee(r),"number"))&&n(`the index (type \`${r.type.toString()}\`) is not a real number, so it selects no point`),V(r)&&t.isPure){let v=Bo(r.re,l);return v===null?f:e.point(v)}let u=ha(r);u!==void 0&&"decline"in u&&n(u.decline);let c=o(r),m=u===void 0?c:`${s?"f32":"float"}(${c})`,h=i===2?8:16,d=Zi(t,l,h,o,a);if(d!==void 0&&"name"in d)return`_gpu_atp_${d.name}_${i}_${l}(${m})`;s&&Uo(t,l,h,n);let g=d!==void 0?d.code:e.source();return`_gpu_atp${i}_${l}(${g}, ${m})`}function _f(e,t,r){let o=r?"wgsl":"glsl",a=Ze(NaN),{guard:n,doc:i}=Ct(t,o);return r?`
fn _gpu_atp${e}_${t}(v: array<vec${e}f, ${t}>, i: f32) -> vec${e}f {
${i}
  if (${n}) {
    return vec${e}f(${a});
  }
  let k = i32(i);
  var a = v;
  return a[select(${t} + k, k - 1, k > 0)];
}
`:`
vec${e} _gpu_atp${e}_${t}(vec${e} v[${t}], float i) {
${i}
  if (${n})
    return vec${e}(${a});
  int k = int(i);
  return v[(k > 0) ? k - 1 : ${t} + k];
}
`}function vf(e){let t=new Map,r=new RegExp("(?<![\\w$])_gpu_atp([234])_(\\d+)\\s*\\(","g"),o;for(;(o=r.exec(e))!==null;)t.set(`${o[1]}_${o[2]}`,[Number(o[1]),Number(o[2])]);return[...t.values()]}function bf(e,t,r){var F,M,C;let o=E=>{throw new Error(`Could not compile \`At\`: ${E}.`)};e.length<2&&o("it has no index operand"),e.length>2&&o(`a multi-index access (${e.length-1} indices) walks a nested collection, and only a one-dimensional base has a shader value shape`);let a=e[0],n=e[1];if(ht(a,r))return wf(a,n,t,r,o);let i=k(a)&&((F=r.storage)==null?void 0:F.get(a.symbol))!==void 0?void 0:df(a,t,r);if(i!==void 0)return"decline"in i&&o(i.decline),!a.isPure&&!n.isPure&&o("both the base and the index are impure, and neither shader language specifies the order in which a call evaluates its arguments"),gf(i,a,n,t,r,o);let l=cf(a,r);"decline"in l&&o(l.decline);let s=l.count,f=r.language==="wgsl",u=l.storage,c,m=E=>{if(u==="uniform-struct"&&r.storageRead!==void 0)return r.storageRead(a.symbol,s,E);c??(c=Wi(a,t));let T=c;return f?(/^[A-Za-z_]\w*$/.test(T)||o(`the base "${a.symbol}" is ${u}-backed (storage hint) and maps to \`${T}\`, which is not a plain identifier; a WGSL texture is a module-scope binding and the texel-read helper names it directly`),`_gpu_texat_${T}_${s}(${E})`):`_gpu_texat${s}(${T}, ${E})`};!a.isPure&&!n.isPure&&o("both the base and the index are impure, and neither shader language specifies the order in which a call evaluates its arguments");let h=_(a,"List")||_(a,"Tuple")?a.ops:void 0,d=h!==void 0,g=E=>{a.isPure||o(E)},v=(E,T)=>{let R=h;for(let q=0;q<R.length;q++){if(R[q].isPure)continue;let Z=E.filter(Y=>Y===q).length;Z===0&&o(`element ${q+1} of the literal base is impure and the ${T} does not select it, so folding would discard it unevaluated`),Z>1&&o(`element ${q+1} of the literal base is impure and the ${T} selects it ${Z} times, which would evaluate it more than once`)}},b=E=>{(E==="base"?a:n).isPure||o(`the access folds to the NaN spelling, which would DISCARD the impure ${E} unevaluated`)};if(_(n,"List")){let E=n.ops,T=E.map(hf),R=T.indexOf("other-literal");R>=0&&o(`entry ${R+1} of the index list (\`${E[R].toString()}\`) is a literal that is not an integer, so it selects no element and the list is not an index gather at all`);let q=new Set(T),Z=q.has("int")||q.has("dyn"),Y=q.has("bool")||q.has("dyn-bool");Z&&Y&&o("the index list mixes integer entries with boolean ones, so it is neither a gather nor a mask"),q.has("dyn-bool")&&o("the index is a boolean mask with runtime-valued entries: its result LENGTH depends on how many of them are true at run time, so it has no static shader value shape. This shape has no shader lowering at all — it is not a missing tier");let J;if(q.has("bool"))E.length!==s&&o(`the index is a boolean mask of length ${E.length}, but the base has ${s} elements — a mask's length must equal the collection's`),J=[],E.forEach((ae,O)=>{k(ae,"True")&&J.push(O)});else if(q.has("dyn")){let ae=T.filter(O=>O==="dyn").length;o(`the index list has ${ae} runtime-valued integer ${ae===1?"entry":"entries"}; a static-count DYNAMIC gather is not lowered in this version (no witness requested it yet) — the helpers it needs are the same ones the scalar form already emits`),J=[]}else J=E.map(ae=>Bo(ae.re,s));let X=J.length;if(X===0&&o("the index selects 0 elements, and neither shader language has a zero-length value type"),X===1&&o("the index selects exactly 1 element, which CE types as a 1-element LIST (pinned: `At(L, [2])` → `[20]`), and no shader value has that shape — there is no `vec1`"),X>4&&o(`the index selects ${X} elements, so the RESULT would be a \`vec${X}\`, and a shader vector holds 2 to 4`),u!==void 0){let ae=f?`vec${X}f`:`vec${X}`,O=J.map(te=>te===null?Ce(r):m(U(te+1,r.language)));return`${ae}(${O.join(", ")})`}if(d)v(J.filter(ae=>ae!==null),"gather");else{let ae=pf(a,J,s);ae===0?g("the gather selects no element of the base, so its emission would DISCARD the impure base unevaluated"):ae>1&&g("the gather emits a constructor that references the impure base more than once, which would evaluate it more than once")}return mf(a,J,s,t,r)}let $=ee(n);if(k(n,"Missing")||k(n,"Undefined")||B($,"missing"))return b("base"),b("index"),Ce(r);ar(n)&&o("the index is a string key, and only a dictionary base takes one — a positional shader access indexes by number"),p.isComplexValued(n)&&o("the index is a complex value, which lowers to a `vec2(re, im)`; the interpreter reads its real part, and a shader has no such reading of a vector in an index position");let z=ha(n);if(z!==void 0&&"decline"in z&&o(z.decline),V(n)){let E=Bo(n.re,s);return E===null?(b("base"),Ce(r)):u!==void 0?m(U(n.re,r.language)):(d&&v([E],"access"),da(a,E,s,t))}if(B($,nr)&&!B($,"string")){let E=p.aggregateComponentCount(n);(E===void 0||E<0)&&o(`the index is a collection (type \`${n.type.toString()}\`) with no statically known length, so there is no static count to emit a result shape against`),o(`the index is a collection of ${E} runtime-valued entries; a static-count DYNAMIC gather is not lowered in this version (no witness requested it yet)`)}Ve($,"number")||o(`the index (type \`${n.type.toString()}\`) is provably not a number, so it selects no element and \`At\` has no value to project`);let P=u===void 0?Zi(a,s,4,t,r):void 0,N=P!==void 0&&"name"in P?P.name:void 0,j=P!==void 0&&"code"in P?P.code:void 0,x=()=>j??(j=t(a)),w=k(a)&&!((M=r.boundVars)!=null&&M.has(a.symbol))&&((C=r.inputLocals)==null?void 0:C.has(a.symbol))===!0,I=hi(n,r,E=>{var T,R,q;return!((T=r.foldExcludedOps)!=null&&T.has(E))&&((R=r.operators)==null?void 0:R.call(r,E))===yt[E]&&((q=r.functions)==null?void 0:q.call(r,E))===St[E]});if(u===void 0&&I&&I.min>=1&&I.max<=s&&(r.language!=="wgsl"||s<=4||N!==void 0||w||p.canHoist(r)&&!vt.has(r.hoist))){if(N!==void 0)return`${N}[${I.code} - 1]`;let E=x();if(r.language==="wgsl"&&s>4&&!w){Uo(a,s,4,o);let T=p.foldValueImpure(a);T&&De("At",[a],r);let R=p.tempVar(r);p.hoistStatement(r,`var ${R} = ${E};`),T&&qe([a],r),E=R}return`${Ye(E)?E:`(${E})`}[${I.code} - 1]`}let S=t(n),L=z===void 0?S:`${f?"f32":"float"}(${S})`;return N!==void 0?`_gpu_at_${N}_${s}(${L})`:u===void 0||!k(a)?(f&&s>4&&Uo(a,s,4,o),`_gpu_at${s}(${x()}, ${L})`):m(L)}function ht(e,t){var r;return e!=null&&k(e)&&((r=t.storage)==null?void 0:r.get(e.symbol))==="storage-buffer"&&!Di(e.symbol,t)}function Di(e,t){var r;return((r=t.boundVars)==null?void 0:r.has(e))===!0||p.localShapeFrameOf(e)!==void 0}function $f(e){var n;let t=`the list "${e.symbol}" is in a storage buffer (storage hint)`,r=ir(e.type.type),o=e.type.toString();if(typeof r=="string"||r.kind!=="list")return{decline:`${t}, which requires a list of numbers or of points, but its type is \`${o}\``};if((((n=r.dimensions)==null?void 0:n.length)??0)>1)return{decline:`${t}, which requires a ONE-dimensional list, but its type \`${o}\` has ${r.dimensions.length} dimensions`};let a=K(r.elements);if(typeof a!="string"&&a.kind==="tuple"){let i=a.elements.length;return i>=2&&i<=4&&a.elements.every(l=>it(l.type))?i:{decline:`${t}, and its elements (type \`${Mt(r.elements)}\`) are not points of 2 to 4 real coordinates, which is the element shape of a storage-buffer list besides a real number`}}return it(r.elements)?1:{decline:`${t}, and its element type \`${Mt(r.elements)}\` is not a real number or a point of 2 to 4 real coordinates; a complex number, a boolean, a string or a nested list has no storage-buffer layout`}}function ga(e,t,r,o){var s;let a=f=>{throw new Error(`Could not compile \`${o}\`: ${f}.`)};r.language!=="wgsl"&&a(`the list "${e.symbol}" is in a storage buffer (storage hint), and the ${r.language??"GPU"} target has no storage buffers`),(p.localShapeFrameOf(e.symbol)!==void 0||(s=r.boundVars)!=null&&s.has(e.symbol))&&a(`the list "${e.symbol}" is in a storage buffer (storage hint), but here "${e.symbol}" is a local or bound name, not the free symbol of the expression that the hint applies to`);let n=$f(e);typeof n!="number"&&a(n.decline);let i=Wi(e,t);(!/^[A-Za-z_]\w*$/.test(i)||i.startsWith("_gpu_"))&&a(`the list "${e.symbol}" is in a storage buffer (storage hint) and maps to \`${i}\`, which is not a plain identifier without the reserved prefix \`_gpu_\`; the compilation declares the buffer under that name`),i.startsWith("CE_List_")&&a(`the list "${e.symbol}" is in a storage buffer (storage hint) and maps to \`${i}\`, which starts with \`CE_List_\`, the prefix of the struct names that the compilation declares for its buffers`),$i.has(i)&&a(`the list "${e.symbol}" is in a storage buffer (storage hint) and maps to \`${i}\`, which is a predeclared function or type of WGSL; a buffer declared under that name hides the built-in that the compiled code calls`);let l=r.storageBuffersRead;if(l!==void 0){for(let[f,u]of l)f!==e.symbol&&u.name===i&&a(`the lists "${f}" and "${e.symbol}" are in storage buffers (storage hint) and both map to \`${i}\`; each buffer needs its own WGSL name`);l.set(e.symbol,{name:i,components:n})}return{name:i,components:n}}function wf(e,t,r,o,a){(_(t,"List")||B(ee(t),nr)&&!B(ee(t),"string"))&&a(`the index is a collection, and the list "${e.symbol}" is in a storage buffer, whose length is known only at run time; only a scalar index has a lowering`),(k(t,"Missing")||k(t,"Undefined")||p.isComplexValued(t)||!Ve(ee(t),"number"))&&a(`the index (type \`${t.type.toString()}\`) is not a real number, so it selects no element`);let n=ha(t);n!==void 0&&"decline"in n&&a(n.decline);let{name:i,components:l}=ga(e,r,o,"At");if(V(t)){let u=t.re;if(!Number.isInteger(u)||Math.fround(u)!==u){let c=Ce(o);return l===1?c:`vec${l}f(${c})`}}let s=V(t)?U(t.re,o.language):r(t),f=n===void 0?s:`f32(${s})`;return`${wi(i,l)}(${f})`}function Ir(e,t,r,o,a){let n=r[0];if(r.length!==1||!ht(n,a))throw new Error(`Could not compile \`${e}\`: an operand is a list in a storage buffer, and only \`${e}\` of that list alone has a lowering`);let{name:i,components:l}=ga(n,o,a,e);if(l!==1)throw new Error(`Could not compile \`${e}\`: the list "${n.symbol}" in a storage buffer holds points, and only a list of numbers has a reduction; read the points with \`At\``);return`${xi(t,i)}()`}function xf(e,t,r){let o=[];for(let[a,n]of t??[]){let i=r.get(a);i===void 0||!lu(e,i.name)||o.push(au(a,i.name,n,i.components))}return{layouts:o,declarations:o.length>0?nu(o):""}}var Nr;function Wi(e,t){let r=Nr;Nr=e.symbol;try{return t(e)}finally{Nr=r}}function an(e,t,r){let o=t.get(e);if(!(o===void 0||Nr===e))throw o==="uniform-struct"?new Error(`Could not compile \`${e}\`: the list parameter is packed in the uniform parameter struct of \`compileFieldFunction()\` as an array of \`vec4f\`, which is not a value of the list's own type: it can be read only through a positional access (\`At(${e}, i)\`). Here it is referenced as a whole — as an operand, in a reduction, or as a bare value — which has no lowering.`):o==="storage-buffer"?new Error(`Could not compile \`${e}\`: the symbol is a list in a storage buffer (compile option \`storage: { ${e}: { kind: 'storage-buffer', … } }\`), whose length is known only at run time, and a shader value must have a length known at compile time. On the ${r} target it can be read only through \`At(${e}, i)\`, \`Length(${e})\`, and \`Sum\`, \`Product\`, \`Max\`, \`Min\` or \`Mean\` of \`${e}\` alone. Here it is referenced as a whole (as an operand, an argument or a bare value), which has no lowering.`):new Error(`Could not compile \`${e}\`: the symbol is ${o}-backed (compile option \`storage: { ${e}: '${o}' }\`), and a texture has no shader value of its own on the ${r} target: it can be read only through a positional access (\`At(${e}, i)\`). Here it is referenced as a whole — as an operand, in a reduction, or as a bare value — which has no lowering.`)}function yf(e,t){let r=t?"wgsl":"glsl",o=Ze(NaN),{guard:a,doc:n}=Ct(e,r);if(t){let l=e<=4?`v: vec${e}f`:`v: array<f32, ${e}>`,s=e<=4?"":`  var a = v;
`,f=e<=4?"v":"a";return`
fn _gpu_at${e}(${l}, i: f32) -> f32 {
${n}
  if (${a}) {
    return ${o};
  }
  let k = i32(i);
${s}  return ${f}[select(${e} + k, k - 1, k > 0)];
}
`}let i=e<=4?`vec${e} v`:`float v[${e}]`;return`
float _gpu_at${e}(${i}, float i) {
${n}
  if (${a})
    return ${o};
  int k = int(i);
  return v[(k > 0) ? k - 1 : ${e} + k];
}
`}var dt=8192;function Zi(e,t,r,o,a){var i,l,s;if(a.language!=="wgsl"||t*r<=dt||!k(e)||(i=a.boundVars)!=null&&i.has(e.symbol)||(l=a.inputLocals)!=null&&l.has(e.symbol)||((s=a.storage)==null?void 0:s.get(e.symbol))!==void 0)return;let n=o(e);return/^[A-Za-z_]\w*$/.test(n)&&!n.startsWith("_gpu_")?{name:n}:{code:n}}function nn(e){let t=/^array<(f32|vec([234])f), (\d+)>$/.exec(e);return t===null?void 0:(t[2]===void 0?4:t[2]==="2"?8:16)*Number(t[3])}function Uo(e,t,r,o){let a=t*r;if(a<=dt)return;let n=k(e)?`"${e.symbol}"`:"the base",i=k(e)?e.symbol:"S";o(`the read copies ${n} (${t} elements, ${a} bytes) into a function-scope variable, and WGSL guarantees only ${dt} bytes of them per function. A free list symbol of this size is read with no copy when it, or the identifier \`vars\` maps it to, is a \`var<storage>\` declaration; use the storage kind 'storage-buffer' (\`storage: { ${i}: { kind: 'storage-buffer', group, binding } }\`) to read it from a storage buffer`)}function zf(e,t){let r=Ze(NaN),{guard:o,doc:a}=Ct(t,"wgsl","_gpu_i");return`
fn _gpu_at_${e}_${t}(_gpu_i: f32) -> f32 {
${a}
  if (${o}) {
    return ${r};
  }
  let _gpu_k = i32(_gpu_i);
  return ${e}[select(${t} + _gpu_k, _gpu_k - 1, _gpu_k > 0)];
}
`}function kf(e,t,r){let o=Ze(NaN),{guard:a,doc:n}=Ct(r,"wgsl","_gpu_i");return`
fn _gpu_atp_${e}_${t}_${r}(_gpu_i: f32) -> vec${t}f {
${n}
  if (${a}) {
    return vec${t}f(${o});
  }
  let _gpu_k = i32(_gpu_i);
  return ${e}[select(${r} + _gpu_k, _gpu_k - 1, _gpu_k > 0)];
}
`}function Cf(e){let t=new Set,r=[],o=[],a=new RegExp("(?<![\\w$])_gpu_at_([A-Za-z_]\\w*?)_(\\d+)\\s*\\(","g"),n;for(;(n=a.exec(e))!==null;){let l=`n:${n[1]}_${n[2]}`;t.has(l)||(t.add(l),r.push([n[1],Number(n[2])]))}let i=new RegExp("(?<![\\w$])_gpu_atp_([A-Za-z_]\\w*?)_([234])_(\\d+)\\s*\\(","g");for(;(n=i.exec(e))!==null;){let l=`p:${n[1]}_${n[2]}_${n[3]}`;t.has(l)||(t.add(l),o.push([n[1],Number(n[2]),Number(n[3])]))}return{numbers:r,points:o}}function Ct(e,t,r="i"){let o=U(e,t);return{guard:`!(${r} >= -${o} && ${r} <= ${o}) || ${r} != floor(${r}) || ${r} == 0.0`,doc:`  // 1-based; negative counts from the end; anything else → NaN.
  // The guard runs entirely in float space: it rejects NaN, ±∞, huge
  // finite values, non-integers and 0 BEFORE the int cast (undefined
  // outside int range), and makes both languages' out-of-bounds rules
  // (GLSL UB / WGSL indeterminate) unreachable.`}}function Sf(e){let t=Ze(NaN),{guard:r,doc:o}=Ct(e,"glsl");return`
float _gpu_texat${e}(sampler2D v, float i) {
${o}
  if (${r})
    return ${t};
  int k = int(i);
  k = (k > 0) ? k - 1 : ${e} + k;
  // Row-major in a texture of run-time width; the host guarantees at least
  // ${e} texels, so the coordinate is in range whenever the guard passed.
  int w = textureSize(v, 0).x;
  return texelFetch(v, ivec2(k % w, k / w), 0).r;
}
`}function Ef(e){return Yi(e,new RegExp("(?<![\\w$])_gpu_at(\\d+)\\s*\\(","g"))}function Lf(e,t){let r=Ze(NaN),{guard:o,doc:a}=Ct(t,"wgsl","_gpu_i");return`
fn _gpu_texat_${e}_${t}(_gpu_i: f32) -> f32 {
${a}
  if (${o}) {
    return ${r};
  }
  var _gpu_k = i32(_gpu_i);
  _gpu_k = select(${t} + _gpu_k, _gpu_k - 1, _gpu_k > 0);
  // Row-major in a texture of run-time width; the host guarantees at least
  // ${t} texels, so the coordinate is in range whenever the guard passed.
  let _gpu_w = i32(textureDimensions(${e}, 0).x);
  return textureLoad(${e}, vec2i(_gpu_k % _gpu_w, _gpu_k / _gpu_w), 0).r;
}
`}function Pf(e){return Yi(e,new RegExp("(?<![\\w$])_gpu_texat(\\d+)\\s*\\(","g"))}function Ff(e){let t=new Set,r=[],o=new RegExp("(?<![\\w$])_gpu_texat_([A-Za-z_]\\w*?)_(\\d+)\\s*\\(","g"),a;for(;(a=o.exec(e))!==null;){let n=`${a[1]}_${a[2]}`;t.has(n)||(t.add(n),r.push([a[1],Number(a[2])]))}return r}function Yi(e,t){let r=new Set,o;for(;(o=t.exec(e))!==null;)r.add(Number(o[1]));return[...r].sort((a,n)=>a-n)}function gr(e){var t;return ar(e)?((t=e.string)==null?void 0:t.toLowerCase())??null:null}function ln(e,t,r,o){let a=Q(t);if(a!==void 0&&Number.isInteger(a))return a.toString();if(p.isComplexValued(t))throw new Error(`Could not compile \`${e}\`: the integer operand \`${t.toString()}\` is complex, and a shader has no conversion from a complex value to an integer.`);return`${(o==null?void 0:o.language)==="wgsl"?"i32":"int"}(${r(t)})`}var If=100;function sn(e,t,r){if(V(t)&&!Number.isFinite(t.re)||t.type.matches("infinity")||t.type.matches("nan"))throw new Error(`Could not compile \`${e}\`: the ${r} bound \`${t.toString()}\` is not a finite number — an infinite or NaN bound has no terminating loop.`)}var Nf=8;function Kt(e,t,r){let o=typeof r=="number"?r:void 0;return(r==="scalar"||o!==void 0)&&t>=2&&t<=4?`_gpu_pow${t}${o===void 0?"":`_v${o}`}(${e})`:`_gpu_powi${o??""}(${e}, ${ke(t)})`}function Af(e,t){let r=new Set,o=new RegExp("(?<![\\w$])(_gpu_pow([234])(?:_v([234]))?)\\s*\\(","g"),a="";for(let n of e.matchAll(o)){let i=n[1];if(r.has(i))continue;r.add(i);let l=n[3]?ce(Number(n[3]),t):t?"f32":"float",s=n[2]==="2"?"return x * x;":n[2]==="3"?"return x * x * x;":`${t?"let":l} s = x * x; return s * s;`;a+=t?`
fn ${i}(x: ${l}) -> ${l} { ${s} }
`:`
${l} ${i}(${l} x) { ${s} }
`}return a}var un=8,fn=([e,t],r,o)=>{if(e==null||t===null||t===void 0)throw new Error("Could not compile `Binomial`: need two arguments");let a=Q(t);if(a===void 0||!Number.isInteger(a)||a<0)throw new Error("Could not compile `Binomial`: only a literal non-negative integer second operand compiles — anything else is inert in the interpreter.");if(a>un)throw new Error(`Could not compile \`Binomial\`: a second operand above ${un} would unroll to ${a} factors.`);if(p.isComplexValued(e))throw new Error("Could not compile `Binomial`: a complex first operand has no GPU lowering.");if(V(e)&&!Number.isFinite(e.re)||e.type.matches("infinity")||e.type.matches("nan"))throw new Error("Could not compile `Binomial`: a statically non-finite first operand evaluates to NaN in the interpreter, not a falling factorial.");if(a===0){if(e.isPure===!1)throw new Error("Could not compile `Binomial`: a second operand of 0 discards the first, but an impure (Random) first operand is still drawn by the interpreter.");return U(1,o.language)}if(a===1)return Pe(e,r,o);let n=de("Binomial",e,r,o),i=[`(${n})`];for(let s=1;s<a;s++)i.push(`((${n}) - ${U(s,o.language)})`);let l=1;for(let s=2;s<=a;s++)l*=s;return`((${i.join(" * ")}) / ${U(l,o.language)})`};function jf(e){if(_(e,"Square")&&e.ops.length===1||_(e,"Power")&&e.ops.length===2&&Q(e.ops[1])===2)return e.ops[0]}function Tf(e,t,r,o){var m,h;let a=e==="Sum"?"0.0":"1.0",n=e==="Sum"?" + ":" * ";if(t.isCollection&&t.count===0)return a;let i=e==="Sum"?jf(t):void 0,l=i===void 0?void 0:G(i);if(i!==void 0&&i.isPure&&typeof l=="number"&&!p.isComplexValued(t)&&!to(t,(m=o.cse)==null?void 0:m.harvestOptions)&&!((h=o.foldExcludedOps)!=null&&h.has(t.operator))){let d=r(i);if(!Ye(d)&&p.canHoist(o)){let g=p.tempVar(o),v=o.language==="wgsl"?`vec${l}f`:`vec${l}`,b=o.language==="wgsl"?`var ${g}: ${v}`:`${v} ${g}`;p.hoistStatement(o,`${b} = ${d};`),d=g}return`dot(${d}, ${d})`}let s=G(t),f=r(t),u=Ie(f);if(!(!p.isComplexValued(t)&&(s!=="scalar"||u!==void 0&&Ut.test(u.callee))))throw new Error(`Could not compile \`${e}\`: the operand \`${t.toString()}\` is not a collection (type \`${t.type.toString()}\`), so there is nothing to reduce over — this is the collection form of ${e}, which takes no indexing set.`);let c=pa(t,f,o);if(c===void 0)throw new Error(`Could not compile \`${e}\`: the operand \`${t.toString()}\` lowers to a shader ${Te(s)} with no compile-time component list, so there is nothing for the reduction to fold over — a shader has no dynamic iteration here.`);return`(${c.map(d=>`(${d})`).join(n)})`}function Ki(e,t,r,o=0){var i,l,s,f,u;if(o>64)return!1;if(V(e))return!0;if(k(e)){if(e.symbol===t||((i=r.storage)==null?void 0:i.get(e.symbol))!==void 0&&!Di(e.symbol,r))return!0;let c=r.var(e.symbol);return!((l=r.varsKeys)!=null&&l.has(e.symbol))&&(c===void 0||Ye(c))}if(!_(e)||!e.isPure||to(e)||(s=r.foldExcludedOps)!=null&&s.has(e.operator))return!1;let a=St[e.operator],n=yt[e.operator];return a===void 0&&n===void 0||((f=r.functions)==null?void 0:f.call(r,e.operator))!==a||n!==void 0&&((u=r.operators)==null?void 0:u.call(r,e.operator))!==n?!1:e.ops.every(c=>Ki(c,t,r,o+1))}function cn(e,t){let r=p.bigOpBoundConstant(e);if(r!==void 0)return r;let o=p.foldedRealNumber(e,t);if(o===void 0||!Number.isFinite(o)||Math.fround(o)!==o)return;let a=Math.floor(o);return a>=-2147483648&&a<2**31-1?a:void 0}var Mf=new Set(["int","i32","u32","uint","float","f32","floor"]);function Ji(e){let t=e.trim();if(/^-?\d+(?:\.\d*)?$/.test(t)||/^[A-Za-z_]\w*$/.test(t))return!0;let r=/^([A-Za-z_]\w*)\((.*)\)$/.exec(t);if(r===null||!Mf.has(r[1]))return!1;let o=r[2],a=0;for(let n of o)if(n==="(")a+=1;else if(n===")"){if(a===0)return!1;a-=1}return a===0&&Ji(o)}function pn(e,t){let r=[],o=[...t];for(let a=e.length-1;a>=0;a--){let[n,i]=e[a],l=new RegExp(`(?<![\\w$])${n}(?![\\w$])`);o.some(s=>l.test(s))&&(r.unshift(e[a]),o.push(i))}return r}function mn(e,t,r,o){let a=ye(r,o)??(o?"f32":"float");return o?`let ${e}: ${a} = ${t};`:`${a} ${e} = ${t};`}function hn(e,t,r,o){if(!t[0])throw new Error(`Could not compile \`${e}\`: no body`);if(!t[1]&&ht(t[0],o))return Ir(e,e==="Sum"?"sum":"prod",t,r,o);if(!t[1])return Tf(e,t[0],r,o);if(p.assertScalarBigOpBody(e,t[0]),t.length>2)throw new Error(`Could not compile \`${e}\`: multi-index (${t.length-1} indexing sets) is not supported in GPU targets`);let a=t[1];if(!_(a,"Limits"))throw new Error(`Could not compile \`${e}\`: expected Limits indexing set`);let n=a.ops,i=k(n[0])?n[0].symbol:"_",l=p.isComplexValuedUnderIndices(t[0],[i]),s=O=>p.withRealLoopIndices([i],O);sn(e,n[1],"lower"),sn(e,n[2],"upper");let f=cn(n[1],o),u=cn(n[2],o);p.assertSafeBigOpBounds(e,[n[1],n[2]],o);let c=e==="Sum",m=c?"+":"*",h=o.language==="wgsl",d=oe(o),g=l?void 0:s(()=>p.aggregateComponentCount(t[0]));if(g!==void 0&&(g<2||g>4))throw new Error(`Could not compile \`${e}\`: each term is a list of ${g} elements, and a shader has no accumulator for a list of that length (only a vector of 2 to 4 components).`);let v=l?`${d}(${c?"0.0":"1.0"}, 0.0)`:g!==void 0?`${ce(g,h)}(${c?"0.0":"1.0"})`:c?"0.0":"1.0",b=l?ce(2,h):g!==void 0?ce(g,h):h?"f32":"float",$=(O,te)=>l&&!c?`_gpu_cmul(${O}, ${te})`:`${O} ${m} ${te}`,z=f!==void 0&&u!==void 0;if(z&&f>u)return v;let P=Ki(t[0],i,o);if(z&&ri(u-f+1,Sr(t[0]),If)){let O=te=>{var re;let ne=(re=o.hoist)==null?void 0:re.stmts,ue=(ne==null?void 0:ne.length)??0,y=[];for(let W=f;W<=u;W++){let fe=ke(W),Ee=p.withBoundScope(o,[i]),Dt=Ee.boundVars,Ke={stmts:[],boundVars:Dt,unit:t[0]},Je={...o,var:Zt=>Zt===i?fe:o.var(Zt),...Ee,hoist:p.canHoist(o)?Ke:void 0};P&&Ia(Je,i,W,W,String(W));let Oe;try{Oe=s(()=>p.compileValueOperand(t[0],Je))}finally{Na(Je)}if(Ke.stmts.length===0){y.push(`(${Oe})`);continue}if(p.foldValueImpure(t[0])&&De(e,[t[0]],o),/^[A-Za-z_$][\w$]*$/.test(Oe)){p.hoistStatement(o,...Ke.stmts),p.foldValueImpure(t[0])&&qe([t[0]],o),y.push(`(${Oe})`);continue}let st=p.tempVar(o),Wt=h?`var ${st}: ${b}`:`${b} ${st}`;p.hoistStatement(o,...Ke.stmts,`${Wt} = ${Oe};`),p.foldValueImpure(t[0])&&qe([t[0]],o),y.push(`(${st})`)}let A=`(${y.reduce((W,fe)=>$(W,fe))})`;return ne!==void 0&&te.length>0&&ne.splice(ue,0,...pn(te,[A,...ne.slice(ue)]).map(([W,fe,Ee])=>mn(W,fe,Ee,h))),A};return p.canHoist(o)?p.hoistLoopInvariants(t[0],[i],o,O,te=>ye(te,h)!==void 0).result:O([])}let N=p.tempVar(o),j=h?"i32":"int",x=-2147483648,w=2**31-1;for(let[O,te,ne]of[["lower",f,w],["upper",u,w-1]])if(te!==void 0&&(te<x||te>ne))throw new Error(`Could not compile \`${e}\`: the ${O} bound ${te} is outside the range of the 32-bit loop counter (${x} to ${ne}).`);let I=p.withBoundScope(o,[i]),S=I.boundVars,L={stmts:[],boundVars:S,unit:t[0]},F={...o,var:O=>O===i?h?`f32(${i})`:`float(${i})`:o.var(O),...I,hoist:L};P&&z&&Ia(F,i,f,u,i);let{bindings:M,result:C}=p.hoistLoopInvariants(t[0],[i],o,()=>s(()=>{var O;try{return(O=o.cse)!=null&&O.enabled?(p.openCseSession(t[0],F,o.cse.harvestOptions),p.compileCseRoot(t[0],F,0,()=>p.compileValueOperand(t[0],F))):p.compileValueOperand(t[0],F)}finally{Na(F)}}),O=>ye(O,h)!==void 0),E=(O,te)=>{let ne=lt(O),ue=ne==null?void 0:ne.value;if(ne===void 0||ue!==void 0&&ue.width===1&&ue.element==="f"){let y=p.compile(O,o);return h?`i32(floor(${y}))`:`int(floor(${y}))`}if(ue!==void 0&&ue.width===1&&ue.element==="i")return ne.ref;if(ue!==void 0&&ue.width===1&&ue.element==="u")return h?`i32(${ne.ref})`:`int(${ne.ref})`;throw new Error(`Could not compile \`${e}\`: the ${te} bound \`${O.toString()}\` is declared "${ne.spelling}" by the caller, which is not a scalar number — a loop bound must be one.`)},T=f!==void 0?String(f):E(n[1],"lower"),R=u!==void 0?String(u):E(n[2],"upper");He(i,o.language);let q=h?`var ${N}: ${b}`:`${b} ${N}`,Z=h?`var ${i}: ${j}`:`${j} ${i}`,Y=u===void 0&&!Ji(R)?p.tempVar(o):"",J=Y===""?[]:[h?`let ${Y}: ${j} = ${R};`:`${j} ${Y} = ${R};`],X=Y===""?R:Y,ae=[...J,...pn(M,[C,...L.stmts]).map(([O,te,ne])=>mn(O,te,ne,h)),`${q} = ${v};`,`for (${Z} = ${T}; ${i} <= ${X}; ${i}++) {`,...L.stmts.map(O=>O.split(`
`).map(te=>`  ${te}`).join(`
`)),l&&!c?`  ${N} = ${$(N,C)};`:`  ${N} ${m}= ${C};`,"}"];return p.canHoist(o)?(p.foldValueImpure(t[0])&&De(e,[t[0]],o),p.hoistStatement(o,ae.join(`
`)),p.foldValueImpure(t[0])&&qe([t[0]],o),N):[...ae,`return ${N};`].join(`
`)}function _r(e,t){return p.compileValueOperand(e,t,yt.Multiply[1])}var St={__proto__:null,Add:(e,t,r)=>{if(e.length===0)return"0.0";if(e.length===1)return yo(t(e[0]));if(!e.some(s=>p.isComplexValued(s)))return ut(e.map(s=>t(s)),"0.0","+",r.language);for(let s of e)It("Add",s);if(e.some(s=>hs(s))){let s=oe(r);return e.map(f=>{let u=t(f);return p.isComplexValued(f)?u:`${s}(${u}, 0.0)`}).join(" + ")}let o=e.map(s=>ds(s,t,r.language)),a=[],n=[];for(let s of o)s.re!==null&&a.push(s.re),s.im!==null&&n.push(s.im);let i=ut(a,"0.0","+",r.language),l=ut(n,"0.0","+",r.language);return`${oe(r)}(${i}, ${l})`},Multiply:(e,t,r)=>{if(e.length===0)return"1.0";if(e.length===1)return yo(t(e[0]));if(!e.some(s=>p.isComplexValued(s)))return ut(e.map(s=>_r(s,r)),"1.0","*",r.language);for(let s of e)It("Multiply",s);let o=e.findIndex(s=>k(s,"ImaginaryUnit")||V(s)&&s.re===0&&s.isComplex);if(o>=0){let s=e[o],f=k(s,"ImaginaryUnit")?1:s.im,u=e.filter((h,d)=>d!==o),c=oe(r);if(u.length===0)return`${c}(0.0, ${U(f,r.language)})`;let m=u.filter(h=>p.isComplexValued(h));if(m.length===0){let h=u.map(g=>_r(g,r));f!==1&&h.unshift(U(f,r.language));let d=ut(h,"1.0","*",r.language);return`${c}(0.0, ${d})`}if(m.length===1&&k(m[0])){let h=t(m[0]),d=/^[A-Za-z_][A-Za-z0-9_]*$/.test(h)?h:`(${h})`,g=u.filter($=>$!==m[0]).map($=>_r($,r));f!==1&&g.unshift(U(f,r.language));let v=`${c}(-${d}.y, ${d}.x)`,b=ut(g,"1.0","*",r.language);return b==="1.0"?v:`(${b} * ${v})`}}let a=[],n=[];for(let s of e)p.isComplexValued(s)?n.push(t(s)):a.push(_r(s,r));let i=ut(a,"1.0","*",r.language),l=n[0];for(let s=1;s<n.length;s++)l=`_gpu_cmul(${l}, ${n[s]})`;return i!=="1.0"&&(l=`(${i} * ${l})`),l},Divide:(e,t,r)=>{if(e.length===0)return"1.0";if(e.length===1)return t(e[0]);let o=p.isComplexValued(e[0]),a=e.length>=2&&p.isComplexValued(e[1]);if(!o&&!a){if(e.length===2){let i=Q(e[0]),l=Q(e[1]);return i!==void 0&&l!==void 0&&l!==0?U(i/l,r.language):l===1?t(e[0]):`(${t(e[0])}) / (${t(e[1])})`}let n=`(${t(e[0])})`;for(let i=1;i<e.length;i++)n=`${n} / (${t(e[i])})`;return n}for(let n of e)It("Divide",n);return o&&a?`_gpu_cdiv(${t(e[0])}, ${t(e[1])})`:o&&!a?`((${t(e[0])}) / (${t(e[1])}))`:`_gpu_cdiv(${oe(r)}(${t(e[0])}, 0.0), ${t(e[1])})`},Negate:([e],t,r)=>{if(e===null)throw new Error("Could not compile `Negate`: no argument");let o=Q(e);return o!==void 0?U(-o,r.language):V(e)&&e.isComplex?`${oe(r)}(${U(-e.re,r.language)}, ${U(-e.im,r.language)})`:k(e,"ImaginaryUnit")?`${oe(r)}(0.0, -1.0)`:`(-(${t(e)}))`},Abs:(e,t,r)=>p.isComplexValued(e[0])?`length(${t(e[0])})`:p.isNonNegative(e[0])?Pe(e[0],t,r):`abs(${t(e[0])})`,Arccos:(e,t,r)=>p.isComplexValued(e[0])?`_gpu_cacos(${t(e[0])})`:ge("Arccos",e)?`_gpu_cacos(${_e(e[0],t,r)})`:`acos(${t(e[0])})`,Arcsin:(e,t,r)=>p.isComplexValued(e[0])?`_gpu_casin(${t(e[0])})`:ge("Arcsin",e)?`_gpu_casin(${_e(e[0],t,r)})`:`asin(${t(e[0])})`,Arctan:(e,t)=>p.isComplexValued(e[0])?`_gpu_catan(${t(e[0])})`:`atan(${t(e[0])})`,At:we((e,t,r)=>bf(e,t,r)),Ceil:(e,t,r)=>e.length>1&&e[1]!==null?vr("ceil",e[0],e[1],t,r):p.isIntegerValued(e[0])?Pe(e[0],t,r):`ceil(${t(e[0])})`,Clamp:(e,t,r)=>Ua("clamp",0,e,t,r)??`clamp(${e.map(o=>t(o)).join(", ")})`,Cos:(e,t,r)=>{if(p.isComplexValued(e[0]))return`_gpu_ccos(${t(e[0])})`;let o=wo(e[0],2);return o!==void 0?`_gpu_cospi(${t(o)})`:Xe("cos",e[0],t(Ne(e[0],2,!0,r)),r)},Degrees:"radians",Exp:(e,t)=>p.isComplexValued(e[0])?`_gpu_cexp(${t(e[0])})`:`exp(${t(e[0])})`,Exp2:"exp2",First:(e,t)=>Ue(t(e[0]),"x"),Second:(e,t)=>Ue(t(e[0]),"y"),Third:(e,t)=>Ue(t(e[0]),"z"),Last:(e,t)=>sf(e[0],t),PointX:(e,t,r)=>zo(e[0],"x",t,r),PointY:(e,t,r)=>zo(e[0],"y",t,r),PointZ:(e,t,r)=>zo(e[0],"z",t,r),Floor:(e,t,r)=>e.length>1&&e[1]!==null?vr("floor",e[0],e[1],t,r):p.isIntegerValued(e[0])?Pe(e[0],t,r):`floor(${t(e[0])})`,Fract:(e,t,r)=>{let o=e[0];if(o==null)throw new Error("Could not compile `Fract`: missing argument");let a=()=>`fract(${t(o)})`;return ia("Fract",o,!0,t,r,G,a)??a()},Ln:(e,t,r)=>{var o;return p.isComplexValued(e[0])?`_gpu_cln(${t(e[0])})`:((o=e[0])==null?void 0:o.isNegative)===!0&&ge("Ln",e)?`_gpu_cln(${_e(e[0],t,r)})`:`log(${t(e[0])})`},Log2:"log2",Max:we((e,t,r)=>e.some(o=>ht(o,r))?Ir("Max","max",e,t,r):rn("max","Max",e,t,r)),Min:we((e,t,r)=>e.some(o=>ht(o,r))?Ir("Min","min",e,t,r):rn("min","Min",e,t,r)),Mean:we((e,t,r)=>{if(e.some(o=>ht(o,r)))return Ir("Mean","mean",e,t,r);throw new Error(`Could not compile \`Mean\`: the operator is known to the engine but target '${r.language??"unknown"}' has no lowering for it.`)}),ElementMax:(e,t,r)=>tn("max","ElementMax",e,t,r),ElementMin:(e,t,r)=>tn("min","ElementMin",e,t,r),Mix:"mix",If:(e,t,r)=>{if(e.length!==3)throw new Error("Could not compile `If`: wrong number of arguments");Wa("If",[e[1],e[2]]);let o=Yr("If",e),a=n=>dr("If",e[n],t(e[n],n),o,r);if(mt(e[1])||mt(e[2])||jt(r)&&(mr(e[1])||mr(e[2])||hr(e[1],r)||hr(e[2],r)||cr(e[1])||cr(e[2]))){let n=Fr([e[0],e[1],e[0].engine.True,e[2]],(i,l)=>l===1||l===3?dr("If",i,t(i,l===3?2:l),o,r):t(i,l),r);if(n!==void 0)return n}return $o("If",e,r),bo("If",[e[1],e[2]],r),ft(t(e[0],0),je("If",()=>a(1),r),je("If",()=>a(2),r),r)},When:(e,t,r)=>{if(e.length!==2)throw new Error("Could not compile `When`: expected exactly 2 arguments (expr, cond)");if(p.assertScalarCondition(e[1]),k(e[1],"True"))return`(${t(e[0],0)})`;if(k(e[1],"False"))return Pr(e[0],r);if(mt(e[0])||jt(r)&&(mr(e[0])||hr(e[0],r)||cr(e[0]))){let o=Fr([e[1],e[0]],(a,n)=>t(a,n===0?1:0),r);if(o!==void 0)return o}return $o("When",e,r),bo("When",[e[0]],r),ft(t(e[1],1),je("When",()=>t(e[0],0),r),Pr(e[0],r),r)},Which:(e,t,r)=>{if(e.length<2||e.length%2!==0)throw new Error("Could not compile `Which`: expected condition/value pairs");Wa("Which",e.filter((s,f)=>f%2===1));let o=Yr("Which",e),a=s=>dr("Which",e[s],t(e[s],s),o,r),n=jt(r);if(e.some((s,f)=>f>0&&(mt(s)||n&&(mr(s)||hr(s,r)||cr(s))))){let s=Fr(e,(f,u)=>u%2===1?dr("Which",f,t(f,u),o,r):t(f,u),r);if(s!==void 0)return s}$o("Which",e,r),bo("Which",e.slice(1),r);let i=e.filter((s,f)=>f%2===1).find(s=>Re(s))??null,l=s=>{if(s>=e.length)return o?`${oe(r)}(${Ce(r)})`:Pr(i,r);let f=e[s],u=g=>s===0?g():je("Which",g,r);if(k(f,"True"))return`(${u(()=>a(s+1))})`;let c=s;for(;c+3<e.length&&!k(e[c+2],"True")&&e[s+1].isPure&&e[c+2].isPure&&e[c+3].isPure&&e[c+3].isSame(e[s+1]);)c+=2;let m=u(()=>t(f,s)),h=[];for(let g=s+2;g<=c;g+=2)h.push(je("Which",()=>t(e[g],g),r));let d=h.length===0?m:[m,...h].map(g=>`(${g})`).join(" || ");return ft(d,je("Which",()=>a(s+1),r),l(c+2),r)};return l(0)},Match:(e,t,r)=>p.compileMatchTernary(e[0].engine,e,r,{ternary:(o,a,n)=>ft(o,a,n,r),eq:"==",noMatch:Ce(r),allowStrings:!1,arm:o=>je("Match",o,r),statement:o=>Vu(e[0],o,r)}),Power:(e,t,r)=>{let o=e[0],a=e[1];if(o===null)throw new Error("Could not compile `Power`: no argument");if(a==null)throw new Error("Could not compile `Power`: expected two operands, got one");let n=p.negativeBaseFloatPower(e);if(p.isComplexValued(o)||p.isComplexValued(a)){if(k(o,"ExponentialE")){let h=a!==null?p.eulerPiSplit(a):void 0;if(h!==void 0&&G(h.u)==="scalar"&&(h.a===void 0||G(h.a)==="scalar")){let d=Ne(h.u,2,!1);return h.a===void 0?`_gpu_cossinpi(${t(d)})`:`(exp(${t(h.a)}) * _gpu_cossinpi(${t(d)}))`}return`_gpu_cexp(${t(a)})`}It("Power",o),It("Power",a);let u=oe(r),c=p.isComplexValued(o)?t(o):`${u}(${t(o)}, 0.0)`;if(typeof n=="object")return`_gpu_cpowrr(${c}, ${U(n.value,r.language)}, ${n.oddNumerator?"-1.0":"1.0"})`;let m=p.isComplexValued(a)?t(a):`${u}(${t(a)}, 0.0)`;return`_gpu_cpow(${c}, ${m})`}let i=Q(o),l=Q(a);if(i!==void 0&&l!==void 0){let u=Math.pow(i,l);if(Number.isNaN(u)){if(ge("Power",e))return Ga(i,l,r);let c=es(i,a,l);if(c!==void 0)return U(c,r.language)}return U(u,r.language)}let s=p.realPowerExponent(e)??(typeof n=="object"?n:void 0);if(s!==void 0){let u=de("Power",o,t,r),c=Ka(o,a),m=g=>c===void 0?U(g,r.language):`${ot(c,r)}(${U(g,r.language)})`,h=`pow(abs(${u}), ${m(s.value)})`;if(!s.oddNumerator)return h;let d=r.language==="wgsl"||c===void 0?`${u} < ${m(0)}`:`lessThan(${u}, ${m(0)})`;return`(${r.language==="wgsl"?`select(${m(1)}, ${m(-1)}, ${d})`:c===void 0?`(${d} ? -1.0 : 1.0)`:`mix(${m(1)}, ${m(-1)}, ${d})`} * ${h})`}if(ge("Power",e))return`_gpu_cpow(${_e(o,t,r)}, ${_e(a,t,r)})`;let f=Ka(o,a);if(l===0){let u=G(o);return u==="scalar"?"1.0":typeof u=="number"?`${ot(u,r)}(1.0)`:`_gpu_powi(${t(o)}, 0.0)`}if(l===1)return yo(t(o));if(k(o,"ExponentialE")&&G(a)==="scalar"&&t(o)==="2.71828182846")return`exp(${t(a)})`;if(l===.5)return`sqrt(${t(o)})`;if(i===2)return`exp2(${t(a)})`;if(l!==void 0&&Number.isInteger(l)){let u=l,c=Math.abs(u),m;if(c===1)m=`(${t(o)})`;else if((k(o)||V(o))&&c<=Nf){let h=t(o);m=/^[A-Za-z_]\w*$|^-?[0-9]+(?:\.[0-9]*)?$/.test(h)?`(${Array(c).fill(h).join(" * ")})`:Kt(h,c,G(o))}else m=Kt(t(o),c,G(o));return u<0?`(1.0 / ${m})`:m}if(p.isIntegerValued(a)&&!p.isNonNegative(o)&&G(a)==="scalar"){let u=G(o),c=typeof u=="number"?u:void 0;if(u==="scalar"||c!==void 0)return`_gpu_powi${c??""}(${t(o)}, ${t(a)})`}return`pow(${Ja(o,f,t,r)}, ${Ja(a,f,t,r)})`},Radians:"radians",Round:(e,t,r)=>{let o=G(e[0])==="scalar",a=e[0].engine.roundingTies,n=i=>Co(i,a,o,r.language==="wgsl");return e.length<2?p.isIntegerValued(e[0])?Pe(e[0],t,r):n(o?t(e[0]):de("Round",e[0],t,r)):vr((i,l)=>Co(i,a,l,r.language==="wgsl"),e[0],e[1],t,r,.5)},Sign:(e,t,r)=>Xe("sign",e[0],t(e[0]),r),Sin:(e,t,r)=>{if(p.isComplexValued(e[0]))return`_gpu_csin(${t(e[0])})`;let o=wo(e[0],2);return o!==void 0?`_gpu_sinpi(${t(o)})`:Xe("sin",e[0],t(Ne(e[0],2,!0,r)),r)},Smoothstep:(e,t,r)=>Ua("smoothstep",2,e,t,r)??`smoothstep(${e.map(o=>t(o)).join(", ")})`,Sqrt:(e,t,r)=>{var a;if(p.isComplexValued(e[0]))return`_gpu_csqrt(${t(e[0])})`;let o=Q(e[0]);return o!==void 0?o<0?`${oe(r)}(0.0, ${U(Math.sqrt(-o),r.language)})`:U(Math.sqrt(o),r.language):((a=e[0])==null?void 0:a.isNegative)===!0&&ge("Sqrt",e)?`_gpu_csqrt(${_e(e[0],t,r)})`:`sqrt(${t(e[0])})`},Step:"step",Tan:(e,t,r)=>{if(p.isComplexValued(e[0]))return`_gpu_ctan(${t(e[0])})`;let o=wo(e[0],1);return o!==void 0?`_gpu_tanpi(${t(o)})`:`tan(${t(Ne(e[0],1,!0,r))})`},Truncate:(e,t,r)=>e.length>1&&e[1]!==null?vr("trunc",e[0],e[1],t,r):p.isIntegerValued(e[0])?Pe(e[0],t,r):`trunc(${t(e[0])})`,Real:(e,t,r)=>p.isComplexValued(e[0])?`(${t(e[0])}).x`:Pe(e[0],t,r),Imaginary:(e,t)=>p.isComplexValued(e[0])?`(${t(e[0])}).y`:"0.0",Argument:(e,t,r)=>{if(p.isComplexValued(e[0])){let o=de("Argument",e[0],t,r,!0),a=Ie(o);return a!==void 0&&/^vec2f?$/.test(a.callee)&&a.operands.length===2?`${vo(r)}(${a.operands[1]}, ${a.operands[0]})`:`${vo(r)}(${Ue(o,"y")}, ${Ue(o,"x")})`}return ft(`${t(e[0])} >= 0.0`,"0.0","3.14159265359",r)},Conjugate:(e,t,r)=>{if(p.isComplexValued(e[0])){let o=oe(r),a=de("Conjugate",e[0],t,r,!0);return`${o}(${Ue(a,"x")}, -${Ue(a,"y")})`}return Pe(e[0],t,r)},Remainder:([e,t],r,o)=>{if(e===null||t===null)throw new Error("Could not compile `Remainder`: missing argument");let a=l=>Co(l,"toward-positive-infinity",G(e)==="scalar"&&G(t)==="scalar",o.language==="wgsl");if(p.foldValueImpure(e)||p.foldValueImpure(t)){if(!p.canHoist(o)||G(e)!=="scalar"||G(t)!=="scalar")throw new Error("Could not compile `Remainder`: an impure (Random) operand cannot be bound to a temporary at this position — a repeated draw would shift every later value in the shader.");De("Remainder",[e,t],o);let l=p.tempVar(o),s=p.tempVar(o),f=u=>o.language==="wgsl"?`var ${u}: f32`:`float ${u}`;return p.hoistStatement(o,`${f(l)} = ${r(e)};`,`${f(s)} = ${r(t)};`),qe([e,t],o),`(${l} - ${s} * ${a(`${l} / ${s}`)})`}let n=`(${r(e)})`,i=`(${r(t)})`;return`(${n} - ${i} * ${a(`${n} / ${i}`)})`},Cot:([e],t,r)=>{if(e===null)throw new Error("Could not compile `Cot`: no argument");if(p.isComplexValued(e)){if(p.foldValueImpure(e)){if(!p.canHoist(r))throw new Error("Could not compile `Cot`: an impure (Random) complex operand cannot be bound to a temporary at this position — a repeated draw would shift every later value in the shader.");De("Cot",[e],r);let n=p.tempVar(r),i=r.language==="wgsl"?`var ${n}: ${oe(r)}`:`${oe(r)} ${n}`;return p.hoistStatement(r,`${i} = ${t(e)};`),qe([e],r),`_gpu_cdiv(_gpu_ccos(${n}), _gpu_csin(${n}))`}let a=t(e);return`_gpu_cdiv(_gpu_ccos(${a}), _gpu_csin(${a}))`}if(p.foldValueImpure(e)){if(!p.canHoist(r)||G(e)!=="scalar")throw new Error("Could not compile `Cot`: an impure (Random) operand cannot be bound to a temporary at this position — a repeated draw would shift every later value in the shader.");De("Cot",[e],r);let a=p.tempVar(r),n=r.language==="wgsl"?`var ${a}: f32`:`float ${a}`;return p.hoistStatement(r,`${n} = ${t(Ne(e,1,!0,r))};`),qe([e],r),`(_gpu_cos(${a}) / _gpu_sin(${a}))`}let o=t(Ne(e,1,!0,r));return`(${Xe("cos",e,o,r)} / ${Xe("sin",e,o,r)})`},Csc:([e],t,r)=>{if(e===null)throw new Error("Could not compile `Csc`: no argument");return p.isComplexValued(e)?`_gpu_cdiv(${oe(r)}(1.0, 0.0), _gpu_csin(${t(e)}))`:`(1.0 / ${Xe("sin",e,t(Ne(e,2,!0,r)),r)})`},Sec:([e],t,r)=>{if(e===null)throw new Error("Could not compile `Sec`: no argument");return p.isComplexValued(e)?`_gpu_cdiv(${oe(r)}(1.0, 0.0), _gpu_ccos(${t(e)}))`:`(1.0 / ${Xe("cos",e,t(Ne(e,2,!0,r)),r)})`},Arccot:([e],t)=>{if(e===null)throw new Error("Could not compile `Arccot`: no argument");return`(1.5707963267948966 - atan(${t(e)}))`},Arccsc:([e],t,r)=>{if(e===null)throw new Error("Could not compile `Arccsc`: no argument");return p.isComplexValued(e)||ge("Arccsc",[e])?pr("_gpu_cacsc",e,t,r):`asin(1.0 / (${t(e)}))`},Arcsec:([e],t,r)=>{if(e===null)throw new Error("Could not compile `Arcsec`: no argument");return p.isComplexValued(e)||ge("Arcsec",[e])?pr("_gpu_casec",e,t,r):`acos(1.0 / (${t(e)}))`},Sinh:(e,t)=>{if(p.isComplexValued(e[0])){let r=Lt(e[0],2);return r!==void 0?`_gpu_ipi_sinh(${t(r)})`:`_gpu_csinh(${t(e[0])})`}return`sinh(${t(e[0])})`},Cosh:(e,t)=>{if(p.isComplexValued(e[0])){let r=Lt(e[0],2);return r!==void 0?`_gpu_ipi_cosh(${t(r)})`:`_gpu_ccosh(${t(e[0])})`}return`cosh(${t(e[0])})`},Tanh:(e,t,r)=>{if(p.isComplexValued(e[0])){let o=Lt(e[0],1);return o!==void 0?`_gpu_ipi_tanh(${t(o)})`:`_gpu_ctanh(${t(e[0])})`}return Ba(e[0],t,r)},Coth:([e],t,r)=>{if(e===null)throw new Error("Could not compile `Coth`: no argument");if(p.isComplexValued(e)){let o=Lt(e,1);if(o!==void 0)return`_gpu_ipi_coth(${t(o)})`;let a=de("Coth",e,t,r,!0);return`_gpu_cdiv(_gpu_ccosh(${a}), _gpu_csinh(${a}))`}return`(1.0 / ${Ba(e,t,r)})`},Csch:([e],t,r)=>{if(e===null)throw new Error("Could not compile `Csch`: no argument");if(p.isComplexValued(e)){let o=Lt(e,2);return o!==void 0?`_gpu_ipi_csch(${t(o)})`:`_gpu_cdiv(${oe(r)}(1.0, 0.0), _gpu_csinh(${t(e)}))`}return`(1.0 / sinh(${t(e)}))`},Sech:([e],t,r)=>{if(e===null)throw new Error("Could not compile `Sech`: no argument");if(p.isComplexValued(e)){let o=Lt(e,2);return o!==void 0?`_gpu_ipi_sech(${t(o)})`:`_gpu_cdiv(${oe(r)}(1.0, 0.0), _gpu_ccosh(${t(e)}))`}return`(1.0 / cosh(${t(e)}))`},Arcosh:(e,t,r)=>p.isComplexValued(e[0])?`_gpu_cacosh(${t(e[0])})`:ge("Arcosh",e)?`_gpu_cacosh(${_e(e[0],t,r)})`:`acosh(${t(e[0])})`,Arsinh:(e,t)=>p.isComplexValued(e[0])?`_gpu_casinh(${t(e[0])})`:`asinh(${t(e[0])})`,Artanh:(e,t,r)=>p.isComplexValued(e[0])?`_gpu_catanh(${t(e[0])})`:ge("Artanh",e)?`_gpu_catanh(${_e(e[0],t,r)})`:`atanh(${t(e[0])})`,Arcoth:([e],t,r)=>{if(e===null)throw new Error("Could not compile `Arcoth`: no argument");return p.isComplexValued(e)||ge("Arcoth",[e])?pr("_gpu_cacoth",e,t,r):`atanh(1.0 / (${t(e)}))`},Arcsch:([e],t)=>{if(e===null)throw new Error("Could not compile `Arcsch`: no argument");return`asinh(1.0 / (${t(e)}))`},Arsech:([e],t,r)=>{if(e===null)throw new Error("Could not compile `Arsech`: no argument");return p.isComplexValued(e)||ge("Arsech",[e])?pr("_gpu_casech",e,t,r):`acosh(1.0 / (${t(e)}))`},Arctan2:(e,t,r)=>{if(e.length<2)throw new Error("Could not compile `Arctan2`: need two arguments");return`${vo(r)}(${t(e[0])}, ${t(e[1])})`},Hypot:([e,t],r)=>{if(e===null||t===null)throw new Error("Could not compile `Hypot`: need two arguments");return`length(vec2(${r(e)}, ${r(t)}))`},Haversine:([e],t,r)=>{if(e===null)throw new Error("Could not compile `Haversine`: no argument");return`((1.0 - ${Xe("cos",e,t(e),r)}) * 0.5)`},InverseHaversine:([e],t)=>{if(e===null)throw new Error("Could not compile `InverseHaversine`: no argument");return`(2.0 * asin(sqrt(${t(e)})))`},Gamma:(e,t,r)=>{let o=e[0];if(!o)throw new Error("Could not compile `Gamma`: no argument");if(e.length>1)throw new Error(`Could not compile \`Gamma\`: the two-operand form is the upper incomplete gamma Γ(s, z), which has no ${r.language??"GPU"} lowering (\`_gpu_gamma\` is the COMPLETE Γ).`);return`_gpu_gamma(${t(o)})`},GammaLn:([e],t)=>{if(e===null)throw new Error("Could not compile `GammaLn`: no argument");return`_gpu_gammaln(${t(e)})`},Factorial:([e],t)=>{if(e===null)throw new Error("Could not compile `Factorial`: no argument");return`_gpu_gamma(${t(e)} + 1.0)`},Beta:([e,t],r,o)=>{if(e===null||t===null)throw new Error("Could not compile `Beta`: need two arguments");let a=de("Beta",e,r,o),n=de("Beta",t,r,o);return`(_gpu_gamma(${a}) * _gpu_gamma(${n}) / _gpu_gamma(${a} + ${n}))`},Erf:([e],t)=>{if(e===null)throw new Error("Could not compile `Erf`: no argument");return`_gpu_erf(${t(e)})`},Digamma:([e],t)=>{if(e===null)throw new Error("Could not compile `Digamma`: no argument");return`_gpu_digamma(${t(e)})`},Trigamma:([e],t)=>{if(e===null)throw new Error("Could not compile `Trigamma`: no argument");return`_gpu_trigamma(${t(e)})`},PolyGamma:(e,t)=>{if(e.length!==2||e[0]===null||e[1]===null)throw new Error("Could not compile `PolyGamma`: need two arguments");return`_gpu_polygamma(${t(e[0])}, ${t(e[1])})`},Zeta:(e,t)=>{if(e.length===1)return`_gpu_zeta(${t(e[0])})`;if(e.length===2)return`_gpu_zeta_generalized(${t(e[0])}, ${t(e[1])})`;throw new Error("Could not compile `Zeta`: it takes one or two operands")},HurwitzZeta:(e,t)=>{if(e.length!==2)throw new Error("Could not compile `HurwitzZeta`: only the two-operand form `HurwitzZeta(s, a)` compiles");return go("HurwitzZeta",e),`_gpu_hurwitz_zeta(${t(e[0])}, ${t(e[1])})`},LerchPhi:(e,t)=>{if(e.length!==3)throw new Error("Could not compile `LerchPhi`: it takes exactly three operands");return go("LerchPhi",e),`_gpu_lerch_phi(${t(e[0])}, ${t(e[1])}, ${t(e[2])})`},PolyLog:(e,t)=>{if(e.length!==2)throw new Error("Could not compile `PolyLog`: it takes exactly two operands");return go("PolyLog",e),`_gpu_poly_log(${t(e[0])}, ${t(e[1])})`},Binomial:fn,Choose:fn,Erfc:([e],t)=>{if(e===null)throw new Error("Could not compile `Erfc`: no argument");return`(1.0 - _gpu_erf(${t(e)}))`},ErfInv:([e],t)=>{if(e===null)throw new Error("Could not compile `ErfInv`: no argument");return`_gpu_erfinv(${t(e)})`},Heaviside:([e],t)=>{if(e===null)throw new Error("Could not compile `Heaviside`: no argument");return`_gpu_heaviside(${t(e)})`},Sinc:([e],t)=>{if(e===null)throw new Error("Could not compile `Sinc`: no argument");return`_gpu_sinc(${t(e)})`},FresnelC:([e],t)=>{if(e===null)throw new Error("Could not compile `FresnelC`: no argument");return`_gpu_fresnelC(${t(e)})`},FresnelS:([e],t)=>{if(e===null)throw new Error("Could not compile `FresnelS`: no argument");return`_gpu_fresnelS(${t(e)})`},BesselJ:([e,t],r,o)=>{if(e===null||t===null)throw new Error("Could not compile `BesselJ`: need two arguments");return`_gpu_besselJ(${(o==null?void 0:o.language)==="wgsl"?"i32":"int"}(${r(e)}), ${r(t)})`},Lb:"log2",Log:(e,t,r)=>{if(e.length===0)throw new Error("Could not compile `Log`: no argument");if(e.some(o=>p.isComplexValued(o))||e.some(o=>o.isNegative===!0)&&ge("Log",e)){let o=`_gpu_cln(${_e(e[0],t,r)})`;return e.length===1?`(${o} * 0.4342944819032518)`:`_gpu_cdiv(${o}, _gpu_cln(${_e(e[1],t,r)}))`}return e.length===1?`(log(${t(e[0])}) / log(10.0))`:p.fixedLogBase(e)===2?`log2(${t(e[0])})`:`(log(${t(e[0])}) / log(${t(e[1])}))`},Log10:([e],t)=>{if(e===null)throw new Error("Could not compile `Log10`: no argument");return`(log(${t(e)}) * 0.4342944819032518)`},Lg:([e],t)=>{if(e===null)throw new Error("Could not compile `Lg`: no argument");return`(log(${t(e)}) * 0.4342944819032518)`},Square:([e],t)=>{if(e===null)throw new Error("Could not compile `Square`: no argument");if(k(e)||V(e)){let o=t(e);if(/^[A-Za-z_]\w*$|^-?[0-9]+(?:\.[0-9]*)?$/.test(o))return`(${o} * ${o})`;let a=G(e);return Kt(o,2,a)}let r=G(e);return Kt(t(e),2,r)},Root:([e,t],r,o)=>{if(e===null)throw new Error("Could not compile `Root`: no argument");if(p.isComplexValued(e)||t!=null&&p.isComplexValued(t)){if(t!=null&&p.isComplexValued(t))throw new Error("Could not compile `Root`: a complex degree has no shader lowering.");let s=oe(o),f=de("Root",e,r,o,!0);if(t==null)return`_gpu_csqrt(${f})`;let u=Q(t);if(u!==void 0){let h=U(1/u,o.language),d=`_gpu_cpow(${f}, ${s}(${h}, 0.0))`;return!Number.isInteger(u)||u%2===0?d:ft(`(${f}).y == 0.0`,`${s}(sign((${f}).x) * pow(abs((${f}).x), ${h}), 0.0)`,d,o)}let c=de("Root",t,r,o),m=o.language==="wgsl"?`abs(${c}) % 2.0 == 1.0`:`mod(abs(${c}), 2.0) == 1.0`;return ft(`(${f}).y == 0.0 && fract(${c}) == 0.0 && ${m}`,`${s}(sign((${f}).x) * pow(abs((${f}).x), 1.0 / (${c})), 0.0)`,`_gpu_cpow(${f}, ${s}(1.0 / (${c}), 0.0))`,o)}if(t==null)return`sqrt(${r(e)})`;let a=Q(t);if(a===2)return`sqrt(${r(e)})`;let n=Q(e);if(n!==void 0&&a!==void 0){let s=Math.pow(n,1/a);if(Number.isNaN(s)){let f=n<0?p.realRootDegreeTerms(t):void 0;if(n<0&&(Number.isInteger(a)&&a%2!==0||(f==null?void 0:f.oddNumerator)===!0))return U(-Math.pow(-n,1/a),o.language);if(f!==void 0)return U(Math.pow(-n,1/a),o.language);if(ge("Root",[e,t]))return Ga(n,1/a,o)}return U(s,o.language)}if(ge("Root",[e,t]))return`_gpu_cpow(${_e(e,r,o)}, ${oe(o)}(1.0 / (${r(t)}), 0.0))`;let i=p.realRootDegreeTerms(t);if(a!==void 0&&(Number.isInteger(a)&&a%2!==0||(i==null?void 0:i.oddNumerator)===!0)){let s=de("Root",e,r,o);return`(sign(${s}) * pow(abs(${s}), ${U(1/a,o.language)}))`}if(a!==void 0&&i!==void 0)return`pow(abs(${r(e)}), ${U(1/a,o.language)})`;let l=r(t);return`pow(${r(e)}, 1.0 / ${/^[\w.]+$/.test(l)?l:`(${l})`})`},GamutMap:(e,t,r)=>{if(e.length===0)throw new Error("Could not compile `GamutMap`: no argument");let o=Fe("GamutMap",e[0],t,r),a=e.length>=2&&e[1]!==null?e[1]:void 0,n="srgb";if(a!==void 0){let i=gr(a);if(i===null)throw new Error("Could not compile `GamutMap`: the gamut must be a string literal on a shader target");n=i}if(n==="srgb")return`_gpu_gamut_map_oklch(${o})`;if(n==="display-p3")return`_gpu_gamut_map_oklch_p3(${o})`;throw new Error(`Could not compile \`GamutMap\`: unknown gamut "${n}" — the gamut is "srgb" or "display-p3".`)},ColorMix:(e,t,r)=>{if(e.length<2)throw new Error("Could not compile `ColorMix`: need two colors");let o=Fe("ColorMix",e[0],t,r),a=Fe("ColorMix",e[1],t,r),n=e.length>=3?t(e[2]):"0.5";return`_gpu_color_mix(${o}, ${a}, ${n})`},ColorContrast:([e,t],r,o)=>{if(e===null||t===null)throw new Error("Could not compile `ColorContrast`: need two colors");return`_gpu_apca(${Fe("ColorContrast",e,r,o)}, ${Fe("ColorContrast",t,r,o)})`},ContrastingColor:we((e,t,r)=>{if(e.length===0)throw new Error("Could not compile `ContrastingColor`: no argument");let o=(f,u,c)=>(r==null?void 0:r.language)==="wgsl"?`select(${c}, ${u}, ${f})`:`(${f} ? ${u} : ${c})`;if(e.slice(0,3).some(f=>f.isPure===!1))throw new Error("Could not compile `ContrastingColor`: an impure (Random) operand cannot be bound to a temporary at this position — a repeated draw would shift every later value in the shader.");let a=(f,u)=>{if(r===void 0||f.unknowns.length===0||/^[A-Za-z_]\w*$/.test(u)||!p.canHoist(r))return u;let c=p.tempVar(r),m=Ae(r),h=r.language==="wgsl"?`var ${c}: ${m}`:`${m} ${c}`;return p.hoistStatement(r,`${h} = ${u};`),c},n=a(e[0],Fe("ContrastingColor",e[0],t,r));if(e.length>=3){let f=a(e[1],Fe("ContrastingColor",e[1],t,r)),u=a(e[2],Fe("ContrastingColor",e[2],t,r));return o(`abs(_gpu_apca(${f}, ${n})) >= abs(_gpu_apca(${u}, ${n}))`,f,u)}let i=(r==null?void 0:r.language)==="wgsl"?"vec3f":"vec3",l=`${i}(0.0)`,s=`${i}(1.0, 0.0, 0.0)`;return o(`abs(_gpu_apca(${s}, ${n})) >= abs(_gpu_apca(${l}, ${n}))`,s,l)}),ColorToColorspace:([e,t],r,o)=>{if(e===null||t===null)throw new Error("Could not compile `ColorToColorspace`: need color and space");let a=gr(t);if(a===null)throw new Error("Could not compile `ColorToColorspace`: space must be a string literal");let n=Et("ColorToColorspace",e,r,o);switch(a){case"oklch":return n;case"oklab":case"lab":return`_gpu_oklch_to_oklab(${n})`;case"rgb":return Va(e,n,o);case"hsl":return`_gpu_rgb_to_hsl(_gpu_oklch_to_srgb(${n}))`;case"hsv":return`_gpu_rgb_to_hsv(_gpu_oklch_to_srgb(${n}))`;default:throw new Error(`Could not compile \`ColorToColorspace\`: unsupported space "${a}" on GPU target`)}},ColorFromColorspace:([e,t],r,o)=>{if(e===null||t===null)throw new Error("Could not compile `ColorFromColorspace`: need components and space");let a=gr(t);if(a===null)throw new Error("Could not compile `ColorFromColorspace`: space must be a string literal");let n=_(e)&&yu.has(e.operator)?e:null;if(_(e)&&e.operator==="List")throw new Error("Could not compile `ColorFromColorspace`: a list is not a color component vector — the operand must be a tuple or a color.");n?et("ColorFromColorspace",n.ops):_(e)&&e.operator==="Tuple"&&et("ColorFromColorspace",e.ops),n&&Bt(n.ops.slice(0,3),Ae(o));let i=n?`${Ae(o)}(${n.ops.slice(0,3).map(l=>r(l)).join(", ")})`:r(e);if(!zu.has(a))throw new Error(`Could not compile \`ColorFromColorspace\`: unsupported space "${a}" on GPU target`);return i},Color:([e],t,r)=>{if(e===null)throw new Error("Could not compile `Color`: no argument");let o=gr(e);if(o===null)throw new Error("Could not compile `Color`: argument must be a string literal on GPU target");let a=ps(o);if(a===null)throw new Error(`Could not compile \`Color\`: invalid color string "${o}"`);if((a&255)!==255)throw new Error(`Could not compile \`Color\`: the color string "${o}" carries an alpha channel, which is not representable on the GPU target — color values are \`vec3\` (OKLCh) end to end, with no alpha channel. Use a fully opaque color and pass the alpha separately (e.g. as a uniform) at the framebuffer boundary.`);let n=a>>>24&255,i=a>>>16&255,l=a>>>8&255,s=ms({r:n,g:i,b:l});return`${Ae(r)}(${U(s.L)}, ${U(s.C)}, ${U(s.H)})`},Rgb:(e,t,r)=>{if(e.length<3)throw new Error("Could not compile `Rgb`: need 3 components");return et("Rgb",e),`_gpu_srgb_to_oklch(${Ae(r)}(${t(e[0])}, ${t(e[1])}, ${t(e[2])}))`},Hsv:(e,t,r)=>{if(e.length<3)throw new Error("Could not compile `Hsv`: need 3 components");return et("Hsv",e),`_gpu_srgb_to_oklch(_gpu_hsv_to_rgb(${Ae(r)}(${t(e[0])}, ${t(e[1])}, ${t(e[2])})))`},Hsl:(e,t,r)=>{if(e.length<3)throw new Error("Could not compile `Hsl`: need 3 components");return et("Hsl",e),`_gpu_srgb_to_oklch(_gpu_hsl_to_rgb(${Ae(r)}(${t(e[0])}, ${t(e[1])}, ${t(e[2])})))`},Oklab:(e,t,r)=>{if(e.length<3)throw new Error("Could not compile `Oklab`: need 3 components");return et("Oklab",e),`_gpu_oklab_to_oklch(${Oa(e,t,r)})`},Oklch:(e,t,r)=>{if(e.length<3)throw new Error("Could not compile `Oklch`: need 3 components");return et("Oklch",e),Oa(e,t,r)},AsOklch:([e],t,r)=>{if(e===null)throw new Error("Could not compile `AsOklch`: no argument");return Wr(e,Et("AsOklch",e,t,r),r)},AsOklab:([e],t,r)=>{if(e===null)throw new Error("Could not compile `AsOklab`: no argument");return`_gpu_oklch_to_oklab(${Et("AsOklab",e,t,r)})`},AsRgb:([e],t,r)=>{if(e===null)throw new Error("Could not compile `AsRgb`: no argument");return Va(e,Et("AsRgb",e,t,r),r)},AsHsv:([e],t,r)=>{if(e===null)throw new Error("Could not compile `AsHsv`: no argument");return`_gpu_rgb_to_hsv(_gpu_oklch_to_srgb(${Et("AsHsv",e,t,r)}))`},AsHsl:([e],t,r)=>{if(e===null)throw new Error("Could not compile `AsHsl`: no argument");return`_gpu_rgb_to_hsl(_gpu_oklch_to_srgb(${Et("AsHsl",e,t,r)}))`},Mandelbrot:([e,t],r,o)=>{if(e===null||t===null)throw new Error("Could not compile `Mandelbrot`: missing arguments");let a=ln("Mandelbrot",t,r,o);return`_fractal_mandelbrot(${_e(e,r,o)}, ${a})`},Julia:([e,t,r],o,a)=>{if(e===null||t===null||r===null)throw new Error("Could not compile `Julia`: missing arguments");let n=ln("Julia",r,o,a);return`_fractal_julia(${_e(e,o,a)}, ${_e(t,o,a)}, ${n})`},Cross:"cross",Distance:"distance",Dot:"dot",Norm:we((e,t,r)=>{if(e.length>1)throw new Error(`Could not compile \`Norm\`: only the default L2 norm compiles on the ${r.language??"GPU"} target.`);let o=e[0];if((_(o,"Tuple")||_(o,"PointList"))&&jo(o)){let a=ti(o,r);if(typeof a=="string")throw new Error(`Could not compile \`Norm\`: a point with a broadcasting component, and ${a}.`);return t(a)}if(_(o,"Tuple")||_(o,"List")){if(jo(o))throw new Error("Could not compile `Norm`: a point with a broadcasting component.");let a=o.nops;if(a===0||a>4)throw new Error(`Could not compile \`Norm\`: the ${r.language??"GPU"} 'length()' builtin only accepts 2-4 component vectors (got ${a}).`);if(o.ops.some(n=>p.isComplexValued(n))){let n=o.ops.map(i=>{if(p.isComplexValued(i))return`length(${t(i)})`;if(G(i)!=="scalar")throw new Error(`Could not compile \`Norm\`: the entry \`${i.toString()}\` is not a scalar, so it has no modulus beside a complex entry.`);return t(i)});return a===1?n[0]:`length(${ot(a,r)}(${n.join(", ")}))`}return a===1?`abs(${t(o.op1)})`:`length(${t(o)})`}return`length(${t(o)})`},tf),Length:we((e,t,r)=>{if(e.length===1&&ht(e[0],r))return iu(ga(e[0],t,r,"Length").name);throw new Error(`Could not compile \`Length\`: the collection element count is not supported on the ${r.language??"GPU"} target: the '${r.language??"GPU"}' 'length()' builtin is the Euclidean norm (CE 'Norm'), not a count.`)}),Normalize:"normalize",Reflect:"reflect",Refract:"refract",Sum:we((e,t,r)=>hn("Sum",e,t,r),en),Product:we((e,t,r)=>hn("Product",e,t,r),en),Range:(e,t,r)=>{if(e.length<2||e.length>3)throw new Error("Could not compile `Range`: GPU compile expects 2 or 3 arguments (lo, hi, step?)");let o=e[0].re,a=e[1].re,n=e.length===3?e[2].re:1;if(!Number.isFinite(o)||!Number.isFinite(a)||!Number.isFinite(n))throw new Error("Could not compile `Range`: GPU compile requires constant numeric bounds (non-constant ranges must be materialized at JS host then uploaded as a uniform)");if(n===0)throw new Error("Could not compile `Range`: step cannot be zero");let i=si(o,a,n);if(i===0)throw new Error("Could not compile `Range`: empty range (lo > hi for positive step, or lo < hi for negative step)");io("Range",i);let l=[];for(let s=0;s<i;s++)l.push(o+s*n);return`${r.language==="wgsl"?`array<f32, ${i}>`:`float[${i}]`}(${l.map(s=>ke(s,r.language)).join(", ")})`},Loop:(e,t,r)=>{if(!e[0])throw new Error("Could not compile `Loop`: no body");if(!e[1])throw new Error("Could not compile `Loop`: no indexing set");let o=e[1];if(!_(o,"Element"))throw new Error("Could not compile `Loop`: expected Element(index, Range(lo, hi))");let a=o.ops[0],n=o.ops[1];if(!k(a))throw new Error("Could not compile `Loop`: index must be a symbol");if(!_(n,"Range"))throw new Error("Could not compile `Loop`: expected Range(lo, hi)");let i=a.symbol;He(i,r.language);let l=n.ops[0].re,s=n.ops[1].re;if(!Number.isFinite(l)&&!V(n.ops[0])||!Number.isFinite(s)&&!V(n.ops[1]))throw new Error("Could not compile `Loop` on this target: the bounds of the `Range` must be numbers known at compile time (a number literal, or a symbol with a value)");let f=Math.floor(l),u=Math.floor(s);if(!Number.isFinite(f)||!Number.isFinite(u))throw new Error("Could not compile `Loop`: bounds must be finite numbers");let c=1;if(n.ops.length>=3){let P=n.ops[2].re;if(!Number.isInteger(P)||P===0)throw new Error("Could not compile `Loop` on this target: the step of the `Range` must be a non-zero integer known at compile time");c=P}let m=r.language==="wgsl",h=m?"i32":"int",d=m?`f32(${i})`:`float(${i})`,g=p.compileStatementList(e[0],{...r,var:P=>P===i?d:r.var(P),...p.withBoundScope(r,[i])}),v=m?`var ${i}: ${h}`:`${h} ${i}`,b=g.split(`
`).map(P=>`  ${P}`).join(`
`),$=c>0?`${i} <= ${u}`:`${i} >= ${u}`,z=c===1?`${i}++`:`${i} += ${c}`;return`for (${v} = ${f}; ${$}; ${z}) {
${b}
}`},GCD:we((e,t,r)=>on("GCD",e,t,r)),LCM:we((e,t,r)=>on("LCM",e,t,r)),Variance:we((e,t,r)=>{let o;if(e.length===1&&_(e[0],"List"))o=e[0].ops;else if(e.length>=2)o=e;else throw new Error("Could not compile `Variance`: GPU target requires a List argument or at least 2 scalar arguments");let a=o.length;if(a<2)throw new Error("Could not compile `Variance`: need at least 2 elements");let n=o.map(l=>de("Variance",l,t,r)),i=`((${n.join(" + ")}) / ${ke(a)})`;return`((${n.map(l=>`(${l} - ${i}) * (${l} - ${i})`).join(" + ")}) / ${ke(a-1)})`},Qa),Median:we((e,t,r)=>{let o;if(e.length===1&&_(e[0],"List"))o=e[0].ops;else if(e.length>=1)o=e;else throw new Error("Could not compile `Median`: GPU target requires a List argument or at least 1 scalar argument");let a=o.length;if(a===0)throw new Error("Could not compile `Median`: empty list");if(a>8)throw new Error(`Could not compile \`Median\`: GPU target supports up to 8 elements via inline sorting network (got ${a}). For larger lists, compute on the CPU and pass the result as a uniform.`);let n=o.map(i=>t(i));return a===1?Wr(o[0],n[0],r):`_gpu_median_${a}(${n.join(", ")})`},Qa),Random:we((e,t,r)=>{if(e.length===0)return jr(r);if(e.length===1)return Wf(e[0],t,r);throw new Error("Could not compile `Random`: expects at most one operand, the DOMAIN to draw from (`Random()`, `Random(Interval(a, b))`, `Random(Range(…))`). The seed argument was removed by the Random family redesign — seed with `WithRandomSeed(seed, body)`.")},e=>e.length===1),WithRandomSeed:(e,t,r)=>{if(e.length!==2)throw new Error("Could not compile `WithRandomSeed(seed, body)`: expects exactly two operands");let o=Gt(r),a=Zf(e[0],t,r),n=el(o);o.frames.push({seed:a,counter:n});try{return Pe(e[1],t,r)}finally{o.frames.pop()}},RandomChoice:(e,t,r)=>{throw new Error(Tr("RandomChoice(domain, k)",r))},RandomSample:(e,t,r)=>{throw new Error(Tr("RandomSample(xs, k)",r))},RandomShuffle:(e,t,r)=>{throw new Error(Tr("RandomShuffle(xs)",r))},Apply:(e,t,r)=>{let o=Xi(e,r);if(typeof o=="string")throw new Error(`Could not compile \`Apply\`: ${o}`);return Pe(o,t,r)},Function:()=>{throw new Error("Anonymous functions (Function) are not supported in GPU targets")}};Ht(St.Power,ca("exp2",0,2));Ht(St.Clamp,_a("min",0));Ht(St.ElementMax,_a("max"));Ht(St.ElementMin,_a("min"));function _a(e,t){return(r,o)=>{var i;if(((i=Ie(o))==null?void 0:i.callee)!==e||r.some(l=>l==null)||r.some(l=>p.isComplexValued(l)))return;let a=r.map(G);if(t!==void 0&&typeof a[t]!="number"||new Set(a.filter(l=>typeof l=="number")).size!==1||!a.every(l=>l==="scalar"||typeof l=="number"))return;let n=new Set;return a.forEach((l,s)=>{l==="scalar"&&n.add(s)}),n.size>0?n:void 0}}function Xi(e,t){let[r,...o]=e;if(r===void 0)return"missing function";let a=_(r,"Derivative")?p.appliedDerivativeLiteral(e):r;if(!_(a,"Function"))return _(r,"Derivative")?`${p.appliedDerivativeDeclineReason(e)}, and target '${t.language}' has no numerical derivative.`:`only a function literal or the derivative of a function compiles as the callee on target '${t.language}'.`;let n=a.ops.slice(1);if(n.length!==o.length)return`the function takes ${n.length} parameter(s) but ${o.length} argument(s) are supplied.`;let i={};for(let[c,m]of n.entries()){let h=ci(m)?"":aa(m);if(!h)return"a parameter of the function is not a plain name.";i[h]=o[c]}let l=a.ops[0],s=_(l,"Block")&&l.nops===1?l.op1:l;if(_(s,"Block"))return"the body of the function has more than one statement.";if(!o.every(c=>c.isPure===!0))return"an argument has an effect, which the substitution would repeat.";let f=fi(s);for(let[c,m]of Object.entries(i)){if(f.has(c))return`the body of the function rebinds \`${c}\`.`;for(let h of m.symbols)if(f.has(h))return`the body of the function binds \`${h}\`, which an argument reads.`}if(gs(a.type.type)&&o.some(Ho))return qf(a,s,Object.keys(i),o,t);let u=p.appliedArgumentTypeMismatch(a,o,!1);return u!==void 0?u:s.subs(i)}function qf(e,t,r,o,a){let n,i=[];for(let s of o){if(!Ho(s)){i.push(void 0);continue}let f=Rf(s);if(f===void 0)return`the function applies to each element of the argument \`${s.toString()}\`, but target '${a.language}' cannot write out its elements: its length is not known at compile time, or it has more than ${qt} elements.`;if(n!==void 0&&f.length!==n)return`the function applies to each element of collection arguments of different lengths (${n} and ${f.length}).`;n=f.length,i.push(f)}let l=[];for(let s=0;s<(n??0);s++){let f=o.map((u,c)=>{var m;return((m=i[c])==null?void 0:m[s])??u});if(f.some((u,c)=>i[c]!==void 0&&Ho(u))){let u=Xi([e,...f],a);if(typeof u=="string")return u;l.push(u)}else{let u=p.appliedArgumentTypeMismatch(e,f,!1);if(u!==void 0)return u;let c={};for(let[m,h]of r.entries())c[h]=f[m];l.push(t.subs(c))}}return e.engine.function("List",l)}function Ho(e){if(Ts(e))return!0;let t=ir(e.type.type);return B(t,Or)&&!B(t,"string")&&!(typeof t=="object"&&t.kind==="tuple")}function Rf(e){let t=e.engine;if(_(e,"List"))return e.nops<=qt?e.ops:void 0;if(_(e,"Range")&&(e.nops===2||e.nops===3)){let o=e.ops[0].re,a=e.ops[1].re,n=e.nops===3?e.ops[2].re:1;if(![o,a,n].every(Number.isFinite)||n===0)return;let i=si(o,a,n);return i>qt?void 0:Array.from({length:i},(l,s)=>t.number(o+s*n))}let r=G(e);if(typeof r=="number")return Array.from({length:r},(o,a)=>t.function("At",[e,t.number(a+1)]))}var Do=new WeakMap;function Qi(){return{frames:[],counters:0,spatialCounter:void 0,stage:void 0,hostFrame:!1,varNames:void 0}}function Gf(e){let t={};e.gpuRandomRoot=t,Do.set(t,Qi())}function Gt(e){let t=e.gpuRandomRoot??e,r=Do.get(t);return r===void 0&&(r=Qi(),Do.set(t,r)),r}function Vf(e){let t=Gt(e);t.frames.length=0,t.counters=0,t.spatialCounter=void 0,p.resetNaming(e)}function el(e){return`_gpu_rnd_n${e.counters++}`}var Ar="_gpu_rnd_n";function Of(e,t){return t==="wgsl"?`&${e}`:e}function dn(e,t,r){let o=a=>`0x${(a>>>0).toString(16).padStart(8,"0")}u`;return`${r==="wgsl"?"vec2<u32>":"uvec2"}(${o(e)}, ${o(t)})`}function jr(e){let t=Bf(e),r=_t;if(r===void 0)return t;r.inline&&(r.reordered=!0);let o=[...p.compileParents()];if(r.last!==void 0&&!Cu(r.last,o)&&(r.reordered=!0),r.last=o,!jt(e))return r.inline=!0,t;let a=p.tempVar(e);return p.hoistStatement(e,e.language==="wgsl"?`let ${a}: f32 = ${t};`:`float ${a} = ${t};`),a}function Bf(e){let t=Gt(e),r=e.language,o=t.frames[t.frames.length-1];if(o!==void 0)return`_gpu_rnd_draw(${o.seed}, ${Of(o.counter,r)})`;if(t.hostFrame)throw new Error("Could not compile `Random()`: an unframed draw has no shader form while a host `WithRandomSeed` frame is active — a shader invocation cannot share the host's mutable draw counter, and fragments run in parallel. GPU frames must be LEXICAL: move the `WithRandomSeed(seed, …)` inside the compiled expression.");if(r==="wgsl")throw new Error("Could not compile `Random()`: an unframed draw has no WGSL form — a shader has no live random stream, and WGSL has no `gl_FragCoord` built-in to derive spatial noise from. Wrap the draw in `WithRandomSeed(seed, …)`, whose seed may be an invocation-varying expression.");if(t.stage!==void 0&&t.stage!=="fragment")throw new Error(`Could not compile \`Random()\`: an unframed draw compiles to \`gl_FragCoord\`-derived spatial noise, which exists only in a fragment shader (this is a \`${t.stage}\` shader). Wrap the draw in \`WithRandomSeed(seed, …)\` to get a stage-independent stream.`);return t.spatialCounter??(t.spatialCounter=el(t)),`_gpu_rnd_draw(uvec2(floatBitsToUint(gl_FragCoord.x), floatBitsToUint(gl_FragCoord.y)), ${t.spatialCounter})`}function Uf(e){let t=new Set,r=new Set,o=(i,l)=>{if(r.has(l))return;r.add(l);let s=i.engine;if(s===void 0)return;let f=p.userFunctionLiteral(s,l);f!==void 0&&f.ops.length>0&&n(f.ops[0])},a=new Set,n=i=>{if(!a.has(i)){if(a.add(i),k(i)){oo(i)||ni(i)?t.add(i.symbol):o(i,i.symbol);return}if(_(i)){typeof i.operator=="string"&&i.operator!==""&&o(i,i.operator);for(let l of i.ops)n(l)}}};return e!==void 0&&n(e),t}function Wo(e,t){let r=new Set,o=new Set,a=new Set,n=new Set,i=(u,c)=>{var h;if(t!==void 0&&Object.hasOwn(t,c)||n.has(c))return;n.add(c);let m=(h=u.engine)==null?void 0:h._getSymbolValue(c);m!==void 0&&f(m)},l=(u,c)=>{if(a.has(c))return;a.add(c);let m=u.engine;if(m===void 0)return;let h=p.userFunctionLiteral(m,c);h!==void 0&&f(h)},s=new Set,f=u=>{if(!s.has(u)){if(s.add(u),k(u)){r.add(u.symbol),l(u,u.symbol),i(u,u.symbol);return}if(_(u)){typeof u.operator=="string"&&u.operator!==""&&l(u,u.operator),(u.operator==="Declare"||u.operator==="Assign")&&k(u.ops[0])&&o.add(u.ops[0].symbol);let c=js(u,"post");if(c!==void 0)for(let m of c.visibleFrom.keys())o.add(m);for(let m of u.ops)f(m)}}};return f(e),{all:r,written:o}}function Hf(e,t,r,o,a){if(a().has(t))return!1;for(let n of Object.keys(o)){if(n===r)continue;if(n===t)return!1;let i=o[n];if(typeof i!="string")continue;let l=i.trim();if(l===e||l===t)return!1}return!0}function Df(e,t,r){var o;for(let a of Object.keys(e)){if(!r().has(a))continue;let n=e[a];if(typeof n!="string")continue;let i=(o=/^\s*([A-Za-z_][A-Za-z0-9_]*)(?:\.[A-Za-z_][A-Za-z0-9_]*|\[[0-9]+\])*\s*$/.exec(n))==null?void 0:o[1];if(!(i===void 0||i===a)&&t().has(i))throw new Error(`Could not compile: the \`vars\` entry for \`${a}\` reads the uniform \`${i}\`, but the compiled code declares or writes the symbol \`${i}\`, which the shader emits with the same name. The shader would read that variable instead of the uniform. Rename the uniform or the symbol.`)}}function Tr(e,t){let r=t.language??"GPU";return`${e} is not supported on the ${r} target: a shader expression has no general collection indexing. Only \`Random()\`, \`Random(Interval(a, b))\` and \`Random(Range(…))\` compile — the closed-form domains.`}function Wf(e,t,r){if(_(e,"Interval")){if(e.nops!==2)throw new Error("Random(Interval(a, b)): expects two endpoints");let o=u=>_(u,"Open")||_(u,"Closed")?u.op1:u,a=o(e.op1),n=o(e.op2);for(let[u,c]of[["lower",a],["upper",n]])if(!c.canonical.isPure)throw new Error(`Could not compile \`Random(Interval(a, b))\`: the ${u} endpoint is not pure — a shader expression has no statement to evaluate it into once, so the endpoint is spliced (and would run) more than once per draw. Hoist the draw out of the endpoint.`);let i=Q(a),l=Q(n);if(i!==void 0&&l!==void 0){if(!(l>i))throw new Error(`Random(Interval(${i}, ${l})): the interval is empty or reversed — there is no uniform distribution to draw from.`);return`(${ke(i)} + ${jr(r)} * ${ke(l-i)})`}let s=t(a),f=t(n);return`((${s}) + ${jr(r)} * ((${f}) - (${s})))`}if(_(e,"Range")){let o=Is(e);if(o===void 0||!Number.isFinite(o))throw new Error("Could not compile `Random(Range(…))`: the GPU target requires a Range with constant, finite bounds — a symbolic or unbounded range has no known element count to draw from.");if(o===0)throw new Error("Random(Range(…)): the range is empty (no elements).");let a=e.ops,n,i;if(a.length===1?(n=1,i=1):a.length===2?(n=a[0].re,i=a[1].re>=a[0].re?1:-1):(n=a[0].re,i=a[2].re),!Number.isFinite(n)||!Number.isFinite(i))throw new Error("Random(Range(…)): the GPU target requires constant numeric bounds.");let l=`floor(${jr(r)} * ${ke(o)})`,s=i<0?"-":"+",f=Math.abs(i);return f===1?`(${ke(n)} ${s} ${l})`:`(${ke(n)} ${s} ${ke(f)} * ${l})`}throw new Error(Tr("Random(collection)",r))}function Zf(e,t,r){var f;let o=r.language;if(ar(e)){let[u,c]=Pa(e.string);return dn(u,c,o)}if(e.type.matches("string"))throw new Error("Could not compile `WithRandomSeed(seed, …)`: a string seed that is not a compile-time literal cannot be folded in a shader — GLSL and WGSL have no strings. Use a literal string, a numeric seed, or fold the seed on the host.");let a=e.canonical;if(!a.isPure)throw new Error("Could not compile `WithRandomSeed(seed, …)`: the seed expression is not pure — the folded seed is spliced at EVERY draw site of the frame, so it would be evaluated once per draw. Use a compile-time constant or a single shader-supplied symbol.");let n=Q(a)??Q(a.N());if(n!==void 0){let[u,c]=Pa(n);return dn(u,c,o)}let i=k(a)?a.symbol:void 0;if(i===void 0)throw new Error("Could not compile `WithRandomSeed(seed, …)`: a COMPUTED seed expression has no shader form — the folded seed is spliced at every draw site of the frame, so it would be recomputed per draw. Use a compile-time constant seed (host-identical stream) or a single shader-supplied symbol (its own stream).");let l=r.var(i);if(l!==void 0)throw(f=Gt(r).varNames)!=null&&f.has(i)?new Error(`Could not compile \`WithRandomSeed(${i}, …)\`: a seed supplied through \`vars\` (\`${i}\` → \`${l}\`) is the HOST-UNIFORM row of the seed ABI, which is not implemented: the host folds an f64 seed with \`foldSeed\` into TWO words, while a shader can only reinterpret the f32 bits it receives (\`seedHi = 0u\`), so the shader would silently draw a DIFFERENT stream than the host. Use either a compile-time literal seed — the host-identical stream — or an explicitly invocation-varying seed symbol that is NOT in \`vars\`, which owns its own stream.`):new Error(`Could not compile \`WithRandomSeed(${i}, …)\`: the seed resolves to the shader constant \`${l}\`, which the seed ABI cannot fold. Use a compile-time numeric or string seed.`);let s=t(a).trim();return o==="wgsl"?`vec2<u32>(bitcast<u32>(${s}), 0u)`:`uvec2(floatBitsToUint(${s}), 0u)`}function tl(e,t,r,o,a){let n=e[0];if(!_(n))return t(n);let i=n.ops;if(i.length===0)return t(n);let l=i.length,s=i[0],f=_(s)?s.nops:0;if(f===1&&i.every(u=>_(u)&&u.nops===1)){let u=i.map(c=>t(_(c)?c.ops[0]:c));return l>=2&&l<=4?`${r(l)}(${u.join(", ")})`:(io("Matrix",l),`${a(l)}(${u.join(", ")})`)}if(l===f&&l>=2&&l<=4&&i.every(u=>_(u)&&u.nops===f)){let u=[];for(let c=0;c<f;c++){let m=i.map(h=>t(_(h)?h.ops[c]:h));u.push(`${r(l)}(${m.join(", ")})`)}return`${o(l)}(${u.join(", ")})`}return t(n)}var Yf=`
float _gpu_gamma(float z) {
  const float PI = 3.14159265358979;
  // Gamma has a pole at every non-positive integer, and the reflection
  // formula below cannot see it: sin(PI * z) is not exactly 0 there in
  // floating point, so Gamma(-2.0) came back as a large finite number. The
  // interpreter answers the undirected infinity at a pole; its float
  // projection is Infinity (pole-encoding ruling 2026-08-28 — the magnitude
  // survives, the missing direction does not). The lower bound keeps
  // -Infinity out of the guard: it satisfies z == floor(z) but is not a
  // pole, and Gamma(-Infinity) is NaN in the interpreter's numeric lane.
  if (z <= 0.0 && z == floor(z) && z >= -3.4028234663852886e38) return _gpu_inf();
  // Gamma(+Infinity) is +Infinity; the Lanczos sum below gives NaN for it.
  if (z > 3.4028234663852886e38) return z;
  float w = z;
  if (z < 0.5) w = 1.0 - z;
  w -= 1.0;
  float x = 0.99999999999980993;
  x += 676.5203681218851 / (w + 1.0);
  x += -1259.1392167224028 / (w + 2.0);
  x += 771.32342877765313 / (w + 3.0);
  x += -176.61502916214059 / (w + 4.0);
  x += 12.507343278686905 / (w + 5.0);
  x += -0.13857109526572012 / (w + 6.0);
  x += 9.9843695780195716e-6 / (w + 7.0);
  x += 1.5056327351493116e-7 / (w + 8.0);
  float t = w + 7.5;
  float g = sqrt(2.0 * PI) * pow(t, w + 0.5) * exp(-t) * x;
  if (z < 0.5) return PI / (sin(PI * z) * g);
  return g;
}

float _gpu_gammaln(float z) {
  const float PI = 3.14159265358979;
  // ln|Gamma(z)|, as the interpreter answers on the real axis: +Infinity at
  // a pole (a non-positive integer), and the reflection formula
  // ln(PI) - ln|sin(PI z)| - lnGamma(1 - z) for z < 0. |sin(PI z)| is
  // sin(PI fract(z)); the product PI z loses its fraction for a large |z|.
  if (z <= 0.0 && z == floor(z) && z >= -3.4028234663852886e38) return _gpu_inf();
  if (z < 0.0) {
    float w = 1.0 - z;
    float w3 = w * w * w;
    float lw = w * log(w) - w - 0.5 * log(w)
      + 0.5 * log(2.0 * PI)
      + 1.0 / (12.0 * w)
      - 1.0 / (360.0 * w3)
      + 1.0 / (1260.0 * w3 * w * w);
    return log(PI) - log(sin(PI * (z - floor(z)))) - lw;
  }
  float z3 = z * z * z;
  return z * log(z) - z - 0.5 * log(z)
    + 0.5 * log(2.0 * PI)
    + 1.0 / (12.0 * z)
    - 1.0 / (360.0 * z3)
    + 1.0 / (1260.0 * z3 * z * z);
}
`,Kf=`
fn _gpu_gamma(z: f32) -> f32 {
  let PI = 3.14159265358979;
  // See the GLSL preamble: a non-positive integer is a pole the reflection
  // formula misses; the pole answers the float projection of the undirected
  // infinity, which is +Infinity (pole-encoding ruling 2026-08-28), from the
  // WGSL _gpu_inf() helper (GPU_INF_PREAMBLE_WGSL). The lower
  // bound keeps -Infinity out of the guard (it is not a pole). (No
  // backticks in this comment: it lives inside a TypeScript template
  // literal, which one would terminate.)
  if (z <= 0.0 && z == floor(z) && z >= -3.4028234663852886e38) { return _gpu_inf(); }
  // Gamma(+Infinity) is +Infinity; the Lanczos sum below gives NaN for it.
  if (z > 3.4028234663852886e38) { return z; }
  var w = z;
  if (z < 0.5) { w = 1.0 - z; }
  w = w - 1.0;
  var x = 0.99999999999980993;
  x = x + 676.5203681218851 / (w + 1.0);
  x = x + -1259.1392167224028 / (w + 2.0);
  x = x + 771.32342877765313 / (w + 3.0);
  x = x + -176.61502916214059 / (w + 4.0);
  x = x + 12.507343278686905 / (w + 5.0);
  x = x + -0.13857109526572012 / (w + 6.0);
  x = x + 9.9843695780195716e-6 / (w + 7.0);
  x = x + 1.5056327351493116e-7 / (w + 8.0);
  let t = w + 7.5;
  let g = sqrt(2.0 * PI) * pow(t, w + 0.5) * exp(-t) * x;
  if (z < 0.5) { return PI / (sin(PI * z) * g); }
  return g;
}

fn _gpu_gammaln(z: f32) -> f32 {
  let PI = 3.14159265358979;
  // See the GLSL preamble: ln|Gamma(z)|, +Infinity at a pole, reflection for
  // z < 0.
  if (z <= 0.0 && z == floor(z) && z >= -3.4028234663852886e38) { return _gpu_inf(); }
  if (z < 0.0) {
    let w = 1.0 - z;
    let w3 = w * w * w;
    let lw = w * log(w) - w - 0.5 * log(w)
      + 0.5 * log(2.0 * PI)
      + 1.0 / (12.0 * w)
      - 1.0 / (360.0 * w3)
      + 1.0 / (1260.0 * w3 * w * w);
    return log(PI) - log(sin(PI * (z - floor(z)))) - lw;
  }
  let z3 = z * z * z;
  return z * log(z) - z - 0.5 * log(z)
    + 0.5 * log(2.0 * PI)
    + 1.0 / (12.0 * z)
    - 1.0 / (360.0 * z3)
    + 1.0 / (1260.0 * z3 * z * z);
}
`,Jf=`
float _gpu_digamma(float x) {
  const float PI = 3.14159265358979;
  // A pole (a non-positive integer) answers the float projection of the
  // interpreter's undirected infinity, +Infinity, as _gpu_gamma does. The
  // lower bound keeps -inf out: it satisfies x == floor(x), and the
  // interpreter answers NaN there.
  if (x <= 0.0 && x == floor(x))
    return x >= -3.4028234663852886e38 ? _gpu_inf() : _gpu_nan();
  float result = 0.0;
  float z = x;
  if (x < 0.0) {
    // cot(PI x) = cot(PI r) with r = x - round(x), which is exact: the
    // product PI x keeps only an absolute accuracy next to an integer.
    float r = x - floor(x + 0.5);
    result = -PI / tan(PI * r);
    z = 1.0 - x;
  }
  for (int k = 0; k < 6; k++) {
    if (z >= 6.0) break;
    result -= 1.0 / z;
    z += 1.0;
  }
  float z2 = 1.0 / (z * z);
  return result + (log(z) - 0.5 / z -
    z2 * (1.0 / 12.0 - z2 * (1.0 / 120.0 - z2 * (1.0 / 252.0 - z2 / 240.0))));
}

float _gpu_trigamma(float x) {
  const float PI = 3.14159265358979;
  if (x <= 0.0 && x == floor(x)) // a pole, and -inf: see _gpu_digamma
    return x >= -3.4028234663852886e38 ? _gpu_inf() : _gpu_nan();
  float result = 0.0;
  float sgn = 1.0;
  float z = x;
  if (x < 0.0) {
    float sr = sin(PI * (x - floor(x + 0.5)));
    result = PI * PI / (sr * sr);
    sgn = -1.0;
    z = 1.0 - x;
  }
  float t = 0.0;
  for (int k = 0; k < 6; k++) {
    if (z >= 6.0) break;
    t += 1.0 / (z * z);
    z += 1.0;
  }
  float z2 = 1.0 / (z * z);
  t += 1.0 / z + 0.5 * z2 +
    z2 / z * (1.0 / 6.0 - z2 * (1.0 / 30.0 - z2 * (1.0 / 42.0 - z2 / 30.0)));
  return result + sgn * t;
}

float _gpu_polygamma(float n, float x) {
  if (n == 0.0) return _gpu_digamma(x);
  if (n == 1.0) return _gpu_trigamma(x);
  if (n != floor(n) || n < 0.0 || n > 24.0) return _gpu_nan();
  if (x <= 0.0 && x == floor(x)) // a pole, and -inf: see _gpu_digamma
    return x >= -3.4028234663852886e38 ? _gpu_inf() : _gpu_nan();
  if (x < -4096.0) return _gpu_nan(); // one term per unit of |x|
  if (x > 3.4e38) return 0.0; // +inf
  float fact = 1.0;
  for (int j = 2; j <= 24; j++) {
    if (float(j) > n) break;
    fact *= float(j);
  }
  float lf = log(fact);
  float n1 = n + 1.0;
  // With an odd power n + 1, a term at a negative z is negative.
  bool oddPower = mod(n1, 2.0) == 1.0;
  float sum = 0.0;
  float mag = 0.0;
  float xmax = 0.0;
  float z = x;
  for (int k = 0; k < 4132; k++) {
    if (z >= n + 10.0) break;
    float e = lf - n1 * log(abs(z));
    float t = exp(e);
    sum += (z < 0.0 && oddPower) ? -t : t;
    mag += t;
    xmax = max(xmax, abs(e));
    z += 1.0;
  }
  // The asymptotic series of the double kernel, from a = n!/z^(n+1):
  // (n-1)!/z^n + n!/(2 z^(n+1)) + sum B_2k (2k+n-1)!/((2k)! z^(2k+n)).
  float a = exp(lf - n1 * log(z));
  float tail = a * z / n + 0.5 * a;
  float f = a * n1 / (2.0 * z);
  float b[10] = float[10](
    1.0 / 6.0, -1.0 / 30.0, 1.0 / 42.0, -1.0 / 30.0, 5.0 / 66.0,
    -691.0 / 2730.0, 7.0 / 6.0, -3617.0 / 510.0, 43867.0 / 798.0,
    -174611.0 / 330.0
  );
  float prev = 3.0e38;
  for (int k = 1; k <= 10; k++) {
    float term = b[k - 1] * f;
    if (abs(term) >= prev) break;
    tail += term;
    prev = abs(term);
    float m = float(2 * k);
    f = f * (m + n) * (m + n + 1.0) / ((m + 1.0) * (m + 2.0) * z * z);
  }
  float res = sum + tail;
  // 500 = 3e-5 / 6e-8: the terms of both signs cancel where res is small
  // against their sizes. The ratio, not a product, so that nothing
  // overflows next to f32's largest value.
  if (x < 0.0 && oddPower && !((mag + abs(tail)) / abs(res) <= 500.0 / (6.0 + xmax)))
    return _gpu_nan();
  return mod(n, 2.0) == 0.0 ? -res : res;
}
`,Xf=`
fn _gpu_digamma(x: f32) -> f32 {
  let PI = 3.14159265358979;
  // See the GLSL preamble: +Infinity at a pole, NaN at -inf.
  if (x <= 0.0 && x == floor(x)) {
    return select(_gpu_nan(), _gpu_inf(), x >= -3.4028234663852886e38);
  }
  var result: f32 = 0.0;
  var z: f32 = x;
  if (x < 0.0) {
    let r = x - floor(x + 0.5);
    result = -PI / tan(PI * r);
    z = 1.0 - x;
  }
  for (var k: i32 = 0; k < 6; k = k + 1) {
    if (z >= 6.0) { break; }
    result = result - 1.0 / z;
    z = z + 1.0;
  }
  let z2 = 1.0 / (z * z);
  return result + (log(z) - 0.5 / z -
    z2 * (1.0 / 12.0 - z2 * (1.0 / 120.0 - z2 * (1.0 / 252.0 - z2 / 240.0))));
}

fn _gpu_trigamma(x: f32) -> f32 {
  let PI = 3.14159265358979;
  if (x <= 0.0 && x == floor(x)) { // a pole, and -inf: see _gpu_digamma
    return select(_gpu_nan(), _gpu_inf(), x >= -3.4028234663852886e38);
  }
  var result: f32 = 0.0;
  var sgn: f32 = 1.0;
  var z: f32 = x;
  if (x < 0.0) {
    let sr = sin(PI * (x - floor(x + 0.5)));
    result = PI * PI / (sr * sr);
    sgn = -1.0;
    z = 1.0 - x;
  }
  var t: f32 = 0.0;
  for (var k: i32 = 0; k < 6; k = k + 1) {
    if (z >= 6.0) { break; }
    t = t + 1.0 / (z * z);
    z = z + 1.0;
  }
  let z2 = 1.0 / (z * z);
  t = t + (1.0 / z + 0.5 * z2 +
    z2 / z * (1.0 / 6.0 - z2 * (1.0 / 30.0 - z2 * (1.0 / 42.0 - z2 / 30.0))));
  return result + sgn * t;
}

fn _gpu_polygamma(n: f32, x: f32) -> f32 {
  if (n == 0.0) { return _gpu_digamma(x); }
  if (n == 1.0) { return _gpu_trigamma(x); }
  if (n != floor(n) || n < 0.0 || n > 24.0) { return _gpu_nan(); }
  if (x <= 0.0 && x == floor(x)) { // a pole, and -inf: see _gpu_digamma
    return select(_gpu_nan(), _gpu_inf(), x >= -3.4028234663852886e38);
  }
  if (x < -4096.0) { return _gpu_nan(); } // one term per unit of |x|
  if (x > 3.4e38) { return 0.0; } // +inf
  var fact: f32 = 1.0;
  for (var j: i32 = 2; j <= 24; j = j + 1) {
    if (f32(j) > n) { break; }
    fact = fact * f32(j);
  }
  let lf = log(fact);
  let n1 = n + 1.0;
  // With an odd power n + 1, a term at a negative z is negative.
  let oddPower = (n1 % 2.0) == 1.0;
  var sum: f32 = 0.0;
  var mag: f32 = 0.0;
  var xmax: f32 = 0.0;
  var z: f32 = x;
  for (var k: i32 = 0; k < 4132; k = k + 1) {
    if (z >= n + 10.0) { break; }
    let e = lf - n1 * log(abs(z));
    let t = exp(e);
    sum = sum + select(t, -t, z < 0.0 && oddPower);
    mag = mag + t;
    xmax = max(xmax, abs(e));
    z = z + 1.0;
  }
  // See the GLSL preamble: the asymptotic series from a = n!/z^(n+1).
  let a = exp(lf - n1 * log(z));
  var tail: f32 = a * z / n + 0.5 * a;
  var f: f32 = a * n1 / (2.0 * z);
  let b = array<f32, 10>(
    1.0 / 6.0, -1.0 / 30.0, 1.0 / 42.0, -1.0 / 30.0, 5.0 / 66.0,
    -691.0 / 2730.0, 7.0 / 6.0, -3617.0 / 510.0, 43867.0 / 798.0,
    -174611.0 / 330.0
  );
  var prev: f32 = 3.0e38;
  for (var k: i32 = 1; k <= 10; k = k + 1) {
    let term = b[k - 1] * f;
    if (abs(term) >= prev) { break; }
    tail = tail + term;
    prev = abs(term);
    let m = f32(2 * k);
    f = f * (m + n) * (m + n + 1.0) / ((m + 1.0) * (m + 2.0) * z * z);
  }
  let res = sum + tail;
  // See the GLSL preamble: 500 = 3e-5 / 6e-8, as a ratio.
  if (x < 0.0 && oddPower && !((mag + abs(tail)) / abs(res) <= 500.0 / (6.0 + xmax))) {
    return _gpu_nan();
  }
  return select(res, -res, (n % 2.0) == 0.0);
}
`,Qf=`
float _gpu_zeta_pow(float x, float e) {
  if (x >= 0.0) return pow(x, e);
  if (e != floor(e)) return _gpu_nan();
  float r = pow(-x, e);
  if (mod(abs(e), 2.0) == 1.0) return -r;
  return r;
}

float _gpu_hurwitz_zeta_em(float s, float a, float sm1) {
  int n = int(ceil(15.0 - a));
  if (n < 0) n = 0;
  float sum = 0.0;
  float z = a;
  for (int k = 0; k < n; k++) {
    sum += _gpu_zeta_pow(z, -s);
    z += 1.0;
  }
  // Tail: closed-form integral + half-term (DLMF 25.11.9). The integral
  // term is the pole at s = 1: it uses sm1 = s - 1 as the caller knows it.
  sum += pow(z, -sm1) / sm1 + 0.5 * pow(z, -s);
  // Bernoulli correction series, same ten B_2j as BERNOULLI_2K
  // (special-functions.ts); u carries the term divided by B_2j.
  float b[10] = float[10](
    1.0 / 6.0, -1.0 / 30.0, 1.0 / 42.0, -1.0 / 30.0, 5.0 / 66.0,
    -691.0 / 2730.0, 7.0 / 6.0, -3617.0 / 510.0, 43867.0 / 798.0,
    -174611.0 / 330.0
  );
  float u = (s / 2.0) * pow(z, -(s + 1.0));
  float prevAbs = 3.0e38;
  for (int j = 1; j <= 10; j++) {
    float term = u * b[j - 1];
    if (abs(term) >= prevAbs) break;
    sum += term;
    prevAbs = abs(term);
    float m = float(2 * j);
    u = u * (s + m - 1.0) * (s + m) / ((m + 1.0) * (m + 2.0) * z * z);
  }
  return sum;
}

// Gamma(x) / (2 pi)^x for x >= 1, as vec2(value, error estimate in units of
// the f32 rounding error 6e-8). Stirling's series after a shift to y >= 8:
// (y/(2 pi e))^y sqrt(2 pi/y) e^corr, divided by x (x+1) ... (y-1) and
// multiplied by (2 pi)^(y-x). Neither Gamma(x) nor (2 pi)^x is formed (they
// overflow f32 near x = 35 and x = 48), and the largest pow argument is
// about y log2(y/(2 pi e)), 15 at x = 25.5, where the Lanczos _gpu_gamma
// calls pow with an argument of about 126, and 122 at x = 64, the end of
// the range _gpu_riemann_zeta uses.
vec2 _gpu_zeta_gamma_2pi(float x) {
  const float PI = 3.14159265358979;
  float p = 1.0;
  float y = x;
  for (int k = 0; k < 8; k++) {
    if (y >= 8.0) break;
    p *= y;
    y += 1.0;
  }
  float y2 = y * y;
  float corr = (1.0 / 12.0 - (1.0 / 360.0 - 1.0 / (1260.0 * y2)) / y2) / y;
  float base = y / 17.079468445347132; // y / (2 pi e)
  float v = pow(base, y) * sqrt(2.0 * PI / y) * (exp(corr) / p) *
    pow(2.0 * PI, y - x);
  return vec2(v, abs(v) * (12.0 + abs(y * log2(base)) + y));
}

// zeta(s), with sm1 = s - 1 passed by a caller that knows it more exactly
// than s - 1.0 can recover it from a rounded s.
float _gpu_riemann_zeta(float s, float sm1) {
  const float PI = 3.14159265358979;
  if (sm1 == 0.0) return _gpu_inf(); // pole
  if (s == 0.0) return -0.5;
  if (s < 0.0) {
    if (s == floor(s) && mod(s, 2.0) == 0.0) return 0.0; // trivial zero
    // Below s = -63 the f32 error passes 3e-5 in an f32 model whose log2 is
    // 2.5 ulp off, and near s = -64.8 pow(y / (2 pi e), y) overflows.
    if (s < -63.0) return _gpu_nan();
    // sin(PI s/2) = (-1)^n sin(PI (s/2 - n)): s/2 - n is exact, so the
    // sine keeps its relative accuracy next to an even s.
    float hs = s / 2.0;
    float n = floor(hs + 0.5);
    float sinHalfPiS = sin(PI * (hs - n));
    if (mod(n, 2.0) != 0.0) sinHalfPiS = -sinHalfPiS;
    // 1 - s is rounded, but its distance to the pole, -s, is exact.
    float oneMinusS = 1.0 - s;
    // 2^s pi^(s-1) Gamma(1-s) = 2 Gamma(1-s)/(2 pi)^(1-s). From 1 - s = 8
    // on, from Stirling's series: with the Lanczos Gamma, zeta(s) was up to
    // 3.3e-5 off near s = -22 in an f32 model whose log2 is 2.5 ulp off.
    if (oneMinusS >= 8.0)
      return 2.0 * _gpu_zeta_gamma_2pi(oneMinusS).x * sinHalfPiS *
        _gpu_hurwitz_zeta_em(oneMinusS, 1.0, -s);
    return pow(2.0, s) * pow(PI, s - 1.0) * sinHalfPiS *
      _gpu_gamma(oneMinusS) * _gpu_hurwitz_zeta_em(oneMinusS, 1.0, -s);
  }
  return _gpu_hurwitz_zeta_em(s, 1.0, sm1);
}

float _gpu_zeta(float s) {
  return _gpu_riemann_zeta(s, s - 1.0);
}

// zeta(s, 1+h) = sum C(-s,k) h^k zeta(s+k), |h| < 1 — no cancellation,
// since each zeta(s+k) reflects to Re >= 0. See zetaNearOneComplex. The
// stop tolerance is near the f32 epsilon (1.2e-7), and 100 terms reach it
// for every s >= -24.5. Below, the series answers NaN: with _gpu_zeta
// defined down to s = -63, 46 of 1500 values of zeta(s, a) for s from -63.5
// to -24.5 were more than 3e-5 off.
float _gpu_zeta_near_one(float s, float h) {
  if (s < -24.5) return _gpu_nan();
  float sum = _gpu_zeta(s);
  float c = 1.0;
  float hk = 1.0;
  float largest = abs(sum);
  int small = 0;
  for (int k = 1; k < 100; k++) {
    hk *= h;
    if (hk == 0.0) break;
    // f = 1 - k - s is exact when s is near 1 - k, and s + k - 1 = -f is
    // then the exact distance from s + k to the pole of zeta.
    float f = float(1 - k) - s;
    if (f == 0.0) return sum + c * hk * (-1.0 / float(k));
    c = c * f / float(k);
    float term = c * hk * _gpu_riemann_zeta(s + float(k), -f);
    sum += term;
    float size = abs(term);
    largest = max(largest, size);
    if (size <= 1e-7 * largest) {
      if (++small == 2) break;
    } else small = 0;
  }
  return sum;
}

// 1 - e^(-y) for y >= 0, without the cancellation of 1.0 - exp(-y) at a
// small y (a Taylor polynomial below y = 0.25).
float _gpu_zeta_em1(float y) {
  if (y < 0.25) {
    float r = 1.0 - y / 7.0;
    r = 1.0 - y / 6.0 * r;
    r = 1.0 - y / 5.0 * r;
    r = 1.0 - y / 4.0 * r;
    r = 1.0 - y / 3.0 * r;
    r = 1.0 - y / 2.0 * r;
    return y * r;
  }
  return 1.0 - exp(-y);
}

// zeta(s, b) for 0 < b <= 1 and s < 1 by Hermite's integral (DLMF
// 25.11.29): b^(-s)/2 + b^(1-s)/(s-1) plus
// 2 int_0^inf sin(s atan(t/b)) (b^2 + t^2)^(-s/2) / (e^(2 pi t) - 1) dt.
// The two closed terms are one product, b^(-s) (s - 1 + 2b) / (2 (s - 1)):
// 2b - 1 is exact for b >= 1/4, so the factor s + (2b - 1) has a single
// rounding, relative to itself, where the two terms cancel (at s = 1/2,
// b = 0.3 they are 0.91 and -1.10 and the value is 0.011). The integrand is formed
// in one exp, so that a large -s does not overflow before e^(-2 pi t)
// applies. 8-point Gauss-Legendre panels, b/2 wide from t = 0 and doubling
// up to 1 wide (the integrand varies on the scale b next to t = 0, and has
// poles at t = +-i), until the panel mean is below 1e-9 of the largest one
// past the peak of the envelope at t = -s/(2 pi). Returns vec2(value, error
// estimate in units of the f32 rounding error 6e-8): the rounding of the
// closed product and, for each node, of its exp argument, of the log of
// b^2 + t^2 (times s/2), and of the sine argument s atan(t/b). vec2(0,
// 3e38) when 40 panels do not reach the stopping test (b >= 2^-10 takes
// at most 17 on s from -3 to 1).
vec2 _gpu_zeta_hermite(float s, float b) {
  const float PI = 3.14159265358979;
  const float gx[4] = float[4](0.1834346424956498, 0.5255324099163290,
    0.7966664774136267, 0.9602898564975363);
  const float gw[4] = float[4](0.3626837833783620, 0.3137066458778873,
    0.2223810344533745, 0.1012285362903763);
  float k = pow(b, -s) / (2.0 * (s - 1.0));
  // max() keeps a fast-math compiler from reassociating the sum into
  // (s + 2b) - 1, which loses s next to s = 0 (6.7% off at s = -1e-6,
  // b = 1/2 on an Apple GPU, where 2b - 1 = 0).
  float c = s + max(2.0 * b - 1.0, -1.0);
  float closed = k * c;
  float err = abs(k) * (abs(c) + (b < 0.25 ? 1.0 : 0.0)) +
    abs(closed) * (4.0 + abs(s * log2(b)));
  float b2 = b * b;
  float tPeak = max(0.0, -s / (2.0 * PI));
  float sum = 0.0;
  float largest = 0.0;
  float x = 0.0;
  bool done = false;
  for (int p = 0; p < 40; p++) {
    float w = x == 0.0 ? 0.5 * b : min(x, 1.0);
    float cc = x + 0.5 * w;
    float r = 0.5 * w;
    float size = 0.0;
    for (int i = 0; i < 4; i++) {
      for (int j = 0; j < 2; j++) {
        float t = cc + (j == 0 ? -r : r) * gx[i];
        float y = 2.0 * PI * t;
        float lr = log(b2 + t * t);
        float ex = -0.5 * s * lr - y - log(_gpu_zeta_em1(y));
        float th = s * atan(t / b);
        float q = r * gw[i] * exp(ex);
        float f = q * sin(th);
        sum += f;
        size += abs(f);
        err += 2.0 * (abs(f) * (6.0 + abs(ex) + 0.5 * abs(s) * (2.0 + abs(lr))) +
          q * abs(th));
      }
    }
    x += w;
    float mean = size / w;
    largest = max(largest, mean);
    if (x > tPeak && x >= 1.0 && mean <= 1e-9 * largest) {
      done = true;
      break;
    }
  }
  if (!done) return vec2(0.0, 3.0e38);
  float v = closed + 2.0 * sum;
  return vec2(v, err + 2.0 * abs(v));
}

// zeta(s, b) for s <= -3 and 0 < b <= 1 by Hurwitz's formula, the Fourier
// series in the base point:
// 2 Gamma(1-s)/(2 pi)^(1-s) sum_k sin(2 pi k b + pi s/2) / k^(1-s). Its
// terms fall like k^(s-1) and do not cancel; 64 of them leave a tail below
// 64^s/(-s) of the prefactor, 1.3e-6 at s = -3. The sine argument is
// reduced exactly: pi (2 frac(k b) + (s/2 mod 2)), minus its nearest
// integer n, with the sign (-1)^n. Returns vec2(value, error estimate in
// units of 6e-8): the pow roundings, the rounding of the argument (about
// 20 k units of each term's size), the tail and the prefactor.
vec2 _gpu_zeta_fourier(float s, float b) {
  const float PI = 3.14159265358979;
  vec2 g = _gpu_zeta_gamma_2pi(1.0 - s);
  float hs = s / 2.0;
  float ps = hs - 2.0 * floor(hs / 2.0);
  float sum = 0.0;
  float err = 0.0;
  for (int k = 1; k <= 64; k++) {
    float fk = float(k);
    float kb = fk * b;
    float ph = 2.0 * (kb - floor(kb)) + ps;
    float n = floor(ph + 0.5);
    float sn = sin(PI * (ph - n));
    if (mod(n, 2.0) != 0.0) sn = -sn;
    float pk = pow(fk, s - 1.0);
    float t = sn * pk;
    sum += t;
    err += abs(t) * (4.0 + abs((s - 1.0) * log2(fk))) + pk * (fk * 20.0);
  }
  float tail = pow(64.0, s) / (-s);
  return vec2(2.0 * g.x * sum,
    2.0 * g.x * (err + tail / 6.0e-8 + 2.0 * abs(sum)) + 2.0 * g.y * abs(sum));
}

// zeta(s, a) for a > 0 and -24.5 <= s < 1 from the base point b = a - m in
// (0, 1]: zeta(s, a) = zeta(s, b) - sum_{j<m} (b + j)^(-s). zeta(s, b) is
// the Fourier series for s <= -3, the Taylor series in b for b < 2^-10
// (zeta(s, b) = b^(-s) + zeta(s, 1 + b), where Hermite's integral would
// need more panels), and Hermite's integral otherwise. NaN when the error
// estimate exceeds 3e-5 of the value (next to a zero of zeta(s, a)).
float _gpu_zeta_shifted(float s, float a) {
  float m = ceil(a) - 1.0;
  float b = a - m;
  vec2 r;
  if (s <= -3.0) r = _gpu_zeta_fourier(s, b);
  else if (b < 0.0009765625) {
    float t = pow(b, -s);
    float zn = _gpu_zeta_near_one(s, b);
    r = vec2(zn + t, 64.0 * abs(zn) + abs(t) * (3.0 + abs(s * log2(b))));
  } else r = _gpu_zeta_hermite(s, b);
  float z = r.x;
  float err = r.y;
  // m <= 123: the caller keeps a below 4 * edge <= 124.
  for (int j = 0; j < 128; j++) {
    if (float(j) >= m) break;
    float br = b + float(j);
    float t = pow(br, -s);
    z -= t;
    err += abs(t) * (3.0 + float(j) + abs(s * log2(br)));
  }
  err += abs(z) * (m + 2.0);
  if (!(6.0e-8 * err <= 3.0e-5 * abs(z))) return _gpu_nan();
  return z;
}

float _gpu_hurwitz_zeta(float s, float a) {
  if (s == 1.0) return _gpu_inf(); // pole, every base point a
  if (s == 0.0) return 0.5 - a;
  if (a == 1.0) return _gpu_zeta(s);
  bool aNonposInt = a <= 0.0 && a == floor(a);
  if (aNonposInt && s > 0.0) return _gpu_inf(); // (a+k) = 0 term diverges
  if (a < 0.0 && s != floor(s)) return _gpu_nan(); // complex value
  if (a < -1.0e6) return _gpu_nan();
  float edge = max(12.0, ceil(abs(s)) + 6.0);
  // Where the Euler-Maclaurin terms cancel: s < 1/2 short of a = 4 * edge,
  // and 1/2 <= s < 1 below a = 1 (the zeros of zeta(s, a) there).
  if (a > 0.0 && s >= -24.5 && s < 1.0 && (s < 0.5 ? a < 4.0 * edge : a < 1.0))
    return _gpu_zeta_shifted(s, a);
  if (s >= 0.0 || a >= 4.0 * edge) return _gpu_hurwitz_zeta_em(s, a, s - 1.0);
  // Shift a to 1+h (|h| <= 3/4) and expand in Taylor series — see
  // hurwitzZetaComplex's doc comment for why EM alone cancels here.
  float m = floor(a - 0.5);
  float h = a - m - 1.0;
  if (abs(h) > 0.75) return _gpu_hurwitz_zeta_em(s, a, s - 1.0);
  float z = _gpu_zeta_near_one(s, h);
  int steps = int(abs(m));
  for (int j = 0; j < steps; j++) {
    float br = m > 0.0 ? h + 1.0 + float(j) : a + float(j);
    if (br == 0.0) continue;
    float t = _gpu_zeta_pow(br, -s);
    z = m > 0.0 ? z - t : z + t;
  }
  return z;
}

float _gpu_zeta_generalized(float s, float a) {
  if (s == 1.0) return _gpu_inf(); // pole, every base point a
  if (a > 0.0) return _gpu_hurwitz_zeta(s, a);
  if (a == 0.0) return _gpu_zeta(s);
  if (a < -1.0e6) return _gpu_nan();
  int n = int(ceil(-a));
  float sum = 0.0;
  for (int k = 0; k < n; k++) sum += pow(-(a + float(k)), -s);
  float cur = a + float(n);
  if (cur == 0.0) cur = 1.0; // drop the (k + a) = 0 term
  return sum + _gpu_hurwitz_zeta(s, cur);
}
`,ec=`
fn _gpu_zeta_pow(x: f32, e: f32) -> f32 {
  if (x >= 0.0) { return pow(x, e); }
  if (e != floor(e)) { return _gpu_nan(); }
  let r = pow(-x, e);
  if ((abs(e) % 2.0) == 1.0) { return -r; }
  return r;
}

fn _gpu_hurwitz_zeta_em(s: f32, a: f32, sm1: f32) -> f32 {
  var n: i32 = i32(ceil(15.0 - a));
  if (n < 0) { n = 0; }
  var sum: f32 = 0.0;
  var z: f32 = a;
  for (var k: i32 = 0; k < n; k = k + 1) {
    sum = sum + _gpu_zeta_pow(z, -s);
    z = z + 1.0;
  }
  // The integral term is the pole at s = 1: it uses sm1 = s - 1 as the
  // caller knows it.
  sum = sum + pow(z, -sm1) / sm1 + 0.5 * pow(z, -s);
  let b = array<f32, 10>(
    1.0 / 6.0, -1.0 / 30.0, 1.0 / 42.0, -1.0 / 30.0, 5.0 / 66.0,
    -691.0 / 2730.0, 7.0 / 6.0, -3617.0 / 510.0, 43867.0 / 798.0,
    -174611.0 / 330.0
  );
  var u: f32 = (s / 2.0) * pow(z, -(s + 1.0));
  var prevAbs: f32 = 3.0e38;
  for (var j: i32 = 1; j <= 10; j = j + 1) {
    let term = u * b[j - 1];
    if (abs(term) >= prevAbs) { break; }
    sum = sum + term;
    prevAbs = abs(term);
    let m = f32(2 * j);
    u = u * (s + m - 1.0) * (s + m) / ((m + 1.0) * (m + 2.0) * z * z);
  }
  return sum;
}

// Gamma(x) / (2 pi)^x for x >= 1, with an error estimate, from Stirling's
// series — see GLSL's _gpu_zeta_gamma_2pi.
fn _gpu_zeta_gamma_2pi(x: f32) -> vec2<f32> {
  let PI = 3.14159265358979;
  var p: f32 = 1.0;
  var y: f32 = x;
  for (var k: i32 = 0; k < 8; k = k + 1) {
    if (y >= 8.0) { break; }
    p = p * y;
    y = y + 1.0;
  }
  let y2 = y * y;
  let corr = (1.0 / 12.0 - (1.0 / 360.0 - 1.0 / (1260.0 * y2)) / y2) / y;
  let base = y / 17.079468445347132; // y / (2 pi e)
  let v = pow(base, y) * sqrt(2.0 * PI / y) * (exp(corr) / p) *
    pow(2.0 * PI, y - x);
  return vec2<f32>(v, abs(v) * (12.0 + abs(y * log2(base)) + y));
}

// zeta(s), with sm1 = s - 1 — see GLSL's _gpu_riemann_zeta.
fn _gpu_riemann_zeta(s: f32, sm1: f32) -> f32 {
  let PI = 3.14159265358979;
  if (sm1 == 0.0) { return _gpu_inf(); } // pole
  if (s == 0.0) { return -0.5; }
  if (s < 0.0) {
    if (s == floor(s) && (s % 2.0) == 0.0) { return 0.0; } // trivial zero
    if (s < -63.0) { return _gpu_nan(); } // see the GLSL version
    // sin(PI s/2) = (-1)^n sin(PI (s/2 - n)), with s/2 - n exact.
    let hs = s / 2.0;
    let n = floor(hs + 0.5);
    var sinHalfPiS = sin(PI * (hs - n));
    if ((n % 2.0) != 0.0) { sinHalfPiS = -sinHalfPiS; }
    // 1 - s is rounded, but its distance to the pole, -s, is exact.
    let oneMinusS = 1.0 - s;
    // 2 Gamma(1-s)/(2 pi)^(1-s) from Stirling's series from 1 - s = 8 on.
    if (oneMinusS >= 8.0) {
      return 2.0 * _gpu_zeta_gamma_2pi(oneMinusS).x * sinHalfPiS *
        _gpu_hurwitz_zeta_em(oneMinusS, 1.0, -s);
    }
    return pow(2.0, s) * pow(PI, s - 1.0) * sinHalfPiS *
      _gpu_gamma(oneMinusS) * _gpu_hurwitz_zeta_em(oneMinusS, 1.0, -s);
  }
  return _gpu_hurwitz_zeta_em(s, 1.0, sm1);
}

fn _gpu_zeta(s: f32) -> f32 {
  return _gpu_riemann_zeta(s, s - 1.0);
}

// zeta(s, 1+h) = sum C(-s,k) h^k zeta(s+k) — see GLSL's _gpu_zeta_near_one.
fn _gpu_zeta_near_one(s: f32, h: f32) -> f32 {
  if (s < -24.5) { return _gpu_nan(); } // see the GLSL version
  var sum = _gpu_zeta(s);
  var c = 1.0;
  var hk = 1.0;
  var largest = abs(sum);
  var small = 0;
  for (var k = 1; k < 100; k = k + 1) {
    hk = hk * h;
    if (hk == 0.0) { break; }
    // f = 1 - k - s, exact when s is near 1 - k (see the GLSL version).
    let f = f32(1 - k) - s;
    if (f == 0.0) { return sum + c * hk * (-1.0 / f32(k)); }
    c = c * f / f32(k);
    let term = c * hk * _gpu_riemann_zeta(s + f32(k), -f);
    sum = sum + term;
    let size = abs(term);
    largest = max(largest, size);
    if (size <= 1e-7 * largest) {
      small = small + 1;
      if (small == 2) { break; }
    } else { small = 0; }
  }
  return sum;
}

// 1 - e^(-y) for y >= 0 — see GLSL's _gpu_zeta_em1.
fn _gpu_zeta_em1(y: f32) -> f32 {
  if (y < 0.25) {
    var r = 1.0 - y / 7.0;
    r = 1.0 - y / 6.0 * r;
    r = 1.0 - y / 5.0 * r;
    r = 1.0 - y / 4.0 * r;
    r = 1.0 - y / 3.0 * r;
    r = 1.0 - y / 2.0 * r;
    return y * r;
  }
  return 1.0 - exp(-y);
}

// zeta(s, b) for 0 < b <= 1 and s < 1 by Hermite's integral, as
// vec2(value, error estimate) — see GLSL's _gpu_zeta_hermite.
fn _gpu_zeta_hermite(s: f32, b: f32) -> vec2<f32> {
  let PI = 3.14159265358979;
  let gx = array<f32, 4>(0.1834346424956498, 0.5255324099163290,
    0.7966664774136267, 0.9602898564975363);
  let gw = array<f32, 4>(0.3626837833783620, 0.3137066458778873,
    0.2223810344533745, 0.1012285362903763);
  let k = pow(b, -s) / (2.0 * (s - 1.0));
  // max() blocks a fast-math reassociation — see the GLSL version.
  let c = s + max(2.0 * b - 1.0, -1.0);
  let closed = k * c;
  var lowB: f32 = 0.0;
  if (b < 0.25) { lowB = 1.0; }
  var err = abs(k) * (abs(c) + lowB) + abs(closed) * (4.0 + abs(s * log2(b)));
  let b2 = b * b;
  let tPeak = max(0.0, -s / (2.0 * PI));
  var sum: f32 = 0.0;
  var largest: f32 = 0.0;
  var x: f32 = 0.0;
  var done = false;
  for (var p: i32 = 0; p < 40; p = p + 1) {
    var w: f32 = min(x, 1.0);
    if (x == 0.0) { w = 0.5 * b; }
    let cc = x + 0.5 * w;
    let r = 0.5 * w;
    var size: f32 = 0.0;
    for (var i: i32 = 0; i < 4; i = i + 1) {
      for (var j: i32 = 0; j < 2; j = j + 1) {
        var d = r;
        if (j == 0) { d = -r; }
        let t = cc + d * gx[i];
        let y = 2.0 * PI * t;
        let lr = log(b2 + t * t);
        let ex = -0.5 * s * lr - y - log(_gpu_zeta_em1(y));
        let th = s * atan(t / b);
        let q = r * gw[i] * exp(ex);
        let f = q * sin(th);
        sum = sum + f;
        size = size + abs(f);
        err = err + 2.0 * (abs(f) * (6.0 + abs(ex) + 0.5 * abs(s) * (2.0 + abs(lr))) +
          q * abs(th));
      }
    }
    x = x + w;
    let mean = size / w;
    largest = max(largest, mean);
    if (x > tPeak && x >= 1.0 && mean <= 1e-9 * largest) {
      done = true;
      break;
    }
  }
  if (!done) { return vec2<f32>(0.0, 3.0e38); }
  let v = closed + 2.0 * sum;
  return vec2<f32>(v, err + 2.0 * abs(v));
}

// zeta(s, b) for s <= -3 and 0 < b <= 1 by Hurwitz's formula, as
// vec2(value, error estimate) — see GLSL's _gpu_zeta_fourier.
fn _gpu_zeta_fourier(s: f32, b: f32) -> vec2<f32> {
  let PI = 3.14159265358979;
  let g = _gpu_zeta_gamma_2pi(1.0 - s);
  let hs = s / 2.0;
  let ps = hs - 2.0 * floor(hs / 2.0);
  var sum: f32 = 0.0;
  var err: f32 = 0.0;
  for (var k: i32 = 1; k <= 64; k = k + 1) {
    let fk = f32(k);
    let kb = fk * b;
    let ph = 2.0 * (kb - floor(kb)) + ps;
    let n = floor(ph + 0.5);
    var sn = sin(PI * (ph - n));
    if ((n % 2.0) != 0.0) { sn = -sn; }
    let pk = pow(fk, s - 1.0);
    let t = sn * pk;
    sum = sum + t;
    err = err + abs(t) * (4.0 + abs((s - 1.0) * log2(fk))) + pk * (fk * 20.0);
  }
  let tail = pow(64.0, s) / (-s);
  return vec2<f32>(2.0 * g.x * sum,
    2.0 * g.x * (err + tail / 6.0e-8 + 2.0 * abs(sum)) + 2.0 * g.y * abs(sum));
}

// zeta(s, a) for a > 0 and -24.5 <= s < 1 from the base point b = a - m
// in (0, 1] — see GLSL's _gpu_zeta_shifted.
fn _gpu_zeta_shifted(s: f32, a: f32) -> f32 {
  let m = ceil(a) - 1.0;
  let b = a - m;
  var r: vec2<f32>;
  if (s <= -3.0) {
    r = _gpu_zeta_fourier(s, b);
  } else if (b < 0.0009765625) {
    let t = pow(b, -s);
    let zn = _gpu_zeta_near_one(s, b);
    r = vec2<f32>(zn + t, 64.0 * abs(zn) + abs(t) * (3.0 + abs(s * log2(b))));
  } else {
    r = _gpu_zeta_hermite(s, b);
  }
  var z = r.x;
  var err = r.y;
  // m <= 123: the caller keeps a below 4 * edge <= 124.
  for (var j: i32 = 0; j < 128; j = j + 1) {
    if (f32(j) >= m) { break; }
    let br = b + f32(j);
    let t = pow(br, -s);
    z = z - t;
    err = err + abs(t) * (3.0 + f32(j) + abs(s * log2(br)));
  }
  err = err + abs(z) * (m + 2.0);
  if (!(6.0e-8 * err <= 3.0e-5 * abs(z))) { return _gpu_nan(); }
  return z;
}

fn _gpu_hurwitz_zeta(s: f32, a: f32) -> f32 {
  if (s == 1.0) { return _gpu_inf(); } // pole, every base point a
  if (s == 0.0) { return 0.5 - a; }
  if (a == 1.0) { return _gpu_zeta(s); }
  let aNonposInt = a <= 0.0 && a == floor(a);
  if (aNonposInt && s > 0.0) { return _gpu_inf(); } // (a+k) = 0 diverges
  if (a < 0.0 && s != floor(s)) { return _gpu_nan(); } // complex value
  if (a < -1.0e6) { return _gpu_nan(); }
  let edge = max(12.0, ceil(abs(s)) + 6.0);
  // Where the Euler-Maclaurin terms cancel — see the GLSL version.
  var shifted = false;
  if (s < 0.5) { shifted = a < 4.0 * edge; } else { shifted = a < 1.0; }
  if (a > 0.0 && s >= -24.5 && s < 1.0 && shifted) { return _gpu_zeta_shifted(s, a); }
  if (s >= 0.0 || a >= 4.0 * edge) { return _gpu_hurwitz_zeta_em(s, a, s - 1.0); }
  // Shift a to 1+h (|h| <= 3/4) and expand in Taylor series — see
  // hurwitzZetaComplex's doc comment for why EM alone cancels here.
  let m = floor(a - 0.5);
  let h = a - m - 1.0;
  if (abs(h) > 0.75) { return _gpu_hurwitz_zeta_em(s, a, s - 1.0); }
  var z = _gpu_zeta_near_one(s, h);
  let steps = i32(abs(m));
  for (var j = 0; j < steps; j = j + 1) {
    var br: f32;
    if (m > 0.0) { br = h + 1.0 + f32(j); } else { br = a + f32(j); }
    if (br == 0.0) { continue; }
    let t = _gpu_zeta_pow(br, -s);
    if (m > 0.0) { z = z - t; } else { z = z + t; }
  }
  return z;
}

fn _gpu_zeta_generalized(s: f32, a: f32) -> f32 {
  if (s == 1.0) { return _gpu_inf(); } // pole, every base point a
  if (a > 0.0) { return _gpu_hurwitz_zeta(s, a); }
  if (a == 0.0) { return _gpu_zeta(s); }
  if (a < -1.0e6) { return _gpu_nan(); }
  let n = i32(ceil(-a));
  var sum: f32 = 0.0;
  for (var k: i32 = 0; k < n; k = k + 1) { sum = sum + pow(-(a + f32(k)), -s); }
  var cur = a + f32(n);
  if (cur == 0.0) { cur = 1.0; } // drop the (k + a) = 0 term
  return sum + _gpu_hurwitz_zeta(s, cur);
}
`,Tt=64,be=16,tc=`
vec2 _gpu_lerch_series(float z, float s, float a) {
  int n0 = a < 0.0 ? int(ceil(-a)) : 0;
  float az = abs(z);
  float sum = 0.0;
  float zk = 1.0;
  float prev = 3.0e38;
  // For the error estimate: the terms weighted by the roundings of z^k (k
  // of them), their moduli, and the range of |a + k| (pow(b, -s) is within
  // about 6e-8 (2 + |s log2 b|) relative on a GPU).
  float err = 0.0;
  float sizes = 0.0;
  float bmin = 3.0e38;
  float bmax = 0.0;
  int settled = 0;
  for (int k = 0; k < n0 + 4096; k++) {
    float b = a + float(k);
    float t = (b != 0.0) ? zk * _gpu_zeta_pow(b, -s) : 0.0;
    sum += t;
    float size = abs(t);
    err += size * (2.0 + float(k));
    sizes += size;
    if (b != 0.0) {
      bmin = min(bmin, abs(b));
      bmax = max(bmax, abs(b));
    }
    if (b > 0.0) {
      float rho = max(size / prev, az);
      if (size == 0.0 ||
          (size < prev && rho < 1.0 &&
           size * rho / (1.0 - rho) <= 1e-7 * abs(sum))) {
        settled++;
        if (settled == 3) {
          float lb = max(abs(log2(bmin)), abs(log2(bmax)));
          float bound = 6.0e-8 * (err + sizes * (2.0 + abs(s * lb)));
          if (!(bound <= 3.0e-5 * abs(sum))) return vec2(0.0);
          // A GPU flushes a term below the smallest normal f32 (1.2e-38) to
          // zero. The flushed tail is at most 1.2e-38 / (1 - |z|): decline
          // unless that is below 2^-24 of the sum. (Not rho: after a flushed
          // term, prev can be 0 and rho 0/0.)
          if (abs(sum) * (1.0 - az) < 1.9721523e-31) return vec2(0.0);
          return vec2(sum, 1.0);
        }
      } else {
        settled = 0;
      }
      prev = size;
    }
    zk *= z;
  }
  return vec2(0.0);
}

vec2 _gpu_lerch_euler(float z, float s, float a) {
  int n0 = a <= 0.0 ? int(floor(-a)) + 1 : 0;
  float head = 0.0;
  float zn = 1.0;
  float largest = 0.0;
  for (int k = 0; k < n0; k++) {
    float b = a + float(k);
    float t = (b != 0.0) ? zn * _gpu_zeta_pow(b, -s) : 0.0;
    head += t;
    largest = max(largest, abs(t));
    zn *= z;
  }
  float b0 = a + float(n0);
  float w[${Tt+1}];
  int nterm = 0;
  float sum = 0.0;
  float zPow = 1.0;
  int settled = 0;
  for (int k = 0; k < ${Tt}; k++) {
    float cur = zPow * pow(b0 + float(k), -s);
    float inc;
    if (k == 0) {
      nterm = 1;
      w[1] = cur;
      inc = 0.5 * cur;
    } else {
      float tmp = w[1];
      w[1] = cur;
      for (int j = 1; j <= nterm - 1; j++) {
        float dum = w[j + 1];
        w[j + 1] = 0.5 * (w[j] + tmp);
        tmp = dum;
      }
      if (nterm >= ${Tt}) return vec2(0.0);
      w[nterm + 1] = 0.5 * (w[nterm] + tmp);
      if (abs(w[nterm + 1]) <= abs(w[nterm])) {
        nterm++;
        inc = 0.5 * w[nterm];
      } else {
        inc = w[nterm + 1];
      }
    }
    sum += inc;
    zPow *= z;
    if (k > 4 && abs(inc) <= 1e-7 * abs(sum)) {
      settled++;
      if (settled == 3) {
        // A GPU flushes a term below the smallest normal f32 (1.2e-38) to
        // zero: decline unless the terms the stopping rule reads, down to
        // 1e-7 of the sum, are normal.
        if (abs(sum) < 1.9721523e-31) return vec2(0.0);
        float tail = zn * sum;
        float res = head + tail;
        if (max(largest, abs(tail)) > 100.0 * abs(res)) return vec2(0.0);
        return vec2(res, 1.0);
      }
    } else {
      settled = 0;
    }
  }
  return vec2(0.0);
}

// 1 - e^(-t) for t >= 0, by its Taylor series below 1/4, where
// 1.0 - exp(-t) would cancel.
float _gpu_lerch_em(float t) {
  if (t < 0.25)
    return t * (1.0 - t / 2.0 * (1.0 - t / 3.0 * (1.0 - t / 4.0 *
      (1.0 - t / 5.0 * (1.0 - t / 6.0 * (1.0 - t / 7.0))))));
  return 1.0 - exp(-t);
}

// ln Gamma(s) for s > 0: shift the argument to x >= 8 (ln Gamma(s) =
// ln Gamma(x) - ln(s (s+1) ... (x-1))), then the Stirling series. Within
// about 1e-6 absolute. _gpu_gamma is not used here: its Lanczos sum
// cancels in f32 near s = 0.
float _gpu_lerch_lgamma(float s) {
  float p = 1.0;
  float x = s;
  for (int k = 0; k < 8; k++) {
    if (x >= 8.0) break;
    p *= x;
    x += 1.0;
  }
  float x2 = x * x;
  float corr = (1.0 / 12.0 - (1.0 / 360.0 - 1.0 / (1260.0 * x2)) / x2) / x;
  return (x - 0.5) * log(x) - x + (0.91893853320467274 + corr) - log(p);
}

// 1 / (1 - z e^(-t)) for t >= 0 and z < 1, without cancellation: for
// 0 < z < 1 the denominator is (1 - z) + z (1 - e^(-t)), two terms >= 0.
float _gpu_lerch_g(float z, float t) {
  if (z < 0.0) return 1.0 / (1.0 - z * exp(-t));
  return 1.0 / ((1.0 - z) + z * _gpu_lerch_em(t));
}

// One step of the polynomials P_m(w) = (1 - w)^(m+1) Phi(w, -m, a), in
// place: P_(m+1)(w) = (1 - w)(a P_m + w P_m') + (m + 1) w P_m, that is
// p'_k = (a + k) p_k + (m + 2 - a - k) p_(k-1), from P_0 = 1. It follows from
// Phi(w, -m-1, a) = (a + w d/dw) Phi(w, -m, a). Updated from the top so
// each entry still reads the previous row's values. c holds
// LERCH_MAX_N + 2 entries.
void _gpu_lerch_pstep(inout float c[${be+2}], float a, int m) {
  for (int k = m + 1; k >= 0; k--) {
    float hi = k <= m ? (a + float(k)) * c[k] : 0.0;
    float lo = k >= 1 ? (float(m + 2) - a - float(k)) * c[k - 1] : 0.0;
    c[k] = hi + lo;
  }
}

// Phi(w, -n, a) = v sum_k p_k u^k v^(n-k), v = 1/(1 - w), u = w v, from
// the coefficients of P_n: returns vec2(the sum without its factor v, the
// sum of the moduli of its terms), by Horner in u with the powers of v
// carried along. For w < -1, |u| and |v| are at most 1, so nothing
// overflows. The caller applies the factor v, or folds it into an
// exponent (see _gpu_lerch_integral).
vec2 _gpu_lerch_poly(float c[${be+2}], int n, float u, float v) {
  float au = abs(u);
  float av = abs(v);
  float r = c[n];
  float ra = abs(c[n]);
  float vp = v;
  float avp = av;
  for (int k = n - 1; k >= 0; k--) {
    r = r * u + c[k] * vp;
    ra = ra * au + abs(c[k]) * avp;
    vp *= v;
    avp *= av;
  }
  return vec2(r, ra);
}

// Phi(z, -n, a) for an integer 0 <= n <= LERCH_MAX_N: a rational function
// of z, for every real z != 1 and every a (the (k + a) = 0 term is 0^n = 0,
// dropped as the series drops it). It has no branch cut, so it holds for
// z > 1 too. Returns vec2(value, 1), or vec2(0, 0) when the terms cancel so
// far that the error estimate exceeds 3e-5 of the value (next to a zero of
// Phi); the caller then tries its other methods.
vec2 _gpu_lerch_rational(float z, int n, float a) {
  const float EPS = 6.0e-8;
  float c[${be+2}];
  for (int i = 0; i < ${be+2}; i++) c[i] = 0.0;
  c[0] = 1.0;
  for (int m = 0; m < n; m++) _gpu_lerch_pstep(c, a, m);
  float v = 1.0 / (1.0 - z);
  vec2 q = _gpu_lerch_poly(c, n, z * v, v);
  if (!(EPS * (float(n + 4) * q.y) <= 3.0e-5 * abs(q.x))) return vec2(0.0);
  return vec2(q.x * v, 1.0);
}

// Phi(z,s,a) for real z < 1 (z != 0) and a > 0, from
//   Phi(z,s,a) = 1/Gamma(s) Int_0^inf t^(s-1) e^(-a t) / (1 - z e^(-t)) dt
// for s > 0, whose integrand is positive, so the sum has no cancellation at
// any z. For s <= 0 (not an integer) it integrates by parts n = ceil(-s)
// times first:
//   Phi(z,s,a) = 1/Gamma(s+n) Int_0^inf t^(s+n-1) e^(-a t) R_n(z e^(-t)) dt,
// R_n(w) = Phi(w, -n, a): the n-th derivative in t of
// e^(-a t)/(1 - z e^(-t)) is (-1)^n e^(-a t) R_n(z e^(-t)), and the n signs
// (-1) of the parts cancel it. That integrand is positive for 0 < z < 1
// and changes sign for z < 0, where the error estimate measures the
// cancellation. A negative a (s > 0 is then an integer) is first shifted to
// a + n0 in (0, 1] by Phi(a) = sum_{k<n0} z^k (a+k)^(-s) + z^n0 Phi(a+n0).
// With tau = a t the integral is a^(-(s+n)) times an integral against the
// density tau^(s+n-1) e^(-tau) / Gamma(s+n). Its pieces: [0, e0] in closed
// form from the first two Taylor terms of the integrand's smooth factor,
// R_n(z) and -R_(n+1)(z); [e0, lam] (lam = min(1, 1/a)) in panels of width
// <= 3 in ln t, which resolves the t^(s+n-1) singularity and, for z near 1,
// the pole at t = ln z < 0; then panels in t up to where 1/(1 - z e^(-t))
// has reached 1 (t = ln(-z) + 17 for z < 0) and the density is negligible
// (tau = s + n + 30; for a > 1 and z < 0 the integrand decays like
// e^(-(a-1) t) before that). A linear panel starting at x is at most 2x
// wide (the singularity at t = 0), at most 8/a wide (e^(-a t)), and at most
// max(4/(1 + n/4), 0.6 |x - L|) wide, L = ln|z|: the poles of the integrand
// sit at t = L +- i pi (of order n + 1), so a panel far from the step at L
// may be a fixed fraction of its distance to it, and next to it the panels
// narrow as n grows. So the panel count does not grow with |z|: in
// measurements the whole f32 range (|z| up to 3.4e38) takes at most 22
// panels. Below z = -1 the factor 1/(1 - z e^(-t)) is carried as its log,
// -softplus(L - t), inside the exponent of the density: the factor runs from
// about 1/|z| to 1 and the density e^(-a t) down past e^(-88), so each alone
// can fall under the smallest normal f32, which a GPU flushes to zero (the
// value at z = -3e38 was 3% off), where their product does not. Every panel
// is an 8-point Gauss-Legendre rule, at most 28 panels (224 integrand
// values, each a Horner sum of n + 1 terms); past that it declines.
// Returns vec2(value, 1) or vec2(0, 0) where it cannot vouch for the value:
// the error estimate adds, in units of the f32 rounding error EPS, the
// errors of the shifted terms, of each node (its exp argument, and the
// moduli of the terms of R_n), of the closed-form head, of ln Gamma(s+n)
// and of a^(-(s+n)), and declines above 3e-5 of the value.
vec2 _gpu_lerch_integral(float z, float s, float a) {
  const float EPS = 6.0e-8;
  const float PI = 3.14159265358979;
  const float gx[4] = float[4](0.1834346424956498, 0.5255324099163290,
    0.7966664774136267, 0.9602898564975363);
  const float gw[4] = float[4](0.3626837833783620, 0.3137066458778873,
    0.2223810344533745, 0.1012285362903763);
  int n = s > 0.0 ? 0 : int(ceil(-s));
  float sn = s + float(n);
  int n0 = a < 0.0 ? int(ceil(-a)) : 0;
  float head = 0.0;
  float zk = 1.0;
  float err = 0.0;
  for (int k = 0; k < n0; k++) {
    float bk = a + float(k);
    float t = zk * _gpu_zeta_pow(bk, -s);
    head += t;
    err += abs(t) * (2.0 + float(k) + abs(s * log2(abs(bk))));
    zk *= z;
  }
  a += float(n0);
  float c[${be+2}];
  for (int i = 0; i < ${be+2}; i++) c[i] = 0.0;
  c[0] = 1.0;
  for (int m = 0; m < n; m++) _gpu_lerch_pstep(c, a, m);
  float lg = _gpu_lerch_lgamma(sn);
  float lam = min(1.0, 1.0 / a);
  float delta = z > 0.0 ? -log(z) : PI;
  float e0 = 1e-3 * min(lam, delta);
  float la = log(a);
  float tau0 = a * e0;
  float L = z < 0.0 ? log(-z) : log(z);
  bool big = z < -1.0;
  // With the factor in the exponent, every node also carries e^S,
  // S = min(a, 1) L, the size of the largest nodes (about |z|^(-min(a,1))),
  // so that the nodes of a value near the smallest normal f32 do not flush
  // to zero one by one; the sum is divided by e^S at the end, inside one
  // exp (at z = -1e35 a value of 6e-37 was 0.4% off without it).
  float S = big ? min(a, 1.0) * L : 0.0;
  float lG0 = 0.0;
  float v0h = 1.0 / (1.0 - z);
  float u0 = z * v0h;
  if (big) {
    lG0 = -(L + log(1.0 + exp(-L)));
    v0h = exp(lG0);
    u0 = -exp(L + lG0);
  }
  vec2 f0 = _gpu_lerch_poly(c, n, u0, v0h);
  float c1[${be+2}] = c;
  _gpu_lerch_pstep(c1, a, n);
  vec2 f1 = _gpu_lerch_poly(c1, n + 1, u0, v0h);
  float p0 = big ? exp(sn * log(tau0) - lg + lG0 + S) : exp(sn * log(tau0) - lg) * v0h;
  float d1 = -f1.x / a;
  float sum = p0 * (f0.x / sn + d1 * tau0 / (sn + 1.0));
  // The head's error: the rounding of Phi(z, -n, a) and Phi(z, -n-1, a),
  // bounded by the moduli of their terms, and the exp that gives p0.
  float ferr = abs(p0) * ((f0.y / sn + f1.y / a * tau0 / (sn + 1.0)) * float(n + 5)) +
    abs(sum) * (abs(sn * log(tau0)) + abs(lg) + abs(L));
  float v0 = log(e0);
  float v1 = log(lam);
  float nlog = max(1.0, ceil((v1 - v0) / 3.0));
  float hv = (v1 - v0) / nlog;
  float TG = max(L, 0.0) + 17.0;
  float tw = (sn + 30.0) / a;
  float tEnd = tw;
  if (z < 0.0) tEnd = max(tw, a > 1.0 ? min(TG, (sn + 30.0) / (a - 1.0)) : TG);
  float hW = 8.0 / a;
  float x = lam;
  for (int p = 0; p < 28; p++) {
    bool logPanel = float(p) < nlog;
    if (!logPanel && x >= tEnd) break;
    float w = logPanel ? hv :
      min(min(2.0 * x, hW), max(4.0 / (1.0 + 0.25 * float(n)), 0.6 * abs(x - L)));
    float cc = logPanel ? v0 + (float(p) + 0.5) * hv : x + 0.5 * w;
    float r = 0.5 * w;
    for (int i = 0; i < 4; i++) {
      for (int j = 0; j < 2; j++) {
        float u = cc + (j == 0 ? -r : r) * gx[i];
        float t = logPanel ? exp(u) : u;
        float tau = a * t;
        float e = logPanel ? sn * (u + la) : (sn - 1.0) * log(tau);
        float vn;
        float un;
        float lG = 0.0;
        if (big) {
          float xs = L - t;
          lG = -(max(xs, 0.0) + log(1.0 + exp(-abs(xs))));
          vn = exp(lG);
          un = -exp(xs + lG);
        } else {
          vn = _gpu_lerch_g(z, t);
          un = z * exp(-t) * vn;
        }
        vec2 pv = _gpu_lerch_poly(c, n, un, vn);
        float ex = e - tau - lg;
        float q = r * gw[i] * ((logPanel ? 1.0 : a) * (big ? exp(ex + lG + S) : exp(ex) * vn));
        sum += q * pv.x;
        ferr += q * (abs(pv.x) * ((abs(e) + tau) + (abs(lG) + abs(L))) +
          pv.y * (float(n + 3) + t));
      }
    }
    if (!logPanel) x += w;
  }
  if (x < tEnd) return vec2(0.0); // the panel budget ran out
  float scaled = big ? (sum < 0.0 ? -1.0 : 1.0) * exp(log(abs(sum)) - (S + sn * la))
                     : pow(a, -sn) * sum;
  float tail = zk * scaled;
  float res = head + tail;
  float rel = ferr / abs(sum) + (8.0 + abs(lg)) +
    ((float(n0) + 2.0) + (abs(sn * log2(a)) + S));
  float bound = EPS * (err + abs(tail) * rel);
  if (!(bound <= 3.0e-5 * abs(res))) return vec2(0.0);
  return vec2(res, 1.0);
}

// The three ways _gpu_lerch_hermite computes h = e^x x^(-sig) Gamma(sig, x)
// at a complex x = (x.x, x.y), sig >= 1. Each returns vec4(Re h, Im h,
// err, ok), with err an estimate of the absolute error of h in units of
// the f32 rounding error.
//
// An integer sig = n + 1: Gamma(n+1, x) = n! e^(-x) sum_{k<=n} x^k / k!,
// so h = (1/x) sum_{j<=n} n!/(n-j)! x^(-j), summed from the inside out.
vec4 _gpu_lerch_h_integer(float sig, vec2 x) {
  int n = int(sig) - 1;
  float d = x.x * x.x + x.y * x.y;
  float ir = x.x / d;
  float ii = -x.y / d;
  float ix = sqrt(ir * ir + ii * ii);
  float rr = 1.0;
  float ri = 0.0;
  float ra = 1.0; // the same sum over the moduli
  for (int j = 1; j <= n; j++) {
    float tr = ir * rr - ii * ri;
    float ti = ir * ri + ii * rr;
    rr = 1.0 + float(j) * tr;
    ri = float(j) * ti;
    ra = 1.0 + float(j) * ix * ra;
  }
  return vec4(rr * ir - ri * ii, rr * ii + ri * ir, (float(n) + 3.0) * ra * ix, 1.0);
}

// |x| < sig: h = e^x x^(-sig) Gamma(sig) - sum_k x^k / (sig (sig+1) ... (sig+k)),
// whose terms decrease from the first. (The continued fraction loses
// digits in f32 there: 8% at sig = 12.9, x = -0.01 - 3.14i.)
vec4 _gpu_lerch_h_series(float sig, vec2 x) {
  float tr = 1.0 / sig;
  float ti = 0.0;
  float sr = tr;
  float si = 0.0;
  float sa = tr;
  int k = 1;
  for (k = 1; k < 100; k++) {
    float f = sig + float(k);
    float nr = (tr * x.x - ti * x.y) / f;
    ti = (tr * x.y + ti * x.x) / f;
    tr = nr;
    sr += tr;
    si += ti;
    float ta = abs(tr) + abs(ti);
    sa += ta;
    if (ta < 1e-8 * (abs(sr) + abs(si))) break;
  }
  float er = x.x - sig * log(sqrt(x.x * x.x + x.y * x.y)) + _gpu_lerch_lgamma(sig);
  // arg x. At z = -1, x.x is -0.0, and the two-argument atan of Apple's
  // GPU (ANGLE Metal and WebGPU) then answers the wrong branch, so the
  // imaginary axis is taken explicitly.
  float arg = x.x == 0.0 ? (x.y < 0.0 ? -1.5707963267949 : 1.5707963267949) : atan(x.y, x.x);
  float ei = x.y - sig * arg;
  float m = exp(er);
  return vec4(m * cos(ei) - sr, m * sin(ei) - si,
    m * (24.0 + abs(er) + abs(ei)) + (float(k) + 3.0) * sa, 1.0);
}

// |x| >= sig: Legendre's continued fraction for h, by the modified Lentz
// method, at most 200 steps.
vec4 _gpu_lerch_h_cf(float sig, vec2 x) {
  const float FPMIN = 1e-30;
  float br = x.x - sig + 1.0;
  float bi = x.y;
  float cr = 1e30;
  float ci = 0.0;
  float dd = br * br + bi * bi;
  float dr = br / dd;
  float di = -bi / dd;
  float hr = dr;
  float hi = di;
  for (int i = 1; i < 200; i++) {
    float an = -float(i) * (float(i) - sig);
    br += 2.0;
    dr = an * dr + br;
    di = an * di + bi;
    if (abs(dr) + abs(di) < FPMIN) dr = FPMIN;
    float cc = cr * cr + ci * ci;
    cr = br + an * cr / cc;
    ci = bi - an * ci / cc;
    if (abs(cr) + abs(ci) < FPMIN) cr = FPMIN;
    dd = dr * dr + di * di;
    dr = dr / dd;
    di = -di / dd;
    float er = dr * cr - di * ci;
    float ei = dr * ci + di * cr;
    float nr = hr * er - hi * ei;
    hi = hr * ei + hi * er;
    hr = nr;
    if (abs(er - 1.0) + abs(ei) < 1e-7)
      return vec4(hr, hi, 35.0 * sqrt(hr * hr + hi * hi), 1.0);
  }
  return vec4(0.0);
}

// Phi(z,s,a) for real z != 0, 1 and s <= 0, from the Hermite-type
// representation (valid for a > 0):
//   Phi(z,s,a) = 1/(2 a^s) + a^(1-s) h - 2 Int_0^inf
//     sin(t log z - s arctan(t/a)) / ((a^2+t^2)^(s/2) (e^(2 pi t) - 1)) dt,
// with h = e^x x^(s-1) Gamma(1-s, x) at x = -a log z. (The middle term is
// z^(-a) (-log z)^(s-1) Gamma(1-s, -a log z): e^x = z^(-a) and
// x^(1-s) = a^(1-s) (-log z)^(1-s) for a real a > 0.) For z < 0,
// log z = ln|z| + i pi; the three terms are then complex and their sum is
// real, so only the real parts are summed, and the integrand's real part
// is sin(t ln|z| - s arctan(t/a)) cosh(pi t) / (e^(2 pi t) - 1). First a is
// shifted to b = a + m >= 1, which keeps |Im x| = pi b >= pi and the
// integrand's branch points at t = +-ib clear of the real axis. The
// integral is an 8-point Gauss-Legendre rule on at most 16 panels up to
// where e^(-pi t) (b^2+t^2)^(-s/2) is negligible, each panel at most 1.5
// wide (poles at t = +-i) and at most 4/|ln|z|| wide (the oscillation);
// past 16 panels it declines. Returns vec2(value, 1) or vec2(0, 0) where
// the error estimate (the pow and exp arguments, h's own error, and the
// cancellation between the terms) exceeds 3e-5 of the value.
vec2 _gpu_lerch_hermite(float z, float s, float a) {
  const float EPS = 6.0e-8;
  const float PI = 3.14159265358979;
  const float gx[4] = float[4](0.1834346424956498, 0.5255324099163290,
    0.7966664774136267, 0.9602898564975363);
  const float gw[4] = float[4](0.3626837833783620, 0.3137066458778873,
    0.2223810344533745, 0.1012285362903763);
  if (s < -30.0) return vec2(0.0);
  int m = a < 1.0 ? int(ceil(1.0 - a)) : 0;
  float head = 0.0;
  float zk = 1.0;
  float err = 0.0;
  for (int k = 0; k < m; k++) {
    float bk = a + float(k);
    if (bk != 0.0) {
      float t = zk * _gpu_zeta_pow(bk, -s);
      head += t;
      err += abs(t) * (2.0 + float(k) + abs(s * log2(abs(bk))));
    }
    zk *= z;
  }
  float b = a + float(m);
  float L = log(abs(z));
  float sig = 1.0 - s;
  vec2 x = vec2(-b * L, z < 0.0 ? -b * PI : 0.0);
  vec4 h;
  if (sig == floor(sig)) h = _gpu_lerch_h_integer(sig, x);
  else if (sqrt(x.x * x.x + x.y * x.y) < sig) h = _gpu_lerch_h_series(sig, x);
  else h = _gpu_lerch_h_cf(sig, x);
  if (h.w < 0.5) return vec2(0.0);
  float t1 = 0.5 * pow(b, -s);
  float bs = pow(b, sig);
  float t2 = bs * h.x;
  // |h| up to a factor sqrt(2), without squaring: near z = 1 an integer
  // order gives an h near 1e25, whose square overflows f32.
  float t2abs = bs * (abs(h.x) + abs(h.y));
  float q3 = max(-s, 0.0);
  float t3end = (21.0 + q3 * log(1.0 + (q3 + 7.0) / b)) / PI;
  float n3 = ceil(t3end / min(1.5, 4.0 / max(abs(L), 1e-3)));
  if (n3 > 16.0) return vec2(0.0);
  float h3 = t3end / n3;
  float t3 = 0.0;
  float a3 = 0.0;
  float b2 = b * b;
  for (int p = 0; p < 16; p++) {
    if (float(p) >= n3) break;
    float c = (float(p) + 0.5) * h3;
    float r = 0.5 * h3;
    for (int i = 0; i < 4; i++) {
      for (int j = 0; j < 2; j++) {
        float t = c + (j == 0 ? -r : r) * gx[i];
        float y = 2.0 * PI * t;
        float q = exp(-y);
        float omq = _gpu_lerch_em(y);
        float K = z < 0.0 ? exp(-PI * t) * (1.0 + q) / (2.0 * omq) : q / omq;
        float f = sin(t * L - s * atan(t / b)) *
          exp(-0.5 * s * log(b2 + t * t)) * K;
        float wf = r * gw[i] * f;
        t3 += wf;
        a3 += abs(wf) * ((6.0 + 10.0 * t) +
          (abs(s) * (2.0 + 0.5 * log2(b2 + t * t)) + abs(t * L)));
      }
    }
  }
  t3 = -2.0 * t3;
  a3 = 2.0 * a3;
  float phi = t1 + t2 + t3;
  float res = head + zk * phi;
  float e1 = t1 * (2.0 + abs(s * log2(b)));
  float e2 = t2abs * (2.0 + abs(sig * log2(b))) + bs * h.z;
  float ephi = (e1 + e2) + (a3 + 3.0 * (t1 + t2abs + abs(t3)));
  float bound = EPS * (err + abs(zk) * (ephi + (float(m) + 2.0) * abs(phi)) + abs(res));
  // An infinite res passes the test above (inf <= inf) although it is a
  // term past the f32 range, not the value: Phi(-0.5, -30, 10) = 8.0e28
  // was -inf. The other methods then answer, or the call is NaN.
  if (!(bound <= 3.0e-5 * abs(res)) || !(abs(res) < 3.4e38)) return vec2(0.0);
  return vec2(res, 1.0);
}

// Phi(z,s,a) for s <= 0: the integral after n integrations by parts (a
// non-integer s >= -LERCH_MAX_N with a > 0), and where it declines the
// Hermite form.
vec2 _gpu_lerch_negative(float z, float s, float a) {
  if (s != floor(s) && a > 0.0 && s >= -${be}.0) {
    vec2 r = _gpu_lerch_integral(z, s, a);
    if (r.y > 0.5) return r;
  }
  return _gpu_lerch_hermite(z, s, a);
}

// Phi(z,s,a) as vec2(value, 1), or vec2(0, 0) where the value is complex
// or no method can vouch for it. The cases, in order: z = 1 is the Hurwitz
// zeta; z = 0 keeps only the k = 0 term; s = 0 is 1/(1 - z); a
// non-positive integer s >= -LERCH_MAX_N is the rational function of
// _gpu_lerch_rational, for every z, where it does not decline; a
// non-positive integer a with s > 0 is the pole (+inf); a < 0 with a
// non-integer s is complex; z > 1 is on the branch cut unless s is a
// non-positive integer, where Phi has no cut (the Hermite form). Past
// z = -1 and at z = -1: the positive integral for s > 0, and for s <= 0
// _gpu_lerch_negative. Inside the unit interval: the Euler transform
// (z < 0, s > 0) or the direct series, and where those decline the
// integral (s > 0) or _gpu_lerch_negative (s <= 0).
vec2 _gpu_lerch_core(float z, float s, float a) {
  if (z == 1.0) return vec2(_gpu_hurwitz_zeta(s, a), 1.0);
  if (z == 0.0) return vec2(_gpu_zeta_pow(a, -s), 1.0); // only the k = 0 term survives
  if (s == 0.0) return vec2(1.0 / (1.0 - z), 1.0);
  if (s < 0.0 && s == floor(s) && s >= -${be}.0) {
    vec2 q = _gpu_lerch_rational(z, int(-s), a);
    if (q.y > 0.5) return q;
  }
  bool aNonposInt = a <= 0.0 && a == floor(a);
  if (aNonposInt && s > 0.0) return vec2(_gpu_inf(), 1.0); // (k+a) = 0 diverges, z != 0
  if (a < 0.0 && s != floor(s)) return vec2(0.0); // complex value
  if (a < -1.0e6) return vec2(0.0); // one term per unit of -a
  if (z > 1.0) {
    if (s > 0.0 || s != floor(s)) return vec2(0.0); // on the branch cut
    return _gpu_lerch_hermite(z, s, a);
  }
  if (z < -1.0) return s > 0.0 ? _gpu_lerch_integral(z, s, a) : _gpu_lerch_negative(z, s, a);
  if (z < 0.0 && s > 0.0) {
    vec2 e = _gpu_lerch_euler(z, s, a);
    return e.y > 0.5 ? e : _gpu_lerch_integral(z, s, a);
  }
  if (z == -1.0) return _gpu_lerch_negative(z, s, a); // s < 0: the series diverges
  vec2 r = _gpu_lerch_series(z, s, a);
  if (r.y > 0.5) return r;
  return s > 0.0 ? _gpu_lerch_integral(z, s, a) : _gpu_lerch_negative(z, s, a);
}

// Phi(z, s, a) for z < 0, -30 <= s <= -3 and |a| < 100, from the Fourier
// modes of the base point b = a moved into (0, 1] (the form of
// lerchModesComplex, numerics/lerch-phi.ts, for a real z < 0):
//   Phi(z, s, b) = 2 Gamma(1-s) e^(-b L) sum_{m = 1, 3, 5, ...}
//     (L^2 + pi^2 m^2)^((s-1)/2) cos(pi (b m + (s-1) (1/2 + atan(L/(pi m))/pi))),
// L = ln|z|: the modes n and 1 - n of the sum over all integers n, paired.
// The terms fall like m^(s-1) and do not cancel the way the Hermite form's
// terms do below z = -1. The sum stops when the bound m (pi m)^(s-1)/(2|s|)
// on the modes left out, taken against the first one, is below 1e-9, and
// after 128 modes at most (ln|z| near 7 at s = -4). The phase is kept in
// units of pi and reduced to [-1/2, 1/2] before the cosine; b m and
// (s-1)/2 are reduced modulo 2 exactly. The modes are summed relative to
// the first one, and the factor 2 Gamma(1-s) e^(-bL) (L^2 + pi^2)^((s-1)/2)
// is one exp. a <= 0 adds the terms z^j (a+j)^(-s) before b; a > 1 uses
// Phi(z,s,a) = z^(-m) (Phi(z,s,b) - sum_{j<m} z^j (b+j)^(-s)). With c = 1
// (only with a = 1) the value is z Phi(z, s, 1) = Li_s(z): the factor
// z = -e^L goes into the exponent of the scale, so that Li_s(z) does not
// pass through Phi, which falls below the smallest normal f32 (1.18e-38)
// before Li_s(z) does. Returns vec2(value, 1), or vec2(0, 0) when the error
// estimate (the roundings of the exp and log arguments and of the phase,
// the modes left out, ln Gamma and the shift, in units of 6e-8) exceeds
// 3e-5 of the value, when the value is not a finite normal f32, or when
// z^(-m), the shifted sum or z^m is not: a GPU flushes a value below
// 1.18e-38 to 0, and a value past 3.4e38 is inf. The test is
// rerr <= 500 |res| (500 = 3e-5 / 6e-8): EPS rerr and 3e-5 |res| themselves
// fall below 1.18e-38 when |res| is below about 4e-34.
vec2 _gpu_lerch_modes(float z, float s, float a, float c) {
  const float EPS = 6.0e-8;
  const float FLUSH = 2.0e-31; // 1.18e-38 / EPS
  const float PI = 3.14159265358979;
  if (s < -30.0 || abs(a) >= 100.0) return vec2(0.0);
  float b = a;
  float pre = 0.0;
  float post = 0.0;
  if (a <= 0.0) {
    pre = floor(-a) + 1.0;
    b = a + pre;
  } else if (a > 1.0) {
    post = ceil(a) - 1.0;
    b = a - post;
  }
  float head = 0.0;
  float herr = 0.0;
  float zk = 1.0;
  for (int j = 0; j < 128; j++) {
    if (float(j) >= pre) break;
    float bj = a + float(j);
    if (bj != 0.0) {
      float t = zk * _gpu_zeta_pow(bj, -s);
      head += t;
      herr += abs(t) * (3.0 + float(j) + abs(s * log2(abs(bj))));
    }
    zk *= z;
  }
  float L = log(-z);
  float sm1 = s - 1.0;
  float hs = 0.5 * sm1;
  float ps = hs - 2.0 * floor(0.5 * hs); // (s-1)/2 modulo 2
  float L2 = L * L;
  float lr1 = log(L2 + PI * PI);
  float sum = 0.0;
  float err = 0.0;
  float tail = 0.0;
  for (int n = 1; n <= 128; n++) {
    float m = float(2 * n - 1);
    float x = PI * m;
    float lr = log(L2 + x * x);
    float at = atan(L / x) / PI;
    float bm = b * m;
    float P = (bm - 2.0 * floor(0.5 * bm)) + ps + sm1 * at;
    float k = floor(P + 0.5);
    float cs = cos(PI * (P - k));
    if (mod(k, 2.0) != 0.0) cs = -cs;
    float ex = hs * (lr - lr1);
    float mag = exp(ex);
    float t = mag * cs;
    sum += t;
    err += abs(t) * (4.0 + abs(ex)) +
      mag * (abs(hs) * (abs(lr) + abs(lr1)) + PI * (abs(P) + abs(sm1) * abs(at) + b * m));
    tail = mag * m / (-2.0 * s);
    if (tail <= 1e-9) break;
  }
  float lg = _gpu_lerch_lgamma(1.0 - s);
  float scale = 2.0 * exp(lg + hs * lr1 - (b - c) * L);
  float phib = scale * sum;
  if (!(scale < 3.4e38 && abs(phib) < 3.4e38)) return vec2(0.0);
  float eb = scale * (err + tail / EPS + 4.0 * abs(sum)) +
    abs(phib) * (abs(lg) + abs(hs * lr1) + abs((b - c) * L) + 12.0);
  // A GPU flushes a scale or Phi(z, s, b) below 1.18e-38 to 0: count the
  // loss (FLUSH = 1.18e-38 in units of EPS) rather than decline, since
  // next to the terms that a > 1 subtracts it can be negligible.
  if (scale < 1.18e-38 || abs(phib) < 1.18e-38) eb += FLUSH * (1.0 + abs(sum));
  if (c > 0.5) phib = -phib; // z = -e^L
  float res;
  float rerr;
  if (post > 0.0) {
    float acc = phib;
    float aerr = eb;
    float zj = 1.0;
    for (int j = 0; j < 128; j++) {
      if (float(j) >= post) break;
      float bj = b + float(j);
      float t = zj * pow(bj, -s);
      acc -= t;
      aerr += abs(t) * (3.0 + float(j) + abs(s * log2(bj)));
      zj *= z;
    }
    float zinv = pow(-z, -post);
    if (!(zinv >= 1.18e-38 && zinv < 3.4e38 && abs(acc) >= 1.18e-38 && abs(acc) < 3.4e38))
      return vec2(0.0);
    float sg = mod(post, 2.0) == 0.0 ? 1.0 : -1.0;
    res = sg * zinv * acc;
    rerr = zinv * (aerr + abs(acc) * (post + 2.0)) + abs(res) * abs(post * log2(-z));
  } else {
    if (!(abs(zk) >= 1.18e-38 && abs(zk) < 3.4e38)) return vec2(0.0);
    res = head + zk * phib;
    rerr = herr + abs(zk) * (eb + abs(phib) * (pre + 2.0));
  }
  // 500.0 * abs(res) is +inf for abs(res) > 6.8e35, and an error estimate
  // that overflowed to +inf passed the test inf <= inf: an infinite
  // estimate must decline.
  if (!(abs(res) >= 1.18e-38 && abs(res) < 3.4e38) ||
      !(rerr < 3.4e38 && rerr <= 500.0 * abs(res)))
    return vec2(0.0);
  return vec2(res, 1.0);
}

// Where every method of _gpu_lerch_core declines, z < 0 with s <= -3 tries
// the Fourier modes last, so that the values the other methods answer do
// not change.
float _gpu_lerch_phi(float z, float s, float a) {
  vec2 r = _gpu_lerch_core(z, s, a);
  if (r.y > 0.5) return r.x;
  if (z < 0.0 && s <= -3.0 && !(a < 0.0 && s != floor(s))) {
    r = _gpu_lerch_modes(z, s, a, 0.0);
    if (r.y > 0.5) return r.x;
  }
  return _gpu_nan();
}

// Li_s(z) for z < -1 and a real s < 0 that is not an integer, by
// Jonquiere's inversion formula (DLMF 25.12.13 with the Hurwitz zeta form):
//   Li_s(z) = Re[(2 pi)^s e^(i pi s/2) / Gamma(s) zeta(1 - s, A)]
//             - cos(pi s) Li_s(1/z),   A = 1/2 - i ln(-z) / (2 pi).
// zeta(1 - s, A) (1 - s > 1) is summed by Euler-Maclaurin: 12 terms, the
// tail integral, the half term and up to 8 Bernoulli corrections, in
// complex f32. 1/Gamma(s) = sin(pi s) Gamma(1 - s) / pi, with sin(pi s)
// taken from the distance of s to its nearest integer. Returns
// vec2(value, 1), or vec2(0, 0) when Li_s(1/z) declines, when the value is
// not a finite normal f32, or when the error estimate exceeds 3e-5 of the
// value. The estimate counts, for each value that a GPU can flush to 0
// (below 1.18e-38), the loss of 1.18e-38 (FLUSH, in units of EPS): the
// terms of zeta(1 - s, A), of which |A|^(s-1) falls below 1.18e-38 near
// z = -1e38 when s is near -30, and the terms of Li_s(1/z).
vec2 _gpu_poly_log_inversion(float s, float z) {
  const float EPS = 6.0e-8;
  const float FLUSH = 2.0e-31; // 1.18e-38 / EPS
  const float PI = 3.14159265358979;
  const float B[8] = float[8](1.0 / 6.0, -1.0 / 30.0, 1.0 / 42.0, -1.0 / 30.0,
    5.0 / 66.0, -691.0 / 2730.0, 7.0 / 6.0, -3617.0 / 510.0);
  float ai = -log(-z) / (2.0 * PI);
  float sig = 1.0 - s;
  float zr = 0.0;
  float zi = 0.0;
  float zerr = 0.0;
  for (int k = 0; k < 12; k++) {
    float wr = 0.5 + float(k);
    float lnw = 0.5 * log(wr * wr + ai * ai);
    float ph = -sig * atan(ai, wr);
    float m = exp(-sig * lnw);
    zr += m * cos(ph);
    zi += m * sin(ph);
    zerr += m * (4.0 + abs(sig * lnw) + abs(ph));
  }
  float wr = 12.5;
  float lnw = 0.5 * log(wr * wr + ai * ai);
  float th = atan(ai, wr);
  // w^(1 - sig) / (sig - 1), with 1 - sig = s taken from s itself: near
  // s = 0, (1 - s) - 1 would keep only a few digits of s.
  float m1 = exp(s * lnw) / -s;
  float p1 = s * th;
  zr += m1 * cos(p1);
  zi += m1 * sin(p1);
  zerr += abs(m1) * (4.0 + abs(s * lnw) + abs(p1));
  // w^(-sig) / 2
  float m0 = exp(-sig * lnw);
  float p0 = -sig * th;
  zr += 0.5 * m0 * cos(p0);
  zi += 0.5 * m0 * sin(p0);
  zerr += 0.5 * m0 * (4.0 + abs(sig * lnw) + abs(p0));
  // Bernoulli terms B_2j (sig)_(2j-1) / (2j)! w^(-sig-2j+1): u starts at
  // (sig/2) w^(-sig-1) and gains (sig+2j-1)(sig+2j) / ((2j+1)(2j+2) w^2).
  float mu1 = exp((-sig - 1.0) * lnw);
  float pu1 = (-sig - 1.0) * th;
  float ur = sig / 2.0 * mu1 * cos(pu1);
  float ui = sig / 2.0 * mu1 * sin(pu1);
  float w2r = wr * wr - ai * ai;
  float w2i = 2.0 * wr * ai;
  float w2d = w2r * w2r + w2i * w2i;
  float iw2r = w2r / w2d;
  float iw2i = -w2i / w2d;
  float prev = 3.0e38;
  for (int j = 1; j <= 8; j++) {
    float tr = ur * B[j - 1];
    float ti = ui * B[j - 1];
    float ta = abs(tr) + abs(ti);
    if (ta >= prev) break;
    zr += tr;
    zi += ti;
    zerr += ta * (10.0 + abs(sig * lnw));
    prev = ta;
    float mm = float(2 * j);
    float c = (sig + mm - 1.0) * (sig + mm) / ((mm + 1.0) * (mm + 2.0));
    float nr = c * (ur * iw2r - ui * iw2i);
    ui = c * (ur * iw2i + ui * iw2r);
    ur = nr;
  }
  zerr += 44.0 * FLUSH; // at most 22 terms in each of zr and zi
  float n = floor(s + 0.5);
  float d = s - n;
  float sgn = mod(n, 2.0) == 0.0 ? 1.0 : -1.0;
  float lg1 = _gpu_lerch_lgamma(sig);
  float fm = sgn * sin(PI * d) * exp(s * log(2.0 * PI) + lg1) / PI;
  float fre = fm * cos(0.5 * PI * s);
  float fim = fm * sin(0.5 * PI * s);
  float first = fre * zr - fim * zi;
  float firstErr = abs(fm) * zerr +
    abs(fm) * sqrt(zr * zr + zi * zi) * (30.0 + abs(lg1) + abs(s * 2.7));
  // Li_s(1/z): for |1/z| <= 1/2 its own series sum_k (1/z)^k k^(-s), with
  // an error estimate, stopped when the tail after the term t is below
  // t rho/(1-rho) <= 1e-8 of the sum, rho = |1/z| ((k+1)/k)^(-s): the ratio
  // of the next term to t, which bounds every later ratio because it
  // decreases with k for s < 0. (The ratio |1/z| alone does not bound it:
  // the second term is 2^(-s) |1/z| times the first, 0.6 of it at
  // z = -8.7e8, s = -29, where the sum stopped after one term and the value
  // was 9.6 times too large.) Closer to the rim _gpu_lerch_negative (the
  // integral, then the Hermite form) at 1/z.
  float iz = 1.0 / z;
  float li = 0.0;
  float lierr = 0.0;
  if (iz >= -0.5) {
    float wk = 1.0;
    float prev = 3.0e38;
    bool done = false;
    for (int k = 1; k < 200; k++) {
      wk *= iz;
      float t = wk * pow(float(k), -s);
      li += t;
      float size = abs(t);
      lierr += size * (2.0 + float(k) + abs(s * log2(float(k)))) + FLUSH;
      float rho = -iz * pow(float(k + 1) / float(k), -s);
      if (size < prev && rho < 1.0 && size * rho / (1.0 - rho) <= 1e-8 * abs(li)) {
        done = true;
        break;
      }
      prev = size;
    }
    if (!done) return vec2(0.0);
  } else {
    vec2 inner = _gpu_lerch_negative(iz, s, 1.0);
    if (inner.y < 0.5) return vec2(0.0);
    li = iz * inner.x;
    lierr = 500.0 * abs(li); // the inner value is within 3e-5 = 500 EPS
  }
  float res = first - sgn * cos(PI * d) * li;
  // In units of EPS; the test is bound <= (3e-5 / EPS) |res|, since
  // EPS bound and 3e-5 |res| fall below 1.18e-38 for a small |res|.
  float bound = ((firstErr + 4.0 * abs(first)) + (lierr + 2.0 * abs(li))) + 4.0 * FLUSH;
  // An estimate that overflowed to +inf declines (500.0 * abs(res) is +inf
  // for abs(res) > 6.8e35, and inf <= inf passes).
  if (!(abs(res) >= 1.18e-38 && abs(res) < 3.4e38) ||
      !(bound < 3.4e38 && bound <= 500.0 * abs(res)))
    return vec2(0.0);
  return vec2(res, 1.0);
}

// PolyLog(s, z). The integer orders the interpreter answers in closed form
// come first, so the shader agrees with it there: z = 0 is 0; the orders 1,
// 0 and -1 are -ln(1 - z), z/(1 - z) and z/(1 - z)^2, with a pole (+inf)
// at z = 1; an order -n, 2 <= n <= 12, is the Eulerian closed form
// z * sum_k A(n,k) z^k / (1 - z)^(n+1), which for |z| > 1 is summed in
// u = z/(1 - z) and v = 1/(1 - z) (|u|, |v| <= 1 for z < -1) so that it does
// not overflow. Every other order uses Li_s(z) = z * Phi(z, s, 1), and where
// that declines below z = -1 with a negative non-integer order, Jonquiere's
// inversion formula (_gpu_poly_log_inversion). NaN on the cut z > 1 (except
// the orders above) and where both decline.
float _gpu_poly_log(float s, float z) {
  if (z == 0.0) return 0.0;
  if (s == 1.0) {
    if (z == 1.0) return _gpu_inf();
    return z < 1.0 ? -log(1.0 - z) : _gpu_nan();
  }
  if (s == 0.0) {
    if (z == 1.0) return _gpu_inf();
    return z / (1.0 - z);
  }
  if (s == -1.0) {
    if (z == 1.0) return _gpu_inf();
    return z / ((1.0 - z) * (1.0 - z));
  }
  if (s <= -2.0 && s >= -12.0 && s == floor(s) && z != 1.0) {
    int n = int(-s);
    // Row n of the Eulerian numbers, built in place from row 0 = [1]:
    // A(m,k) = (k+1) A(m-1,k) + (m-k) A(m-1,k-1), updated from the top so
    // each entry still reads the previous row's values.
    float row[13];
    row[0] = 1.0;
    for (int i = 1; i < 13; i++) row[i] = 0.0;
    for (int m = 1; m <= n; m++) {
      for (int k = m - 1; k >= 1; k--)
        row[k] = float(k + 1) * row[k] + float(m - k) * row[k - 1];
    }
    if (abs(z) > 1.0) {
      // sum_k A(n,k) u^(k+1) v^(n-k) = u v sum_k A(n,k) u^k v^(n-1-k)
      float v = 1.0 / (1.0 - z);
      float u = z * v;
      float r = row[n - 1];
      float vp = v;
      for (int k = n - 2; k >= 0; k--) {
        r = r * u + row[k] * vp;
        vp *= v;
      }
      return u * v * r;
    }
    float p = 0.0;
    for (int k = n - 1; k >= 0; k--) p = p * z + row[k];
    float den = 1.0;
    for (int i = 0; i <= n; i++) den *= 1.0 - z;
    return z * p / den;
  }
  // Below z = -1, Phi(z, s, 1) = Li_s(z)/z falls below the smallest normal
  // f32 before Li_s(z) does, and the 3e-5 test of the methods behind
  // _gpu_lerch_core falls below it (a GPU flushes both sides to 0) when
  // |Phi| < 1.18e-38 / 3e-5 = 3.9e-34: the inversion and the modes (with the
  // factor z in the exponent) answer there instead.
  vec2 r = _gpu_lerch_core(z, s, 1.0);
  if (r.y > 0.5 && (z >= -1.0 || (abs(r.x) >= 3.9e-34 && abs(z * r.x) < 3.4e38)))
    return z * r.x;
  if (z < -1.0 && s < 0.0 && s != floor(s)) {
    vec2 v = _gpu_poly_log_inversion(s, z);
    if (v.y > 0.5) return v.x;
  }
  if (z < 0.0 && s <= -3.0) {
    r = _gpu_lerch_modes(z, s, 1.0, 1.0);
    if (r.y > 0.5) return r.x;
  }
  return _gpu_nan();
}
`,rc=`
fn _gpu_lerch_series(z: f32, s: f32, a: f32) -> vec2<f32> {
  var n0: i32 = 0;
  if (a < 0.0) { n0 = i32(ceil(-a)); }
  let az = abs(z);
  var sum: f32 = 0.0;
  var zk: f32 = 1.0;
  var prev: f32 = 3.0e38;
  // The error estimate: see the GLSL preamble.
  var err: f32 = 0.0;
  var sizes: f32 = 0.0;
  var bmin: f32 = 3.0e38;
  var bmax: f32 = 0.0;
  var settled: i32 = 0;
  for (var k: i32 = 0; k < n0 + 4096; k = k + 1) {
    let b = a + f32(k);
    var t: f32 = 0.0;
    if (b != 0.0) { t = zk * _gpu_zeta_pow(b, -s); }
    sum = sum + t;
    let size = abs(t);
    err = err + size * (2.0 + f32(k));
    sizes = sizes + size;
    if (b != 0.0) {
      bmin = min(bmin, abs(b));
      bmax = max(bmax, abs(b));
    }
    if (b > 0.0) {
      let rho = max(size / prev, az);
      if (size == 0.0 ||
          (size < prev && rho < 1.0 &&
           size * rho / (1.0 - rho) <= 1e-7 * abs(sum))) {
        settled = settled + 1;
        if (settled == 3) {
          let lb = max(abs(log2(bmin)), abs(log2(bmax)));
          let bound = 6.0e-8 * (err + sizes * (2.0 + abs(s * lb)));
          if (!(bound <= 3.0e-5 * abs(sum))) { return vec2<f32>(0.0); }
          if (abs(sum) * (1.0 - az) < 1.9721523e-31) { return vec2<f32>(0.0); }
          return vec2<f32>(sum, 1.0);
        }
      } else {
        settled = 0;
      }
      prev = size;
    }
    zk = zk * z;
  }
  return vec2<f32>(0.0);
}

fn _gpu_lerch_euler(z: f32, s: f32, a: f32) -> vec2<f32> {
  var n0: i32 = 0;
  if (a <= 0.0) { n0 = i32(floor(-a)) + 1; }
  var head: f32 = 0.0;
  var zn: f32 = 1.0;
  var largest: f32 = 0.0;
  for (var k: i32 = 0; k < n0; k = k + 1) {
    let b = a + f32(k);
    var t: f32 = 0.0;
    if (b != 0.0) { t = zn * _gpu_zeta_pow(b, -s); }
    head = head + t;
    largest = max(largest, abs(t));
    zn = zn * z;
  }
  let b0 = a + f32(n0);
  var w: array<f32, ${Tt+1}>;
  var nterm: i32 = 0;
  var sum: f32 = 0.0;
  var zPow: f32 = 1.0;
  var settled: i32 = 0;
  for (var k: i32 = 0; k < ${Tt}; k = k + 1) {
    let cur = zPow * pow(b0 + f32(k), -s);
    var inc: f32;
    if (k == 0) {
      nterm = 1;
      w[1] = cur;
      inc = 0.5 * cur;
    } else {
      var tmp = w[1];
      w[1] = cur;
      for (var j: i32 = 1; j <= nterm - 1; j = j + 1) {
        let dum = w[j + 1];
        w[j + 1] = 0.5 * (w[j] + tmp);
        tmp = dum;
      }
      if (nterm >= ${Tt}) { return vec2<f32>(0.0); }
      w[nterm + 1] = 0.5 * (w[nterm] + tmp);
      if (abs(w[nterm + 1]) <= abs(w[nterm])) {
        nterm = nterm + 1;
        inc = 0.5 * w[nterm];
      } else {
        inc = w[nterm + 1];
      }
    }
    sum = sum + inc;
    zPow = zPow * z;
    if (k > 4 && abs(inc) <= 1e-7 * abs(sum)) {
      settled = settled + 1;
      if (settled == 3) {
        if (abs(sum) < 1.9721523e-31) { return vec2<f32>(0.0); }
        let tail = zn * sum;
        let res = head + tail;
        if (max(largest, abs(tail)) > 100.0 * abs(res)) { return vec2<f32>(0.0); }
        return vec2<f32>(res, 1.0);
      }
    } else {
      settled = 0;
    }
  }
  return vec2<f32>(0.0);
}

// 1 - e^(-t), t >= 0: see the GLSL preamble.
fn _gpu_lerch_em(t: f32) -> f32 {
  if (t < 0.25) {
    return t * (1.0 - t / 2.0 * (1.0 - t / 3.0 * (1.0 - t / 4.0 *
      (1.0 - t / 5.0 * (1.0 - t / 6.0 * (1.0 - t / 7.0))))));
  }
  return 1.0 - exp(-t);
}

// ln Gamma(s) for s > 0: see the GLSL preamble.
fn _gpu_lerch_lgamma(s: f32) -> f32 {
  var p: f32 = 1.0;
  var x: f32 = s;
  for (var k: i32 = 0; k < 8; k = k + 1) {
    if (x >= 8.0) { break; }
    p = p * x;
    x = x + 1.0;
  }
  let x2 = x * x;
  let corr = (1.0 / 12.0 - (1.0 / 360.0 - 1.0 / (1260.0 * x2)) / x2) / x;
  return (x - 0.5) * log(x) - x + (0.91893853320467274 + corr) - log(p);
}

fn _gpu_lerch_g(z: f32, t: f32) -> f32 {
  if (z < 0.0) { return 1.0 / (1.0 - z * exp(-t)); }
  return 1.0 / ((1.0 - z) + z * _gpu_lerch_em(t));
}

// One step of the polynomials P_m of Phi(w, -m, a): see the GLSL preamble.
fn _gpu_lerch_pstep(c: ptr<function, array<f32, ${be+2}>>, a: f32, m: i32) {
  for (var k: i32 = m + 1; k >= 0; k = k - 1) {
    var hi: f32 = 0.0;
    var lo: f32 = 0.0;
    if (k <= m) { hi = (a + f32(k)) * (*c)[k]; }
    if (k >= 1) { lo = (f32(m + 2) - a - f32(k)) * (*c)[k - 1]; }
    (*c)[k] = hi + lo;
  }
}

// Phi(w, -n, a) without its factor v, and the sum of the moduli of its
// terms: see the GLSL preamble.
fn _gpu_lerch_poly(c: ptr<function, array<f32, ${be+2}>>, n: i32, u: f32, v: f32) -> vec2<f32> {
  let au = abs(u);
  let av = abs(v);
  var r = (*c)[n];
  var ra = abs((*c)[n]);
  var vp = v;
  var avp = av;
  for (var k: i32 = n - 1; k >= 0; k = k - 1) {
    r = r * u + (*c)[k] * vp;
    ra = ra * au + abs((*c)[k]) * avp;
    vp = vp * v;
    avp = avp * av;
  }
  return vec2<f32>(r, ra);
}

// Phi(z, -n, a) for an integer n, in closed form: see the GLSL preamble.
fn _gpu_lerch_rational(z: f32, n: i32, a: f32) -> vec2<f32> {
  let EPS = 6.0e-8;
  var c: array<f32, ${be+2}>;
  c[0] = 1.0;
  for (var m: i32 = 0; m < n; m = m + 1) { _gpu_lerch_pstep(&c, a, m); }
  let v = 1.0 / (1.0 - z);
  let q = _gpu_lerch_poly(&c, n, z * v, v);
  if (!(EPS * (f32(n + 4) * q.y) <= 3.0e-5 * abs(q.x))) { return vec2<f32>(0.0); }
  return vec2<f32>(q.x * v, 1.0);
}

// Phi(z,s,a) for z < 1 by the integral (after n integrations by parts for
// s <= 0): see the GLSL preamble.
fn _gpu_lerch_integral(z: f32, s: f32, a0: f32) -> vec2<f32> {
  let EPS = 6.0e-8;
  let PI = 3.14159265358979;
  let gx = array<f32, 4>(0.1834346424956498, 0.5255324099163290,
    0.7966664774136267, 0.9602898564975363);
  let gw = array<f32, 4>(0.3626837833783620, 0.3137066458778873,
    0.2223810344533745, 0.1012285362903763);
  var n: i32 = 0;
  if (s <= 0.0) { n = i32(ceil(-s)); }
  let sn = s + f32(n);
  var n0: i32 = 0;
  if (a0 < 0.0) { n0 = i32(ceil(-a0)); }
  var head: f32 = 0.0;
  var zk: f32 = 1.0;
  var err: f32 = 0.0;
  for (var k: i32 = 0; k < n0; k = k + 1) {
    let bk = a0 + f32(k);
    let t = zk * _gpu_zeta_pow(bk, -s);
    head = head + t;
    err = err + abs(t) * (2.0 + f32(k) + abs(s * log2(abs(bk))));
    zk = zk * z;
  }
  let a = a0 + f32(n0);
  var c: array<f32, ${be+2}>;
  c[0] = 1.0;
  for (var m: i32 = 0; m < n; m = m + 1) { _gpu_lerch_pstep(&c, a, m); }
  let lg = _gpu_lerch_lgamma(sn);
  let lam = min(1.0, 1.0 / a);
  var delta = PI;
  if (z > 0.0) { delta = -log(z); }
  let e0 = 1e-3 * min(lam, delta);
  let la = log(a);
  let tau0 = a * e0;
  var L: f32;
  if (z < 0.0) { L = log(-z); } else { L = log(z); }
  let big = z < -1.0;
  // The shift S: see the GLSL preamble.
  var S: f32 = 0.0;
  if (big) { S = min(a, 1.0) * L; }
  var lG0: f32 = 0.0;
  var v0h = 1.0 / (1.0 - z);
  var u0 = z * v0h;
  if (big) {
    lG0 = -(L + log(1.0 + exp(-L)));
    v0h = exp(lG0);
    u0 = -exp(L + lG0);
  }
  let f0 = _gpu_lerch_poly(&c, n, u0, v0h);
  var c1 = c;
  _gpu_lerch_pstep(&c1, a, n);
  let f1 = _gpu_lerch_poly(&c1, n + 1, u0, v0h);
  var p0: f32;
  if (big) { p0 = exp(sn * log(tau0) - lg + lG0 + S); } else { p0 = exp(sn * log(tau0) - lg) * v0h; }
  let d1 = -f1.x / a;
  var sum = p0 * (f0.x / sn + d1 * tau0 / (sn + 1.0));
  var ferr = abs(p0) * ((f0.y / sn + f1.y / a * tau0 / (sn + 1.0)) * f32(n + 5)) +
    abs(sum) * (abs(sn * log(tau0)) + abs(lg) + abs(L));
  let v0 = log(e0);
  let v1 = log(lam);
  let nlog = max(1.0, ceil((v1 - v0) / 3.0));
  let hv = (v1 - v0) / nlog;
  let TG = max(L, 0.0) + 17.0;
  let tw = (sn + 30.0) / a;
  var tEnd = tw;
  if (z < 0.0) {
    if (a > 1.0) { tEnd = max(tw, min(TG, (sn + 30.0) / (a - 1.0))); } else { tEnd = max(tw, TG); }
  }
  let hW = 8.0 / a;
  var x = lam;
  for (var p: i32 = 0; p < 28; p = p + 1) {
    let logPanel = f32(p) < nlog;
    if (!logPanel && x >= tEnd) { break; }
    var w: f32;
    var cc: f32;
    if (logPanel) {
      w = hv;
      cc = v0 + (f32(p) + 0.5) * hv;
    } else {
      w = min(min(2.0 * x, hW), max(4.0 / (1.0 + 0.25 * f32(n)), 0.6 * abs(x - L)));
      cc = x + 0.5 * w;
    }
    let r = 0.5 * w;
    for (var i: i32 = 0; i < 4; i = i + 1) {
      for (var j: i32 = 0; j < 2; j = j + 1) {
        let u = cc + select(r, -r, j == 0) * gx[i];
        var t = u;
        var e: f32;
        var scale: f32 = a;
        if (logPanel) {
          t = exp(u);
          e = sn * (u + la);
          scale = 1.0;
        } else {
          e = (sn - 1.0) * log(a * t);
        }
        let tau = a * t;
        var vn: f32;
        var un: f32;
        var lG: f32 = 0.0;
        if (big) {
          let xs = L - t;
          lG = -(max(xs, 0.0) + log(1.0 + exp(-abs(xs))));
          vn = exp(lG);
          un = -exp(xs + lG);
        } else {
          vn = _gpu_lerch_g(z, t);
          un = z * exp(-t) * vn;
        }
        let pv = _gpu_lerch_poly(&c, n, un, vn);
        let ex = e - tau - lg;
        var f: f32;
        if (big) { f = exp(ex + lG + S); } else { f = exp(ex) * vn; }
        let q = r * gw[i] * (scale * f);
        sum = sum + q * pv.x;
        ferr = ferr + q * (abs(pv.x) * ((abs(e) + tau) + (abs(lG) + abs(L))) +
          pv.y * (f32(n + 3) + t));
      }
    }
    if (!logPanel) { x = x + w; }
  }
  if (x < tEnd) { return vec2<f32>(0.0); } // the panel budget ran out
  var scaled: f32;
  if (big) {
    scaled = select(1.0, -1.0, sum < 0.0) * exp(log(abs(sum)) - (S + sn * la));
  } else {
    scaled = pow(a, -sn) * sum;
  }
  let tail = zk * scaled;
  let res = head + tail;
  let rel = ferr / abs(sum) + (8.0 + abs(lg)) +
    ((f32(n0) + 2.0) + (abs(sn * log2(a)) + S));
  let bound = EPS * (err + abs(tail) * rel);
  if (!(bound <= 3.0e-5 * abs(res))) { return vec2<f32>(0.0); }
  return vec2<f32>(res, 1.0);
}

// h = e^x x^(-sig) Gamma(sig, x), integer sig: see the GLSL preamble.
fn _gpu_lerch_h_integer(sig: f32, x: vec2<f32>) -> vec4<f32> {
  let n = i32(sig) - 1;
  let d = x.x * x.x + x.y * x.y;
  let ir = x.x / d;
  let ii = -x.y / d;
  let ix = sqrt(ir * ir + ii * ii);
  var rr: f32 = 1.0;
  var ri: f32 = 0.0;
  var ra: f32 = 1.0;
  for (var j: i32 = 1; j <= n; j = j + 1) {
    let tr = ir * rr - ii * ri;
    let ti = ir * ri + ii * rr;
    rr = 1.0 + f32(j) * tr;
    ri = f32(j) * ti;
    ra = 1.0 + f32(j) * ix * ra;
  }
  return vec4<f32>(rr * ir - ri * ii, rr * ii + ri * ir, (f32(n) + 3.0) * ra * ix, 1.0);
}

// h for |x| < sig, by the series: see the GLSL preamble.
fn _gpu_lerch_h_series(sig: f32, x: vec2<f32>) -> vec4<f32> {
  var tr: f32 = 1.0 / sig;
  var ti: f32 = 0.0;
  var sr: f32 = tr;
  var si: f32 = 0.0;
  var sa: f32 = tr;
  var k: i32 = 1;
  for (k = 1; k < 100; k = k + 1) {
    let f = sig + f32(k);
    let nr = (tr * x.x - ti * x.y) / f;
    ti = (tr * x.y + ti * x.x) / f;
    tr = nr;
    sr = sr + tr;
    si = si + ti;
    let ta = abs(tr) + abs(ti);
    sa = sa + ta;
    if (ta < 1e-8 * (abs(sr) + abs(si))) { break; }
  }
  let er = x.x - sig * log(sqrt(x.x * x.x + x.y * x.y)) + _gpu_lerch_lgamma(sig);
  // arg x, with the imaginary axis taken explicitly (see the GLSL preamble:
  // atan2 of Apple's GPU answers the wrong branch at x.x = -0.0).
  var arg = atan2(x.y, x.x);
  if (x.x == 0.0) { arg = select(1.5707963267949, -1.5707963267949, x.y < 0.0); }
  let ei = x.y - sig * arg;
  let m = exp(er);
  return vec4<f32>(m * cos(ei) - sr, m * sin(ei) - si,
    m * (24.0 + abs(er) + abs(ei)) + (f32(k) + 3.0) * sa, 1.0);
}

// h for |x| >= sig, by the continued fraction: see the GLSL preamble.
fn _gpu_lerch_h_cf(sig: f32, x: vec2<f32>) -> vec4<f32> {
  let FPMIN = 1e-30;
  var br = x.x - sig + 1.0;
  let bi = x.y;
  var cr: f32 = 1e30;
  var ci: f32 = 0.0;
  var dd = br * br + bi * bi;
  var dr = br / dd;
  var di = -bi / dd;
  var hr = dr;
  var hi = di;
  for (var i: i32 = 1; i < 200; i = i + 1) {
    let an = -f32(i) * (f32(i) - sig);
    br = br + 2.0;
    dr = an * dr + br;
    di = an * di + bi;
    if (abs(dr) + abs(di) < FPMIN) { dr = FPMIN; }
    let cc = cr * cr + ci * ci;
    cr = br + an * cr / cc;
    ci = bi - an * ci / cc;
    if (abs(cr) + abs(ci) < FPMIN) { cr = FPMIN; }
    dd = dr * dr + di * di;
    dr = dr / dd;
    di = -di / dd;
    let er = dr * cr - di * ci;
    let ei = dr * ci + di * cr;
    let nr = hr * er - hi * ei;
    hi = hr * ei + hi * er;
    hr = nr;
    if (abs(er - 1.0) + abs(ei) < 1e-7) {
      return vec4<f32>(hr, hi, 35.0 * sqrt(hr * hr + hi * hi), 1.0);
    }
  }
  return vec4<f32>(0.0);
}

// Phi(z,s,a) for s <= 0 by the Hermite-type representation: see the GLSL
// preamble.
fn _gpu_lerch_hermite(z: f32, s: f32, a: f32) -> vec2<f32> {
  let EPS = 6.0e-8;
  let PI = 3.14159265358979;
  let gx = array<f32, 4>(0.1834346424956498, 0.5255324099163290,
    0.7966664774136267, 0.9602898564975363);
  let gw = array<f32, 4>(0.3626837833783620, 0.3137066458778873,
    0.2223810344533745, 0.1012285362903763);
  if (s < -30.0) { return vec2<f32>(0.0); }
  var m: i32 = 0;
  if (a < 1.0) { m = i32(ceil(1.0 - a)); }
  var head: f32 = 0.0;
  var zk: f32 = 1.0;
  var err: f32 = 0.0;
  for (var k: i32 = 0; k < m; k = k + 1) {
    let bk = a + f32(k);
    if (bk != 0.0) {
      let t = zk * _gpu_zeta_pow(bk, -s);
      head = head + t;
      err = err + abs(t) * (2.0 + f32(k) + abs(s * log2(abs(bk))));
    }
    zk = zk * z;
  }
  let b = a + f32(m);
  let L = log(abs(z));
  let sig = 1.0 - s;
  var xi: f32 = 0.0;
  if (z < 0.0) { xi = -b * PI; }
  let x = vec2<f32>(-b * L, xi);
  var h: vec4<f32>;
  if (sig == floor(sig)) {
    h = _gpu_lerch_h_integer(sig, x);
  } else if (sqrt(x.x * x.x + x.y * x.y) < sig) {
    h = _gpu_lerch_h_series(sig, x);
  } else {
    h = _gpu_lerch_h_cf(sig, x);
  }
  if (h.w < 0.5) { return vec2<f32>(0.0); }
  let t1 = 0.5 * pow(b, -s);
  let bs = pow(b, sig);
  let t2 = bs * h.x;
  let t2abs = bs * (abs(h.x) + abs(h.y)); // no square: see the GLSL preamble
  let q3 = max(-s, 0.0);
  let t3end = (21.0 + q3 * log(1.0 + (q3 + 7.0) / b)) / PI;
  let n3 = ceil(t3end / min(1.5, 4.0 / max(abs(L), 1e-3)));
  if (n3 > 16.0) { return vec2<f32>(0.0); }
  let h3 = t3end / n3;
  var t3: f32 = 0.0;
  var a3: f32 = 0.0;
  let b2 = b * b;
  for (var p: i32 = 0; p < 16; p = p + 1) {
    if (f32(p) >= n3) { break; }
    let c = (f32(p) + 0.5) * h3;
    let r = 0.5 * h3;
    for (var i: i32 = 0; i < 4; i = i + 1) {
      for (var j: i32 = 0; j < 2; j = j + 1) {
        let t = c + select(r, -r, j == 0) * gx[i];
        let y = 2.0 * PI * t;
        let q = exp(-y);
        let omq = _gpu_lerch_em(y);
        var K = q / omq;
        if (z < 0.0) { K = exp(-PI * t) * (1.0 + q) / (2.0 * omq); }
        let f = sin(t * L - s * atan(t / b)) *
          exp(-0.5 * s * log(b2 + t * t)) * K;
        let wf = r * gw[i] * f;
        t3 = t3 + wf;
        a3 = a3 + abs(wf) * ((6.0 + 10.0 * t) +
          (abs(s) * (2.0 + 0.5 * log2(b2 + t * t)) + abs(t * L)));
      }
    }
  }
  t3 = -2.0 * t3;
  a3 = 2.0 * a3;
  let phi = t1 + t2 + t3;
  let res = head + zk * phi;
  let e1 = t1 * (2.0 + abs(s * log2(b)));
  let e2 = t2abs * (2.0 + abs(sig * log2(b))) + bs * h.z;
  let ephi = (e1 + e2) + (a3 + 3.0 * (t1 + t2abs + abs(t3)));
  let bound = EPS * (err + abs(zk) * (ephi + (f32(m) + 2.0) * abs(phi)) + abs(res));
  // See the GLSL version: an infinite res is a term that overflowed.
  if (!(bound <= 3.0e-5 * abs(res)) || !(abs(res) < 3.4e38)) { return vec2<f32>(0.0); }
  return vec2<f32>(res, 1.0);
}

// Phi(z,s,a) for s <= 0: the integral after n integrations by parts, then
// the Hermite form (see the GLSL preamble).
fn _gpu_lerch_negative(z: f32, s: f32, a: f32) -> vec2<f32> {
  if (s != floor(s) && a > 0.0 && s >= -${be}.0) {
    let r = _gpu_lerch_integral(z, s, a);
    if (r.y > 0.5) { return r; }
  }
  return _gpu_lerch_hermite(z, s, a);
}

// Phi(z,s,a) as vec2(value, 1), or vec2(0, 0): see the GLSL preamble.
fn _gpu_lerch_core(z: f32, s: f32, a: f32) -> vec2<f32> {
  if (z == 1.0) { return vec2<f32>(_gpu_hurwitz_zeta(s, a), 1.0); }
  if (z == 0.0) { return vec2<f32>(_gpu_zeta_pow(a, -s), 1.0); }
  if (s == 0.0) { return vec2<f32>(1.0 / (1.0 - z), 1.0); }
  if (s < 0.0 && s == floor(s) && s >= -${be}.0) {
    let q = _gpu_lerch_rational(z, i32(-s), a);
    if (q.y > 0.5) { return q; }
  }
  let aNonposInt = a <= 0.0 && a == floor(a);
  if (aNonposInt && s > 0.0) { return vec2<f32>(_gpu_inf(), 1.0); }
  if (a < 0.0 && s != floor(s)) { return vec2<f32>(0.0); }
  if (a < -1.0e6) { return vec2<f32>(0.0); }
  if (z > 1.0) {
    if (s > 0.0 || s != floor(s)) { return vec2<f32>(0.0); }
    return _gpu_lerch_hermite(z, s, a);
  }
  if (z < -1.0) {
    if (s > 0.0) { return _gpu_lerch_integral(z, s, a); }
    return _gpu_lerch_negative(z, s, a);
  }
  if (z < 0.0 && s > 0.0) {
    let e = _gpu_lerch_euler(z, s, a);
    if (e.y > 0.5) { return e; }
    return _gpu_lerch_integral(z, s, a);
  }
  if (z == -1.0) { return _gpu_lerch_negative(z, s, a); }
  let r = _gpu_lerch_series(z, s, a);
  if (r.y > 0.5) { return r; }
  if (s > 0.0) { return _gpu_lerch_integral(z, s, a); }
  return _gpu_lerch_negative(z, s, a);
}

// Phi(z, s, a) for z < 0 and -30 <= s <= -3 from the Fourier modes of the
// base point: see the GLSL preamble.
fn _gpu_lerch_modes(z: f32, s: f32, a: f32, c: f32) -> vec2<f32> {
  let EPS = 6.0e-8;
  let FLUSH = 2.0e-31; // 1.18e-38 / EPS
  let PI = 3.14159265358979;
  if (s < -30.0 || abs(a) >= 100.0) { return vec2<f32>(0.0); }
  var b = a;
  var pre: f32 = 0.0;
  var post: f32 = 0.0;
  if (a <= 0.0) {
    pre = floor(-a) + 1.0;
    b = a + pre;
  } else if (a > 1.0) {
    post = ceil(a) - 1.0;
    b = a - post;
  }
  var head: f32 = 0.0;
  var herr: f32 = 0.0;
  var zk: f32 = 1.0;
  for (var j: i32 = 0; j < 128; j = j + 1) {
    if (f32(j) >= pre) { break; }
    let bj = a + f32(j);
    if (bj != 0.0) {
      let t = zk * _gpu_zeta_pow(bj, -s);
      head = head + t;
      herr = herr + abs(t) * (3.0 + f32(j) + abs(s * log2(abs(bj))));
    }
    zk = zk * z;
  }
  let L = log(-z);
  let sm1 = s - 1.0;
  let hs = 0.5 * sm1;
  let ps = hs - 2.0 * floor(0.5 * hs); // (s-1)/2 modulo 2
  let L2 = L * L;
  let lr1 = log(L2 + PI * PI);
  var sum: f32 = 0.0;
  var err: f32 = 0.0;
  var tail: f32 = 0.0;
  for (var n: i32 = 1; n <= 128; n = n + 1) {
    let m = f32(2 * n - 1);
    let x = PI * m;
    let lr = log(L2 + x * x);
    let at = atan(L / x) / PI;
    let bm = b * m;
    let P = (bm - 2.0 * floor(0.5 * bm)) + ps + sm1 * at;
    let k = floor(P + 0.5);
    var cs = cos(PI * (P - k));
    if ((k % 2.0) != 0.0) { cs = -cs; }
    let ex = hs * (lr - lr1);
    let mag = exp(ex);
    let t = mag * cs;
    sum = sum + t;
    err = err + abs(t) * (4.0 + abs(ex)) +
      mag * (abs(hs) * (abs(lr) + abs(lr1)) + PI * (abs(P) + abs(sm1) * abs(at) + b * m));
    tail = mag * m / (-2.0 * s);
    if (tail <= 1e-9) { break; }
  }
  let lg = _gpu_lerch_lgamma(1.0 - s);
  let scale = 2.0 * exp(lg + hs * lr1 - (b - c) * L);
  var phib = scale * sum;
  if (!(scale < 3.4e38 && abs(phib) < 3.4e38)) { return vec2<f32>(0.0); }
  var eb = scale * (err + tail / EPS + 4.0 * abs(sum)) +
    abs(phib) * (abs(lg) + abs(hs * lr1) + abs((b - c) * L) + 12.0);
  if (scale < 1.18e-38 || abs(phib) < 1.18e-38) { eb = eb + FLUSH * (1.0 + abs(sum)); }
  if (c > 0.5) { phib = -phib; } // z = -e^L
  var res: f32;
  var rerr: f32;
  if (post > 0.0) {
    var acc = phib;
    var aerr = eb;
    var zj: f32 = 1.0;
    for (var j: i32 = 0; j < 128; j = j + 1) {
      if (f32(j) >= post) { break; }
      let bj = b + f32(j);
      let t = zj * pow(bj, -s);
      acc = acc - t;
      aerr = aerr + abs(t) * (3.0 + f32(j) + abs(s * log2(bj)));
      zj = zj * z;
    }
    let zinv = pow(-z, -post);
    if (!(zinv >= 1.18e-38 && zinv < 3.4e38 && abs(acc) >= 1.18e-38 && abs(acc) < 3.4e38)) {
      return vec2<f32>(0.0);
    }
    var sg: f32 = -1.0;
    if ((post % 2.0) == 0.0) { sg = 1.0; }
    res = sg * zinv * acc;
    rerr = zinv * (aerr + abs(acc) * (post + 2.0)) + abs(res) * abs(post * log2(-z));
  } else {
    if (!(abs(zk) >= 1.18e-38 && abs(zk) < 3.4e38)) { return vec2<f32>(0.0); }
    res = head + zk * phib;
    rerr = herr + abs(zk) * (eb + abs(phib) * (pre + 2.0));
  }
  // An estimate that overflowed to +inf declines: see the GLSL form.
  if (!(abs(res) >= 1.18e-38 && abs(res) < 3.4e38) ||
      !(rerr < 3.4e38 && rerr <= 500.0 * abs(res))) {
    return vec2<f32>(0.0);
  }
  return vec2<f32>(res, 1.0);
}

// The Fourier modes last, where every other method declines — see the GLSL
// preamble.
fn _gpu_lerch_phi(z: f32, s: f32, a: f32) -> f32 {
  let r = _gpu_lerch_core(z, s, a);
  if (r.y > 0.5) { return r.x; }
  if (z < 0.0 && s <= -3.0 && !(a < 0.0 && s != floor(s))) {
    let q = _gpu_lerch_modes(z, s, a, 0.0);
    if (q.y > 0.5) { return q.x; }
  }
  return _gpu_nan();
}

// Li_s(z) for z < -1 and a negative non-integer s, by Jonquiere's
// inversion formula: see the GLSL preamble.
fn _gpu_poly_log_inversion(s: f32, z: f32) -> vec2<f32> {
  let EPS = 6.0e-8;
  let FLUSH = 2.0e-31; // 1.18e-38 / EPS
  let PI = 3.14159265358979;
  let B = array<f32, 8>(1.0 / 6.0, -1.0 / 30.0, 1.0 / 42.0, -1.0 / 30.0,
    5.0 / 66.0, -691.0 / 2730.0, 7.0 / 6.0, -3617.0 / 510.0);
  let ai = -log(-z) / (2.0 * PI);
  let sig = 1.0 - s;
  var zr: f32 = 0.0;
  var zi: f32 = 0.0;
  var zerr: f32 = 0.0;
  for (var k: i32 = 0; k < 12; k = k + 1) {
    let wk = 0.5 + f32(k);
    let lnwk = 0.5 * log(wk * wk + ai * ai);
    let ph = -sig * atan2(ai, wk);
    let m = exp(-sig * lnwk);
    zr = zr + m * cos(ph);
    zi = zi + m * sin(ph);
    zerr = zerr + m * (4.0 + abs(sig * lnwk) + abs(ph));
  }
  let wr = 12.5;
  let lnw = 0.5 * log(wr * wr + ai * ai);
  let th = atan2(ai, wr);
  // w^(1 - sig) / (sig - 1), from s itself (see the GLSL preamble).
  let m1 = exp(s * lnw) / -s;
  let p1 = s * th;
  zr = zr + m1 * cos(p1);
  zi = zi + m1 * sin(p1);
  zerr = zerr + abs(m1) * (4.0 + abs(s * lnw) + abs(p1));
  let m0 = exp(-sig * lnw);
  let p0 = -sig * th;
  zr = zr + 0.5 * m0 * cos(p0);
  zi = zi + 0.5 * m0 * sin(p0);
  zerr = zerr + 0.5 * m0 * (4.0 + abs(sig * lnw) + abs(p0));
  let mu1 = exp((-sig - 1.0) * lnw);
  let pu1 = (-sig - 1.0) * th;
  var ur = sig / 2.0 * mu1 * cos(pu1);
  var ui = sig / 2.0 * mu1 * sin(pu1);
  let w2r = wr * wr - ai * ai;
  let w2i = 2.0 * wr * ai;
  let w2d = w2r * w2r + w2i * w2i;
  let iw2r = w2r / w2d;
  let iw2i = -w2i / w2d;
  var prev: f32 = 3.0e38;
  for (var j: i32 = 1; j <= 8; j = j + 1) {
    let tr = ur * B[j - 1];
    let ti = ui * B[j - 1];
    let ta = abs(tr) + abs(ti);
    if (ta >= prev) { break; }
    zr = zr + tr;
    zi = zi + ti;
    zerr = zerr + ta * (10.0 + abs(sig * lnw));
    prev = ta;
    let mm = f32(2 * j);
    let c = (sig + mm - 1.0) * (sig + mm) / ((mm + 1.0) * (mm + 2.0));
    let nr = c * (ur * iw2r - ui * iw2i);
    ui = c * (ur * iw2i + ui * iw2r);
    ur = nr;
  }
  zerr = zerr + 44.0 * FLUSH; // at most 22 terms in each of zr and zi
  let n = floor(s + 0.5);
  let d = s - n;
  let sgn = select(-1.0, 1.0, n % 2.0 == 0.0);
  let lg1 = _gpu_lerch_lgamma(sig);
  let fm = sgn * sin(PI * d) * exp(s * log(2.0 * PI) + lg1) / PI;
  let fre = fm * cos(0.5 * PI * s);
  let fim = fm * sin(0.5 * PI * s);
  let first = fre * zr - fim * zi;
  let firstErr = abs(fm) * zerr +
    abs(fm) * sqrt(zr * zr + zi * zi) * (30.0 + abs(lg1) + abs(s * 2.7));
  let iz = 1.0 / z;
  var li: f32 = 0.0;
  var lierr: f32 = 0.0;
  if (iz >= -0.5) {
    var wk: f32 = 1.0;
    var prevT: f32 = 3.0e38;
    var done = false;
    for (var k: i32 = 1; k < 200; k = k + 1) {
      wk = wk * iz;
      let t = wk * pow(f32(k), -s);
      li = li + t;
      let size = abs(t);
      lierr = lierr + size * (2.0 + f32(k) + abs(s * log2(f32(k)))) + FLUSH;
      let rho = -iz * pow(f32(k + 1) / f32(k), -s);
      if (size < prevT && rho < 1.0 && size * rho / (1.0 - rho) <= 1e-8 * abs(li)) {
        done = true;
        break;
      }
      prevT = size;
    }
    if (!done) { return vec2<f32>(0.0); }
  } else {
    let inner = _gpu_lerch_negative(iz, s, 1.0);
    if (inner.y < 0.5) { return vec2<f32>(0.0); }
    li = iz * inner.x;
    lierr = 500.0 * abs(li);
  }
  let res = first - sgn * cos(PI * d) * li;
  let bound = ((firstErr + 4.0 * abs(first)) + (lierr + 2.0 * abs(li))) + 4.0 * FLUSH;
  if (!(abs(res) >= 1.18e-38 && abs(res) < 3.4e38) ||
      !(bound < 3.4e38 && bound <= 500.0 * abs(res))) {
    return vec2<f32>(0.0);
  }
  return vec2<f32>(res, 1.0);
}

// PolyLog(s, z): see _gpu_poly_log in GPU_LERCH_PREAMBLE_GLSL for the
// cases (closed forms for the orders 1, 0, -1 and -2 ... -12, then
// z * Phi(z, s, 1), then the inversion formula).
fn _gpu_poly_log(s: f32, z: f32) -> f32 {
  if (z == 0.0) { return 0.0; }
  if (s == 1.0) {
    if (z == 1.0) { return _gpu_inf(); }
    if (z < 1.0) { return -log(1.0 - z); }
    return _gpu_nan();
  }
  if (s == 0.0) {
    if (z == 1.0) { return _gpu_inf(); }
    return z / (1.0 - z);
  }
  if (s == -1.0) {
    if (z == 1.0) { return _gpu_inf(); }
    return z / ((1.0 - z) * (1.0 - z));
  }
  if (s <= -2.0 && s >= -12.0 && s == floor(s) && z != 1.0) {
    let n = i32(-s);
    var row: array<f32, 13>;
    row[0] = 1.0;
    for (var i: i32 = 1; i < 13; i = i + 1) { row[i] = 0.0; }
    for (var m: i32 = 1; m <= n; m = m + 1) {
      for (var k: i32 = m - 1; k >= 1; k = k - 1) {
        row[k] = f32(k + 1) * row[k] + f32(m - k) * row[k - 1];
      }
    }
    if (abs(z) > 1.0) {
      let v = 1.0 / (1.0 - z);
      let u = z * v;
      var r = row[n - 1];
      var vp = v;
      for (var k: i32 = n - 2; k >= 0; k = k - 1) {
        r = r * u + row[k] * vp;
        vp = vp * v;
      }
      return u * v * r;
    }
    var p: f32 = 0.0;
    for (var k: i32 = n - 1; k >= 0; k = k - 1) { p = p * z + row[k]; }
    var den: f32 = 1.0;
    for (var i: i32 = 0; i <= n; i = i + 1) { den = den * (1.0 - z); }
    return z * p / den;
  }
  // Below z = -1 a small Phi(z, s, 1) is left to the inversion and the
  // modes: see the GLSL preamble.
  let r = _gpu_lerch_core(z, s, 1.0);
  if (r.y > 0.5 && (z >= -1.0 || (abs(r.x) >= 3.9e-34 && abs(z * r.x) < 3.4e38))) {
    return z * r.x;
  }
  if (z < -1.0 && s < 0.0 && s != floor(s)) {
    let v = _gpu_poly_log_inversion(s, z);
    if (v.y > 0.5) { return v.x; }
  }
  if (z < 0.0 && s <= -3.0) {
    let q = _gpu_lerch_modes(z, s, 1.0, 1.0);
    if (q.y > 0.5) { return q.x; }
  }
  return _gpu_nan();
}
`,oc=`
float _gpu_erf(float x) {
  float ax = abs(x);
  float t = 1.0 / (1.0 + 0.3275911 * ax);
  float y = ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t;
  float result = 1.0 - y * exp(-ax * ax);
  return x < 0.0 ? -result : result;
}

float _gpu_erfinv(float x) {
  float pi = 3.14159265358979;
  float x2 = x * x;
  float x3 = x * x2;
  float x5 = x3 * x2;
  float x7 = x5 * x2;
  float x9 = x7 * x2;
  return sqrt(pi) * 0.5 * (x + (pi / 12.0) * x3 + (7.0 * pi * pi / 480.0) * x5 + (127.0 * pi * pi * pi / 40320.0) * x7 + (4369.0 * pi * pi * pi * pi / 5806080.0) * x9);
}
`,ac=`
fn _gpu_erf(x: f32) -> f32 {
  let ax = abs(x);
  let t = 1.0 / (1.0 + 0.3275911 * ax);
  let y = ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t;
  let result = 1.0 - y * exp(-ax * ax);
  if (x < 0.0) { return -result; }
  return result;
}

fn _gpu_erfinv(x: f32) -> f32 {
  let pi = 3.14159265358979;
  let x2 = x * x;
  let x3 = x * x2;
  let x5 = x3 * x2;
  let x7 = x5 * x2;
  let x9 = x7 * x2;
  return sqrt(pi) * 0.5 * (x + (pi / 12.0) * x3 + (7.0 * pi * pi / 480.0) * x5 + (127.0 * pi * pi * pi / 40320.0) * x7 + (4369.0 * pi * pi * pi * pi / 5806080.0) * x9);
}
`,nc=`
float _gpu_heaviside(float x) {
  if ((floatBitsToUint(x) & 0x7FFFFFFFu) > 0x7F800000u) return x;
  if (x < 0.0) return 0.0;
  if (x > 0.0) return 1.0;
  return 0.5;
}
`,ic=`
fn _gpu_heaviside(x: f32) -> f32 {
  if ((bitcast<u32>(x) & 0x7FFFFFFFu) > 0x7F800000u) { return x; }
  if (x < 0.0) { return 0.0; }
  if (x > 0.0) { return 1.0; }
  return 0.5;
}
`,lc=`
float _gpu_sinc(float x) {
  if (abs(x) < 1e-10) return 1.0;
  return sin(x) / x;
}
`,sc=`
fn _gpu_sinc(x: f32) -> f32 {
  if (abs(x) < 1e-10) { return 1.0; }
  return sin(x) / x;
}
`,uc=`
float _gpu_polevl(float x, float c[12], int n) {
  float ans = c[0];
  for (int i = 1; i < n; i++) ans = ans * x + c[i];
  return ans;
}
`,fc=`
fn _gpu_polevl(x: f32, c: array<f32, 12>, n: i32) -> f32 {
  var ans = c[0];
  for (var i: i32 = 1; i < n; i++) { ans = ans * x + c[i]; }
  return ans;
}
`,cc=`
float _gpu_fresnelC(float x_in) {
  float sgn = x_in < 0.0 ? -1.0 : 1.0;
  float x = abs(x_in);

  if (x < 1.6) {
    float x2 = x * x;
    float t = x2 * x2;
    float cn[6] = float[6](
      -4.98843114573573548651e-8, 9.50428062829859605134e-6,
      -6.45191435683965050962e-4, 1.88843319396703850064e-2,
      -2.05525900955013891793e-1, 9.99999999999999998822e-1
    );
    float cd[7] = float[7](
      3.99982968972495980367e-12, 9.15439215774657478799e-10,
      1.25001862479598821474e-7, 1.22262789024179030997e-5,
      8.68029542941784300606e-4, 4.12142090722199792936e-2, 1.0
    );
    return sgn * x * _gpu_polevl(t, cn, 6) / _gpu_polevl(t, cd, 7);
  }

  if (x < 36.0) {
    float x2 = x * x;
    float t = 3.14159265358979 * x2;
    float u = 1.0 / (t * t);
    float fn[10] = float[10](
      4.21543555043677546506e-1, 1.43407919780758885261e-1,
      1.15220955073585758835e-2, 3.450179397825740279e-4,
      4.63613749287867322088e-6, 3.05568983790257605827e-8,
      1.02304514164907233465e-10, 1.72010743268161828879e-13,
      1.34283276233062758925e-16, 3.76329711269987889006e-20
    );
    float fd[11] = float[11](
      1.0, 7.51586398353378947175e-1,
      1.16888925859191382142e-1, 6.44051526508858611005e-3,
      1.55934409164153020873e-4, 1.8462756734893054587e-6,
      1.12699224763999035261e-8, 3.60140029589371370404e-11,
      5.8875453362157841001e-14, 4.52001434074129701496e-17,
      1.25443237090011264384e-20
    );
    float gn[11] = float[11](
      5.04442073643383265887e-1, 1.97102833525523411709e-1,
      1.87648584092575249293e-2, 6.84079380915393090172e-4,
      1.15138826111884280931e-5, 9.82852443688422223854e-8,
      4.45344415861750144738e-10, 1.08268041139020870318e-12,
      1.37555460633261799868e-15, 8.36354435630677421531e-19,
      1.86958710162783235106e-22
    );
    float gd[12] = float[12](
      1.0, 1.47495759925128324529,
      3.37748989120019970451e-1, 2.53603741420338795122e-2,
      8.14679107184306179049e-4, 1.27545075667729118702e-5,
      1.04314589657571990585e-7, 4.60680728146520428211e-10,
      1.10273215066240270757e-12, 1.38796531259578871258e-15,
      8.39158816283118707363e-19, 1.86958710162783236342e-22
    );
    float f = 1.0 - u * _gpu_polevl(u, fn, 10) / _gpu_polevl(u, fd, 11);
    float g = (1.0 / t) * _gpu_polevl(u, gn, 11) / _gpu_polevl(u, gd, 12);
    float z = 1.5707963267948966 * x2;
    float c = cos(z);
    float s = sin(z);
    return sgn * (0.5 + (f * s - g * c) / (3.14159265358979 * x));
  }

  return sgn * 0.5;
}
`,pc=`
fn _gpu_fresnelC(x_in: f32) -> f32 {
  let sgn: f32 = select(1.0, -1.0, x_in < 0.0);
  let x = abs(x_in);

  if (x < 1.6) {
    let x2 = x * x;
    let t = x2 * x2;
    var cn = array<f32, 12>(
      -4.98843114573573548651e-8, 9.50428062829859605134e-6,
      -6.45191435683965050962e-4, 1.88843319396703850064e-2,
      -2.05525900955013891793e-1, 9.99999999999999998822e-1,
      0.0, 0.0, 0.0, 0.0, 0.0, 0.0
    );
    var cd = array<f32, 12>(
      3.99982968972495980367e-12, 9.15439215774657478799e-10,
      1.25001862479598821474e-7, 1.22262789024179030997e-5,
      8.68029542941784300606e-4, 4.12142090722199792936e-2, 1.0,
      0.0, 0.0, 0.0, 0.0, 0.0
    );
    return sgn * x * _gpu_polevl(t, cn, 6) / _gpu_polevl(t, cd, 7);
  }

  if (x < 36.0) {
    let x2 = x * x;
    let t = 3.14159265358979 * x2;
    let u = 1.0 / (t * t);
    var fn = array<f32, 12>(
      4.21543555043677546506e-1, 1.43407919780758885261e-1,
      1.15220955073585758835e-2, 3.450179397825740279e-4,
      4.63613749287867322088e-6, 3.05568983790257605827e-8,
      1.02304514164907233465e-10, 1.72010743268161828879e-13,
      1.34283276233062758925e-16, 3.76329711269987889006e-20,
      0.0, 0.0
    );
    var fd = array<f32, 12>(
      1.0, 7.51586398353378947175e-1,
      1.16888925859191382142e-1, 6.44051526508858611005e-3,
      1.55934409164153020873e-4, 1.8462756734893054587e-6,
      1.12699224763999035261e-8, 3.60140029589371370404e-11,
      5.8875453362157841001e-14, 4.52001434074129701496e-17,
      1.25443237090011264384e-20, 0.0
    );
    var gn = array<f32, 12>(
      5.04442073643383265887e-1, 1.97102833525523411709e-1,
      1.87648584092575249293e-2, 6.84079380915393090172e-4,
      1.15138826111884280931e-5, 9.82852443688422223854e-8,
      4.45344415861750144738e-10, 1.08268041139020870318e-12,
      1.37555460633261799868e-15, 8.36354435630677421531e-19,
      1.86958710162783235106e-22, 0.0
    );
    var gd = array<f32, 12>(
      1.0, 1.47495759925128324529,
      3.37748989120019970451e-1, 2.53603741420338795122e-2,
      8.14679107184306179049e-4, 1.27545075667729118702e-5,
      1.04314589657571990585e-7, 4.60680728146520428211e-10,
      1.10273215066240270757e-12, 1.38796531259578871258e-15,
      8.39158816283118707363e-19, 1.86958710162783236342e-22
    );
    let f = 1.0 - u * _gpu_polevl(u, fn, 10) / _gpu_polevl(u, fd, 11);
    let g = (1.0 / t) * _gpu_polevl(u, gn, 11) / _gpu_polevl(u, gd, 12);
    let z = 1.5707963267948966 * x2;
    let c = cos(z);
    let s = sin(z);
    return sgn * (0.5 + (f * s - g * c) / (3.14159265358979 * x));
  }

  return sgn * 0.5;
}
`,mc=`
float _gpu_fresnelS(float x_in) {
  float sgn = x_in < 0.0 ? -1.0 : 1.0;
  float x = abs(x_in);

  if (x < 1.6) {
    float x2 = x * x;
    float t = x2 * x2;
    float sn[6] = float[6](
      -2.99181919401019853726e3, 7.08840045257738576863e5,
      -6.29741486205862506537e7, 2.54890880573376359104e9,
      -4.42979518059697779103e10, 3.18016297876567817986e11
    );
    float sd[7] = float[7](
      1.0, 2.81376268889994315696e2, 4.55847810806532581675e4,
      5.1734388877009640073e6, 4.19320245898111231129e8, 2.2441179564534092094e10,
      6.07366389490084914091e11
    );
    return sgn * x * x2 * _gpu_polevl(t, sn, 6) / _gpu_polevl(t, sd, 7);
  }

  if (x < 36.0) {
    float x2 = x * x;
    float t = 3.14159265358979 * x2;
    float u = 1.0 / (t * t);
    float fn[10] = float[10](
      4.21543555043677546506e-1, 1.43407919780758885261e-1,
      1.15220955073585758835e-2, 3.450179397825740279e-4,
      4.63613749287867322088e-6, 3.05568983790257605827e-8,
      1.02304514164907233465e-10, 1.72010743268161828879e-13,
      1.34283276233062758925e-16, 3.76329711269987889006e-20
    );
    float fd[11] = float[11](
      1.0, 7.51586398353378947175e-1,
      1.16888925859191382142e-1, 6.44051526508858611005e-3,
      1.55934409164153020873e-4, 1.8462756734893054587e-6,
      1.12699224763999035261e-8, 3.60140029589371370404e-11,
      5.8875453362157841001e-14, 4.52001434074129701496e-17,
      1.25443237090011264384e-20
    );
    float gn[11] = float[11](
      5.04442073643383265887e-1, 1.97102833525523411709e-1,
      1.87648584092575249293e-2, 6.84079380915393090172e-4,
      1.15138826111884280931e-5, 9.82852443688422223854e-8,
      4.45344415861750144738e-10, 1.08268041139020870318e-12,
      1.37555460633261799868e-15, 8.36354435630677421531e-19,
      1.86958710162783235106e-22
    );
    float gd[12] = float[12](
      1.0, 1.47495759925128324529,
      3.37748989120019970451e-1, 2.53603741420338795122e-2,
      8.14679107184306179049e-4, 1.27545075667729118702e-5,
      1.04314589657571990585e-7, 4.60680728146520428211e-10,
      1.10273215066240270757e-12, 1.38796531259578871258e-15,
      8.39158816283118707363e-19, 1.86958710162783236342e-22
    );
    float f = 1.0 - u * _gpu_polevl(u, fn, 10) / _gpu_polevl(u, fd, 11);
    float g = (1.0 / t) * _gpu_polevl(u, gn, 11) / _gpu_polevl(u, gd, 12);
    float z = 1.5707963267948966 * x2;
    float c = cos(z);
    float s = sin(z);
    return sgn * (0.5 - (f * c + g * s) / (3.14159265358979 * x));
  }

  return sgn * 0.5;
}
`,hc=`
fn _gpu_fresnelS(x_in: f32) -> f32 {
  let sgn: f32 = select(1.0, -1.0, x_in < 0.0);
  let x = abs(x_in);

  if (x < 1.6) {
    let x2 = x * x;
    let t = x2 * x2;
    var sn = array<f32, 12>(
      -2.99181919401019853726e3, 7.08840045257738576863e5,
      -6.29741486205862506537e7, 2.54890880573376359104e9,
      -4.42979518059697779103e10, 3.18016297876567817986e11,
      0.0, 0.0, 0.0, 0.0, 0.0, 0.0
    );
    var sd = array<f32, 12>(
      1.0, 2.81376268889994315696e2, 4.55847810806532581675e4,
      5.1734388877009640073e6, 4.19320245898111231129e8, 2.2441179564534092094e10,
      6.07366389490084914091e11,
      0.0, 0.0, 0.0, 0.0, 0.0
    );
    return sgn * x * x2 * _gpu_polevl(t, sn, 6) / _gpu_polevl(t, sd, 7);
  }

  if (x < 36.0) {
    let x2 = x * x;
    let t = 3.14159265358979 * x2;
    let u = 1.0 / (t * t);
    var fn = array<f32, 12>(
      4.21543555043677546506e-1, 1.43407919780758885261e-1,
      1.15220955073585758835e-2, 3.450179397825740279e-4,
      4.63613749287867322088e-6, 3.05568983790257605827e-8,
      1.02304514164907233465e-10, 1.72010743268161828879e-13,
      1.34283276233062758925e-16, 3.76329711269987889006e-20,
      0.0, 0.0
    );
    var fd = array<f32, 12>(
      1.0, 7.51586398353378947175e-1,
      1.16888925859191382142e-1, 6.44051526508858611005e-3,
      1.55934409164153020873e-4, 1.8462756734893054587e-6,
      1.12699224763999035261e-8, 3.60140029589371370404e-11,
      5.8875453362157841001e-14, 4.52001434074129701496e-17,
      1.25443237090011264384e-20, 0.0
    );
    var gn = array<f32, 12>(
      5.04442073643383265887e-1, 1.97102833525523411709e-1,
      1.87648584092575249293e-2, 6.84079380915393090172e-4,
      1.15138826111884280931e-5, 9.82852443688422223854e-8,
      4.45344415861750144738e-10, 1.08268041139020870318e-12,
      1.37555460633261799868e-15, 8.36354435630677421531e-19,
      1.86958710162783235106e-22, 0.0
    );
    var gd = array<f32, 12>(
      1.0, 1.47495759925128324529,
      3.37748989120019970451e-1, 2.53603741420338795122e-2,
      8.14679107184306179049e-4, 1.27545075667729118702e-5,
      1.04314589657571990585e-7, 4.60680728146520428211e-10,
      1.10273215066240270757e-12, 1.38796531259578871258e-15,
      8.39158816283118707363e-19, 1.86958710162783236342e-22
    );
    let f = 1.0 - u * _gpu_polevl(u, fn, 10) / _gpu_polevl(u, fd, 11);
    let g = (1.0 / t) * _gpu_polevl(u, gn, 11) / _gpu_polevl(u, gd, 12);
    let z = 1.5707963267948966 * x2;
    let c = cos(z);
    let s = sin(z);
    return sgn * (0.5 - (f * c + g * s) / (3.14159265358979 * x));
  }

  return sgn * 0.5;
}
`,dc=`
float _gpu_factorial(int n) {
  float f = 1.0;
  for (int i = 2; i <= n; i++) f *= float(i);
  return f;
}

float _gpu_besselJ_series(int n, float x) {
  float halfX = x / 2.0;
  float negQ = -(x * x) / 4.0;
  float term = 1.0;
  for (int i = 1; i <= n; i++) term /= float(i);
  float s = term;
  for (int k = 1; k <= 60; k++) {
    term *= negQ / (float(k) * float(n + k));
    s += term;
    if (abs(term) < abs(s) * 1e-7) break;
  }
  return s * pow(halfX, float(n));
}

float _gpu_besselJ_asymptotic(int n, float x) {
  float mu = 4.0 * float(n) * float(n);
  float P = 1.0;
  float Q = 0.0;
  float ak = 1.0;
  float e8x = 8.0 * x;
  for (int k = 1; k <= 12; k++) {
    float twokm1 = float(2 * k - 1);
    ak *= mu - twokm1 * twokm1;
    float denom = _gpu_factorial(k) * pow(e8x, float(k));
    float contrib = ak / denom;
    if (k == 1 || k == 3 || k == 5 || k == 7 || k == 9 || k == 11) {
      if (((k - 1) / 2) % 2 == 0) Q += contrib;
      else Q -= contrib;
    } else {
      if ((k / 2) % 2 == 1) P -= contrib;
      else P += contrib;
    }
    if (abs(contrib) < 1e-7) break;
  }
  float chi = x - (float(n) / 2.0 + 0.25) * 3.14159265358979;
  return sqrt(2.0 / (3.14159265358979 * x)) * (P * cos(chi) - Q * sin(chi));
}

float _gpu_besselJ(int n, float x) {
  if (x == 0.0) return n == 0 ? 1.0 : 0.0;
  float sgn = 1.0;
  if (n < 0) {
    n = -n;
    if (n % 2 != 0) sgn = -1.0;
  }
  if (x < 0.0) {
    x = -x;
    if (n % 2 != 0) sgn *= -1.0;
  }
  if (x > 25.0 + float(n * n) / 2.0) return sgn * _gpu_besselJ_asymptotic(n, x);
  if (x < 5.0 + float(n)) return sgn * _gpu_besselJ_series(n, x);
  int M = max(n + 20, int(ceil(x)) + 30);
  if (M > 200) return sgn * _gpu_besselJ_series(n, x);
  float vals[201];
  float jp1 = 0.0;
  float jk = 1.0;
  vals[M] = jk;
  for (int k = M; k >= 1; k--) {
    float jm1 = (2.0 * float(k) / x) * jk - jp1;
    jp1 = jk;
    jk = jm1;
    vals[k - 1] = jk;
  }
  float norm = vals[0];
  for (int k = 2; k <= M; k += 2) norm += 2.0 * vals[k];
  return sgn * vals[n] / norm;
}
`,gc=`
fn _gpu_factorial(n: i32) -> f32 {
  var f: f32 = 1.0;
  for (var i: i32 = 2; i <= n; i++) { f *= f32(i); }
  return f;
}

fn _gpu_besselJ_series(n_in: i32, x: f32) -> f32 {
  let halfX = x / 2.0;
  let negQ = -(x * x) / 4.0;
  var term: f32 = 1.0;
  for (var i: i32 = 1; i <= n_in; i++) { term /= f32(i); }
  var s = term;
  for (var k: i32 = 1; k <= 60; k++) {
    term *= negQ / (f32(k) * f32(n_in + k));
    s += term;
    if (abs(term) < abs(s) * 1e-7) { break; }
  }
  return s * pow(halfX, f32(n_in));
}

fn _gpu_besselJ_asymptotic(n_in: i32, x: f32) -> f32 {
  let mu = 4.0 * f32(n_in) * f32(n_in);
  var P: f32 = 1.0;
  var Q: f32 = 0.0;
  var ak: f32 = 1.0;
  let e8x = 8.0 * x;
  for (var k: i32 = 1; k <= 12; k++) {
    let twokm1 = f32(2 * k - 1);
    ak *= mu - twokm1 * twokm1;
    let denom = _gpu_factorial(k) * pow(e8x, f32(k));
    let contrib = ak / denom;
    if (k == 1 || k == 3 || k == 5 || k == 7 || k == 9 || k == 11) {
      if (((k - 1) / 2) % 2 == 0) { Q += contrib; }
      else { Q -= contrib; }
    } else {
      if ((k / 2) % 2 == 1) { P -= contrib; }
      else { P += contrib; }
    }
    if (abs(contrib) < 1e-7) { break; }
  }
  let chi = x - (f32(n_in) / 2.0 + 0.25) * 3.14159265358979;
  return sqrt(2.0 / (3.14159265358979 * x)) * (P * cos(chi) - Q * sin(chi));
}

fn _gpu_besselJ(n_in: i32, x_in: f32) -> f32 {
  var n = n_in;
  var x = x_in;
  if (x == 0.0) { return select(0.0, 1.0, n == 0); }
  var sgn: f32 = 1.0;
  if (n < 0) {
    n = -n;
    if (n % 2 != 0) { sgn = -1.0; }
  }
  if (x < 0.0) {
    x = -x;
    if (n % 2 != 0) { sgn *= -1.0; }
  }
  if (x > 25.0 + f32(n * n) / 2.0) { return sgn * _gpu_besselJ_asymptotic(n, x); }
  if (x < 5.0 + f32(n)) { return sgn * _gpu_besselJ_series(n, x); }
  var M = max(n + 20, i32(ceil(x)) + 30);
  if (M > 200) { return sgn * _gpu_besselJ_series(n, x); }
  var vals: array<f32, 201>;
  var jp1: f32 = 0.0;
  var jk: f32 = 1.0;
  vals[M] = jk;
  for (var k: i32 = M; k >= 1; k--) {
    let jm1 = (2.0 * f32(k) / x) * jk - jp1;
    jp1 = jk;
    jk = jm1;
    vals[k - 1] = jk;
  }
  var norm = vals[0];
  for (var k2: i32 = 2; k2 <= M; k2 += 2) { norm += 2.0 * vals[k2]; }
  return sgn * vals[n] / norm;
}
`,_c=`
float _fractal_mandelbrot(vec2 c, int maxIter) {
  vec2 z = vec2(0.0, 0.0);
  for (int i = 0; i < maxIter; i++) {
    z = vec2(z.x*z.x - z.y*z.y + c.x, 2.0*z.x*z.y + c.y);
    if (dot(z, z) > 4.0)
      return clamp((float(i) - log2(log2(dot(z, z))) + 4.0) / float(maxIter), 0.0, 1.0);
  }
  return 1.0;
}

float _fractal_julia(vec2 z, vec2 c, int maxIter) {
  for (int i = 0; i < maxIter; i++) {
    z = vec2(z.x*z.x - z.y*z.y + c.x, 2.0*z.x*z.y + c.y);
    if (dot(z, z) > 4.0)
      return clamp((float(i) - log2(log2(dot(z, z))) + 4.0) / float(maxIter), 0.0, 1.0);
  }
  return 1.0;
}
`,vc=`
fn _fractal_mandelbrot(c: vec2f, maxIter: i32) -> f32 {
  var z = vec2f(0.0, 0.0);
  for (var i: i32 = 0; i < maxIter; i++) {
    z = vec2f(z.x*z.x - z.y*z.y + c.x, 2.0*z.x*z.y + c.y);
    if (dot(z, z) > 4.0) {
      return clamp((f32(i) - log2(log2(dot(z, z))) + 4.0) / f32(maxIter), 0.0, 1.0);
    }
  }
  return 1.0;
}

fn _fractal_julia(z_in: vec2f, c: vec2f, maxIter: i32) -> f32 {
  var z = z_in;
  for (var i: i32 = 0; i < maxIter; i++) {
    z = vec2f(z.x*z.x - z.y*z.y + c.x, 2.0*z.x*z.y + c.y);
    if (dot(z, z) > 4.0) {
      return clamp((f32(i) - log2(log2(dot(z, z))) + 4.0) / f32(maxIter), 0.0, 1.0);
    }
  }
  return 1.0;
}
`,bc=`
float _gpu_gcd(float a, float b) {
  a = abs(a); b = abs(b);
  if (a == 0.0) return b;
  if (b == 0.0) return a;
  if (floor(a) == a && floor(b) == b && a < 16777216.0 && b < 16777216.0) {
    for (int i = 0; i < 64; i++) {
      if (b == 0.0) break;
      float t = mod(a, b);
      a = b;
      b = t;
    }
    return a;
  }
  float mn = min(a, b);
  float tol = 1e-6 * max(a, b);
  for (int i = 0; i < 64; i++) {
    if (b <= tol) break;
    float t = mod(a, b);
    a = b;
    b = t;
  }
  return a > mn ? mn : a;
}

float _gpu_lcm(float a, float b) {
  if (a == 0.0 || b == 0.0) return 0.0;
  return abs(a) / _gpu_gcd(a, b) * abs(b);
}
`,$c=`
fn _gpu_gcd(a_in: f32, b_in: f32) -> f32 {
  var a = abs(a_in); var b = abs(b_in);
  if (a == 0.0) { return b; }
  if (b == 0.0) { return a; }
  if (floor(a) == a && floor(b) == b && a < 16777216.0 && b < 16777216.0) {
    for (var i: i32 = 0; i < 64; i++) {
      if (b == 0.0) { break; }
      let t = a % b;
      a = b;
      b = t;
    }
    return a;
  }
  let mn = min(a, b);
  let tol = 1e-6 * max(a, b);
  for (var i: i32 = 0; i < 64; i++) {
    if (b <= tol) { break; }
    let t = a % b;
    a = b;
    b = t;
  }
  if (a > mn) { return mn; }
  return a;
}

fn _gpu_lcm(a: f32, b: f32) -> f32 {
  if (a == 0.0 || b == 0.0) { return 0.0; }
  return abs(a) / _gpu_gcd(a, b) * abs(b);
}
`,wc=`
uvec3 _gpu_pcg3d(uvec3 v) {
  v = v * 1664525u + 1013904223u;
  v.x += v.y*v.z; v.y += v.z*v.x; v.z += v.x*v.y;
  v ^= v >> 16u;
  v.x += v.y*v.z; v.y += v.z*v.x; v.z += v.x*v.y;
  return v;
}
float _gpu_rnd_draw(uvec2 seed, inout uint n) {
  uvec3 w = _gpu_pcg3d(uvec3(seed.x, seed.y, n));
  n = n + 1u;
  return float(w.x >> 8u) * (1.0 / 16777216.0);
}
`,xc=`
fn _gpu_pcg3d(v_in: vec3<u32>) -> vec3<u32> {
  var v = v_in * 1664525u + 1013904223u;
  v.x += v.y*v.z; v.y += v.z*v.x; v.z += v.x*v.y;
  v = v ^ (v >> vec3<u32>(16u));
  v.x += v.y*v.z; v.y += v.z*v.x; v.z += v.x*v.y;
  return v;
}
fn _gpu_rnd_draw(seed: vec2<u32>, n: ptr<private, u32>) -> f32 {
  let w = _gpu_pcg3d(vec3<u32>(seed.x, seed.y, *n));
  *n = *n + 1u;
  return f32(w.x >> 8u) * (1.0 / 16777216.0);
}
`,yc=`
float _gpu_median_2(float a, float b) {
  return (a + b) * 0.5;
}
float _gpu_median_3(float a, float b, float c) {
  return max(min(a, b), min(max(a, b), c));
}
float _gpu_median_4(float a, float b, float c, float d) {
  float lo = max(min(a, b), min(c, d));
  float hi = min(max(a, b), max(c, d));
  return (lo + hi) * 0.5;
}
float _gpu_median_5(float a, float b, float c, float d, float e) {
  float t; float v0=a,v1=b,v2=c,v3=d,v4=e;
  t=min(v0,v1); v1=max(v0,v1); v0=t;
  t=min(v3,v4); v4=max(v3,v4); v3=t;
  t=min(v2,v4); v4=max(v2,v4); v2=t;
  t=min(v2,v3); v3=max(v2,v3); v2=t;
  t=min(v0,v3); v3=max(v0,v3); v0=t;
  t=min(v0,v2); v2=max(v0,v2); v0=t;
  t=min(v1,v4); v4=max(v1,v4); v1=t;
  t=min(v1,v3); v3=max(v1,v3); v1=t;
  t=min(v1,v2); v2=max(v1,v2); v1=t;
  return v2;
}
float _gpu_median_6(float a, float b, float c, float d, float e, float f) {
  float t; float v0=a,v1=b,v2=c,v3=d,v4=e,v5=f;
  t=min(v0,v1); v1=max(v0,v1); v0=t;
  t=min(v2,v3); v3=max(v2,v3); v2=t;
  t=min(v4,v5); v5=max(v4,v5); v4=t;
  t=min(v0,v2); v2=max(v0,v2); v0=t;
  t=min(v1,v3); v3=max(v1,v3); v1=t;
  t=min(v0,v4); v4=max(v0,v4); v0=t;
  t=min(v1,v5); v5=max(v1,v5); v1=t;
  t=min(v2,v4); v4=max(v2,v4); v2=t;
  t=min(v1,v2); v2=max(v1,v2); v1=t;
  t=min(v3,v5); v5=max(v3,v5); v3=t;
  t=min(v3,v4); v4=max(v3,v4); v3=t;
  return (v2 + v3) * 0.5;
}
float _gpu_median_7(float a, float b, float c, float d, float e, float f, float g) {
  float t; float v0=a,v1=b,v2=c,v3=d,v4=e,v5=f,v6=g;
  t=min(v0,v1); v1=max(v0,v1); v0=t;
  t=min(v2,v3); v3=max(v2,v3); v2=t;
  t=min(v4,v5); v5=max(v4,v5); v4=t;
  t=min(v0,v2); v2=max(v0,v2); v0=t;
  t=min(v1,v3); v3=max(v1,v3); v1=t;
  t=min(v4,v6); v6=max(v4,v6); v4=t;
  t=min(v0,v4); v4=max(v0,v4); v0=t;
  t=min(v1,v5); v5=max(v1,v5); v1=t;
  t=min(v2,v6); v6=max(v2,v6); v2=t;
  t=min(v1,v2); v2=max(v1,v2); v1=t;
  t=min(v3,v5); v5=max(v3,v5); v3=t;
  t=min(v2,v4); v4=max(v2,v4); v2=t;
  t=min(v3,v4); v4=max(v3,v4); v3=t;
  return v3;
}
float _gpu_median_8(float a, float b, float c, float d, float e, float f, float g, float h) {
  float t; float v0=a,v1=b,v2=c,v3=d,v4=e,v5=f,v6=g,v7=h;
  t=min(v0,v1); v1=max(v0,v1); v0=t;
  t=min(v2,v3); v3=max(v2,v3); v2=t;
  t=min(v4,v5); v5=max(v4,v5); v4=t;
  t=min(v6,v7); v7=max(v6,v7); v6=t;
  t=min(v0,v2); v2=max(v0,v2); v0=t;
  t=min(v1,v3); v3=max(v1,v3); v1=t;
  t=min(v4,v6); v6=max(v4,v6); v4=t;
  t=min(v5,v7); v7=max(v5,v7); v5=t;
  t=min(v0,v4); v4=max(v0,v4); v0=t;
  t=min(v1,v5); v5=max(v1,v5); v1=t;
  t=min(v2,v6); v6=max(v2,v6); v2=t;
  t=min(v3,v7); v7=max(v3,v7); v3=t;
  t=min(v1,v2); v2=max(v1,v2); v1=t;
  t=min(v3,v4); v4=max(v3,v4); v3=t;
  t=min(v5,v6); v6=max(v5,v6); v5=t;
  t=min(v3,v5); v5=max(v3,v5); v3=t;
  t=min(v2,v4); v4=max(v2,v4); v2=t;
  t=min(v3,v4); v4=max(v3,v4); v3=t;
  return (v3 + v4) * 0.5;
}
`,zc=`
fn _gpu_median_2(a: f32, b: f32) -> f32 {
  return (a + b) * 0.5;
}
fn _gpu_median_3(a: f32, b: f32, c: f32) -> f32 {
  return max(min(a, b), min(max(a, b), c));
}
fn _gpu_median_4(a: f32, b: f32, c: f32, d: f32) -> f32 {
  let lo = max(min(a, b), min(c, d));
  let hi = min(max(a, b), max(c, d));
  return (lo + hi) * 0.5;
}
fn _gpu_median_5(a: f32, b: f32, c: f32, d: f32, e: f32) -> f32 {
  var v0=a; var v1=b; var v2=c; var v3=d; var v4=e; var t: f32;
  t=min(v0,v1); v1=max(v0,v1); v0=t;
  t=min(v3,v4); v4=max(v3,v4); v3=t;
  t=min(v2,v4); v4=max(v2,v4); v2=t;
  t=min(v2,v3); v3=max(v2,v3); v2=t;
  t=min(v0,v3); v3=max(v0,v3); v0=t;
  t=min(v0,v2); v2=max(v0,v2); v0=t;
  t=min(v1,v4); v4=max(v1,v4); v1=t;
  t=min(v1,v3); v3=max(v1,v3); v1=t;
  t=min(v1,v2); v2=max(v1,v2); v1=t;
  return v2;
}
fn _gpu_median_6(a: f32, b: f32, c: f32, d: f32, e: f32, f: f32) -> f32 {
  var v0=a; var v1=b; var v2=c; var v3=d; var v4=e; var v5=f; var t: f32;
  t=min(v0,v1); v1=max(v0,v1); v0=t;
  t=min(v2,v3); v3=max(v2,v3); v2=t;
  t=min(v4,v5); v5=max(v4,v5); v4=t;
  t=min(v0,v2); v2=max(v0,v2); v0=t;
  t=min(v1,v3); v3=max(v1,v3); v1=t;
  t=min(v0,v4); v4=max(v0,v4); v0=t;
  t=min(v1,v5); v5=max(v1,v5); v1=t;
  t=min(v2,v4); v4=max(v2,v4); v2=t;
  t=min(v1,v2); v2=max(v1,v2); v1=t;
  t=min(v3,v5); v5=max(v3,v5); v3=t;
  t=min(v3,v4); v4=max(v3,v4); v3=t;
  return (v2 + v3) * 0.5;
}
fn _gpu_median_7(a: f32, b: f32, c: f32, d: f32, e: f32, f: f32, g: f32) -> f32 {
  var v0=a; var v1=b; var v2=c; var v3=d; var v4=e; var v5=f; var v6=g; var t: f32;
  t=min(v0,v1); v1=max(v0,v1); v0=t;
  t=min(v2,v3); v3=max(v2,v3); v2=t;
  t=min(v4,v5); v5=max(v4,v5); v4=t;
  t=min(v0,v2); v2=max(v0,v2); v0=t;
  t=min(v1,v3); v3=max(v1,v3); v1=t;
  t=min(v4,v6); v6=max(v4,v6); v4=t;
  t=min(v0,v4); v4=max(v0,v4); v0=t;
  t=min(v1,v5); v5=max(v1,v5); v1=t;
  t=min(v2,v6); v6=max(v2,v6); v2=t;
  t=min(v1,v2); v2=max(v1,v2); v1=t;
  t=min(v3,v5); v5=max(v3,v5); v3=t;
  t=min(v2,v4); v4=max(v2,v4); v2=t;
  t=min(v3,v4); v4=max(v3,v4); v3=t;
  return v3;
}
fn _gpu_median_8(a: f32, b: f32, c: f32, d: f32, e: f32, f: f32, g: f32, h: f32) -> f32 {
  var v0=a; var v1=b; var v2=c; var v3=d; var v4=e; var v5=f; var v6=g; var v7=h; var t: f32;
  t=min(v0,v1); v1=max(v0,v1); v0=t;
  t=min(v2,v3); v3=max(v2,v3); v2=t;
  t=min(v4,v5); v5=max(v4,v5); v4=t;
  t=min(v6,v7); v7=max(v6,v7); v6=t;
  t=min(v0,v2); v2=max(v0,v2); v0=t;
  t=min(v1,v3); v3=max(v1,v3); v1=t;
  t=min(v4,v6); v6=max(v4,v6); v4=t;
  t=min(v5,v7); v7=max(v5,v7); v5=t;
  t=min(v0,v4); v4=max(v0,v4); v0=t;
  t=min(v1,v5); v5=max(v1,v5); v1=t;
  t=min(v2,v6); v6=max(v2,v6); v2=t;
  t=min(v3,v7); v7=max(v3,v7); v3=t;
  t=min(v1,v2); v2=max(v1,v2); v1=t;
  t=min(v3,v4); v4=max(v3,v4); v3=t;
  t=min(v5,v6); v6=max(v5,v6); v5=t;
  t=min(v3,v5); v5=max(v3,v5); v3=t;
  t=min(v2,v4); v4=max(v2,v4); v2=t;
  t=min(v3,v4); v4=max(v3,v4); v3=t;
  return (v3 + v4) * 0.5;
}
`,kc=`
float _gpu_srgb_to_linear(float c) {
  if (c != c) return c;
  float a = abs(c);
  if (a <= 0.04045) return c / 12.92;
  return sign(c) * pow((a + 0.055) / 1.055, 2.4);
}

float _gpu_linear_to_srgb(float c) {
  if (c != c) return c;
  float a = abs(c);
  if (a <= 0.0031308) return 12.92 * c;
  return sign(c) * (1.055 * pow(a, 1.0 / 2.4) - 0.055);
}

vec3 _gpu_srgb_to_oklab(vec3 rgb) {
  float r = _gpu_srgb_to_linear(rgb.x);
  float g = _gpu_srgb_to_linear(rgb.y);
  float b = _gpu_srgb_to_linear(rgb.z);
  float lc = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b;
  float mc = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b;
  float sc = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b;
  if (lc != lc || mc != mc || sc != sc) return vec3(lc + mc + sc);
  float l_ = sign(lc) * pow(abs(lc), 1.0 / 3.0);
  float m_ = sign(mc) * pow(abs(mc), 1.0 / 3.0);
  float s_ = sign(sc) * pow(abs(sc), 1.0 / 3.0);
  return vec3(
    0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_,
    1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_,
    0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_
  );
}

vec3 _gpu_oklab_to_srgb(vec3 lab) {
  float l_ = lab.x + 0.3963377774 * lab.y + 0.2158037573 * lab.z;
  float m_ = lab.x - 0.1055613458 * lab.y - 0.0638541728 * lab.z;
  float s_ = lab.x - 0.0894841775 * lab.y - 1.291485548 * lab.z;
  float l = l_ * l_ * l_;
  float m = m_ * m_ * m_;
  float s = s_ * s_ * s_;
  float r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  float g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  float b = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;
  return vec3(_gpu_linear_to_srgb(r), _gpu_linear_to_srgb(g), _gpu_linear_to_srgb(b));
}

vec3 _gpu_oklab_to_oklch(vec3 lab) {
  float C = length(lab.yz);
  float H = atan(lab.z, lab.y) * (180.0 / 3.14159265359);
  if (H < 0.0) H += 360.0;
  return vec3(lab.x, C, H);
}

vec3 _gpu_oklch_to_oklab(vec3 lch) {
  float h_rad = lch.z * (3.14159265359 / 180.0);
  return vec3(lch.x, lch.y * cos(h_rad), lch.y * sin(h_rad));
}

vec3 _gpu_srgb_to_oklch(vec3 rgb) {
  return _gpu_oklab_to_oklch(_gpu_srgb_to_oklab(rgb));
}

vec3 _gpu_oklch_to_srgb(vec3 lch) {
  return _gpu_oklab_to_srgb(_gpu_oklch_to_oklab(lch));
}

bool _gpu_in_srgb_gamut(vec3 rgb) {
  return all(greaterThanEqual(rgb, vec3(-1e-6))) && all(lessThanEqual(rgb, vec3(1.000001)));
}

vec3 _gpu_srgb_to_p3(vec3 rgb) {
  float r = _gpu_srgb_to_linear(rgb.x);
  float g = _gpu_srgb_to_linear(rgb.y);
  float b = _gpu_srgb_to_linear(rgb.z);
  return vec3(
    _gpu_linear_to_srgb(0.8224619687 * r + 0.1775380313 * g),
    _gpu_linear_to_srgb(0.0331941989 * r + 0.9668058011 * g),
    _gpu_linear_to_srgb(0.0170826307 * r + 0.0723974407 * g + 0.9105199286 * b)
  );
}

vec3 _gpu_p3_to_srgb(vec3 p3) {
  float r = _gpu_srgb_to_linear(p3.x);
  float g = _gpu_srgb_to_linear(p3.y);
  float b = _gpu_srgb_to_linear(p3.z);
  return vec3(
    _gpu_linear_to_srgb(1.2249401763 * r - 0.2249401763 * g),
    _gpu_linear_to_srgb(-0.0420569547 * r + 1.0420569547 * g),
    _gpu_linear_to_srgb(-0.0196375546 * r - 0.0786360456 * g + 1.0982736 * b)
  );
}

vec3 _gpu_oklch_to_gamut(vec3 lch, bool p3) {
  vec3 rgb = _gpu_oklch_to_srgb(lch);
  if (p3) return _gpu_srgb_to_p3(rgb);
  return rgb;
}

float _gpu_gamut_delta_e(vec3 c, vec3 lch, bool p3) {
  vec3 a = _gpu_srgb_to_oklab(p3 ? _gpu_p3_to_srgb(c) : c);
  vec3 b = _gpu_oklch_to_oklab(lch);
  float dL = a.x - b.x;
  float da = a.y - b.y;
  float db = a.z - b.z;
  return sqrt(dL * dL + da * da + db * db);
}

vec3 _gpu_gamut_map_oklch_in(vec3 lch, bool p3) {
  float L = lch.x;
  float C = lch.y;
  float H = lch.z;
  if (L != L || C != C || H != H) return vec3(L + C + H);
  if (!(abs(L) <= 3.4028234663852886e38 && abs(C) <= 3.4028234663852886e38 && abs(H) <= 3.4028234663852886e38))
    return vec3(intBitsToFloat(0x7FC00000));
  if (L >= 1.0) return vec3(1.0);
  if (L <= 0.0) return vec3(0.0);
  if (C < 0.0) {
    C = -C;
    H = H + 180.0;
  }
  vec3 origin = _gpu_oklch_to_gamut(vec3(L, C, H), p3);
  vec3 clipped = clamp(origin, 0.0, 1.0);
  if (_gpu_in_srgb_gamut(origin)) return clipped;
  if (_gpu_gamut_delta_e(clipped, vec3(L, C, H), p3) < 0.02) return clipped;
  float lo = 0.0;
  float hi = C;
  bool loInGamut = true;
  for (int i = 0; i < 24; i++) {
    if (hi - lo <= 0.0001) break;
    float chroma = (lo + hi) / 2.0;
    vec3 current = _gpu_oklch_to_gamut(vec3(L, chroma, H), p3);
    if (loInGamut && _gpu_in_srgb_gamut(current)) {
      lo = chroma;
    } else {
      clipped = clamp(current, 0.0, 1.0);
      float e = _gpu_gamut_delta_e(clipped, vec3(L, chroma, H), p3);
      if (e < 0.02) {
        if (0.02 - e < 0.0001) return clipped;
        loInGamut = false;
        lo = chroma;
      } else {
        hi = chroma;
      }
    }
  }
  return clipped;
}

vec3 _gpu_gamut_map_oklch(vec3 lch) {
  return _gpu_gamut_map_oklch_in(lch, false);
}

vec3 _gpu_gamut_map_oklch_p3(vec3 lch) {
  return _gpu_p3_to_srgb(_gpu_gamut_map_oklch_in(lch, true));
}

vec3 _gpu_gamut_map_srgb(vec3 rgb) {
  if (rgb.x != rgb.x || rgb.y != rgb.y || rgb.z != rgb.z)
    return vec3(rgb.x + rgb.y + rgb.z);
  if (_gpu_in_srgb_gamut(rgb)) return clamp(rgb, 0.0, 1.0);
  if (!(abs(rgb.x) <= 3.4028234663852886e38 && abs(rgb.y) <= 3.4028234663852886e38 && abs(rgb.z) <= 3.4028234663852886e38))
    return clamp(rgb, 0.0, 1.0);
  return _gpu_gamut_map_oklch(_gpu_srgb_to_oklch(rgb));
}

vec3 _gpu_hsl_to_rgb(vec3 hsl) {
  float h = mod(hsl.x, 360.0);
  if (h != h || hsl.y != hsl.y || hsl.z != hsl.z) return vec3(h + hsl.y + hsl.z);
  float s = clamp(hsl.y, 0.0, 1.0);
  float l = clamp(hsl.z, 0.0, 1.0);
  float c = (1.0 - abs(2.0 * l - 1.0)) * s;
  float h6 = h / 60.0;
  float x = c * (1.0 - abs(mod(h6, 2.0) - 1.0));
  float r = 0.0;
  float g = 0.0;
  float b = 0.0;
  if (h6 < 1.0)      { r = c; g = x; b = 0.0; }
  else if (h6 < 2.0) { r = x; g = c; b = 0.0; }
  else if (h6 < 3.0) { r = 0.0; g = c; b = x; }
  else if (h6 < 4.0) { r = 0.0; g = x; b = c; }
  else if (h6 < 5.0) { r = x; g = 0.0; b = c; }
  else               { r = c; g = 0.0; b = x; }
  float m = l - c / 2.0;
  return vec3(r + m, g + m, b + m);
}

vec3 _gpu_rgb_to_hsl(vec3 rgb_in) {
  if (rgb_in.x != rgb_in.x || rgb_in.y != rgb_in.y || rgb_in.z != rgb_in.z)
    return vec3(rgb_in.x + rgb_in.y + rgb_in.z);
  vec3 rgb = _gpu_gamut_map_srgb(rgb_in);
  float maxc = max(max(rgb.x, rgb.y), rgb.z);
  float minc = min(min(rgb.x, rgb.y), rgb.z);
  float l = (maxc + minc) / 2.0;
  float d = maxc - minc;
  if (d < 1e-6) return vec3(0.0, 0.0, l);
  float s = d / (1.0 - abs(2.0 * l - 1.0));
  float h;
  if (maxc == rgb.x)      h = mod((rgb.y - rgb.z) / d, 6.0);
  else if (maxc == rgb.y) h = (rgb.z - rgb.x) / d + 2.0;
  else                    h = (rgb.x - rgb.y) / d + 4.0;
  h *= 60.0;
  if (h < 0.0) h += 360.0;
  return vec3(h, s, l);
}

vec3 _gpu_hsv_to_rgb(vec3 hsv) {
  float h = mod(hsv.x, 360.0);
  if (h != h || hsv.y != hsv.y || hsv.z != hsv.z) return vec3(h + hsv.y + hsv.z);
  float s = clamp(hsv.y, 0.0, 1.0);
  float v = clamp(hsv.z, 0.0, 1.0);
  float c = v * s;
  float h6 = h / 60.0;
  float x = c * (1.0 - abs(mod(h6, 2.0) - 1.0));
  float r = 0.0;
  float g = 0.0;
  float b = 0.0;
  if (h6 < 1.0)      { r = c; g = x; b = 0.0; }
  else if (h6 < 2.0) { r = x; g = c; b = 0.0; }
  else if (h6 < 3.0) { r = 0.0; g = c; b = x; }
  else if (h6 < 4.0) { r = 0.0; g = x; b = c; }
  else if (h6 < 5.0) { r = x; g = 0.0; b = c; }
  else               { r = c; g = 0.0; b = x; }
  float m = v - c;
  return vec3(r + m, g + m, b + m);
}

vec3 _gpu_rgb_to_hsv(vec3 rgb_in) {
  if (rgb_in.x != rgb_in.x || rgb_in.y != rgb_in.y || rgb_in.z != rgb_in.z)
    return vec3(rgb_in.x + rgb_in.y + rgb_in.z);
  vec3 rgb = _gpu_gamut_map_srgb(rgb_in);
  float maxc = max(max(rgb.x, rgb.y), rgb.z);
  float minc = min(min(rgb.x, rgb.y), rgb.z);
  float v = maxc;
  float d = maxc - minc;
  if (d < 1e-6) return vec3(0.0, 0.0, v);
  float s = (maxc < 1e-6) ? 0.0 : d / maxc;
  float h;
  if (maxc == rgb.x)      h = mod((rgb.y - rgb.z) / d, 6.0);
  else if (maxc == rgb.y) h = (rgb.z - rgb.x) / d + 2.0;
  else                    h = (rgb.x - rgb.y) / d + 4.0;
  h *= 60.0;
  if (h < 0.0) h += 360.0;
  return vec3(h, s, v);
}

vec3 _gpu_color_mix(vec3 lch1, vec3 lch2, float t) {
  float L = mix(lch1.x, lch2.x, t);
  float C = mix(lch1.y, lch2.y, t);
  bool a1 = lch1.y < 1e-6;
  bool a2 = lch2.y < 1e-6;
  float H;
  if (a1 && a2) {
    H = lch1.z;
  } else if (a1) {
    H = lch2.z;
  } else if (a2) {
    H = lch1.z;
  } else {
    float dh = lch2.z - lch1.z;
    if (dh > 180.0) dh -= 360.0;
    if (dh < -180.0) dh += 360.0;
    H = lch1.z + dh * t;
    if (H < 0.0) H += 360.0;
    if (H >= 360.0) H -= 360.0;
  }
  return vec3(L, C, H);
}

float _gpu_apca_luma(vec3 srgb) {
  if (srgb.x != srgb.x || srgb.y != srgb.y || srgb.z != srgb.z)
    return srgb.x + srgb.y + srgb.z;
  float Y = 0.2126729 * sign(srgb.x) * pow(abs(srgb.x), 2.4)
          + 0.7151522 * sign(srgb.y) * pow(abs(srgb.y), 2.4)
          + 0.0721750 * sign(srgb.z) * pow(abs(srgb.z), 2.4);
  return Y >= 0.022 ? Y : Y + pow(0.022 - Y, 1.414);
}

float _gpu_apca(vec3 lch_bg, vec3 lch_fg) {
  float Ybg = _gpu_apca_luma(_gpu_oklch_to_srgb(lch_bg));
  float Yfg = _gpu_apca_luma(_gpu_oklch_to_srgb(lch_fg));
  if (Ybg != Ybg || Yfg != Yfg) return Ybg + Yfg;
  float C = 0.0;
  if (abs(Ybg - Yfg) >= 0.0005) {
    if (Ybg > Yfg) C = (pow(Ybg, 0.56) - pow(Yfg, 0.57)) * 1.14;
    else           C = (pow(Ybg, 0.65) - pow(Yfg, 0.62)) * 1.14;
  }
  if (abs(C) < 0.1) return 0.0;
  return C > 0.0 ? C - 0.027 : C + 0.027;
}
`,Cc=`
fn _gpu_srgb_to_linear(c: f32) -> f32 {
  if (c != c) { return c; }
  let a = abs(c);
  if (a <= 0.04045) { return c / 12.92; }
  return sign(c) * pow((a + 0.055) / 1.055, 2.4);
}

fn _gpu_linear_to_srgb(c: f32) -> f32 {
  if (c != c) { return c; }
  let a = abs(c);
  if (a <= 0.0031308) { return 12.92 * c; }
  return sign(c) * (1.055 * pow(a, 1.0 / 2.4) - 0.055);
}

fn _gpu_srgb_to_oklab(rgb: vec3f) -> vec3f {
  let r = _gpu_srgb_to_linear(rgb.x);
  let g = _gpu_srgb_to_linear(rgb.y);
  let b = _gpu_srgb_to_linear(rgb.z);
  let lc = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b;
  let mc = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b;
  let sc = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b;
  if (lc != lc || mc != mc || sc != sc) { return vec3f(lc + mc + sc); }
  let l_ = sign(lc) * pow(abs(lc), 1.0 / 3.0);
  let m_ = sign(mc) * pow(abs(mc), 1.0 / 3.0);
  let s_ = sign(sc) * pow(abs(sc), 1.0 / 3.0);
  return vec3f(
    0.2104542553 * l_ + 0.793617785 * m_ - 0.0040720468 * s_,
    1.9779984951 * l_ - 2.428592205 * m_ + 0.4505937099 * s_,
    0.0259040371 * l_ + 0.7827717662 * m_ - 0.808675766 * s_
  );
}

fn _gpu_oklab_to_srgb(lab: vec3f) -> vec3f {
  let l_ = lab.x + 0.3963377774 * lab.y + 0.2158037573 * lab.z;
  let m_ = lab.x - 0.1055613458 * lab.y - 0.0638541728 * lab.z;
  let s_ = lab.x - 0.0894841775 * lab.y - 1.291485548 * lab.z;
  let l = l_ * l_ * l_;
  let m = m_ * m_ * m_;
  let s = s_ * s_ * s_;
  let r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s;
  let g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s;
  let b = -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s;
  return vec3f(_gpu_linear_to_srgb(r), _gpu_linear_to_srgb(g), _gpu_linear_to_srgb(b));
}

fn _gpu_oklab_to_oklch(lab: vec3f) -> vec3f {
  let C = length(lab.yz);
  var H = atan2(lab.z, lab.y) * (180.0 / 3.14159265359);
  if (H < 0.0) { H = H + 360.0; }
  return vec3f(lab.x, C, H);
}

fn _gpu_oklch_to_oklab(lch: vec3f) -> vec3f {
  let h_rad = lch.z * (3.14159265359 / 180.0);
  return vec3f(lch.x, lch.y * cos(h_rad), lch.y * sin(h_rad));
}

fn _gpu_srgb_to_oklch(rgb: vec3f) -> vec3f {
  return _gpu_oklab_to_oklch(_gpu_srgb_to_oklab(rgb));
}

fn _gpu_oklch_to_srgb(lch: vec3f) -> vec3f {
  return _gpu_oklab_to_srgb(_gpu_oklch_to_oklab(lch));
}

fn _gpu_in_srgb_gamut(rgb: vec3f) -> bool {
  return all(rgb >= vec3f(-1e-6)) && all(rgb <= vec3f(1.000001));
}

fn _gpu_srgb_to_p3(rgb: vec3f) -> vec3f {
  let r = _gpu_srgb_to_linear(rgb.x);
  let g = _gpu_srgb_to_linear(rgb.y);
  let b = _gpu_srgb_to_linear(rgb.z);
  return vec3f(
    _gpu_linear_to_srgb(0.8224619687 * r + 0.1775380313 * g),
    _gpu_linear_to_srgb(0.0331941989 * r + 0.9668058011 * g),
    _gpu_linear_to_srgb(0.0170826307 * r + 0.0723974407 * g + 0.9105199286 * b)
  );
}

fn _gpu_p3_to_srgb(p3: vec3f) -> vec3f {
  let r = _gpu_srgb_to_linear(p3.x);
  let g = _gpu_srgb_to_linear(p3.y);
  let b = _gpu_srgb_to_linear(p3.z);
  return vec3f(
    _gpu_linear_to_srgb(1.2249401763 * r - 0.2249401763 * g),
    _gpu_linear_to_srgb(-0.0420569547 * r + 1.0420569547 * g),
    _gpu_linear_to_srgb(-0.0196375546 * r - 0.0786360456 * g + 1.0982736 * b)
  );
}

fn _gpu_oklch_to_gamut(lch: vec3f, p3: bool) -> vec3f {
  let rgb = _gpu_oklch_to_srgb(lch);
  if (p3) { return _gpu_srgb_to_p3(rgb); }
  return rgb;
}

fn _gpu_gamut_delta_e(c: vec3f, lch: vec3f, p3: bool) -> f32 {
  let a = _gpu_srgb_to_oklab(select(c, _gpu_p3_to_srgb(c), p3));
  let b = _gpu_oklch_to_oklab(lch);
  let dL = a.x - b.x;
  let da = a.y - b.y;
  let db = a.z - b.z;
  return sqrt(dL * dL + da * da + db * db);
}

fn _gpu_gamut_map_oklch_in(lch: vec3f, p3: bool) -> vec3f {
  let L = lch.x;
  var C = lch.y;
  var H = lch.z;
  if (L != L || C != C || H != H) { return vec3f(L + C + H); }
  if (!(abs(L) <= 3.4028234663852886e38 && abs(C) <= 3.4028234663852886e38 && abs(H) <= 3.4028234663852886e38)) {
    return vec3f(_gpu_nan());
  }
  if (L >= 1.0) { return vec3f(1.0); }
  if (L <= 0.0) { return vec3f(0.0); }
  if (C < 0.0) {
    C = -C;
    H = H + 180.0;
  }
  let origin = _gpu_oklch_to_gamut(vec3f(L, C, H), p3);
  var clipped = clamp(origin, vec3f(0.0), vec3f(1.0));
  if (_gpu_in_srgb_gamut(origin)) { return clipped; }
  if (_gpu_gamut_delta_e(clipped, vec3f(L, C, H), p3) < 0.02) { return clipped; }
  var lo: f32 = 0.0;
  var hi: f32 = C;
  var loInGamut = true;
  for (var i: i32 = 0; i < 24; i = i + 1) {
    if (hi - lo <= 0.0001) { break; }
    let chroma = (lo + hi) / 2.0;
    let current = _gpu_oklch_to_gamut(vec3f(L, chroma, H), p3);
    if (loInGamut && _gpu_in_srgb_gamut(current)) {
      lo = chroma;
    } else {
      clipped = clamp(current, vec3f(0.0), vec3f(1.0));
      let e = _gpu_gamut_delta_e(clipped, vec3f(L, chroma, H), p3);
      if (e < 0.02) {
        if (0.02 - e < 0.0001) { return clipped; }
        loInGamut = false;
        lo = chroma;
      } else {
        hi = chroma;
      }
    }
  }
  return clipped;
}

fn _gpu_gamut_map_oklch(lch: vec3f) -> vec3f {
  return _gpu_gamut_map_oklch_in(lch, false);
}

fn _gpu_gamut_map_oklch_p3(lch: vec3f) -> vec3f {
  return _gpu_p3_to_srgb(_gpu_gamut_map_oklch_in(lch, true));
}

fn _gpu_gamut_map_srgb(rgb: vec3f) -> vec3f {
  if (rgb.x != rgb.x || rgb.y != rgb.y || rgb.z != rgb.z) {
    return vec3f(rgb.x + rgb.y + rgb.z);
  }
  if (_gpu_in_srgb_gamut(rgb)) { return clamp(rgb, vec3f(0.0), vec3f(1.0)); }
  if (!(abs(rgb.x) <= 3.4028234663852886e38 && abs(rgb.y) <= 3.4028234663852886e38 && abs(rgb.z) <= 3.4028234663852886e38)) {
    return clamp(rgb, vec3f(0.0), vec3f(1.0));
  }
  return _gpu_gamut_map_oklch(_gpu_srgb_to_oklch(rgb));
}

fn _gpu_hsl_to_rgb(hsl: vec3f) -> vec3f {
  let h = hsl.x - 360.0 * floor(hsl.x / 360.0);
  if (h != h || hsl.y != hsl.y || hsl.z != hsl.z) { return vec3f(h + hsl.y + hsl.z); }
  let s = clamp(hsl.y, 0.0, 1.0);
  let l = clamp(hsl.z, 0.0, 1.0);
  let c = (1.0 - abs(2.0 * l - 1.0)) * s;
  let h6 = h / 60.0;
  let x = c * (1.0 - abs((h6 - 2.0 * floor(h6 / 2.0)) - 1.0));
  var r: f32 = 0.0;
  var g: f32 = 0.0;
  var b: f32 = 0.0;
  if (h6 < 1.0)      { r = c; g = x; b = 0.0; }
  else if (h6 < 2.0) { r = x; g = c; b = 0.0; }
  else if (h6 < 3.0) { r = 0.0; g = c; b = x; }
  else if (h6 < 4.0) { r = 0.0; g = x; b = c; }
  else if (h6 < 5.0) { r = x; g = 0.0; b = c; }
  else               { r = c; g = 0.0; b = x; }
  let m = l - c / 2.0;
  return vec3f(r + m, g + m, b + m);
}

fn _gpu_rgb_to_hsl(rgb_in: vec3f) -> vec3f {
  if (rgb_in.x != rgb_in.x || rgb_in.y != rgb_in.y || rgb_in.z != rgb_in.z) {
    return vec3f(rgb_in.x + rgb_in.y + rgb_in.z);
  }
  let rgb = _gpu_gamut_map_srgb(rgb_in);
  let maxc = max(max(rgb.x, rgb.y), rgb.z);
  let minc = min(min(rgb.x, rgb.y), rgb.z);
  let l = (maxc + minc) / 2.0;
  let d = maxc - minc;
  if (d < 1e-6) { return vec3f(0.0, 0.0, l); }
  let s = d / (1.0 - abs(2.0 * l - 1.0));
  var h: f32;
  if (maxc == rgb.x) {
    let v = (rgb.y - rgb.z) / d;
    h = v - 6.0 * floor(v / 6.0);
  } else if (maxc == rgb.y) {
    h = (rgb.z - rgb.x) / d + 2.0;
  } else {
    h = (rgb.x - rgb.y) / d + 4.0;
  }
  h = h * 60.0;
  if (h < 0.0) { h = h + 360.0; }
  return vec3f(h, s, l);
}

fn _gpu_hsv_to_rgb(hsv: vec3f) -> vec3f {
  let h = hsv.x - 360.0 * floor(hsv.x / 360.0);
  if (h != h || hsv.y != hsv.y || hsv.z != hsv.z) { return vec3f(h + hsv.y + hsv.z); }
  let s = clamp(hsv.y, 0.0, 1.0);
  let v = clamp(hsv.z, 0.0, 1.0);
  let c = v * s;
  let h6 = h / 60.0;
  let x = c * (1.0 - abs((h6 - 2.0 * floor(h6 / 2.0)) - 1.0));
  var r: f32 = 0.0;
  var g: f32 = 0.0;
  var b: f32 = 0.0;
  if (h6 < 1.0)      { r = c; g = x; b = 0.0; }
  else if (h6 < 2.0) { r = x; g = c; b = 0.0; }
  else if (h6 < 3.0) { r = 0.0; g = c; b = x; }
  else if (h6 < 4.0) { r = 0.0; g = x; b = c; }
  else if (h6 < 5.0) { r = x; g = 0.0; b = c; }
  else               { r = c; g = 0.0; b = x; }
  let m = v - c;
  return vec3f(r + m, g + m, b + m);
}

fn _gpu_rgb_to_hsv(rgb_in: vec3f) -> vec3f {
  if (rgb_in.x != rgb_in.x || rgb_in.y != rgb_in.y || rgb_in.z != rgb_in.z) {
    return vec3f(rgb_in.x + rgb_in.y + rgb_in.z);
  }
  let rgb = _gpu_gamut_map_srgb(rgb_in);
  let maxc = max(max(rgb.x, rgb.y), rgb.z);
  let minc = min(min(rgb.x, rgb.y), rgb.z);
  let v = maxc;
  let d = maxc - minc;
  if (d < 1e-6) { return vec3f(0.0, 0.0, v); }
  var s: f32 = 0.0;
  if (maxc >= 1e-6) { s = d / maxc; }
  var h: f32;
  if (maxc == rgb.x) {
    let q = (rgb.y - rgb.z) / d;
    h = q - 6.0 * floor(q / 6.0);
  } else if (maxc == rgb.y) {
    h = (rgb.z - rgb.x) / d + 2.0;
  } else {
    h = (rgb.x - rgb.y) / d + 4.0;
  }
  h = h * 60.0;
  if (h < 0.0) { h = h + 360.0; }
  return vec3f(h, s, v);
}

fn _gpu_color_mix(lch1: vec3f, lch2: vec3f, t: f32) -> vec3f {
  let L = mix(lch1.x, lch2.x, t);
  let C = mix(lch1.y, lch2.y, t);
  let a1 = lch1.y < 1e-6;
  let a2 = lch2.y < 1e-6;
  var H: f32;
  if (a1 && a2) {
    H = lch1.z;
  } else if (a1) {
    H = lch2.z;
  } else if (a2) {
    H = lch1.z;
  } else {
    var dh = lch2.z - lch1.z;
    if (dh > 180.0) { dh = dh - 360.0; }
    if (dh < -180.0) { dh = dh + 360.0; }
    H = lch1.z + dh * t;
    if (H < 0.0) { H = H + 360.0; }
    if (H >= 360.0) { H = H - 360.0; }
  }
  return vec3f(L, C, H);
}

fn _gpu_apca_luma(srgb: vec3f) -> f32 {
  if (srgb.x != srgb.x || srgb.y != srgb.y || srgb.z != srgb.z) {
    return srgb.x + srgb.y + srgb.z;
  }
  let Y = 0.2126729 * sign(srgb.x) * pow(abs(srgb.x), 2.4)
        + 0.7151522 * sign(srgb.y) * pow(abs(srgb.y), 2.4)
        + 0.0721750 * sign(srgb.z) * pow(abs(srgb.z), 2.4);
  return select(Y + pow(0.022 - Y, 1.414), Y, Y >= 0.022);
}

fn _gpu_apca(lch_bg: vec3f, lch_fg: vec3f) -> f32 {
  let Ybg = _gpu_apca_luma(_gpu_oklch_to_srgb(lch_bg));
  let Yfg = _gpu_apca_luma(_gpu_oklch_to_srgb(lch_fg));
  if (Ybg != Ybg || Yfg != Yfg) { return Ybg + Yfg; }
  var C = 0.0;
  if (abs(Ybg - Yfg) >= 0.0005) {
    if (Ybg > Yfg) {
      C = (pow(Ybg, 0.56) - pow(Yfg, 0.57)) * 1.14;
    } else {
      C = (pow(Ybg, 0.65) - pow(Yfg, 0.62)) * 1.14;
    }
  }
  if (abs(C) < 0.1) { return 0.0; }
  return select(C + 0.027, C - 0.027, C > 0.0);
}
`,Sc=`
vec3 _gpu_srgb_roundtrip(vec3 rgb) {
  if (abs(rgb.x) <= 3.4028234663852886e38 && abs(rgb.y) <= 3.4028234663852886e38 && abs(rgb.z) <= 3.4028234663852886e38) return rgb;
  return _gpu_oklch_to_srgb(_gpu_srgb_to_oklch(rgb));
}
`,Ec=`
fn _gpu_srgb_roundtrip(rgb: vec3f) -> vec3f {
  if (abs(rgb.x) <= 3.4028234663852886e38 && abs(rgb.y) <= 3.4028234663852886e38 && abs(rgb.z) <= 3.4028234663852886e38) { return rgb; }
  return _gpu_oklch_to_srgb(_gpu_srgb_to_oklch(rgb));
}
`,Lc=`
vec3 _gpu_finite_color(vec3 c) {
  if (abs(c.x) <= 3.4028234663852886e38 && abs(c.y) <= 3.4028234663852886e38 && abs(c.z) <= 3.4028234663852886e38) return c;
  return vec3(intBitsToFloat(0x7FC00000));
}
`,Pc=`
fn _gpu_finite_color(c: vec3f) -> vec3f {
  if (abs(c.x) <= 3.4028234663852886e38 && abs(c.y) <= 3.4028234663852886e38 && abs(c.z) <= 3.4028234663852886e38) { return c; }
  return vec3f(_gpu_nan());
}
`,Fc=kc+Sc+Lc,Ic=Cc+Ec+Pc;function xe(e,t){return["x","y"].map(r=>t?`if ((bitcast<u32>(${e}.${r}) & 0x7FFFFFFFu) > 0x7F800000u) { return vec2f(${e}.${r}); }`:`if ((floatBitsToUint(${e}.${r}) & 0x7FFFFFFFu) > 0x7F800000u) return vec2(${e}.${r});`).join(`
  `)}var ko={__proto__:null,_gpu_cmul:{deps:[],glsl:`vec2 _gpu_cmul(vec2 a, vec2 b) {
  return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
}`,wgsl:`fn _gpu_cmul(a: vec2f, b: vec2f) -> vec2f {
  return vec2f(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
}`},_gpu_cdiv:{deps:[],glsl:`vec2 _gpu_cdiv(vec2 a, vec2 b) {
  float d = b.x * b.x + b.y * b.y;
  return vec2((a.x * b.x + a.y * b.y) / d, (a.y * b.x - a.x * b.y) / d);
}`,wgsl:`fn _gpu_cdiv(a: vec2f, b: vec2f) -> vec2f {
  let d = b.x * b.x + b.y * b.y;
  return vec2f((a.x * b.x + a.y * b.y) / d, (a.y * b.x - a.x * b.y) / d);
}`},_gpu_cexp:{deps:[],glsl:`vec2 _gpu_cexp(vec2 z) {
  ${xe("z",!1)}
  float e = exp(z.x);
  return vec2(e * cos(z.y), e * sin(z.y));
}`,wgsl:`fn _gpu_cexp(z: vec2f) -> vec2f {
  ${xe("z",!0)}
  let e = exp(z.x);
  return vec2f(e * cos(z.y), e * sin(z.y));
}`},_gpu_cln:{deps:[],glsl:`vec2 _gpu_cln(vec2 z) {
  ${xe("z",!1)}
  return vec2(log(length(z)), atan(z.y, z.x));
}`,wgsl:`fn _gpu_cln(z: vec2f) -> vec2f {
  ${xe("z",!0)}
  return vec2f(log(length(z)), atan2(z.y, z.x));
}`},_gpu_cpow:{deps:["_gpu_cexp","_gpu_cmul","_gpu_cln"],glsl:`vec2 _gpu_cpow(vec2 z, vec2 w) {
  if (z.x == 0.0 && z.y == 0.0 && w.x > 0.0) return vec2(0.0);
  return _gpu_cexp(_gpu_cmul(w, _gpu_cln(z)));
}`,wgsl:`fn _gpu_cpow(z: vec2f, w: vec2f) -> vec2f {
  if (z.x == 0.0 && z.y == 0.0 && w.x > 0.0) { return vec2f(0.0); }
  return _gpu_cexp(_gpu_cmul(w, _gpu_cln(z)));
}`},_gpu_cpowrr:{deps:["_gpu_cpow"],glsl:`vec2 _gpu_cpowrr(vec2 z, float e, float s) {
  if (z.y == 0.0 && z.x < 0.0) return vec2(s * pow(-z.x, e), 0.0);
  return _gpu_cpow(z, vec2(e, 0.0));
}`,wgsl:`fn _gpu_cpowrr(z: vec2f, e: f32, s: f32) -> vec2f {
  if (z.y == 0.0 && z.x < 0.0) { return vec2f(s * pow(-z.x, e), 0.0); }
  return _gpu_cpow(z, vec2f(e, 0.0));
}`},_gpu_csqrt:{deps:[],glsl:`vec2 _gpu_csqrt(vec2 z) {
  ${xe("z",!1)}
  float r = length(z);
  float theta = atan(z.y, z.x);
  return sqrt(r) * vec2(cos(theta * 0.5), sin(theta * 0.5));
}`,wgsl:`fn _gpu_csqrt(z: vec2f) -> vec2f {
  ${xe("z",!0)}
  let r = length(z);
  let theta = atan2(z.y, z.x);
  return sqrt(r) * vec2f(cos(theta * 0.5), sin(theta * 0.5));
}`},_gpu_csin:{deps:[],glsl:`vec2 _gpu_csin(vec2 z) {
  ${xe("z",!1)}
  return vec2(sin(z.x) * cosh(z.y), cos(z.x) * sinh(z.y));
}`,wgsl:`fn _gpu_csin(z: vec2f) -> vec2f {
  ${xe("z",!0)}
  return vec2f(sin(z.x) * cosh(z.y), cos(z.x) * sinh(z.y));
}`},_gpu_ccos:{deps:[],glsl:`vec2 _gpu_ccos(vec2 z) {
  ${xe("z",!1)}
  return vec2(cos(z.x) * cosh(z.y), -sin(z.x) * sinh(z.y));
}`,wgsl:`fn _gpu_ccos(z: vec2f) -> vec2f {
  ${xe("z",!0)}
  return vec2f(cos(z.x) * cosh(z.y), -sin(z.x) * sinh(z.y));
}`},_gpu_ctan:{deps:["_gpu_cdiv","_gpu_csin","_gpu_ccos"],glsl:`vec2 _gpu_ctan(vec2 z) {
  return _gpu_cdiv(_gpu_csin(z), _gpu_ccos(z));
}`,wgsl:`fn _gpu_ctan(z: vec2f) -> vec2f {
  return _gpu_cdiv(_gpu_csin(z), _gpu_ccos(z));
}`},_gpu_csinh:{deps:[],glsl:`vec2 _gpu_csinh(vec2 z) {
  ${xe("z",!1)}
  return vec2(sinh(z.x) * cos(z.y), cosh(z.x) * sin(z.y));
}`,wgsl:`fn _gpu_csinh(z: vec2f) -> vec2f {
  ${xe("z",!0)}
  return vec2f(sinh(z.x) * cos(z.y), cosh(z.x) * sin(z.y));
}`},_gpu_ccosh:{deps:[],glsl:`vec2 _gpu_ccosh(vec2 z) {
  ${xe("z",!1)}
  return vec2(cosh(z.x) * cos(z.y), sinh(z.x) * sin(z.y));
}`,wgsl:`fn _gpu_ccosh(z: vec2f) -> vec2f {
  ${xe("z",!0)}
  return vec2f(cosh(z.x) * cos(z.y), sinh(z.x) * sin(z.y));
}`},_gpu_ctanh:{deps:["_gpu_cdiv","_gpu_csinh","_gpu_ccosh"],glsl:`vec2 _gpu_ctanh(vec2 z) {
  return _gpu_cdiv(_gpu_csinh(z), _gpu_ccosh(z));
}`,wgsl:`fn _gpu_ctanh(z: vec2f) -> vec2f {
  return _gpu_cdiv(_gpu_csinh(z), _gpu_ccosh(z));
}`},_gpu_chypot:{deps:[],glsl:`float _gpu_chypot(float x, float y) {
  float ax = abs(x);
  float ay = abs(y);
  float m = max(ax, ay);
  if (m == 0.0) return 0.0;
  float n = min(ax, ay) / m;
  return m * sqrt(1.0 + n * n);
}`,wgsl:`fn _gpu_chypot(x: f32, y: f32) -> f32 {
  let ax = abs(x);
  let ay = abs(y);
  let m = max(ax, ay);
  if (m == 0.0) { return 0.0; }
  let n = min(ax, ay) / m;
  return m * sqrt(1.0 + n * n);
}`},_gpu_clog1p:{deps:[],glsl:`float _gpu_clog1p(float x) {
  if (x >= 0.5) return log(1.0 + x);
  float s = x / (2.0 + x);
  float t = s * s;
  return 2.0 * s * (1.0 + t * (0.3333333333333333 + t * (0.2 + t * (0.14285714285714285 + t * (0.1111111111111111 + t * 0.09090909090909091)))));
}`,wgsl:`fn _gpu_clog1p(x: f32) -> f32 {
  if (x >= 0.5) { return log(1.0 + x); }
  let s = x / (2.0 + x);
  let t = s * s;
  return 2.0 * s * (1.0 + t * (0.3333333333333333 + t * (0.2 + t * (0.14285714285714285 + t * (0.1111111111111111 + t * 0.09090909090909091)))));
}`},_gpu_casinhr:{deps:["_gpu_clog1p"],glsl:`float _gpu_casinhr(float v) {
  float a = abs(v);
  float r = a > 1.0e9 ? log(a) + 0.6931471805599453 : _gpu_clog1p(a + a * a / (1.0 + sqrt(1.0 + a * a)));
  return v < 0.0 ? -r : r;
}`,wgsl:`fn _gpu_casinhr(v: f32) -> f32 {
  let a = abs(v);
  let r = select(_gpu_clog1p(a + a * a / (1.0 + sqrt(1.0 + a * a))), log(a) + 0.6931471805599453, a > 1.0e9);
  return select(r, -r, v < 0.0);
}`},_gpu_czsign:{deps:[],glsl:`float _gpu_czsign(float y, float s) {
  return (y < 0.0 || (y == 0.0 && s < 0.0)) ? -1.0 : 1.0;
}`,wgsl:`fn _gpu_czsign(y: f32, s: f32) -> f32 {
  return select(1.0, -1.0, y < 0.0 || (y == 0.0 && s < 0.0));
}`},_gpu_csqrts:{deps:["_gpu_chypot","_gpu_czsign"],glsl:`vec2 _gpu_csqrts(float x, float y, float s) {
  if (x == 0.0 && y == 0.0) return vec2(0.0);
  float h = _gpu_chypot(x, y);
  if (x >= 0.0) {
    float t = sqrt(0.5 * x + 0.5 * h);
    return vec2(t, y / (2.0 * t));
  }
  float t = sqrt(0.5 * h - 0.5 * x);
  return vec2(abs(y) / (2.0 * t), _gpu_czsign(y, s) * t);
}`,wgsl:`fn _gpu_csqrts(x: f32, y: f32, s: f32) -> vec2f {
  if (x == 0.0 && y == 0.0) { return vec2f(0.0); }
  let h = _gpu_chypot(x, y);
  if (x >= 0.0) {
    let t = sqrt(0.5 * x + 0.5 * h);
    return vec2f(t, y / (2.0 * t));
  }
  let t = sqrt(0.5 * h - 0.5 * x);
  return vec2f(abs(y) / (2.0 * t), _gpu_czsign(y, s) * t);
}`},_gpu_casin_core:{deps:["_gpu_csqrts","_gpu_casinhr"],glsl:`vec2 _gpu_casin_core(float x0, float y0, float s) {
  float x = x0;
  float y = y0;
  float k = 0.0;
  if (max(abs(x), abs(y)) > 1.0e37) {
    x = x * 0.0625;
    y = y * 0.0625;
    k = 2.772588722239781;
  }
  vec2 a = _gpu_csqrts(1.0 - x, -y, -s);
  vec2 b = _gpu_csqrts(1.0 + x, y, s);
  float im = _gpu_casinhr(a.x * b.y - a.y * b.x);
  return vec2(atan(x, a.x * b.x - a.y * b.y), im < 0.0 ? im - k : im + k);
}`,wgsl:`fn _gpu_casin_core(x0: f32, y0: f32, s: f32) -> vec2f {
  var x = x0;
  var y = y0;
  var k = 0.0;
  if (max(abs(x), abs(y)) > 1.0e37) {
    x = x * 0.0625;
    y = y * 0.0625;
    k = 2.772588722239781;
  }
  let a = _gpu_csqrts(1.0 - x, -y, -s);
  let b = _gpu_csqrts(1.0 + x, y, s);
  let im = _gpu_casinhr(a.x * b.y - a.y * b.x);
  return vec2f(atan2(x, a.x * b.x - a.y * b.y), select(im + k, im - k, im < 0.0));
}`},_gpu_casin:{deps:["_gpu_casin_core"],glsl:`vec2 _gpu_casin(vec2 z) {
  return _gpu_casin_core(z.x, z.y, z.x > 0.0 ? -1.0 : 1.0);
}`,wgsl:`fn _gpu_casin(z: vec2f) -> vec2f {
  return _gpu_casin_core(z.x, z.y, select(1.0, -1.0, z.x > 0.0));
}`},_gpu_cacos:{deps:["_gpu_csqrts","_gpu_casinhr"],glsl:`vec2 _gpu_cacos(vec2 z) {
  float x = z.x;
  float y = z.y;
  float k = 0.0;
  if (max(abs(x), abs(y)) > 1.0e37) {
    x = x * 0.0625;
    y = y * 0.0625;
    k = 2.772588722239781;
  }
  float s = z.x > 0.0 ? -1.0 : 1.0;
  vec2 a = _gpu_csqrts(1.0 - x, -y, -s);
  vec2 b = _gpu_csqrts(1.0 + x, y, s);
  float im = _gpu_casinhr(b.x * a.y - b.y * a.x);
  return vec2(2.0 * atan(a.x, b.x), im < 0.0 ? im - k : im + k);
}`,wgsl:`fn _gpu_cacos(z: vec2f) -> vec2f {
  var x = z.x;
  var y = z.y;
  var k = 0.0;
  if (max(abs(x), abs(y)) > 1.0e37) {
    x = x * 0.0625;
    y = y * 0.0625;
    k = 2.772588722239781;
  }
  let s = select(1.0, -1.0, z.x > 0.0);
  let a = _gpu_csqrts(1.0 - x, -y, -s);
  let b = _gpu_csqrts(1.0 + x, y, s);
  let im = _gpu_casinhr(b.x * a.y - b.y * a.x);
  return vec2f(2.0 * atan2(a.x, b.x), select(im + k, im - k, im < 0.0));
}`},_gpu_catanh_core:{deps:["_gpu_chypot","_gpu_clog1p","_gpu_czsign"],glsl:`vec2 _gpu_catanh_core(float x, float y, float s) {
  if (_gpu_chypot(x, y) > 1.0e18) {
    float h4 = _gpu_chypot(0.25 * x, 0.25 * y);
    float q = y / 8.0 / h4 / h4;
    return vec2(x / 16.0 / h4 / h4, q == 0.0 ? _gpu_czsign(y, s) * 1.5707963267948966 : 0.5 * atan(q, -1.0));
  }
  float ax = abs(x);
  float u = 1.0 - ax;
  float d = u * u + y * y;
  float re = d < 1.0e-30 ? 0.5 * (log(_gpu_chypot(1.0 + ax, y)) - log(_gpu_chypot(u, y))) : 0.25 * _gpu_clog1p(4.0 * ax / d);
  float m = u * (1.0 + ax) - y * y;
  float im = 2.0 * y == 0.0 ? (m < 0.0 ? _gpu_czsign(y, s) * 1.5707963267948966 : 0.0) : 0.5 * atan(2.0 * y, m);
  return vec2(x < 0.0 ? -re : re, im);
}`,wgsl:`fn _gpu_catanh_core(x: f32, y: f32, s: f32) -> vec2f {
  if (_gpu_chypot(x, y) > 1.0e18) {
    let h4 = _gpu_chypot(0.25 * x, 0.25 * y);
    let q = y / 8.0 / h4 / h4;
    return vec2f(x / 16.0 / h4 / h4, select(0.5 * atan2(q, -1.0), _gpu_czsign(y, s) * 1.5707963267948966, q == 0.0));
  }
  let ax = abs(x);
  let u = 1.0 - ax;
  let d = u * u + y * y;
  let re = select(0.25 * _gpu_clog1p(4.0 * ax / d), 0.5 * (log(_gpu_chypot(1.0 + ax, y)) - log(_gpu_chypot(u, y))), d < 1.0e-30);
  let m = u * (1.0 + ax) - y * y;
  let im = select(0.5 * atan2(2.0 * y, m), select(0.0, _gpu_czsign(y, s) * 1.5707963267948966, m < 0.0), 2.0 * y == 0.0);
  return vec2f(select(re, -re, x < 0.0), im);
}`},_gpu_catanh:{deps:["_gpu_catanh_core"],glsl:`vec2 _gpu_catanh(vec2 z) {
  return _gpu_catanh_core(z.x, z.y, z.x > 0.0 ? -1.0 : 1.0);
}`,wgsl:`fn _gpu_catanh(z: vec2f) -> vec2f {
  return _gpu_catanh_core(z.x, z.y, select(1.0, -1.0, z.x > 0.0));
}`},_gpu_catan:{deps:["_gpu_catanh_core","_gpu_inf"],glsl:`vec2 _gpu_catan(vec2 z) {
  if (z.x == 0.0 && abs(z.y) == 1.0) return vec2(_gpu_inf(), _gpu_inf());
  vec2 r = _gpu_catanh_core(-z.y, z.x, z.y < 0.0 ? -1.0 : 1.0);
  return vec2(r.y, -r.x);
}`,wgsl:`fn _gpu_catan(z: vec2f) -> vec2f {
  if (z.x == 0.0 && abs(z.y) == 1.0) { return vec2f(_gpu_inf(), _gpu_inf()); }
  let r = _gpu_catanh_core(-z.y, z.x, select(1.0, -1.0, z.y < 0.0));
  return vec2f(r.y, -r.x);
}`},_gpu_casinh:{deps:["_gpu_casin_core"],glsl:`vec2 _gpu_casinh(vec2 z) {
  vec2 r = _gpu_casin_core(-z.y, z.x, z.y < 0.0 ? -1.0 : 1.0);
  return vec2(r.y, -r.x);
}`,wgsl:`fn _gpu_casinh(z: vec2f) -> vec2f {
  let r = _gpu_casin_core(-z.y, z.x, select(1.0, -1.0, z.y < 0.0));
  return vec2f(r.y, -r.x);
}`},_gpu_cacosh:{deps:["_gpu_csqrts","_gpu_casinhr"],glsl:`vec2 _gpu_cacosh(vec2 z) {
  float x = z.x;
  float y = z.y;
  float k = 0.0;
  if (max(abs(x), abs(y)) > 1.0e37) {
    x = x * 0.0625;
    y = y * 0.0625;
    k = 2.772588722239781;
  }
  vec2 a = _gpu_csqrts(x - 1.0, y, 1.0);
  vec2 b = _gpu_csqrts(x + 1.0, y, 1.0);
  return vec2(_gpu_casinhr(a.x * b.x + a.y * b.y) + k, 2.0 * atan(a.y, b.x));
}`,wgsl:`fn _gpu_cacosh(z: vec2f) -> vec2f {
  var x = z.x;
  var y = z.y;
  var k = 0.0;
  if (max(abs(x), abs(y)) > 1.0e37) {
    x = x * 0.0625;
    y = y * 0.0625;
    k = 2.772588722239781;
  }
  let a = _gpu_csqrts(x - 1.0, y, 1.0);
  let b = _gpu_csqrts(x + 1.0, y, 1.0);
  return vec2f(_gpu_casinhr(a.x * b.x + a.y * b.y) + k, 2.0 * atan2(a.y, b.x));
}`},_gpu_cinv:{deps:[],glsl:`vec2 _gpu_cinv(vec2 z) {
  if (abs(z.x) >= abs(z.y)) {
    float r = z.y / z.x;
    float d = z.x + z.y * r;
    return vec2(1.0 / d, -r / d);
  }
  float r = z.x / z.y;
  float d = z.x * r + z.y;
  return vec2(r / d, -1.0 / d);
}`,wgsl:`fn _gpu_cinv(z: vec2f) -> vec2f {
  if (abs(z.x) >= abs(z.y)) {
    let r = z.y / z.x;
    let d = z.x + z.y * r;
    return vec2f(1.0 / d, -r / d);
  }
  let r = z.x / z.y;
  let d = z.x * r + z.y;
  return vec2f(r / d, -1.0 / d);
}`},_gpu_cln2z:{deps:["_gpu_chypot"],glsl:`float _gpu_cln2z(vec2 z) {
  return 45.054566736396445 - log(_gpu_chypot(z.x * 18446744073709551616.0, z.y * 18446744073709551616.0));
}`,wgsl:`fn _gpu_cln2z(z: vec2f) -> f32 {
  return 45.054566736396445 - log(_gpu_chypot(z.x * 18446744073709551616.0, z.y * 18446744073709551616.0));
}`},_gpu_cinvpm:{deps:["_gpu_cinv","_gpu_chypot"],glsl:`vec2 _gpu_cinvpm(vec2 z, float t) {
  vec2 w = _gpu_cinv(z);
  if (_gpu_chypot(z.x, z.y) > 2.0) return vec2(1.0 + t * w.x, t * w.y);
  float nx = z.x + t;
  return vec2(nx * w.x - z.y * w.y, nx * w.y + z.y * w.x);
}`,wgsl:`fn _gpu_cinvpm(z: vec2f, t: f32) -> vec2f {
  let w = _gpu_cinv(z);
  if (_gpu_chypot(z.x, z.y) > 2.0) { return vec2f(1.0 + t * w.x, t * w.y); }
  let nx = z.x + t;
  return vec2f(nx * w.x - z.y * w.y, nx * w.y + z.y * w.x);
}`},_gpu_cacsc:{deps:["_gpu_cinv","_gpu_cinvpm","_gpu_csqrts","_gpu_casinhr","_gpu_cln2z"],glsl:`vec2 _gpu_cacsc(vec2 z) {
  float s = z.y == 0.0 ? (z.x > 0.0 ? -1.0 : 1.0) : (z.y > 0.0 ? -1.0 : 1.0);
  if (_gpu_chypot(z.x, z.y) < 1.0e-18 && (z.x != 0.0 || z.y != 0.0)) return vec2(atan(z.x, abs(z.y)), s * _gpu_cln2z(z));
  vec2 w = _gpu_cinv(z);
  vec2 p = _gpu_cinvpm(z, -1.0);
  vec2 q = _gpu_cinvpm(z, 1.0);
  vec2 a = _gpu_csqrts(p.x, p.y, -s);
  vec2 b = _gpu_csqrts(q.x, q.y, s);
  return vec2(atan(w.x, a.x * b.x - a.y * b.y), _gpu_casinhr(a.x * b.y - a.y * b.x));
}`,wgsl:`fn _gpu_cacsc(z: vec2f) -> vec2f {
  let s = select(select(1.0, -1.0, z.y > 0.0), select(1.0, -1.0, z.x > 0.0), z.y == 0.0);
  if (_gpu_chypot(z.x, z.y) < 1.0e-18 && (z.x != 0.0 || z.y != 0.0)) { return vec2f(atan2(z.x, abs(z.y)), s * _gpu_cln2z(z)); }
  let w = _gpu_cinv(z);
  let p = _gpu_cinvpm(z, -1.0);
  let q = _gpu_cinvpm(z, 1.0);
  let a = _gpu_csqrts(p.x, p.y, -s);
  let b = _gpu_csqrts(q.x, q.y, s);
  return vec2f(atan2(w.x, a.x * b.x - a.y * b.y), _gpu_casinhr(a.x * b.y - a.y * b.x));
}`},_gpu_casec:{deps:["_gpu_cinvpm","_gpu_csqrts","_gpu_casinhr","_gpu_cln2z"],glsl:`vec2 _gpu_casec(vec2 z) {
  float s = z.y == 0.0 ? (z.x > 0.0 ? -1.0 : 1.0) : (z.y > 0.0 ? -1.0 : 1.0);
  if (_gpu_chypot(z.x, z.y) < 1.0e-18 && (z.x != 0.0 || z.y != 0.0)) return vec2(atan(abs(z.y), z.x), -s * _gpu_cln2z(z));
  vec2 p = _gpu_cinvpm(z, -1.0);
  vec2 q = _gpu_cinvpm(z, 1.0);
  vec2 a = _gpu_csqrts(p.x, p.y, -s);
  vec2 b = _gpu_csqrts(q.x, q.y, s);
  return vec2(2.0 * atan(a.x, b.x), _gpu_casinhr(b.x * a.y - b.y * a.x));
}`,wgsl:`fn _gpu_casec(z: vec2f) -> vec2f {
  let s = select(select(1.0, -1.0, z.y > 0.0), select(1.0, -1.0, z.x > 0.0), z.y == 0.0);
  if (_gpu_chypot(z.x, z.y) < 1.0e-18 && (z.x != 0.0 || z.y != 0.0)) { return vec2f(atan2(abs(z.y), z.x), -s * _gpu_cln2z(z)); }
  let p = _gpu_cinvpm(z, -1.0);
  let q = _gpu_cinvpm(z, 1.0);
  let a = _gpu_csqrts(p.x, p.y, -s);
  let b = _gpu_csqrts(q.x, q.y, s);
  return vec2f(2.0 * atan2(a.x, b.x), _gpu_casinhr(b.x * a.y - b.y * a.x));
}`},_gpu_casech:{deps:["_gpu_cinvpm","_gpu_csqrts","_gpu_casinhr","_gpu_cln2z","_gpu_inf"],glsl:`vec2 _gpu_casech(vec2 z) {
  if (z.x == 0.0 && z.y == 0.0) return vec2(_gpu_inf(), 0.0);
  if (_gpu_chypot(z.x, z.y) < 1.0e-18) return vec2(_gpu_cln2z(z), z.y == 0.0 && z.x < 0.0 ? 3.141592653589793 : -atan(z.y, z.x));
  float s = z.y > 0.0 ? -1.0 : 1.0;
  vec2 p = _gpu_cinvpm(z, -1.0);
  vec2 q = _gpu_cinvpm(z, 1.0);
  vec2 a = _gpu_csqrts(-p.x, -p.y, s);
  vec2 b = _gpu_csqrts(q.x, q.y, s);
  return vec2(_gpu_casinhr(a.x * b.x + a.y * b.y), 2.0 * atan(a.y, b.x));
}`,wgsl:`fn _gpu_casech(z: vec2f) -> vec2f {
  if (z.x == 0.0 && z.y == 0.0) { return vec2f(_gpu_inf(), 0.0); }
  if (_gpu_chypot(z.x, z.y) < 1.0e-18) { return vec2f(_gpu_cln2z(z), select(-atan2(z.y, z.x), 3.141592653589793, z.y == 0.0 && z.x < 0.0)); }
  let s = select(1.0, -1.0, z.y > 0.0);
  let p = _gpu_cinvpm(z, -1.0);
  let q = _gpu_cinvpm(z, 1.0);
  let a = _gpu_csqrts(-p.x, -p.y, s);
  let b = _gpu_csqrts(q.x, q.y, s);
  return vec2f(_gpu_casinhr(a.x * b.x + a.y * b.y), 2.0 * atan2(a.y, b.x));
}`},_gpu_cacoth:{deps:["_gpu_chypot","_gpu_clog1p"],glsl:`vec2 _gpu_cacoth(vec2 z) {
  float x = z.x;
  float y = z.y;
  if (_gpu_chypot(x, y) > 1.0e18) {
    float h4 = _gpu_chypot(0.25 * x, 0.25 * y);
    return vec2(x / 16.0 / h4 / h4, -y / 16.0 / h4 / h4);
  }
  float ax = abs(x);
  float u = 1.0 - ax;
  float d = u * u + y * y;
  float re = d < 1.0e-30 ? 0.5 * (log(_gpu_chypot(1.0 + ax, y)) - log(_gpu_chypot(u, y))) : 0.25 * _gpu_clog1p(4.0 * ax / d);
  float m = (ax - 1.0) * (ax + 1.0) + y * y;
  float im = 2.0 * y == 0.0 ? (m < 0.0 ? (x > 0.0 ? -1.5707963267948966 : 1.5707963267948966) : 0.0) : 0.5 * atan(-2.0 * y, m);
  return vec2(x < 0.0 ? -re : re, im);
}`,wgsl:`fn _gpu_cacoth(z: vec2f) -> vec2f {
  let x = z.x;
  let y = z.y;
  if (_gpu_chypot(x, y) > 1.0e18) {
    let h4 = _gpu_chypot(0.25 * x, 0.25 * y);
    return vec2f(x / 16.0 / h4 / h4, -y / 16.0 / h4 / h4);
  }
  let ax = abs(x);
  let u = 1.0 - ax;
  let d = u * u + y * y;
  let re = select(0.25 * _gpu_clog1p(4.0 * ax / d), 0.5 * (log(_gpu_chypot(1.0 + ax, y)) - log(_gpu_chypot(u, y))), d < 1.0e-30);
  let m = (ax - 1.0) * (ax + 1.0) + y * y;
  let im = select(0.5 * atan2(-2.0 * y, m), select(0.0, select(1.5707963267948966, -1.5707963267948966, x > 0.0), m < 0.0), 2.0 * y == 0.0);
  return vec2f(select(re, -re, x < 0.0), im);
}`}};function Nc(e,t){let r=new Set;for(let l of Object.keys(ko))e.includes(l)&&r.add(l);if(r.size===0)return"";let o=new Set;function a(l){if(o.has(l))return;let s=ko[l];if(s){for(let f of s.deps)a(f);o.add(l)}}for(let l of r)a(l);let n=t==="wgsl"?"wgsl":"glsl",i=[];for(let l of o)i.push(ko[l][n]);return`
`+i.join(`

`)+`
`}var gn=new Map,Ac=/^(?:fn[^\S\n]+([A-Za-z_]\w*)|(?:(?:highp|mediump|lowp)[^\S\n]+)?[A-Za-z_]\w*(?:\[\d+\])?[^\S\n]+([A-Za-z_]\w*))[^\S\n]*\(/;function jc(e){let t=gn.get(e);if(t!==void 0)return t;let r=[],o=[],a="",n,i=0;for(let l of e.split(`
`)){if(o.length===0&&l.trim()===""){a+=`
`;continue}o.push(l);let s=l.replace(/\/\/.*$/,"");if(n===void 0){let f=Ac.exec(s);f!==null&&(n=f[1]??f[2])}for(let f of s)f==="{"?i+=1:f==="}"&&(i-=1);n!==void 0&&i===0&&s.includes("}")&&(r.push({name:n,source:o.join(`
`),lead:a,reference:new RegExp(`(?<![\\w$])${n}(?![\\w$])`),calls:[]}),o=[],a="",n=void 0)}for(let l=0;l<r.length;l++)for(let s=0;s<l;s++)r[s].reference.test(r[l].source)&&r[l].calls.push(s);return gn.set(e,r),r}function pe(e,t){let r=jc(t),o=r.map(n=>n.reference.test(e));for(let n=r.length-1;n>=0;n--)if(o[n])for(let i of r[n].calls)o[i]=!0;let a="";for(let n of r.filter((i,l)=>o[l]))a+=`${a===""?n.lead||`
`:n.lead}${n.source}
`;return a}var Tc=`
float _gpu_nan() {
  return intBitsToFloat(0x7FC00000);
}
`,_n=`
float _gpu_inf() {
  return intBitsToFloat(0x7F800000);
}
`,rl=`
fn _gpu_nan() -> f32 {
  let bits = 0x7fc00000u;
  return bitcast<f32>(bits);
}
`,Mc=`
fn _gpu_inf() -> f32 {
  let bits = 0x7f800000u;
  return bitcast<f32>(bits);
}
`,qc=`
float _gpu_powi(float x, float n) {
  if (n == 0.0) return 1.0;
  if (n == 2.0) return x * x;
  if (n == 3.0) return x * x * x;
  if (n == 4.0) { float s = x * x; return s * s; }
  float r = pow(abs(x), n);
  if (x < 0.0 && mod(abs(n), 2.0) == 1.0) return -r;
  return r;
}
`,Rc=`
fn _gpu_powi(x: f32, n: f32) -> f32 {
  if (n == 0.0) { return 1.0; }
  if (n == 2.0) { return x * x; }
  if (n == 3.0) { return x * x * x; }
  if (n == 4.0) { let s = x * x; return s * s; }
  let r = pow(abs(x), n);
  if (x < 0.0 && (abs(n) % 2.0) == 1.0) { return -r; }
  return r;
}
`,Gc=`
vec2 _gpu_cossinpi(float u) {
  if ((floatBitsToUint(u) & 0x7FFFFFFFu) >= 0x7F800000u) return vec2(intBitsToFloat(0x7FC00000));
  float r = u - 2.0 * floor(u / 2.0 + 0.5);
  float q = floor(2.0 * r + 0.5);
  float t = r - q / 2.0;
  float c = cos(3.141592653589793 * t);
  float s = sin(3.141592653589793 * t);
  float k = q + 4.0 - 4.0 * floor((q + 4.0) / 4.0);
  vec2 v = vec2(s, -c);
  if (k == 0.0) v = vec2(c, s);
  if (k == 1.0) v = vec2(-s, c);
  if (k == 2.0) v = vec2(-c, -s);
  return vec2(v.x == 0.0 ? 0.0 : v.x, v.y == 0.0 ? 0.0 : v.y);
}
float _gpu_sinpi(float u) {
  return _gpu_cossinpi(u).y;
}
float _gpu_cospi(float u) {
  return _gpu_cossinpi(u).x;
}
float _gpu_tanpi(float u) {
  vec2 cs = _gpu_cossinpi(u);
  if (cs.x == 0.0) return _gpu_inf();
  return cs.y == 0.0 ? 0.0 : cs.y / cs.x;
}
vec2 _gpu_ipi_sinh(float u) {
  return vec2(0.0, _gpu_cossinpi(u).y);
}
vec2 _gpu_ipi_cosh(float u) {
  return vec2(_gpu_cossinpi(u).x, 0.0);
}
vec2 _gpu_ipi_tanh(float u) {
  vec2 cs = _gpu_cossinpi(u);
  if (cs.x == 0.0) return vec2(_gpu_inf(), _gpu_inf());
  return vec2(0.0, cs.y == 0.0 ? 0.0 : cs.y / cs.x);
}
vec2 _gpu_ipi_csch(float u) {
  vec2 cs = _gpu_cossinpi(u);
  if (cs.y == 0.0) return vec2(_gpu_inf(), _gpu_inf());
  return vec2(0.0, -1.0 / cs.y);
}
vec2 _gpu_ipi_sech(float u) {
  vec2 cs = _gpu_cossinpi(u);
  if (cs.x == 0.0) return vec2(_gpu_inf(), _gpu_inf());
  return vec2(1.0 / cs.x, 0.0);
}
vec2 _gpu_ipi_coth(float u) {
  vec2 cs = _gpu_cossinpi(u);
  if (cs.y == 0.0) return vec2(_gpu_inf(), _gpu_inf());
  return vec2(0.0, cs.x == 0.0 ? 0.0 : -cs.x / cs.y);
}
`,Vc=`
fn _gpu_cossinpi(u: f32) -> vec2f {
  let bits = 0x7fc00000u;
  if ((bitcast<u32>(u) & 0x7FFFFFFFu) >= 0x7F800000u) { return vec2f(bitcast<f32>(bits)); }
  let r = u - 2.0 * floor(u / 2.0 + 0.5);
  let q = floor(2.0 * r + 0.5);
  let t = r - q / 2.0;
  let c = cos(3.141592653589793 * t);
  let s = sin(3.141592653589793 * t);
  let k = q + 4.0 - 4.0 * floor((q + 4.0) / 4.0);
  var v = vec2f(s, -c);
  if (k == 0.0) { v = vec2f(c, s); }
  if (k == 1.0) { v = vec2f(-s, c); }
  if (k == 2.0) { v = vec2f(-c, -s); }
  return vec2f(select(v.x, 0.0, v.x == 0.0), select(v.y, 0.0, v.y == 0.0));
}
fn _gpu_sinpi(u: f32) -> f32 {
  return _gpu_cossinpi(u).y;
}
fn _gpu_cospi(u: f32) -> f32 {
  return _gpu_cossinpi(u).x;
}
fn _gpu_tanpi(u: f32) -> f32 {
  let cs = _gpu_cossinpi(u);
  if (cs.x == 0.0) { return _gpu_inf(); }
  return select(cs.y / cs.x, 0.0, cs.y == 0.0);
}
fn _gpu_ipi_sinh(u: f32) -> vec2f {
  return vec2f(0.0, _gpu_cossinpi(u).y);
}
fn _gpu_ipi_cosh(u: f32) -> vec2f {
  return vec2f(_gpu_cossinpi(u).x, 0.0);
}
fn _gpu_ipi_tanh(u: f32) -> vec2f {
  let cs = _gpu_cossinpi(u);
  if (cs.x == 0.0) { return vec2f(_gpu_inf(), _gpu_inf()); }
  return vec2f(0.0, select(cs.y / cs.x, 0.0, cs.y == 0.0));
}
fn _gpu_ipi_csch(u: f32) -> vec2f {
  let cs = _gpu_cossinpi(u);
  if (cs.y == 0.0) { return vec2f(_gpu_inf(), _gpu_inf()); }
  return vec2f(0.0, -1.0 / cs.y);
}
fn _gpu_ipi_sech(u: f32) -> vec2f {
  let cs = _gpu_cossinpi(u);
  if (cs.x == 0.0) { return vec2f(_gpu_inf(), _gpu_inf()); }
  return vec2f(1.0 / cs.x, 0.0);
}
fn _gpu_ipi_coth(u: f32) -> vec2f {
  let cs = _gpu_cossinpi(u);
  if (cs.y == 0.0) { return vec2f(_gpu_inf(), _gpu_inf()); }
  return vec2f(0.0, select(-cs.x / cs.y, 0.0, cs.x == 0.0));
}
`;function vr(e,t,r,o,a,n=1){let i=typeof e=="string"?e:"Round",l=(I,S)=>typeof e=="string"?`${e}(${I})`:e(I,S),s=Q(r);if(s!==void 0&&(s===0||!Number.isFinite(s)))throw new Error(`Could not compile \`${i}\` with a step of ${s}: the result is NaN, and the ${a.language??"GPU"} target has no NaN literal.`);let f=s!==void 0?U(Math.abs(s),a.language):`abs(${de(i,r,o,a)})`;if(G(t)==="scalar"){let I=de(i,t,o,a);return`_gpu_step_fix(${`${l(`${n===1?"_gpu_step_quotient":"_gpu_half_step_quotient"}(${I}, ${f})`,!0)} * ${f}`}, ${I}, ${f})`}let u=G(t);if(typeof u!="number")throw new Error(`Could not compile \`${i}\` with a step: the operand is not a scalar or a vector.`);let c=a.language==="wgsl",m=ce(u,c),h=(I,S,L,F,M)=>{if(c)return`select(${I}, ${S}, ${L} ${F} ${M})`;let C={"<=":"lessThanEqual",">":"greaterThan","==":"equal"}[F];return`mix(${I}, ${S}, ${C}(${L}, ${M}))`},d=p.canHoist(a),g=(I,S)=>{if(!d||/^[A-Za-z_]\w*$/.test(I))return I;let L=p.tempVar(a);return p.hoistStatement(a,c?`var ${L}: ${S} = ${I};`:`${S} ${L} = ${I};`),L},v=g(de(i,t,o,a),m),b=s!==void 0?f:g(f,zt(c)),$=g(`(${v} / ${b})`,m),z=s!==void 0?"1.17549435e-38":c?`select(0.0, 1.17549435e-38, ${b} < 3.4e38)`:`(${b} < 3.4e38 ? 1.17549435e-38 : 0.0)`,P=g(h($,`(sign(${v}) * ${z})`,$,"==",`${m}(0.0)`),m),N=n===1?`round(${P})`:`(round(${P} * 2.0) * 0.5)`,j=g(h(P,N,`abs(${P} - ${N})`,"<=",`4.8e-7 * abs(${P})`),m),x=`(${l(j,!1)} * ${b})`,w=s!==void 0?`abs(${$})`:`(abs(${$}) * sign(${b}))`;return`(${h(x,v,w,">",`${m}(3.4e38)`)})`}function Co(e,t,r,o){if(t==="to-even")return o?`round(${e})`:`roundEven(${e})`;if(r)return`${{"away-from-zero":"_gpu_round","toward-zero":"_gpu_round_tz","toward-positive-infinity":"_gpu_round_up","toward-negative-infinity":"_gpu_round_down"}[t]}(${e})`;let a=s=>`ceil(0.5 + 0.5 * sign(${s} - 0.5))`,n=s=>`floor(0.5 + 0.5 * sign(${s} - 0.5))`,i=/^[\w.]+$/.test(e)?e:`(${e})`,l=`floor(abs(${e}))`;switch(t){case"away-from-zero":return`(sign(${e}) * (${l} + ${a(`abs(${e}) - ${l}`)}))`;case"toward-zero":return`(sign(${e}) * (${l} + ${n(`abs(${e}) - ${l}`)}))`;case"toward-positive-infinity":return`(floor(${e}) + ${a(`${i} - floor(${e})`)})`;case"toward-negative-infinity":return`(ceil(${e}) - ${a(`ceil(${e}) - ${i}`)})`}}var Oc=`
float _gpu_round(float x) {
  float a = abs(x);
  float m = floor(a);
  return sign(x) * (m + step(0.5, a - m));
}
float _gpu_round_tz(float x) {
  float a = abs(x);
  float m = floor(a);
  return sign(x) * (m + (1.0 - step(a - m, 0.5)));
}
float _gpu_round_up(float x) {
  float m = floor(x);
  return m + step(0.5, x - m);
}
float _gpu_round_down(float x) {
  float m = ceil(x);
  return m - step(0.5, m - x);
}
float _gpu_step_quotient(float x, float k) {
  float q = x / k;
  if (q == 0.0 && x != 0.0 && k < 3.4e38) return sign(x) * 1.17549435e-38;
  float r = round(q);
  return abs(q - r) <= 4.8e-7 * abs(q) ? r : q;
}
float _gpu_half_step_quotient(float x, float k) {
  float q = x / k;
  if (q == 0.0 && x != 0.0 && k < 3.4e38) return sign(x) * 1.17549435e-38;
  float r = round(q * 2.0) * 0.5;
  return abs(q - r) <= 4.8e-7 * abs(q) ? r : q;
}
float _gpu_step_fix(float m, float x, float k) {
  return k != 0.0 && abs(x / k) > 3.4e38 ? x : m;
}
`,Bc=`
fn _gpu_round(x: f32) -> f32 {
  let a = abs(x);
  let m = floor(a);
  return sign(x) * (m + step(0.5, a - m));
}
fn _gpu_round_tz(x: f32) -> f32 {
  let a = abs(x);
  let m = floor(a);
  return sign(x) * (m + (1.0 - step(a - m, 0.5)));
}
fn _gpu_round_up(x: f32) -> f32 {
  let m = floor(x);
  return m + step(0.5, x - m);
}
fn _gpu_round_down(x: f32) -> f32 {
  let m = ceil(x);
  return m - step(0.5, m - x);
}
fn _gpu_step_quotient(x: f32, k: f32) -> f32 {
  let q = x / k;
  if (q == 0.0 && x != 0.0 && k < 3.4e38) { return sign(x) * 1.17549435e-38; }
  let r = round(q);
  return select(q, r, abs(q - r) <= 4.8e-7 * abs(q));
}
fn _gpu_half_step_quotient(x: f32, k: f32) -> f32 {
  let q = x / k;
  if (q == 0.0 && x != 0.0 && k < 3.4e38) { return sign(x) * 1.17549435e-38; }
  let r = round(q * 2.0) * 0.5;
  return select(q, r, abs(q - r) <= 4.8e-7 * abs(q));
}
fn _gpu_step_fix(m: f32, x: f32, k: f32) -> f32 {
  return select(m, x, k != 0.0 && abs(x / k) > 3.4e38);
}
`;function Uc(e,t){let r=ce(e,t);return t?`
fn _gpu_powi${e}(x: ${r}, n: f32) -> ${r} {
  if (n == 0.0) { return ${r}(1.0); }
  if (n == 2.0) { return x * x; }
  if (n == 3.0) { return x * x * x; }
  if (n == 4.0) { let s = x * x; return s * s; }
  let r = pow(abs(x), ${r}(n));
  if ((abs(n) % 2.0) == 1.0) { return select(${r}(1.0), ${r}(-1.0), x < ${r}(0.0)) * r; }
  return r;
}
`:`
${r} _gpu_powi${e}(${r} x, float n) {
  if (n == 0.0) return ${r}(1.0);
  if (n == 2.0) return x * x;
  if (n == 3.0) return x * x * x;
  if (n == 4.0) { ${r} s = x * x; return s * s; }
  ${r} r = pow(abs(x), ${r}(n));
  if (mod(abs(n), 2.0) == 1.0) return mix(${r}(1.0), ${r}(-1.0), lessThan(x, ${r}(0.0))) * r;
  return r;
}
`}function Hc(e){let t=new RegExp("(?<![\\w$])_gpu_powi\\s*\\(").test(e),r=new Set,o=new RegExp("(?<![\\w$])_gpu_powi([234])\\s*\\(","g"),a;for(;(a=o.exec(e))!==null;)r.add(Number(a[1]));return[...t?["scalar"]:[],...[...r].sort((n,i)=>n-i)]}var Dc={__proto__:null,True:"true",False:"false",Pi:"3.14159265359",ExponentialE:"2.71828182846",GoldenRatio:"1.61803398875",CatalanConstant:"0.91596559417",EulerGamma:"0.57721566490"};function ke(e,t){return U(e,t)}function zt(e){return e?"f32":"float"}function ce(e,t){return t?`vec${e}f`:`vec${e}`}function lr(e){return e!==void 0&&e.width===1&&(e.element==="i"||e.element==="u")}function $t(e){let t=ll(e);if(/^(float|double|half|f16|f32|f64)$/.test(t))return{element:"f",width:1};if(/^(int|i32)$/.test(t))return{element:"i",width:1};if(/^(uint|u32)$/.test(t))return{element:"u",width:1};if(t==="bool")return{element:"b",width:1};let r=/^([ibu]?)vec([234])$/.exec(t);if(r)return{element:r[1]||"f",width:Number(r[2])};let o=/^vec([234])([fhiu])$/.exec(t);if(o)return{element:o[2]==="h"?"f":o[2],width:Number(o[1])};let a=/^vec([234])<\s*([a-z0-9]+)\s*>$/.exec(t);if(a){let n=$t(a[2]);return n===void 0||n.width!==1?void 0:{element:n.element,width:Number(a[1])}}}function Mr(e,t){return e.width===1?e.element==="b"?"bool":e.element==="i"?t?"i32":"int":e.element==="u"?t?"u32":"uint":zt(t):e.element==="f"?ce(e.width,t):t?`vec${e.width}<${e.element==="b"?"bool":e.element==="i"?"i32":"u32"}>`:`${e.element}vec${e.width}`}var ol=new WeakMap;function vn(e){let t=new Map,r=new Map;for(let{name:o,type:a,ref:n}of e){let i=$t(a);r.set(o,{spelling:a.trim(),value:i,ref:n??o}),t.set(o,i===void 0?p.LOCAL_UNSHAPED:i.width>=2?i.width:i.element==="b"?p.LOCAL_BOOLEAN:p.LOCAL_SCALAR)}return ol.set(t,r),t}function lt(e){var r;if(!k(e))return;let t=p.localShapeFrameOf(e.symbol);if(t!==void 0)return(r=ol.get(t))==null?void 0:r.get(e.symbol)}function al(e,t,r=new Set){if(!(!_(e)||r.has(e))){if(r.add(e),e.operator==="Assign"&&k(e.ops[0])&&t.has(e.ops[0].symbol))return e.ops[0].symbol;for(let o of e.ops){let a=al(o,t,r);if(a!==void 0)return a}}}function bn(e,t){if(t.length===0)return e;let r=e.language==="wgsl",o=new Map(t.map(a=>{let n=a.ref??a.name;return[a.name,lr($t(a.type))?`${r?"f32":"float"}(${n})`:n]}));return{...e,var:a=>o.get(a)??e.var(a),...p.withBoundScope(e,[...o.keys()])}}function Wc(e,t){let r=new RegExp(`(?<![\\w.])${t}(?!\\w)`);for(let o of e.split(`
`))if(r.test(o))return o.startsWith(`${t} = `)?!r.test(o.slice(t.length+3)):!1;return!1}function it(e){return nl(e,!1)===zt(!1)}function $n(e){let t=/^vec([234])/.exec(e);return t===null?1:Number(t[1])}function so(e){var t;if(e=K(e),typeof e!="string"){if(e.kind==="tuple")return e.elements.every(r=>it(r.type))?e.elements.length:void 0;if(e.kind==="list"&&((t=e.dimensions)==null?void 0:t.length)===1)return it(e.elements)?e.dimensions[0]:void 0}}function nl(e,t){if(e===void 0||e==="unknown"||e==="any")return zt(t);if(e=K(e),B(e,"color"))return ce(3,t);if(rt(e))return ce(2,t);if(B(e,"boolean"))return"bool";if(B(e,"number"))return zt(t);let r=so(e);if(r!==void 0&&r>=2&&r<=4)return ce(r,t)}function ye(e,t){let r=lt(e);if(r!==void 0)return lr(r.value)?zt(t):r.value&&Mr(r.value,t);if(k(e)&&p.isLocalBoolean(e.symbol))return"bool";if((!k(e)||!p.localShapeFrameOf(e.symbol))&&(B(ee(e),"color")||oi(e)!==void 0))return ce(3,t);if(p.isComplexValued(e))return ce(2,t);let o=p.aggregateComponentCount(e);if(o!==void 0)return o<2||o>4?void 0:Zc(e)?ce(o,t):void 0;if(!p.isNonScalarShape(e))return e.type.matches("boolean")?"bool":zt(t)}function Zc(e){if(_(e,"Tuple")||_(e,"List"))return e.ops.every(r=>it(ee(r)));let t=ee(e);return typeof t!="string"&&(t.kind==="tuple"||t.kind==="list")?so(t)!==void 0:!0}var il=new WeakMap;function Yc(e){let t=new Set,r=o=>{var n;if(k(o)&&t.has(o.symbol))return ce(3,e);let a=G(o);if(a==="matrix"){let i=fa(o);if(i===void 0)return;let[l,s]=i;return e?`mat${s}x${l}f`:l===s?`mat${s}`:`mat${s}x${l}`}if(a==="array"){let i=ee(o),l=typeof i!="string"&&i.kind==="list"&&((n=i.dimensions)==null?void 0:n.length)===1?i.dimensions[0]:void 0;return l===void 0||!(l>0)?void 0:e?`array<f32, ${l}>`:`float[${l}]`}return ye(o,e)};return il.set(r,t),r}var Kc=["strict"],Jc={vertex:new Set(["gl_VertexID","gl_InstanceID","gl_Position","gl_PointSize","gl_ClipDistance","gl_DepthRange"]),fragment:new Set(["gl_FragCoord","gl_FrontFacing","gl_PointCoord","gl_FragDepth","gl_PrimitiveID","gl_SampleID","gl_SamplePosition","gl_Layer","gl_ViewportIndex","gl_ClipDistance","gl_DepthRange"]),compute:new Set(["gl_NumWorkGroups","gl_WorkGroupID","gl_LocalInvocationID","gl_GlobalInvocationID","gl_LocalInvocationIndex","gl_WorkGroupSize"])},Xc={vertex:[{name:"gl_Position",type:"vec4"},{name:"gl_PointSize",type:"float"}],fragment:[{name:"gl_FragDepth",type:"float"}]},Qc={vertex:{gl_VertexID:"int",gl_InstanceID:"int",gl_Position:"vec4",gl_PointSize:"float",gl_ClipDistance:"float[]"},fragment:{gl_FragCoord:"vec4",gl_FrontFacing:"bool",gl_PointCoord:"vec2",gl_FragDepth:"float",gl_PrimitiveID:"int",gl_SampleID:"int",gl_SamplePosition:"vec2",gl_Layer:"int",gl_ViewportIndex:"int",gl_ClipDistance:"float[]"}};function ll(e){return e.trim().replace(/^((lowp|mediump|highp|flat|smooth|noperspective|centroid)\s+)+/,"")}function ep(e){let t=ll(e);if(/^d?mat[234](x[234])?([fh]|<\s*\w+\s*>)?$/.test(t))return{kind:"matrix",spelling:t};if(/^array\s*<.*>$/.test(t)||/\[\s*\d*\s*\]$/.test(t))return{kind:"array",spelling:t}}var tp=new Set(["Add","Subtract","Multiply","Divide","Negate","Power","Square","Sqrt","Root","Exp","Ln","Log","Abs","Sign","Floor","Ceil","Round","Truncate","Fract","Mod","Sin","Cos","Tan","Arcsin","Arccos","Arctan","Sinh","Cosh","Tanh"]),rp=new Set(["Less","LessEqual","Greater","GreaterEqual","Equal","NotEqual","And","Or","Not"]);function Jt(e,t){if(p.isComplexValued(e))return;let r=a=>{let n=Jt(a,t);return n!==void 0&&"element"in n&&n.element==="f"&&n.width===1};if(V(e))return{element:"f",width:1};if(k(e)){let a=lt(e);return a!==void 0?lr(a.value)?{element:"f",width:1}:a.value??ep(a.spelling):e.symbol==="True"||e.symbol==="False"?{element:"b",width:1}:e.isConstant===!0&&e.type.matches("real")?{element:"f",width:1}:void 0}if(!_(e))return;let o=e.operator;if(o==="Matrix"){let a=fa(e);if(a===void 0)return;let[n,i]=a;if(i===1){let l=e.ops[0];return(_(l)?l.ops.map(s=>_(s)?s.ops[0]:s):[]).every(r)?n>=2&&n<=4?{element:"f",width:n}:{kind:"array",spelling:t?`array<f32, ${n}>`:`float[${n}]`}:void 0}return n!==i||n>4?i>=2&&i<=4?{kind:"array",spelling:t?`array<vec${i}f, ${n}>`:`vec${i}[${n}]`}:void 0:{kind:"matrix",spelling:t?`mat${i}x${n}f`:`mat${i}`}}if(o==="Tuple"||o==="List"){if(!e.ops.every(r))return;let a=e.nops;return a>=2&&a<=4?{element:"f",width:a}:{kind:"array",spelling:t?`array<f32, ${a}>`:`float[${a}]`}}if(tp.has(o))return e.nops>0&&e.ops.every(r)?{element:"f",width:1}:void 0;if(rp.has(o))return e.nops>0&&e.ops.every(a=>{let n=Jt(a,t);return n!==void 0&&"element"in n&&n.width===1})?{element:"b",width:1}:void 0;if(o==="If"&&e.nops===3){let a=Jt(e.ops[1],t),n=Jt(e.ops[2],t);if(a!==void 0&&n!==void 0&&"element"in a&&"element"in n&&a.element===n.element&&a.width===n.width)return a}}function op(e,t,r){let o=t.find(c=>c.name===e);if(o!==void 0)return{type:$t(o.type)};let a=/^(.+)\.([a-z]{1,4})$/.exec(e),n=a===null?void 0:t.find(c=>c.name===a[1]);if(a===null||n===void 0){let c=t.length===0?"This shader declares no outputs.":`The outputs are ${t.map(h=>`"${h.name}" (\`${h.type}\`)`).join(", ")}.`,m=t.find(h=>{var d;return(((d=$t(h.type))==null?void 0:d.width)??1)>=2});return{error:`"${e}" is not an output of the shader. A body statement must assign a declared output, or components of a vector output${m===void 0?"":` (\`${m.name}.x\`)`}. ${c}`}}let i=a[2],l=$t(n.type),s=c=>({error:`"${e}" selects the components "${i}" of the output "${n.name}" (\`${n.type}\`), but ${c}.`});if(l===void 0||l.width<2)return s("the output is not a vector");let f=r?["xyzw","rgba"]:["xyzw","rgba","stpq"],u=f.find(c=>[...i].every(m=>c.includes(m)));return u===void 0?s(`these letters are not all from one of the sets ${f.map(c=>`"${c}"`).join(", ")}`):[...i].some(c=>u.indexOf(c)>=l.width)?s(`the vector has only ${l.width} components`):new Set(i).size!==i.length?s("an assignment cannot write a component more than once"):{type:{element:l.element,width:i.length},base:n.name,letters:i}}function wn(e,t,r){return e.width!==t.width?!1:e.element===t.element?!0:r===void 0?!1:t.element==="f"?e.element==="i"||e.element==="u":r>=400&&e.element==="i"&&t.element==="u"}var sl=class{constructor(){ie(this,"_functionsMemo");ie(this,"targetExtension");ie(this,"currentUserFunctions")}getOperators(){return yt}getFunctions(){var t;let e=this.getLanguageSpecificFunctions();return((t=this._functionsMemo)==null?void 0:t.languageSpecific)!==e&&(this._functionsMemo={languageSpecific:e,merged:Object.assign(Object.create(null),St,e)}),this._functionsMemo.merged}getConstants(){return Dc}getShapeRules(){return{scalarGenTypeSlots:new Map([["mix",new Set([2])],["refract",new Set([2])]]),mandatoryScalarSlots:new Map([["refract",new Set([2])]]),vectorOnlySlots:new Map([["cross",new Set([0,1])],["dot",new Set([0,1])],["faceForward",new Set([0,1,2])],["normalize",new Set([0])],["reflect",new Set([0,1])],["refract",new Set([0,1])]]),matrixArithmetic:(e,t)=>e==="*"||t&&(e==="+"||e==="-"),matrixNegate:!1}}createTarget(e={}){let t=this.getFunctions(),r=this.getConstants(),o=this.languageId==="wgsl"?"vec2f":"vec2",a=this.getShapeRules(),n={language:this.languageId,isRealOnlyLowering:af,supportedModes:Kc,loweredSymbolType:Yc(this.languageId==="wgsl"),maxInlineElements:qt,gpuShapeRules:a,beginCompilation:Vf,hoistScalarInvariants:!0,unrollComprehensions:!0,appliesFunctionLiteralsOnly:!0,assignmentValue:(i,l,s)=>B(ee(i),"color")?Fe("Assign",i,f=>f===i?l:p.compileValueOperand(f,s),s):l,cseCanMaterialize:jt,cseMaterialize:(i,l,s,f)=>{if(!jt(f))return!1;let u=ye(i,f.language==="wgsl");return u===void 0?!1:(p.hoistStatement(f,f.language==="wgsl"?`let ${l}: ${u} = ${s};`:`${u} ${l} = ${s};`),!0)},bareStatementBlocks:this.languageId==="glsl"||this.languageId==="wgsl",recompileStatement:Eu,lazyOperand:(i,l,s)=>je(i,l,s),valueBlock:(i,l,s,f,u)=>{if(!p.canHoist(f)||vt.has(f.hoist))return;let c=u!==void 0&&p.foldValueImpure(u);c&&De("Block",[u],f);let m=f.language==="wgsl",h=ye(i,m);if(h===void 0)return;let d=p.tempVar(f),g=p.joinShaderStatements([...l,`${d} = ${s}`]).split(`
`).map(v=>`  ${v}`).join(`
`);return p.hoistStatement(f,m?`var ${d}: ${h};`:`${h} ${d};`,`{
${g}
}`),c&&qe([u],f),d},mangleId:i=>He(i,this.languageId),selection:(i,l,s)=>Hu(i,l,s),broadcastUnary:(i,l,s,f)=>Du(i,l,s,f),checkOperandShapes:(i,l,s)=>Ui(i,l,s,a,f=>this.preambleFor(f),t[i]),operators:i=>yt[i],functions:i=>t[i],constant:i=>i==="ImaginaryUnit"?`${o}(0.0, 1.0)`:r[i],var:i=>{if(i==="ImaginaryUnit")return`${o}(0.0, 1.0)`;if(i in r)return r[i]},string:i=>{throw new Error(`Could not compile the string literal ${JSON.stringify(i)}: it is not supported on the ${this.languageId} target: the shader languages have no text type — no string, no character, no grapheme-cluster indexing — so there is no value a quoted literal could lower to.`)},number:i=>ke(i,this.languageId),complex:(i,l)=>`${o}(${ke(i,this.languageId)}, ${ke(l,this.languageId)})`,absence:{numeric:{make:()=>Ce({language:this.languageId})}},indent:0,ws:i=>i??"",preamble:"",declare:(i,l)=>{let s=l??(this.languageId==="wgsl"?"f32":"float"),f=this.languageId==="wgsl"?nn(s):void 0;if(f!==void 0&&f>dt)throw new Error(`Could not compile \`Block\`: the local "${i}" (\`${s}\`, ${f} bytes) is a function-scope variable, and WGSL guarantees only ${dt} bytes of them per function. Read the list where it is, from a storage buffer (the storage kind 'storage-buffer'), instead of copying it into a local.`);return this.languageId==="wgsl"?`var ${i}: ${s}`:`${s} ${i}`},block:i=>{if(i.length===0)return"";let l=i.length-1;if(/^\s*(for|while)\b/.test(i[l]))throw new Error(`Could not compile \`${this.languageId.toUpperCase()}\`: a Loop (or other statement-form construct) cannot be the final statement of a block — a shader block must evaluate to a typed value.`);let s=this.languageId==="wgsl"?/^([^\s()[\]{}'"=,:;]+) = /.exec(i[l]):null;return s!==null?i.push(`return ${s[1]}`):i[l]=`return ${i[l]}`,p.joinShaderStatements(i)},naming:{counter:0,usedNames:new Set},...e};if(n.constantFold!==!1&&n.foldEmittedConstant===void 0){let i=os(n.varsKeys,n.var);n.foldEmittedConstant=(l,s)=>as(s,i)}return Gf(n),n}withTargetExtension(e,t){let r=this.targetExtension;this.targetExtension=e;try{return t()}finally{this.targetExtension=r}}emittedUserFunctionNames(){var e,t;return[...((t=(e=this.currentUserFunctions)==null?void 0:e.defs)==null?void 0:t.keys())??[]]}createTargetFor(e,t,r={}){var f;let o=this.createTarget(r),a=this.targetExtension;a!==void 0&&(a.storage!==void 0&&(o.storage=new Map([...o.storage??[],...a.storage])),o.storageRead=a.storageRead,o.hostInputVars=a.hostInputVars,a.onReturn!==void 0&&(o.onReturn=a.onReturn));let n=0;o.checkDefinitionBody=(u,c,m)=>{let h=c.cse,d={...co(u,{...h==null?void 0:h.harvestOptions,admitPureUserFunctions:!0}),share:m&&(h==null?void 0:h.enabled)===!0},g=mo(u,d);if(m||(n+=g),g>Qe||n>Qe)throw new Error(`Could not compile: the ${this.languageId.toUpperCase()} code of the user-defined functions that the expression calls would have more than ${Qe.toLocaleString("en-US")} nodes. A subexpression that several paths reach is written once for each path when the shader cannot compute it once: the paths go through different branches of an \`If\`, the subexpression reads a \`vars\` source that is not a variable or a field of a variable (\`u.c\`), it is not pure, or the \`cse\` option is false. A call that is written in place of its definition is written in full at each call site.`)};let i=Uf(e);if(i.size>0){let u=o.mangleId;o.mangleId=c=>{if(i.has(c))throw new Error(`Could not compile \`${c}\`: the symbol is text-typed, which is not supported on the ${this.languageId} target: the shader languages have no text type — no string, no character, no grapheme-cluster indexing — so it would be emitted as a bare identifier and declared as a numeric uniform.`);return u?u(c):c}}let l=o.storage;if(l!==void 0&&l.size>0){let u=o.var,c=o.mangleId,m=this.languageId;o.var=h=>(an(h,l,m),u(h)),o.mangleId=h=>(an(h,l,m),c?c(h):h)}let s=Gt(o);if(s.stage=t,s.hostFrame=((f=e==null?void 0:e.engine)==null?void 0:f._randomFrame)!==void 0,r.naming===void 0&&(o.naming=p.newNamingContext(e,[o.preamble])),this.currentUserFunctions=void 0,!("userFunctions"in r)){let u=this.newUserFunctions();u.root=o,o.userFunctions=u,this.currentUserFunctions=u}return o}userFunctionDefs(e){let t=this.currentUserFunctions,r=t==null?void 0:t.defs;return!t||!r||r.size===0||(p.pruneUnreferencedVariantBases(t,e),r.size===0)?"":[...r.values()].join(`

`)+`
`}newUserFunctions(){let e=this.languageId,t=e==="wgsl",r=new Map,o=(n,i,l,s)=>this.declareGPUFunction(n,i,l,s),a=(n,i,l,s,f)=>{if(s.length===0||l.ret!==(t?"f32":"float"))return;let u=s[0].engine;if(!p.userFunctionParamsAreScalar(u,n))return;let c,m,h=s.map((b,$)=>{if(l.complex[$]||l.colors[$])return;let z=ye(b,t);if(z===l.params[$])return!1;if(l.params[$]!==(t?"f32":"float")||z===void 0||!/^vec[234]f?$/.test(z)||(t?!z.endsWith("f"):z.endsWith("f"))||!p.isShaderVectorListArg(b))return;let P=$n(z);if(p.aggregateComponentCount(b)===P&&!(c!==void 0&&c!==P))return c=P,m=z,!0});if(c===void 0||m===void 0||h.some(b=>b===void 0))return;let d=f.userFunctions;if(d===void 0)return;let g=h.map(b=>b?"1":"0").join(""),v=p.registryHelperName(d,`${n}#each${c}_${g}`);if(!d.defs.has(v)){let b=s.map((P,N)=>[`a${N}`,h[N]?m:l.params[N]]),$=["x","y","z","w"].slice(0,c),z=`${m}(${$.map(P=>`${i}(${s.map((N,j)=>h[j]?`a${j}.${P}`:`a${j}`).join(", ")})`).join(", ")})`;d.defs.set(v,o(v,m,b,z))}return`${v}(${s.map(b=>p.compileValueOperand(b,f)).join(", ")})`};return{defs:new Map,compiling:new Set,lowering:{noRecursion:!0,staticReturnType:!0,define:({id:n,name:i,params:l,body:s,literal:f,target:u,parameterTypes:c,extraParams:m})=>{He(i,e);for(let L of l)He(L,e);let h=m??[];for(let L of h)He(L.name,e);let d=f.engine,g=_(f)?f.ops.slice(1):[],v=new Map,b=new Map,$=[],z=[],P=l.map((L,F)=>{var Z,Y;let M=(c==null?void 0:c[F])??p.userFunctionParamType(d,n,F),C=(Y=(Z=g[F])==null?void 0:Z.type)==null?void 0:Y.type,E=M===void 0||M==="unknown"?C:M,T=nl(E,t);if($.push(E!==void 0&&B(K(E),"color")),T===void 0)throw new Error(`Could not compile \`${n}\`: parameter "${L}" has no static ${e.toUpperCase()} type — only scalars, booleans, colors, complex values and 2–4 component vectors have one, and a shader function signature must be fully typed. Declare a narrower signature for "${n}".`);let R=E!==void 0&&rt(E),q=R?2:$[F]?3:so(E??"unknown")??0;return v.set(L,R),z.push(R),b.set(L,T==="bool"?p.LOCAL_BOOLEAN:q>=2?q:p.LOCAL_SCALAR),T}),N=p.withLocalShapeFrame(v,b,()=>h.map(L=>{let F=ye(L.expr,t);if(F===void 0)throw new Error(`Could not compile \`${n}\`: the hoisted value \`${L.expr.toString()}\` has no static ${e.toUpperCase()} type, so no variant of "${n}" takes it as a parameter.`);return{shader:F,complex:p.isComplexValued(L.expr)}}),!0);h.forEach((L,F)=>{let{shader:M,complex:C}=N[F],E=C?2:$n(M);v.set(L.name,C),b.set(L.name,M==="bool"?p.LOCAL_BOOLEAN:E>=2?E:p.LOCAL_SCALAR)});let j=Au(n,l,P,s,u,t),{ret:x,code:w}=p.withLocalShapeFrame(v,b,()=>{let L=ye(s,t);if(L===void 0)throw new Error(`Could not compile \`${n}\`: the return value has no static ${e.toUpperCase()} type — only scalars, booleans, colors, complex values and 2–4 component vectors have one.`);let F=p.compileFunctionBody(s,{...u,gpuParameterFacts:j,onReturn:M=>{let C=M===void 0?void 0:ye(M,t);if(C!==L)throw new Error(`Could not compile \`${n}\`: a \`Return\` in this body yields `+(C===void 0?`a value with no static ${e.toUpperCase()} type`:`a "${C}" value`)+`, but "${n}" is declared to return "${L}" (the shape of the body's own final value). ${e.toUpperCase()} has no implicit conversion between them, and a shader function has a single return type. Make every \`Return\` — and the body's final value — the same shape.`)}});return p.recordUserFunctionLane(u,n,i,s),{ret:L,code:F}},!0);ho(n,w,e);let I=[...l,...h.map(L=>L.name)],S=[...P,...N.map(L=>L.shader)];return r.set(i,{names:I,params:S,colors:[...$,...h.map(()=>!1)],complex:[...z,...N.map(L=>L.complex)],ret:x}),o(i,x,I.map((L,F)=>[L,S[F]]),w)},call:({id:n,name:i,args:l,target:s,held:f})=>{let u=r.get(i);if(u===void 0)throw new Error(`Internal: no synthesized signature for "${n}"`);let c=f===void 0?l:[...l,...f];if(c.length!==u.params.length)throw new Error(`Could not compile \`${n}\`: called with ${c.length} argument(s) but declared with ${u.params.length} — a ${e.toUpperCase()} call must match its declaration exactly (there are no optional or variadic parameters).`);if(f===void 0){let h=a(n,i,u,c,s);if(h!==void 0)return h}let m=c.map((h,d)=>{let g=ye(h,t),v=g===void 0?lt(h):void 0;if(v!==void 0)throw new Error(`Could not compile \`${n}\`: argument ${d+1} \`${h.toString()}\` is declared "${v.spelling}" by the caller — a type with no static ${e.toUpperCase()} value shape here (only scalars, booleans and 2–4 component vectors have one), so it cannot be matched against parameter "${u.names[d]}" (declared "${u.params[d]}").`);if(g===void 0)throw new Error(`Could not compile \`${n}\`: argument ${d+1} is a collection with no static ${e.toUpperCase()} shape (only 2–4 component vectors have one), and a shader has no runtime broadcast dispatch to apply "${n}" element-wise.`);if(u.complex[d]&&g===(t?"f32":"float")&&g!==u.params[d])return`${oe(s)}(${p.compileValueOperand(h,s)}, 0.0)`;if(g!==u.params[d])throw new Error(`Could not compile \`${n}\`: argument ${d+1} \`${h.toString()}\` lowers to "${g}" but parameter "${u.names[d]}" is declared "${u.params[d]}" — ${e.toUpperCase()} has no implicit conversion between them. Declare a matching signature for "${n}".`);return u.colors[d]?Fe(n,h,b=>p.compileValueOperand(b,s),s):p.compileValueOperand(h,s)});return`${i}(${m.join(", ")})`},value:({id:n})=>{throw new Error(`Could not compile \`${n}\`: a user-defined function cannot be used as a VALUE on target '${e}' — the shader languages have no function values (no higher-order operands, no function pointers). Call it instead.`)}}}}declareGPUFunction(e,t,r,o){let a=this.languageId==="wgsl"?`fn ${e}(${r.map(([n,i])=>`${n}: ${i}`).join(", ")}) -> ${t}`:`${t} ${e}(${r.map(([n,i])=>`${i} ${n}`).join(", ")})`;if(o.includes(`
`)){let n=o.split(`
`).map(i=>`  ${i}`).join(`
`);return`${a} {
${n}
}`}return`${a} {
  return ${o};
}`}compileDeclaredFunctionBody(e,t,r,o){let a=t.map(([c,m])=>({name:c,type:m})),n=new Map,i=this.createTargetFor(e,void 0,{constantFold:r==null?void 0:r.constantFold,inputWrites:new Set,inputLocals:n}),l=i.var;i.var=c=>n.get(c)??l(c);let s=p.namingContext(i);for(let[c]of t)s.usedNames.add(c);for(let c of o??[])n.set(c,p.tempVar(i));let f=bn(i,a),u=p.withLocalShapeFrame(new Map,vn(a),()=>p.compileFunctionBody(e,f));if(ho("this function body",u,this.languageId),o===void 0&&i.inputWrites.size>0)return this.compileDeclaredFunctionBody(e,t,r,[...i.inputWrites]);if(n.size>0){let c={};p.withReferences(c,e,f),u=this.withInputLocalCopies(u,n,c.freeSymbolTypes)}return u}compile(e,t={}){let r=t.storage===void 0?void 0:ta(t.storage,[e],this.createTarget(),{vars:t.vars,functions:t.functions});try{return Vr(e,t.vars,()=>ai(e,t,o=>this.compileOrThrow(o,t,r)))}catch(o){if(Xt(o,e.engine._deadlineFrame),t.fallback!==!0)throw o;let a=o.message;return console.warn(`Compilation fallback for "${e.operator}" (target: ${this.languageId}): ${a}`),p.buildInterpreterFallback(e,a,this.languageId,this.createTarget(),t.vars?new Set(Object.keys(t.vars)):void 0,pt(o,a))}}compileOrThrow(e,t={},r,o){var x;let a=e;if(this.languageId!=="wgsl"){for(let[w,I]of r??[])if(I==="storage-buffer")throw new Error(`Could not compile \`${w}\`: the storage kind 'storage-buffer' of "${w}" is not supported on the ${this.languageId} target, because WebGL2 has no storage buffers. Compile to 'wgsl', or give "${w}" the storage kind 'sampler2D'.`)}e=qo(e);let n=ns(void 0,t.functions),i,l=e,s=()=>i??(i=Wo(l,t.vars)),f=()=>s().all;t.vars!==void 0&&Df(t.vars,()=>s().written,f);let u=w=>{var I;return us((I=t.vars)==null?void 0:I[w],/^[A-Za-z_][A-Za-z0-9_]*$/.test(w)?w:void 0,(S,L)=>Hf(S,L,w,t.vars??{},f))};e=To(e,{skipHeads:n,iterationBudget:t.iterationBudget,readsLiveSource:u,unrollComprehensions:!0});let{functions:c,vars:m}=t,h=this.getFunctions(),d=this.getConstants(),g=this.languageId==="wgsl"?"vec2f":"vec2",v=new Map,b=this.createTargetFor(e,void 0,{inputWrites:new Set,inputLocals:v,varsKeys:m?new Set(Object.keys(m)):void 0,foldExcludedOps:c?new Set(Object.keys(c)):void 0,unrollSkipHeads:n,constantFold:t.constantFold,storage:r,storageBufferBindings:ls(t.storage),storageBuffersRead:new Map,mode:t.mode,functions:w=>{if(c&&Object.hasOwn(c,w)){let I=is(c[w]);if(typeof I=="string")return I;if(typeof I=="function")return I.name||w}return h[w]},constant:w=>w==="ImaginaryUnit"?`${g}(0.0, 1.0)`:d[w],var:w=>{let I=v.get(w);if(I!==void 0)return I;if(m&&Object.hasOwn(m,w)){let S=m[w];return typeof S=="string"&&/^[A-Za-z_]\w*$/.test(S)&&He(S,this.languageId),S}if(w==="ImaginaryUnit")return`${g}(0.0, 1.0)`;if(w in d)return d[w]},naming:p.newNamingContext(e,[t.preamble,...m?Object.values(m):[]])});for(let w of o??[])v.set(w,p.tempVar(b));e=To(hu(p.inlineCollectionValuedCallsAtRoot(e,b,"list<any>"),b,{isOverridden:w=>c!==void 0&&Object.hasOwn(c,w)||m!==void 0&&Object.hasOwn(m,w)}),{skipHeads:n,iterationBudget:t.iterationBudget,readsLiveSource:u,unrollComprehensions:!0,explicitPointNorm:w=>{let I=ti(w,b);return typeof I=="string"?void 0:I}}),m&&(Gt(b).varNames=new Set(Object.keys(m)));let $={isOverriddenOperator:w=>c!==void 0&&Object.hasOwn(c,w),isStringVar:u,isVarsKey:w=>m!==void 0&&Object.hasOwn(m,w)};if(mo(e,{...co(e,{...$,admitPureUserFunctions:!0}),share:t.cse!==!1})>Qe)throw new Error(`Could not compile: the ${this.languageId.toUpperCase()} code for this expression would have more than ${Qe.toLocaleString("en-US")} nodes. A subexpression that several paths reach is written once for each path when the shader cannot compute it once: the paths go through different branches of an \`If\`, the subexpression reads a \`vars\` source that is not a variable or a field of a variable (\`u.c\`), it is not pure, or the \`cse\` option is false.`);p.openCseSession(e,b,{enabled:t.cse,...$}),Nu(e,b);let z=p.compileCseRoot(e,b,0,()=>p.compileFunctionBody(e,b));if(ho("this expression",z,this.languageId),o===void 0&&b.inputWrites.size>0)return this.compileOrThrow(a,t,r,[...b.inputWrites]);let P={target:this.languageId,success:!0,code:z},N=this.preambleFor(z);if(b.storageBufferBindings!==void 0){let w=xf(`${z}
${N}`,b.storageBufferBindings,b.storageBuffersRead??new Map);w.layouts.length>0&&(P.storageBuffers=w.layouts,N=w.declarations+N)}N&&(P.preamble=N);let j=Xs(b,`${z}
${N??""}`);j.bounds.length>0&&(P.float32Bounds=j.bounds),j.warnings.length>0&&(P.warnings=j.warnings),p.withReferences(P,e,b,m?new Set(Object.keys(m)):void 0);for(let w of P.storageBuffers??[]){let I=(x=P.freeSymbolTypes)==null?void 0:x[w.symbol];I!==void 0&&(I.lowered=w.struct)}return v.size>0&&(P.code=this.withInputLocalCopies(P.code,v,P.freeSymbolTypes,w=>m!==void 0&&Object.hasOwn(m,w)?m[w]:w)),P}withInputLocalCopies(e,t,r,o=a=>a){var s,f,u,c;let a=this.languageId==="wgsl",n=[...((f=(s=this.currentUserFunctions)==null?void 0:s.defs)==null?void 0:f.values())??[]].join(`
`),i=[];for(let[m,h]of t){if(new RegExp(`\\b${h}\\b`).test(n))throw new Error(`Could not compile \`Assign\`: the body writes "${m}", an input of the shader, and a user-defined function that the body calls reads "${m}". The body writes a local copy of the input, because the shader cannot write an input, and the function, which is declared outside the body, cannot read that local.`);let d=(u=r==null?void 0:r[m])==null?void 0:u.lowered;if(d===void 0)throw new Error(`Could not compile \`Assign\`: the body writes "${m}", an input of the shader, and the shader type of "${m}" is not known, so the local copy that the body writes cannot be declared.`);let g=a?nn(d):void 0;if(g!==void 0&&g>dt)throw new Error(`Could not compile \`Assign\`: the body writes "${m}", an input of the shader, so it reads and writes a local copy of it, and the copy (\`${d}\`, ${g} bytes) is larger than the ${dt} bytes of function-scope variables that WGSL guarantees per function. Write a new name instead of "${m}", or read "${m}" from a storage buffer (the storage kind 'storage-buffer'), which the body cannot write.`);let v=Wc(e,h)?"":` = ${o(m)}`;i.push(a?`var ${h}: ${d}${v};`:`${d} ${h}${v};`)}let l=e;if(!l.includes(`
`)){let m=(c=/^([A-Za-z_]\w*) = /.exec(l))==null?void 0:c[1];l=m!==void 0&&[...t.values()].includes(m)?`${l};
return ${m};`:`return ${l};`}return[...i,l].join(`
`)}preambleFor(e){let t=this.userFunctionDefs(e);t&&(e=`${e}
${t}`);let r="",o=this.languageId==="wgsl",a=Nc(e,this.languageId),n=!o&&a.includes("_gpu_inf(");n&&(r+=_n),r+=a;let i=Ef(e),l=vf(e),s=Pf(e),f=/_gpu_(hurwitz_)?zeta/.test(e),u=/_gpu_(lerch|poly_log)/.test(e),c=/_gpu_(di|tri|poly)gamma\(/.test(e);!o&&(e.includes("_gpu_nan")||i.length>0||l.length>0||s.length>0||f||u||c)&&(r+=Tc),!o&&!n&&(e.includes("_gpu_inf")||e.includes("_gpu_gamma")||/_gpu_ipi_\w+\(/.test(e)||e.includes("_gpu_tanpi")||f||u||c)&&(r+=_n);for(let m of i)r+=yf(m,o);for(let[m,h]of l)r+=_f(m,h,o);for(let m of s)r+=Sf(m);if(o)for(let[m,h]of Ff(e))r+=Lf(m,h);if(o){let m=Cf(e);for(let[h,d]of m.numbers)r+=zf(h,d);for(let[h,d,g]of m.points)r+=kf(h,d,g)}if(o){let m=su(e);m&&(r+=m,e=`${e}
${m}`)}r+=Af(e,o);for(let m of Hc(e))r+=m==="scalar"?o?Rc:qc:Uc(m,o);if(r+=pe(e,o?Pu:Lu),o&&(r+=pe(e,Fu)),r+=pe(e,o?qu:Mu),r+=pe(e,o?Bc:Oc),r+=pe(e,o?Vc:Gc),o||(r+=pe(e,Js)),r+=pe(f||u?`${e} _gpu_gamma(`:e,o?Kf:Yf),r+=pe(e,o?Xf:Jf),r+=pe(u?`${e} _gpu_zeta_pow( _gpu_hurwitz_zeta(`:e,o?ec:Qf),r+=pe(e,o?rc:tc),r+=pe(e,o?ac:oc),e.includes("_gpu_heaviside")&&(r+=this.languageId==="wgsl"?ic:nc),e.includes("_gpu_sinc")&&(r+=this.languageId==="wgsl"?sc:lc),e.includes("_gpu_fresnel")&&(r+=this.languageId==="wgsl"?fc:uc),e.includes("_gpu_fresnelC")&&(r+=this.languageId==="wgsl"?pc:cc),e.includes("_gpu_fresnelS")&&(r+=this.languageId==="wgsl"?hc:mc),r+=pe(e,o?gc:dc),r+=pe(e,o?vc:_c),e.includes("_gpu_rnd_draw")){let m=[...new Set(e.match(new RegExp(`${Ar}\\d+`,"g"))??[])].sort((h,d)=>Number(h.slice(Ar.length))-Number(d.slice(Ar.length)));r+=`
`+m.map(h=>this.languageId==="wgsl"?`var<private> ${h}: u32 = 0u;
`:`uint ${h} = 0u;
`).join(""),r+=pe(e,o?xc:wc)}if(r+=pe(e,o?$c:bc),r+=pe(e,o?zc:yc),r+=pe(e,o?Ic:Fc),o){let m=`${r}
${e}`;new RegExp("(?<![\\w$])_gpu_inf\\(").test(m)&&(r=Mc+r),new RegExp("(?<![\\w$])_gpu_nan\\(").test(m)&&(r=rl+r)}return t?r?`${r}
${t}`:t:r}compileToSource(e,t={}){if(Rt("compileToSource()",e,this.languageId),t.storage!==void 0&&Object.keys(t.storage).length>0)throw new Error("compileToSource() does not support the `storage` option: a sampler-backed read needs a helper declaration, and this route returns a bare expression with no preamble channel. Use `compile()`, whose result carries the preamble.");let r=p.compile(e,this.createTargetFor(e,void 0,{userFunctions:void 0,constantFold:t.constantFold}));return Ra("compileToSource()",r,this.languageId),r}compileShaderBody(e,t,r=[],o,a=[],n=[],i){var N,j;let l=this.languageId==="wgsl";if(t==="compute"&&e.length>0)throw new Error(`Could not compile the body statement "${e[0].variable}" of \`compileShader()\`: a compute shader from \`compileShader()\` cannot write a result. It has no outputs and no storage buffer, so the statement would assign a name that the shader does not declare. To compute values on the GPU, use \`compile()\` or \`WGSLTarget.compileFieldFunction()\`.`);let s=[...n,...l?[]:Xc[t]??[]],f=e.map(x=>{let w=op(x.variable,s,l);if("error"in w)throw new Error(`Could not compile the body statement "${x.variable}" of \`compileShader()\`: ${w.error}`);return w});e=e.map(x=>({...x,expression:qo(x.expression)}));let u=0;for(let x of e)u+=mo(x.expression,{...co(x.expression),share:!1});if(u>Qe)throw new Error(`Could not compile \`compileShader()\`: the ${this.languageId.toUpperCase()} code of the body statements would have more than ${Qe.toLocaleString("en-US")} nodes. A subexpression that several paths reach is written once for each path in a body statement. Assign the subexpression to a variable of its own (\`Block\`).`);let c=new Set;for(let x of r){if(c.has(x.name))throw new Error(`Could not compile: the shader declaration \`${x.name}\` is declared more than once (as an input and as a uniform): two storage classes cannot share one name, and a body referencing it names neither unambiguously. Rename one of them.`);c.add(x.name)}let m=[...r];if(!l)for(let x of[...n,...Object.entries(Qc[t]??{}).map(([w,I])=>({name:w,type:I}))])c.has(x.name)||(c.add(x.name),m.push({name:x.name,type:x.type}));let h=this.createTargetFor((N=e[0])==null?void 0:N.expression,t,{constantFold:o,naming:p.newNamingContext(e.map(x=>x.expression),e.map(x=>x.variable))}),d=new Set,g=!1,v=h.var.bind(h);h.var=x=>{let w=v(x);return g&&w===void 0&&d.add(x),w};let b=bn(h,m);g=!0;let $=p.withLocalShapeFrame(new Map,vn(m),()=>e.map((x,w)=>{Rt(`compileShader() body statement "${x.variable}"`,x.expression,this.languageId);let I=al(x.expression,new Set(r.map(O=>O.name)));if(I!==void 0)throw new Error(`Could not compile the body statement "${x.variable}" of \`compileShader()\`: it assigns "${I}", a declared input or uniform of the shader, which is read-only in ${this.languageId.toUpperCase()}. Assign a local copy of it instead (\`Block(y ≔ ${I}; y ≔ y + 1; y)\`).`);let S=p.compileStatementBody(x.expression,b),{stmts:L}=S,{code:F}=S;Ra(`compileShader() body statement "${x.variable}"`,F,this.languageId);let M=f[w].type,C=x.expression,E=k(C)?m.find(O=>O.name===C.symbol):void 0,T=E===void 0?void 0:$t(E.type),R=M!==void 0&&M.element!=="f"&&T!==void 0&&lr(T),q=R?T:Jt(C,l),Z=q===void 0?p.aggregateComponentCount(C):void 0,Y=O=>`Could not compile the body statement "${x.variable}" of \`compileShader()\`: the value ${O}, and the target "${x.variable}" has the type \`${Mr(M,l)}\`.`,J=`${this.languageId.toUpperCase()} does not convert the one to the other in an assignment. Give the value the type of the target, or declare the output with the type of the value.`;if(M!==void 0&&Z!==void 0&&Z>0&&Z!==M.width)throw new Error(`${Y(`has ${Z} components`)} ${J}`);if(R&&wn(T,M,i))F=E.ref??E.name;else if(M!==void 0&&q!==void 0&&(!("element"in q)||!wn(q,M,i))){let O=`has the type \`${"element"in q?Mr(q,l):q.spelling}\``;throw"element"in q&&q.element==="f"&&M.element!=="f"?new Error(`${Y(O)} \`compileShader()\` computes float values, and cannot assign an integer output. Declare the output with a float type (\`${Mr({element:"f",width:M.width},l)}\`).`):new Error(`${Y(O)} ${J}`)}let{base:X,letters:ae}=f[w];if(l&&X!==void 0&&ae!==void 0&&ae.length>1){if(q===void 0&&Z===void 0)throw new Error(`Could not compile the body statement "${x.variable}" of \`compileShader()\`: the number of components of the value cannot be determined, and WGSL assigns a target of ${ae.length} components one component at a time. Assign the whole output, or one component in each statement (\`${X}.${ae[0]}\`).`);let O=p.tempVar(b),te=[...ae].map((y,A)=>[`${X}.${y}`,`${O}.${"xyzw"[A]}`]),[ne,ue]=te.pop();return{variable:ne,code:ue,stmts:[...L,`let ${O} = ${F};`,...te.map(([y,A])=>`${y} = ${A};`)]}}return{variable:x.variable,code:F,stmts:L}}));g=!1;let z=new Set([...r.map(x=>x.name),...a]),P=new Set;for(let x of e)for(let w of p.analyzeReferences(x.expression,b,z).freeSymbols)!z.has(w)&&!(this.languageId==="glsl"&&((j=Jc[t])==null?void 0:j.has(w))===!0)&&d.has(w)&&P.add(w);if(P.size>0)throw new Error(`Could not compile \`compileShader()\`: the body reads ${[...P].map(x=>`"${x}"`).join(", ")}, which no input or uniform of the shader declares. The emitted ${this.languageId.toUpperCase()} would read an undeclared name. Declare each name as an input or a uniform, or assign it a value.`);return $}};function So(e,t,r="List"){io(r,e.length);let o=la(e);return o!==void 0?`vec${o}[${e.length}](${e.map(a=>t(a)).join(", ")})`:(Bt(e,e.length>=2&&e.length<=4?`vec${e.length}`:"float[]"),e.length===2?`vec2(${e.map(a=>t(a)).join(", ")})`:e.length===3?`vec3(${e.map(a=>t(a)).join(", ")})`:e.length===4?`vec4(${e.map(a=>t(a)).join(", ")})`:`float[${e.length}](${e.map(a=>t(a)).join(", ")})`)}var ul={__proto__:null,Inversesqrt:"inversesqrt",Mod:([e,t],r,o)=>{if(e===null||t===null)throw new Error("Could not compile `Mod`: missing argument");let a=()=>Q(t)===1?`fract(fract(${r(e)}))`:Ei(e,t,r,o)??`mod(${r(e)}, ${r(t)})`;return ia("Mod",e,Q(t)===1,r,o,G,a)??a()},List:(e,t)=>So(e,t,"List"),Matrix:(e,t)=>tl(e,t,r=>`vec${r}`,r=>`mat${r}`,r=>`float[${r}]`),Tuple:(e,t)=>So(e,t,"Tuple"),PointList:(e,t)=>(Bt(e,e.length>=2&&e.length<=4?`vec${e.length}`:"float[]"),So(e,t,"PointList"))};Ht(ul.Mod,ca("fract",1,1));var ap={scalarGenTypeSlots:new Map([["min",new Set([1])],["max",new Set([1])],["clamp",new Set([1,2])],["mix",new Set([2])],["step",new Set([0])],["smoothstep",new Set([0,1])],["mod",new Set([1])],["refract",new Set([2])]]),mandatoryScalarSlots:new Map([["refract",new Set([2])]]),vectorOnlySlots:new Map([["cross",new Set([0,1])]]),matrixArithmetic:()=>!0,matrixNegate:!0},n0=class extends sl{constructor(){super(...arguments);ie(this,"languageId","glsl")}getLanguageSpecificFunctions(){return ul}getShapeRules(){return ap}compileFunction(t,r,o,a,n){Rt("compileFunction()",t,this.languageId);let i=this.compileDeclaredFunctionBody(t,a,n),l=a.map(([u,c])=>`${c} ${u}`).join(", "),s=this.preambleFor(i),f=s?`${s}
`:"";if(i.includes(`
`)){let u=i.split(`
`).map(c=>`  ${c}`).join(`
`);return`${f}${o} ${r}(${l}) {
${u}
}`}return`${f}${o} ${r}(${l}) {
  return ${i};
}`}compileShader(t){let{type:r,version:o="300 es",inputs:a=[],outputs:n=[],uniforms:i=[],body:l,constantFold:s}=t;if(r!=="vertex"&&r!=="fragment")throw new Error(`Could not compile \`compileShader()\`: the GLSL target writes only vertex and fragment shaders, not a "${String(r)}" shader. GLSL ES 3.00 (WebGL 2) has no compute stage. For a compute shader, use the WGSL target.`);let f=Number.parseInt(o,10);if(!Number.isFinite(f)||f<300)throw new Error(`GLSL version "${o}" is not supported: ES 3.00+ (or desktop 3.30+) is required`);let u=`#version ${o}

`;r==="fragment"&&(u+=`precision highp float;
precision highp int;

`);for(let h of a)u+=`in ${h.type} ${h.name};
`;a.length>0&&(u+=`
`);for(let h of n)u+=`out ${h.type} ${h.name};
`;n.length>0&&(u+=`
`);for(let h of i)u+=`uniform ${h.type} ${h.name};
`;i.length>0&&(u+=`
`);let c=this.compileShaderBody(l,r,[...a,...i],s,n.map(h=>h.name),n,/es/i.test(o)?void 0:f),m=this.preambleFor(c.map(h=>[...h.stmts,h.code].join(`
`)).join(`
`));m&&(u+=`${m}
`),u+=`void main() {
`;for(let h of c){for(let d of h.stmts)u+=d.split(`
`).map(g=>`  ${g}
`).join("");u+=`  ${h.variable} = ${h.code};
`}return u+=`}
`,u}},Kr=1024,xn=65536,yn=/^[A-Za-z][A-Za-z0-9_]*$/;function ct(e){throw new Error(`Invalid option of compileFieldFunction(): ${e}`)}function ve(e){return{success:!1,diagnostic:e,function:"",helpers:{},paramsStructSource:"",params:[],paramsSize:0}}var np=`A parameter of a field function is a real or integer scalar, a point (a tuple of 2, 3 or 4 real numbers), or a numeric list of known length with at most ${Kr} elements, in the uniform parameter struct. A list of numbers or points of unknown length, or with more than ${Kr} elements, can be read from a storage buffer instead: \`storage: { <name>: { kind: 'storage-buffer', group, binding } }\`. A storage buffer cannot hold complex numbers, text, booleans or lists of lists either.`;function Se(e,t){return ve({code:"unsupported-parameter",kind:"capability",message:`Could not compile with \`compileFieldFunction()\`: the parameter "${e}" ${t}. ${np}`,binding:e})}function fl(e,t,r){return`_gpu_pat${r}_${e.length}_${e}_${t}`}function ip(e,t,r){let{guard:o,doc:a}=Ct(r,"wgsl","_gpu_i"),n=U(r,"wgsl");return`fn ${fl(e,t,r)}(_gpu_i: f32) -> f32 {
${a}
  if (${o}) {
    return _gpu_nan();
  }
  let _gpu_s = select(${n} + _gpu_i, _gpu_i - 1.0, _gpu_i > 0.0);
  let _gpu_e = floor(_gpu_s / 4.0);
  return ${e}.${t}[i32(_gpu_e)][i32(_gpu_s - 4.0 * _gpu_e)];
}
`}function lp(e){let t=new Map,r=0,o="",a=e.length;for(;r<a;){for(;r<a&&/\s/.test(e[r]);)r++;if(r>=a)break;if(e.startsWith("//",r)){let u=e.indexOf(`
`,r),c=u<0?a:u+1;o+=e.slice(r,c),r=c;continue}let n=r,i=0,l=!1;for(;r<a;r++){if(e.startsWith("//",r)){let c=e.indexOf(`
`,r);r=c<0?a-1:c;continue}let u=e[r];if(u==="{")i++,l=!0;else if(u==="}"){if(i--,i===0&&l){r++;break}}else if(u===";"&&i===0&&!l){r++;break}}let s=e.slice(n,r),f=/^(?:@\w+(?:\([^)]*\))?\s+)*(?:fn|struct|const|override|alias|var(?:<[^>]*>)?)\s+([A-Za-z_]\w*)/.exec(s);if(f===null)throw new Error(`Internal: compileFieldFunction() cannot read the helper text \`${s.slice(0,60)}\``);t.set(f[1],`${o}${s.trim()}
`),o=""}return t}function cl(e){if(typeof e=="string"||e.kind!=="tuple")return;let t=e.elements.length;if(!(t<2||t>4))return e.elements.every(r=>B(r.type,"number")&&!rt(r.type)&&!B(r.type,"nan"))?t:void 0}function sp(e,t){let r=new Set,o=a=>{if(r.has(a))return!0;if(r.add(a),k(a)){let i=e.lookupDefinition(a.symbol);return Ge(i)&&i.value.isConstant===!0}if(!_(a))return!0;let n;try{n=p.userFunctionLiteral(e,a.operator)}catch{return!1}return n===void 0&&a.ops.every(o)};return o(t)}function up(e,t){let r=e.lookupDefinition(t);if(r!==void 0&&"operator"in r)return r.operator;if(Ge(r))return r.value}function fp(e,t){if(e.lookupDefinition(t)!==void 0)return t;let r=/^(.+?)(?:User|Copy)\d*$/.exec(t);return r!==null&&e.lookupDefinition(r[1])!==void 0?r[1]:t}function cp(e,t,r,o){let a=s=>{let f=e.lookupDefinition(s);return Ge(f)?f.value.type.type:void 0},n=(s,f=new Set)=>{if(f.has(s))return[];if(f.add(s),Object.hasOwn(t,s)){let c=o.get(s),m=a(s);return c!==void 0&&m!==void 0&&!B(m,c)?[s]:[]}let u=r.inlined.get(s);return u===void 0?[]:u.reads.flatMap(c=>n(c,f))},i=s=>`Declare ${s.map(f=>`"${f}" (\`ce.declare('${f}', '${e.box(f).type}')\`)`).join(" and ")} before its first assignment`,l=s=>s.map(f=>`"${f}"`).join(" and ");for(let[s,f]of r.functions)for(let u of Ns(f)){let c=n(u.name);if(c.length===0)continue;let m=fp(e,s),h=c.length===1&&c[0]===u.name?`the parameter "${u.name}"`:`"${u.name}", whose value reads the parameter${c.length>1?"s":""} ${l(c)}`;throw new Error(`Could not compile with \`compileFieldFunction()\`: the user-defined function "${m}" reads ${h}, and the body of "${m}" was typed when "${u.name}" had the type \`${u.before.toString()}\`. A field function reads ${l(c)} from the buffer with no fact of the value (as \`${u.now.toString()}\` for "${u.name}"), so the types that the callers of "${m}" read are outdated. ${i(c)} and before "${m}" is defined.`)}for(let[s,{value:f}]of r.inlined){let u=e.lookupDefinition(s);if(!Ge(u))continue;let c=u.value.type;if(c.isUnknown||B(f.type.type,c.type))continue;let m=n(s);if(m.length===0)continue;let h=u.value.inferredType,d=k(f)&&m.length===1?`Declare "${m[0]}" (\`ce.declare('${m[0]}', '${c.toString()}')\`) before its first assignment`:`Declare ${l(m)} before the first assignment with types for which the value of "${s}" is a \`${c.toString()}\``;throw new Error(`Could not compile with \`compileFieldFunction()\`: the value of "${s}" is compiled in place, and "${s}" has the ${h?"inferred":"declared"} type \`${c.toString()}\`. A field function reads ${l(m)} from the buffer with no fact of the value, and the value of "${s}" then has the type \`${f.type.toString()}\`. `+(h?`${i(m)}.`:`${d}, or declare "${s}" as \`${f.type.toString()}\`.`))}}function Eo(e,t){return Math.ceil(t/e)*e}function pp(e,t,r){var a;let o=[];try{for(let n of t){let i=e.lookupDefinition(n);if(!Ge(i))continue;let l=i.value;if(l.isConstant||!l.inferredType)continue;let s=l.storedValue;if(s===void 0||s.operator==="Function")continue;let f=ir(s.type.type),u=typeof f!="string"&&f.kind==="list"&&((a=f.dimensions)==null?void 0:a.length)===1?f.dimensions[0]:void 0,c=cl(f),m=s.type.matches("real")?"real":u!==void 0&&u>0&&s.type.matches("list<real>")?`list<real^${u}>`:c!==void 0?`tuple<${Array(c).fill("real").join(", ")}>`:s.type.type;o.push({def:l,snapshot:l._checkpointSnapshot()}),l.value=void 0,l.type=e.type(m)}return r()}finally{for(let{def:n,snapshot:i}of o.reverse())n._restoreCheckpointSnapshot(i);o.length>0&&(e._noteStateEvent({kind:"value-write",ephemeral:!1,callable:!1}),e._noteStateEvent({kind:"type-write",callableBefore:!1,callableAfter:!1}))}}function zn(e){let t=new Set,r=/^\s*(?:\/\/[^\n]*\n\s*)*fn\s+\w+\s*\(([^)]*)\)/.exec(e);for(let o of((r==null?void 0:r[1])??"").matchAll(/([A-Za-z_]\w*)\s*:/g))t.add(o[1]);for(let o of e.matchAll(/\b(?:let|var)\s+([A-Za-z_]\w*)/g))t.add(o[1]);return t}function mp(e){let t=new Set,r=new Set,o=a=>{if(!(!_(a)||r.has(a))&&(r.add(a),a.operator!=="Function")){a.operator==="Assign"&&k(a.ops[0])&&t.add(a.ops[0].symbol);for(let n of a.ops)o(n)}};return o(e),t}function hp(e,t,r){let{name:o,coordinates:a,paramsStruct:n="CEParams",paramsVariable:i="ce_params",storage:l,constantFold:s}=r,f=[["name",o],["paramsStruct",n],["paramsVariable",i]];Array.isArray(a)||ct("`coordinates` must be an array of symbol names"),a.forEach((y,A)=>f.push([`coordinates[${A}]`,y]));let u=new Set;for(let[y,A]of f)(typeof A!="string"||!yn.test(A))&&ct(`\`${y}\` must be a WGSL identifier that starts with a letter, not ${JSON.stringify(A)}`),He(A,"wgsl"),$i.has(A)&&ct(`\`${y}\` is "${A}", a predeclared function or type of WGSL, which a declaration of that name would hide`),A.startsWith("CE_List_")&&ct(`\`${y}\` is "${A}", which starts with \`CE_List_\`, the prefix of the struct names that the compilation declares for its storage buffers`),u.has(A)&&ct(`the name "${A}" is used for two of the declared names`),u.add(A);let c=new Set(a),m={};for(let y of a)m[y]=y;let h=ta(l,[t],e.createTarget(),{vars:m});for(let y of(h==null?void 0:h.keys())??[])c.has(y)&&ct(`the storage hint names the coordinate "${y}"`),u.has(y)&&ct(`the storage hint names "${y}", which is a declared name`);let d=t.engine,g;try{g=e.bodyShape(t)}catch(y){return Xt(y,d._deadlineFrame),ve(pt(y))}let v;try{v=ai(t,{vars:m},y=>{let A=Wo(y,m),re=[],W=new Map;for(let H of A.all){if(c.has(H)||h!=null&&h.has(H))continue;let le=d.lookupDefinition(H);if(!Ge(le)||le.value.isConstant)continue;let $e=le.value.value;$e===void 0||_($e,"Function")||$e.type.matches("function")||(sp(d,$e)?re.push(H):W.set(H,$e))}let fe=e.createTarget(),Ee={...fe,userFunctions:fe.userFunctions??{defs:new Map,compiling:new Set}},Dt=new Map,Ke=new Set([...a,...re,...W.keys()]),Je=[],Oe=p.analyzeReferences(y,Ee,Ke,Dt).freeSymbols,st=new Set,Wt=[],Zt=H=>{st.has(H)||(st.add(H),Wt.push(H))},va=new Set;for(;Oe.length>0;){let H=Oe.pop(),le=W.get(H);if(le===void 0){Je.includes(H)||Je.push(H);continue}va.has(H)||(va.add(H),Zt(H),Oe.push(...p.analyzeReferences(le,Ee,Ke,Dt).freeSymbols))}let Yl=new Map(Je.map(H=>[H,(Dt.get(H)??d.symbol(H)).type])),ba=[],$a=[],fo,wa=(H,le,$e)=>{for(let Be of p.analyzeReferences(H,fe,new Set([...a,...W.keys()])).freeSymbols){c.has(Be)&&le.add(Be);let fr=W.get(Be);fr!==void 0&&!$e.has(Be)&&($e.add(Be),Zt(Be),wa(fr,le,$e))}},xa=new Set,ya=H=>{if(xa.has(H))return;xa.add(H);let le=p.userFunctionLiteral(d,H);if(le===void 0)return;fo===void 0&&Wo(le,m).written.has(i)&&(fo=H);let $e=up(d,H);$e!==void 0&&$a.push([H,$e]);let Be=new Set;wa(le,Be,new Set);for(let fr of Be)ba.push([H,fr]);ur(le)},za=new Set,ur=H=>{if(!za.has(H)){if(za.add(H),k(H))ya(H.symbol);else if(_(H)){ya(H.operator);for(let le of H.ops)ur(le)}}};for(ur(y);Wt.length>0;)ur(W.get(Wt.pop()));let Kl=new Map([...st].map(H=>{let le=W.get(H),$e=p.analyzeReferences(le,fe,Ke).freeSymbols;return[H,{value:le,reads:$e}]}));return{free:Je,types:Yl,assigned:mp(y),captures:ba,functions:$a,inlined:Kl,written:A.written,declaring:fo}})}catch(y){return Xt(y,d._deadlineFrame),ve(pt(y))}for(let y of v.assigned)if(c.has(y)||v.free.includes(y)&&!(h!=null&&h.has(y)))return ve({code:"unsupported-parameter",kind:"capability",message:`Could not compile with \`compileFieldFunction()\`: the body assigns "${y}", which is ${c.has(y)?"a coordinate":"a parameter"} of the field function, and a field function cannot write its inputs. Declare a local first (\`Declare(${y}, "real")\`), or assign another name.`,binding:y});let b=v.captures[0];if(b!==void 0){let[y,A]=b;return ve({code:"unsupported-parameter",kind:"capability",message:`Could not compile with \`compileFieldFunction()\`: the user-defined function "${y}" reads the coordinate "${A}", which it does not take as a parameter. A coordinate is an argument of the field function, and a user-defined function is declared outside it. Pass "${A}" to the function as an argument.`,binding:A})}let $=[],z=new Map,P=new Map;for(let y of[...v.free].sort()){if(c.has(y)||h!=null&&h.has(y))continue;if(!yn.test(y))return Se(y,"is not a WGSL identifier, so it cannot be a field of the parameter struct");try{He(y,"wgsl")}catch{return Se(y,"is a reserved word of WGSL")}let A=v.types.get(y),re=ir(A.type);if(typeof re!="string"&&re.kind==="list"){let W=A.toString(),fe=re.dimensions;if(fe==null||fe.length!==1)return Se(y,`has the type \`${W}\`, a list with no known length or with more than one axis`);let Ee=fe[0];if(Ee<1)return Se(y,`has the type \`${W}\`, a list with no known length or with no element`);if(Ee>Kr)return Se(y,`is a list of ${Ee} elements, more than the limit of ${Kr} of the parameter struct`);if(!A.matches("list<real>")&&!A.matches("list<number>"))return Se(y,`has the type \`${W}\`, and only a list of real numbers can be a field of the parameter struct`);if(rt(re.elements))return Se(y,`has the type \`${W}\`, a list of complex numbers`);P.set(y,{n:Ee,ceType:W});continue}if(typeof re!="string"&&re.kind==="tuple"){let W=cl(re);if(W===void 0)return Se(y,`has the type \`${A.toString()}\`, and only a point of 2, 3 or 4 real numbers (a tuple such as \`tuple<real, real>\` or \`tuple<number, number, number>\`, with no complex or \`NaN\` component) can be a field of the parameter struct`);z.set(y,W);continue}if(A.matches("boolean"))return Se(y,"is a boolean");if(A.matches("string")||A.matches("character"))return Se(y,"is text");if(typeof re!="string"&&rt(re)||rt(A.type))return Se(y,"is a complex number");$.push(y)}if($.length+z.size+P.size>0&&v.written.has(i))return ve({code:"unsupported-parameter",kind:"capability",message:v.declaring!==void 0?`Could not compile with \`compileFieldFunction()\`: a user-defined function that the expression calls declares "${i}", the name of the parameter struct variable, which hides the struct in its body. Choose another \`paramsVariable\`.`:`Could not compile with \`compileFieldFunction()\`: the body declares "${i}", the name of the parameter struct variable. Choose another \`paramsVariable\`.`,binding:i});for(let y of[...$,...z.keys(),...P.keys()])m[y]=`${i}.${y}`;let N=new Map,j={storage:new Map([...P.keys()].map(y=>[y,"uniform-struct"])),storageRead:(y,A,re)=>{let W=P.get(y);if(W===void 0||W.n!==A)throw new Error(`Could not compile with \`compileFieldFunction()\`: the list parameter "${y}" is read as a list of ${A} elements, but its field in the parameter struct has ${(W==null?void 0:W.n)??"no"} elements.`);let fe=fl(i,y,A);return N.has(fe)||N.set(fe,ip(i,y,A)),`${fe}(${re})`},hostInputVars:new Set([...$,...z.keys()]),onReturn:y=>{let A=y===void 0?void 0:ye(y,!0);if(A!=="f32")throw new Error("Could not compile with `compileFieldFunction()`: a `Return` in the body yields "+(A===void 0?"a value with no static WGSL type":`a \`${A}\` value`)+", and a field function returns a real scalar (`f32`).")}},x,w,I,S=new Map;for(let y of Object.keys(m)){let A=d.lookupDefinition(y);Ge(A)&&S.set(y,A.value.type.type)}try{x=Vr(t,m,()=>pp(d,Object.keys(m),()=>{cp(d,m,v,S);let y=e.withTargetExtension(j,()=>e.compile(t,{vars:m,storage:l,constantFold:s,fallback:!1}));return I=ye(t,!0),y})),w=e.emittedUserFunctionNames(),x.success&&e.assertBody(t,x.code,g)}catch(y){return Xt(y,d._deadlineFrame),ve(pt(y))}if(!x.success)return ve(x.diagnostic??pt(x.error??"Compilation failed"));if(I!=="f32")return ve({code:"unsupported-result",kind:"capability",message:"Could not compile with `compileFieldFunction()`: the value of the expression "+(I===void 0?"has no static WGSL type":`has the WGSL type \`${I}\``)+", and a field function returns a real scalar (`f32`)."});for(let y of x.freeSymbols??[])if(!c.has(y)&&!(h!=null&&h.has(y))&&!Object.hasOwn(m,y))return ve({code:"compile-error",kind:"capability",message:`Could not compile with \`compileFieldFunction()\`: the compiled code reads "${y}", which is not a coordinate, a parameter or a storage binding of the field function.`,binding:y});let L=y=>{var A,re;return(re=(A=x.freeSymbolTypes)==null?void 0:A[y])==null?void 0:re.lowered};for(let y of a){let A=L(y);if(A!==void 0&&A!=="f32")return ve({code:"unsupported-parameter",kind:"capability",message:`Could not compile with \`compileFieldFunction()\`: the coordinate "${y}" is read as \`${A}\`, and a coordinate is an \`f32\` argument.`,binding:y})}for(let y of $){let A=L(y);if(A!==void 0&&A!=="f32")return Se(y,`is read as \`${A}\``)}for(let[y,A]of z){let re=L(y);if(re!==void 0&&re!==`vec${A}f`)return Se(y,`is a point of ${A} components read as \`${re}\``)}let F=new Set(x.freeSymbols??[]),M=[],C=0;for(let y of $)F.has(y)&&(M.push({name:y,ceType:v.types.get(y).toString(),wgslType:"f32",offset:C,size:4}),C+=4);for(let[y,A]of z)F.has(y)&&(C=Eo(A===2?8:16,C),M.push({name:y,ceType:v.types.get(y).toString(),wgslType:`vec${A}f`,offset:C,size:4*A}),C+=4*A);for(let[y,{n:A,ceType:re}]of P){if(!F.has(y))continue;let W=Math.ceil(A/4);C=Eo(16,C),M.push({name:y,ceType:re,wgslType:`array<vec4f, ${W}>`,offset:C,size:16*W,length:A}),C+=16*W}let E=Eo(16,C);if(E>xn)return ve({code:"unsupported-parameter",kind:"capability",message:`Could not compile with \`compileFieldFunction()\`: the parameter struct takes ${E} bytes, more than the ${xn} bytes of a uniform buffer binding that WebGPU guarantees (\`maxUniformBufferBindingSize\`). Read the largest lists from storage buffers instead: \`storage: { <name>: { kind: 'storage-buffer', group, binding } }\`.`});let T=M.length===0?"":`struct ${n} {
${M.map(y=>`  ${y.name}: ${y.wgslType},
`).join("")}}
`,R=new Map;for(let y of w){let A=/^(_[A-Za-z]+)(.*)$/.exec(y);if(A===null)return ve(pt(`Internal: compileFieldFunction() cannot rename the function "${y}"`));R.set(y,`${A[1]}_${o.length}_${o}${A[2]}`)}let q=R.size===0?void 0:new RegExp(`(?<![\\w$.])(${[...R.keys()].sort((y,A)=>A.length-y.length).join("|")})(?![\\w$])`,"g"),Z=y=>q===void 0?y:y.replace(q,A=>R.get(A)??A),Y={};for(let[y,A]of lp(Z(x.preamble??"")))Y[y]=A;let J=new Set(R.values()),X=Z(x.code);for(let y of J){let A=Y[y];if(A!==void 0&&zn(A).has(i))return ve({code:"unsupported-parameter",kind:"capability",message:`Could not compile with \`compileFieldFunction()\`: a user-defined function that the expression calls declares "${i}", the name of the parameter struct variable, which hides the struct in its body. Choose another \`paramsVariable\`.`,binding:i})}if(zn(`fn _f() {
${X}
}`).has(i))return ve({code:"unsupported-parameter",kind:"capability",message:`Could not compile with \`compileFieldFunction()\`: the body declares "${i}", the name of the parameter struct variable. Choose another \`paramsVariable\`.`,binding:i});let ae=[...Object.keys(Y).filter(y=>new RegExp(`^${Ar}\\d+$`).test(y)).map(y=>`${y} = 0u;`),...X.includes(`
`)?X.split(`
`):[`return ${X};`]],O=a.map(y=>`${y}: f32`).join(", "),te=ae.map(y=>`  ${y}`).join(`
`),ne=`fn ${o}(${O}) -> f32 {
${te}
}
`;for(let[y,A]of N)Y[y]=A;N.size>0&&Y._gpu_nan===void 0&&(Y._gpu_nan=`${rl.trim()}
`);let ue={success:!0,function:ne,helpers:Y,paramsStructSource:T,params:M,paramsSize:E};return x.warnings!==void 0&&(ue.warnings=x.warnings),x.storageBuffers!==void 0&&(ue.storageBuffers=x.storageBuffers),ue}function Lo(e,t,r="List"){io(r,e.length);let o=la(e);return o!==void 0?`array<vec${o}f, ${e.length}>(${e.map(a=>t(a)).join(", ")})`:(Bt(e,e.length>=2&&e.length<=4?`vec${e.length}f`:"array<f32>"),e.length===2?`vec2f(${e.map(a=>t(a)).join(", ")})`:e.length===3?`vec3f(${e.map(a=>t(a)).join(", ")})`:e.length===4?`vec4f(${e.map(a=>t(a)).join(", ")})`:`array<f32, ${e.length}>(${e.map(a=>t(a)).join(", ")})`)}var pl={__proto__:null,Inversesqrt:"inverseSqrt",Mod:([e,t],r,o)=>{if(e===null||t===null)throw new Error("Could not compile `Mod`: missing argument");let a=()=>{if(Q(t)===1)return`fract(fract(${r(e)}))`;let n=Ei(e,t,r,o);if(n!==void 0)return n;if(p.foldValueImpure(e)||p.foldValueImpure(t))throw new Error("Could not compile `Mod`: an impure (Random) operand of this shape would be drawn more than once — a repeated draw would shift every later value in the shader.");let i=`(${r(e)})`,l=`(${r(t)})`,s=`(sign(${i} % ${l}) * sign(${l}))`;return`(((${i} % ${l}) - ${l} * ((${s} - abs(${s})) * 0.5)) % ${l})`};return ia("Mod",e,Q(t)===1,r,o,G,a)??a()},Hypot:([e,t],r)=>{if(e===null||t===null)throw new Error("Could not compile `Hypot`: need two arguments");return`length(vec2f(${r(e)}, ${r(t)}))`},List:(e,t)=>Lo(e,t,"List"),Matrix:(e,t)=>tl(e,t,r=>`vec${r}f`,r=>`mat${r}x${r}f`,r=>`array<f32, ${r}>`),Tuple:(e,t)=>Lo(e,t,"Tuple"),PointList:(e,t)=>(Bt(e,e.length>=2&&e.length<=4?`vec${e.length}f`:"array<f32>"),Lo(e,t,"PointList"))};Ht(pl.Mod,ca("fract",1,1));var dp={float:"f32",int:"i32",uint:"u32",bool:"bool",vec2:"vec2f",vec3:"vec3f",vec4:"vec4f",ivec2:"vec2i",ivec3:"vec3i",ivec4:"vec4i",uvec2:"vec2u",uvec3:"vec3u",uvec4:"vec4u",bvec2:"vec2<bool>",bvec3:"vec3<bool>",bvec4:"vec4<bool>",mat2:"mat2x2f",mat3:"mat3x3f",mat4:"mat4x4f"};function tt(e){return dp[e]??e}function kn(e,t){return e&&/^(i32|u32|vec[234][iu]|vec[234]<[iu]32>)$/.test(tt(t.replace(/\s+/g,"")))?" @interpolate(flat)":""}function Cn(e,t){let r=new Map,o=(a,n)=>`${a??0}:${n}`;for(let a of t){if(a.slot===void 0)continue;let n=o(a.key,a.slot),i=r.get(n);if(i!==void 0)throw new Error(`Could not compile \`compileShader()\`: "${i}" and "${a.name}" have the same ${e} (${a.key===void 0?"":`group ${a.key}, `}${a.slot}). WGSL refuses two declarations at one ${e}. Give each one its own ${e}, or leave it out to get a free one.`);r.set(n,a.name)}return t.map(a=>{if(a.slot!==void 0)return a.slot;let n=0;for(;r.has(o(a.key,n));)n+=1;return r.set(o(a.key,n),a.name),n})}function ml(e,t){if(_(e)){if(e.operator==="Assign"&&k(e.ops[0])&&t.has(e.ops[0].symbol))return e.ops[0].symbol;for(let r of e.ops){let o=ml(r,t);if(o!==void 0)return o}}}var gp={scalarGenTypeSlots:new Map([["mix",new Set([2])],["refract",new Set([2])]]),mandatoryScalarSlots:new Map([["refract",new Set([2])]]),vectorOnlySlots:new Map([["cross",new Set([0,1])],["dot",new Set([0,1])],["faceForward",new Set([0,1,2])],["normalize",new Set([0])],["reflect",new Set([0,1])],["refract",new Set([0,1])]]),matrixArithmetic:(e,t)=>e==="*"||t&&(e==="+"||e==="-"),matrixNegate:!1};function hl(e){if(!_(e,"Block")||e.nops===0)return!1;let t=e.ops[e.nops-1];return _(t,"Block")?ro(t)||hl(t):!1}function Sn(e,t){let r=ro(t),o=!r&&hl(t);return!r&&!o&&Rt(e,t,"wgsl"),{tailAssignment:r,nestedTailAssignment:o}}function En(e,t,r,o){let a=r.split(`
`);if(o.tailAssignment){let n=/^return\s+([^\s;]+);?$/.exec(a[a.length-1]);(a.length<2||n===null||!a[a.length-2].startsWith(`${n[1]} = `))&&Rt(e,t,"wgsl")}o.nestedTailAssignment&&(a.length<2||!/^return\s+[A-Za-z_]\w*;?$/.test(a[a.length-1]))&&Rt(e,t,"wgsl")}var i0=class extends sl{constructor(){super(...arguments);ie(this,"languageId","wgsl")}getLanguageSpecificFunctions(){return pl}getShapeRules(){return gp}compileFieldFunction(t,r){return hp({compile:(o,a)=>this.compile(o,a),createTarget:()=>this.createTarget(),withTargetExtension:(o,a)=>this.withTargetExtension(o,a),emittedUserFunctionNames:()=>this.emittedUserFunctionNames(),bodyShape:o=>Sn("compileFieldFunction()",o),assertBody:(o,a,n)=>En("compileFieldFunction()",o,a,n)},t,r)}compileFunction(t,r,o,a,n){let i=Sn("compileFunction()",t),l=ml(t,new Set(a.map(([m])=>m)));if(l!==void 0)throw new Error(`Could not compile with \`compileFunction()\`: the body assigns the parameter "${l}", and a WGSL function parameter is an immutable value. Assign a local copy of it instead (\`Block(y ≔ ${l}; y ≔ y + 1; y)\`).`);let s=this.compileDeclaredFunctionBody(t,a,n);En("compileFunction()",t,s,i);let f=a.map(([m,h])=>`${m}: ${tt(h)}`).join(", "),u=this.preambleFor(s),c=u?`${u}
`:"";if(s.includes(`
`)){let m=s.split(`
`).map(h=>`  ${h}`).join(`
`);return`${c}fn ${r}(${f}) -> ${tt(o)} {
${m}
}`}return`${c}fn ${r}(${f}) -> ${tt(o)} {
  return ${s};
}`}declareGPUFunction(t,r,o,a){let n=a.split(`
`).map(i=>i.trimStart());for(let[i]of o)if(n.some(l=>l.startsWith(`${i} = `)))throw new Error(`Could not compile \`${t}\`: the body assigns the parameter "${i}", and a WGSL function parameter is an immutable value. Assign a local copy of it instead (\`Block(y ≔ ${i}; y ≔ y + 1; y)\`).`);return super.declareGPUFunction(t,r,o,a)}compileShader(t){let{type:r,inputs:o=[],outputs:a=[],uniforms:n=[],workgroupSize:i,body:l,constantFold:s}=t;if(r==="compute"){if(a.length>0)throw new Error("Could not compile `compileShader()`: a WGSL compute shader has no stage outputs, and its entry point cannot return a value. Remove the `outputs` option.");let w=o.filter(I=>!I.builtin).map(I=>I.name);if(w.length>0)throw new Error(`Could not compile \`compileShader()\`: these compute shader inputs have no \`builtin\`: ${w.map(I=>`"${I}"`).join(", ")}. A compute shader input must be a built-in value (\`global_invocation_id\`, \`local_invocation_id\`, ...); pass other values as uniforms.`)}for(let[w,I]of[["uniform",n],["input",o.filter(S=>!S.builtin)],["output",a.filter(S=>!S.builtin)]]){let S=I.filter(L=>/\bbool\b/.test(tt(L.type))).map(L=>`"${L.name}"`);if(S.length>0)throw new Error(`Could not compile \`compileShader()\`: the ${w} ${S.join(", ")} has a boolean type, which WGSL does not allow for a ${w}. Use \`u32\` (or \`uint\`) with 0 and 1.`)}let f=w=>{let I=w.filter(L=>!L.builtin),S=Cn("location",I.map(L=>({name:L.name,slot:L.location})));return new Map(I.map((L,F)=>[L.name,S[F]]))},u=f(o),c=f(a),m=Cn("binding",n.map(w=>({name:w.name,slot:w.binding,key:w.group??0}))),h="",d=`${r[0].toUpperCase()}${r.slice(1)}Input`;if(o.length>0){h+=`struct ${d} {
`;for(let w of o){let I=w.builtin?`@builtin(${w.builtin})`:`@location(${u.get(w.name)})${kn(r==="fragment",w.type)}`;h+=`  ${I} ${w.name}: ${tt(w.type)},
`}h+=`};

`}if(a.length>0){h+=`struct ${r==="vertex"?"VertexOutput":"FragmentOutput"} {
`;for(let w of a){let I=w.builtin?`@builtin(${w.builtin})`:`@location(${c.get(w.name)})${kn(r==="vertex",w.type)}`;h+=`  ${I} ${w.name}: ${tt(w.type)},
`}h+=`};

`}for(let[w,I]of n.entries()){let S=I.group??0,L=m[w];h+=`@group(${S}) @binding(${L}) var<uniform> ${I.name}: ${tt(I.type)};
`}n.length>0&&(h+=`
`);let g=`@${r}`,v=r==="compute"&&i?`@workgroup_size(${i.join(", ")})
`:"",b=o.length>0,$=a.length>0,z=r==="vertex"?"VertexOutput":"FragmentOutput",P=b?`input: ${d}`:"",N=$?` -> ${z}`:"",j=this.compileShaderBody(l,r,[...o.map(w=>({name:w.name,type:w.type,ref:`input.${w.name}`})),...n],s,[],a.map(w=>({name:`output.${w.name}`,type:w.type}))),x=this.preambleFor(j.map(w=>[...w.stmts,w.code].join(`
`)).join(`
`));x&&(h+=`${x}
`),h+=`${g}
${v}fn main(${P})${N} {
`,$&&(h+=`  var output: ${z};
`);for(let w of j){for(let I of w.stmts)h+=I.split(`
`).map(S=>`  ${S}
`).join("");h+=`  ${w.variable} = ${w.code};
`}return $&&(h+=`  return output;
`),h+=`}
`,h}},dl={__proto__:null,True:"True",False:"False"},gl=new Set(["and","as","assert","async","await","break","class","continue","def","del","elif","else","except","finally","for","from","global","if","import","in","is","lambda","None","nonlocal","not","or","pass","raise","return","try","while","with","yield"]);function Ln(e){if(gl.has(e))throw new Error(`"${e}" is a reserved word in python and cannot be used as a variable name. Rename it, or map it to another name with \`vars\`, before compiling to Python (fail closed, D6).`);if(!_l.test(e))throw new Error(`"${e}" is not a Python identifier and cannot be used as a variable name. Rename it, or map it to another name with \`vars\`, before compiling to Python (fail closed, D6).`);return e}function gt(e){if(gl.has(e)||e in dl)throw new Error(`"${e}" is a reserved word in python and cannot be used as a function, parameter or index name. Rename it before compiling to Python (fail closed, D6).`);if(!_l.test(e))throw new Error(`"${e}" is not a Python identifier and cannot be used as a function, parameter or index name. Rename it before compiling to Python (fail closed, D6).`);return e}var _l=new RegExp("^[\\p{XID_Start}_]\\p{XID_Continue}*$","u");function _p(e){if(e.normalize("NFKC")===e)return e;let t=o=>`_u${o.codePointAt(0).toString(16).toUpperCase()}_`,r="";for(let o of e)r+=o.normalize("NFKC")===o?o:t(o);if(r.normalize("NFKC")===r)return r;r="";for(let o of e)r+=o.codePointAt(0)<128?o:t(o);return r}function Zo(e){return e.split(/("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')/)}var qr=new RegExp("[\\p{XID_Start}_]\\p{XID_Continue}*","gu");function br(e,t){let r=Zo(e),o=new Set(t.outside??[]);for(let u=0;u<r.length;u+=2)for(let c of r[u].match(qr)??[])o.add(c);let a=new Map;for(let u of o){let c=u.normalize("NFKC"),m=a.get(c);m===void 0?a.set(c,[u]):m.push(u)}let n=[...a].filter(([,u])=>u.length>1),i=new Map,l=u=>i.get(u)??u;if(n.length===0)return{body:e,name:l};let s=new Set(t.hostNames());for(let u of t.callerSources??[])for(let c of Zo(u).filter((m,h)=>h%2===0))for(let m of c.match(qr)??[])s.add(m);let f=new Set(a.keys());for(let[u,c]of n){let m=c.filter(d=>s.has(d));if(m.length>1)throw new Error(`Could not compile to Python: the inputs "${m[0]}" and "${m[1]}" are the same name for Python ("${u}"), because Python reads each identifier in its NFKC normal form, so the host cannot give them two values. Rename one of them, or map it to another name with \`vars\` (fail closed, D6).`);let h=m[0]??c.find(d=>d===u)??c[0];for(let d of c){if(d===h)continue;let g=_p(d),v=g;for(let b=1;f.has(v.normalize("NFKC"));b++)v=`${g}_${b}`;f.add(v.normalize("NFKC")),i.set(d,v)}}for(let u=0;u<r.length;u+=2)r[u]=r[u].replace(qr,l);return{body:r.join(""),name:l}}var vp=new Set("ArithmeticError AssertionError AttributeError BaseException BaseExceptionGroup BlockingIOError BrokenPipeError BufferError BytesWarning ChildProcessError ConnectionAbortedError ConnectionError ConnectionRefusedError ConnectionResetError DeprecationWarning EOFError Ellipsis EncodingWarning EnvironmentError Exception ExceptionGroup FileExistsError FileNotFoundError FloatingPointError FutureWarning GeneratorExit IOError ImportError ImportWarning IndentationError IndexError InterruptedError IsADirectoryError KeyError KeyboardInterrupt LookupError MemoryError ModuleNotFoundError NameError NotADirectoryError NotImplemented NotImplementedError OSError OverflowError PendingDeprecationWarning PermissionError ProcessLookupError PythonFinalizationError RecursionError ReferenceError ResourceWarning RuntimeError RuntimeWarning StopAsyncIteration StopIteration SyntaxError SyntaxWarning SystemError SystemExit TabError TimeoutError TypeError UnboundLocalError UnicodeDecodeError UnicodeEncodeError UnicodeError UnicodeTranslateError UnicodeWarning UserWarning ValueError Warning ZeroDivisionError __import__ abs aiter all anext any ascii bin bool breakpoint bytearray bytes callable chr classmethod compile complex copyright credits delattr dict dir divmod enumerate eval exec exit filter float format frozenset getattr globals hasattr hash help hex id input int isinstance issubclass iter len license list locals map max memoryview min next object oct open ord pow print property quit range repr reversed round set setattr slice sorted staticmethod str sum super tuple type vars zip np math cmath scipy".split(" "));function bp(e){var i;let t=Zo(e).map((l,s)=>s%2===0?l:'""').join(""),r=new Set,o=[...t.matchAll(qr)],a=l=>{let s=1;for(let f=l;f<t.length;f++)if("([{".includes(t[f]))s+=1;else if(")]}".includes(t[f])&&--s===0)return f;return t.length},n=[];for(let l of o){let s=l.index,f=s+l[0].length;if(t[s-1]===".")continue;let u=(i=t.slice(f).match(/^\s*(\S)/))==null?void 0:i[1],c=n.some(([m,h])=>s>=m&&f<=h);if((u==="("||u==="."||c)&&r.add(l[0].normalize("NFKC")),l[0]==="isinstance"&&u==="("){let m=t.indexOf("(",f)+1,h=a(m),d=0;for(let g=m;g<h;g++)if("([{".includes(t[g]))d+=1;else if(")]}".includes(t[g]))d-=1;else if(t[g]===","&&d===0){n.push([g,h]);break}}if(l[0]==="except"){let m=t.indexOf(":",f);n.push([f,m<0?t.length:m])}}return r}function Yt(e,t){let r;for(let o of t){let a=o.normalize("NFKC");if(!(!vp.has(a)&&!a.startsWith("_ce_"))&&(r??(r=bp(e)),r.has(a)))throw new Error(`"${o}" is the name of a Python builtin or module ("${a}") that the compiled Python code uses, and cannot be used as a symbol, parameter or function name. Rename it before compiling to Python (fail closed).`)}}function Pn(e){return Object.values(e??{}).filter(t=>typeof t=="string")}var Po={__proto__:null,Pi:"np.pi",ExponentialE:"np.e",ImaginaryUnit:"1j",Infinity:"np.inf",NaN:"np.nan",Indeterminate:"np.nan",GoldenRatio:"((1 + np.sqrt(5)) / 2)",CatalanConstant:"0.915965594177219015054603514932384110774",EulerGamma:"0.5772156649015328606065120900824024310421"};function Yo(e,t,r){return`(lambda _q: max(0, int((_q + (0 if float(${e}).is_integer() and float(${t}).is_integer() and float(${r}).is_integer() else min(${1e-12} * (1 + abs(_q)), ${.001}))) // 1) + 1))((${t} - ${e}) / ${r})`}function $r(e,t){let r=Q(e);return r!==void 0?`${Math.max(0,Math.round(r))}`:`max(0, ${$p(e,t)})`}function $p(e,t){return`int(np.floor((${t(e)}) + 0.5))`}function Fn(e,t,r,o){let a=Q(r);if(a!==void 0){let s=Math.round(a);return Math.abs(s)>Number.MAX_SAFE_INTEGER?e==="Take"?`${t}[:]`:`${t}[:0]`:e==="Take"?s<0?`${t}[${s}:]`:`${t}[:${s}]`:s<0?`${t}[:${s}]`:`${t}[${s}:]`}let n=e==="Take"?"_l[_n:] if _n < 0 else _l[:_n]":"_l[:_n] if _n < 0 else _l[_n:]",i=Number.MAX_SAFE_INTEGER,l=`int(np.clip(np.floor((${o(r)}) + 0.5), -${i}, ${i}))`;return`(lambda _l, _n: ${n})(${t}, ${l})`}function sr(e,t){let r=o=>{if(ni(o))return!0;if(oo(o))return!1;let a=er(K(o.type.type));return a!==void 0&&a!=="never"&&B(K(a),"character")};if(t.some(r))throw new Error(`Could not compile \`${e}\`: a character participant. A character is one UAX #29 grapheme cluster, and this target has no stdlib grapheme segmentation or code-point-sequence ordering to reproduce the interpreter's character semantics. The interpreter evaluates it instead.`)}function vl(e,t){for(let r of t){let o=li(r);if(o!==null)throw new Error(`Could not compile \`${e}\`: a ${o} participant. The interpreter compares it as ONE value, whereas the emitted Python looks inside it: a dictionary or record has no positional lowering, and a tuple is mapped over element-wise by \`np.less\` (\`Equal(Tuple(1, 2), List(1, 2))\` answered \`True\`) where a point binds atomically. The interpreter evaluates it instead.`)}}function wp(e){let t=(r,o,a)=>{if(typeof r=="object"&&r.kind==="reference"&&r.def!==void 0){let l=Bs(r);if(a!=null&&a.has(l))return!1;a=new Set(a).add(l)}let n=K(r);if(typeof n=="string")return!o&&n==="tuple";if(n.kind==="tuple")return!o;if(n.kind==="union")return n.types.some(l=>t(l,o,a));let i=na(n);return i===void 0?!1:t(i,!1,a)};return t(e.type.type,!0)}function xp(e,t){if(t.some(wp))throw new Error(`Could not compile \`${e}\`: a participant whose ELEMENTS are tuples (a point list). \`np.less([(1, 2)], [(3, 4)])\` looks inside each point and answers \`[[True, True]]\`, whereas the interpreter broadcasts to an inert point comparison (\`[(1, 2) < (3, 4)]\`). Only the EQUALITY family admits point lists (whole-value \`_ce_eqcoll\`). The interpreter evaluates it instead.`)}function yp(e,t){if(t.some(Ls))throw new Error(`Could not compile \`${e}\`: string-valued operands are not supported by this target (the lowering is numeric: a raw \`==\` that skips the interpreter's text conditioning). The interpreter evaluates it instead.`)}function zp(e){return e.length!==2||!e.some(oo)||e.some(t=>{let r=K(t.type.type);return r!=="never"&&B(r,"number")})||e.some(t=>li(t)!==null)?!1:!e.some(t=>Me(t)||Es(t))}function kp(e,t){if(Ss(t))throw new Error(`Could not compile \`${e}\`: an ordering that mixes a string operand with an operand that is not provably a string. The interpreter leaves such a comparison symbolic (\`Less("a", 1)\` stays inert), whereas NumPy coerces the number to a string and answers a plausible-looking boolean (\`np.less(["a", 10], ["b", 9])\` → \`[True, True]\`). An ordering whose operands are ALL provably strings does compile — the interpreter compares strings the same way. The interpreter evaluates it instead.`)}var Cp=new Set(["Add","Subtract","Multiply","Divide","Negate","Power","Square","Sqrt","Root","Abs","Floor","Ceil","Round","Sign","Mod","Min","Max","Sum","Product","Length","Exp","Ln","Log","Sin","Cos","Tan","Arctan","Arctan2","Arcsin","Arccos","Sinh","Cosh","Tanh","Dot","Norm","Hypot","Gamma","Factorial","Random","RandomInteger"]);function In(e,t,r,o){if(t.length<2)throw new Error(`Could not compile \`${e}\`: expected at least two arguments`);let a=t.filter(Me).length;t.length===2&&t.every(eo)&&t.every(ks)||vl(e,t),sr(e,t);let n=zp(t),i=a>=2&&t.every(Cs);if(!n&&!i&&yp(e,t),n){let u=e==="Equal"?"==":"!=";return`((${r(t[0])}) ${u} (${r(t[1])}))`}if(a===1){let u=t.findIndex(Me),c=$=>{let z=K($);return z!=="never"&&B(z,"number")},m=t[u],h=m.type.matches("list<any>")?er(K(m.type.type)):void 0;if(h===void 0||!c(h)||!t.every(($,z)=>z===u||c($.type.type)))throw new Error(`Could not compile \`${e}\`: a single collection operand broadcasts element-wise in the interpreter (a list of booleans, not a boolean). The Python target compiles that shape only for an ordered list of numbers whose other operands are numbers.`);let d=p.tempVar(o),g=t.map(($,z)=>z===u?d:r($)),v=e==="Equal"?"==":"!=",b=[];for(let $=0;$<t.length-1;$++)b.push(`((${g[$]}) ${v} (${g[$+1]}))`);return`[${b.length===1?b[0]:`(${b.join(" and ")})`} for ${d} in ${r(m)}]`}if(a>=2){let u=(m,h)=>{let d=`_ce_eqcoll(${r(m)}, ${r(h)})`;return e==="Equal"?d:`(not ${d})`};if(t.length===2)return u(t[0],t[1]);let c=[];for(let m=0;m<t.length-1;m++)c.push(u(t[m],t[m+1]));return`(${c.join(" and ")})`}let l=u=>!V(u)&&!(_(u)&&typeof u.operator=="string"&&Cp.has(u.operator)),s=(u,c)=>{let m=r(u),h=r(c),d=l(u)&&l(c)?`(${m}) is not None and `:"";if(d==="")return`((${m}) ${e==="Equal"?"==":"!="} (${h}))`;let g=`(${d}(${m}) == (${h}))`;return e==="Equal"?g:`(not ${g})`};if(t.length===2)return s(t[0],t[1]);let f=[];for(let u=0;u<t.length-1;u++)f.push(s(t[u],t[u+1]));return`(${f.join(" and ")})`}function Vt(e,t,r=!1){if(V(e)&&!e.isComplex&&Number.isFinite(e.re))return String(Math.floor(e.re));let o=p.compile(e,t);return!r||e.type.matches("integer")?o:`int((${o}) // 1)`}function Sp(e,t){return V(e)&&!e.isComplex&&Number.isFinite(e.re)?String(Math.floor(e.re)+1):`${Vt(e,t,!0)} + 1`}function Nn(e,t,r){if(!t[0])throw new Error(`Could not compile \`${e}\`: no body`);if(!t[1])throw new Error(`Could not compile \`${e}\`: no indexing set`);p.assertScalarBigOpBody(e,t[0]);let o=t[0],a=()=>new Error(`Could not compile \`${e}\`: the body is a statement or a block of statements, and the Python lowering of \`${e}\` is a generator expression, whose element is an expression. The loop form of \`${e}\` is written only where the \`${e}\` is the value of a statement (a function body, a statement of a block, or the right side of an assignment there).`);if(Ot(o)!==void 0||_(o,"Block")&&o.nops>1){let u=Ep(e,t,r);if(u!==void 0)return u;throw a()}let{forClauses:n,idxTarget:i}=bl(e,t.slice(1),r),l=u=>e==="Sum"?`sum(${u})`:`math.prod(${u})`,s=t.length===2?t[1]:void 0;if(r.cseBind!==void 0&&_(s,"Limits")&&k(s.ops[0])){let[,u,c]=s.ops,m=b=>V(b)&&!b.isComplex&&Number.isFinite(b.re)?Math.floor(b.re):void 0,h=m(u),d=m(c),g=b=>m(b)!==void 0||k(b),v=h!==void 0&&d!==void 0;if(v&&h<=d||!v&&g(u)&&g(c)){let{bindings:b,result:$}=p.hoistLoopInvariants(o,[s.ops[0].symbol],r,()=>p.compile(o,i));if($.includes(`
`))throw a();let z=l(`${$} ${n.join(" ")}`);if(b.length>0){let P=r.cseBind(b.map(([j,x])=>[j,x]),z);if(v)return P;let N=`${Vt(u,r,!0)} <= ${Vt(c,r,!0)}`;return`(${P} if ${N} else ${e==="Sum"?"0":"1"})`}return z}}let f=p.compile(o,i);if(f.includes(`
`))throw a();return l(`${f} ${n.join(" ")}`)}function bl(e,t,r,o){let a=[],n=r;for(let i of t){if(!_(i,"Limits"))throw new Error(`Could not compile \`${e}\`: expected a Limits indexing set`);let l=i.ops,s=l[0];if(!k(s))throw new Error(`Could not compile \`${e}\`: index must be a symbol`);let f=gt(s.symbol),u=(o==null?void 0:o(f))??f,c=l[1],m=l[2];if(c===void 0||m===void 0||k(m,"Nothing")||m.isInfinity||c.isInfinity)throw new Error(`Could not compile \`${e}\`: an unbounded range is not supported`);p.assertSafeBigOpBounds(e,[c,m],n);let h=Vt(c,n,!0),d=Sp(m,n);a.push(`for ${u} in range(${h}, ${d})`);let g=n;n={...g,var:v=>v===f?u:g.var(v),...p.withBoundScope(g,[f])}}return{forClauses:a,idxTarget:n}}function An(e,t){let r={stmts:[],boundVars:t.boundVars,unit:e},o=p.compileCseRoot(e,{...t,hoist:r});if(r.stmts.length===0)return o;let a=o.includes(`
`)||/^return\b/.test(o)||/^[^\s()[\]{}'"=,:]+ = /.test(o);return[...r.stmts,a?o:`return ${o}`].join(`
`)}function Ep(e,t,r){if(!p.canHoist(r))return;let o=r.hoist.unit,a=z=>_(z,e)&&z.nops===t.length&&z.ops.every((P,N)=>P===t[N]);if(!(a(o)||_(o,"Assign")&&a(o.ops[1])||_(o,"Declare")&&a(p.declareValueOperand(o.ops))||_(o,"Return")&&a(o.ops[0])))return;let n=t[0],i=(z,P)=>{if(!_(z)||z.operator==="Function")return!1;let N=z.operator;return N==="Return"||(N==="Break"||N==="Continue")&&!P?!0:z.ops.some(j=>i(j,P||N==="Loop"))};if(i(n,!1))return;let l=p.tempVar(r),s={...r,cse:void 0},{forClauses:f,idxTarget:u}=bl(e,t.slice(1),s,()=>p.tempVar(r)),c={stmts:[],boundVars:u.boundVars,unit:n},m=p.withFreshBlockLocals(()=>p.compile(n,{...u,hoist:c})),h=[...c.stmts,...m.split(`
`)],d=h.pop(),g=/^return (.+)$/.exec(d),v=/^([^\s()[\]{}'"=,:]+) = /.exec(d),b;if(g!==null&&g[1]!=="None")b=g[1];else if(g===null&&v!==null)h.push(d),b=v[1];else if(h.length===0&&!/^(?:if|for|while)\b/.test(d))b=d;else return;h.push(`${l} ${e==="Sum"?"+=":"*="} ${b}`);let $=h.join(`
`);for(let z=f.length-1;z>=0;z--)$=`${f[z]}:
${Jr($)}`;return p.hoistStatement(r,`${l} = ${e==="Sum"?"0":"1"}`,$),l}function Jr(e){return(e.trim()===""?"pass":e).split(`
`).map(t=>`    ${t}`).join(`
`)}function Xr(e,t){if(k(e,"Nothing"))return"";if(!_(e))return p.compile(e,t);let r=e.operator;if(r==="Break")return"break";if(r==="Continue")return"continue";if(r==="Return")return`return ${p.compileOp(e,0,t,0,e.ops[0])}`;if(r==="If")return Zl(e.ops,t,e);if(r==="Block"){let o=e.ops.flatMap(n=>p.desugarPatternAssign(n,t)??[n]),a=p.loopBodyTempTarget(o,t);return p.withCseScope(e,-1,a,()=>o.map(n=>Xr(n,a)).filter(n=>n!=="").join(`
`))}if(r==="Assign"&&_(e.ops[0],"Tuple")){let o=p.desugarPatternAssign(e,t);if(o!==null){let a=p.loopBodyTempTarget(o,t);return o.map(n=>Xr(n,a)).filter(n=>n!=="").join(`
`)}}return r==="Loop"?wl(e.ops,t,e):p.compileOp(e,-1,t,0,e)}function Lp(e,t){if(_(e,"Range")&&e.nops>=2&&e.nops<=3){let[r,o,a]=e.ops,n=u=>u!==void 0&&V(u)&&!u.isComplex&&Number.isSafeInteger(u.re)?u.re:void 0,i=n(r),l=n(o),s=a===void 0?void 0:n(a);if(i!==void 0&&l!==void 0&&(a===void 0||s!==void 0)){let u=s??(l>=i?1:-1);return u===0?"[]":u===1?`range(${i}, ${l+1})`:u>0?`range(${i}, ${l+1}, ${u})`:`range(${i}, ${l-1}, ${u})`}let f=(u,c)=>c!==void 0||!V(u);if(a===void 0&&f(r,i)&&f(o,l)){let u=Vt(r,t),c=Vt(o,t);return`(lambda _a, _b: (range(int(_a), int(_b) + 1) if _b >= _a else range(int(_a), int(_b) - 1, -1)) if float(_a).is_integer() and float(_b).is_integer() else (lambda _s: [_a + _s * _i for _i in range(${Yo("_a","_b","_s")})])(1 if _b >= _a else -1))(${u}, ${c})`}}if(e.type.matches("string"))throw new Error("Could not compile `Loop`: cannot iterate a string on this target — its elements are UAX #29 grapheme clusters and Python has no stdlib grapheme segmentation, so the emitted loop would walk code points instead. The interpreter evaluates it.");return sr("Loop",[e]),p.compile(e,t)}function $l(e,t){let r=p.elementClauseBinders(e,t);r.forEach((n,i)=>{let l=n.clause.ops[2];if(!(l===void 0||k(l,"Nothing"))){for(let s=i+1;s<r.length;s++)for(let f of r[s].names)if(l.has(f))throw new Error(`Could not compile \`Comprehension\`: the guard of clause ${i+1} names \`${f}\`, which a later clause binds; in a Python comprehension that name is the later loop's variable, unassigned at that point, where the interpreter reads the enclosing one. The interpreter evaluates it instead.`)}});let o=[],a=t;for(let n of r){let i=Lp(n.clause.ops[1],a);for(let c of n.names)gt(c);let l=a,s=new Set(n.names);a={...l,var:c=>s.has(c)?c:l.var(c),...p.withBoundScope(l,n.names)};let f=n.clause.ops[2],u=f!==void 0&&!k(f,"Nothing")?` if ${p.compileGuardTest(f,a,kt)}`:"";o.push(`for ${n.pyPattern} in ${i}${u}:`)}return{headers:o,bodyTarget:a}}function Pp(e){return e.some(t=>_(t,"Element")&&t.nops>=3&&!k(t.ops[2],"Nothing"))}function wl(e,t,r){if(!e[0])throw new Error("Could not compile `Loop`: no body");let o=e[0],a=e.slice(1),n,i=t;if(a.length===0)n=["while True:"];else{if(Pp(a))throw new Error("Could not compile `Loop`: a guarded `Element` clause has no Python statement form. The interpreter evaluates it instead.");p.assertBreakLeavesWholeLoop(a,o),{headers:n,bodyTarget:i}=$l(a,t)}let l=Jr(p.withCseScope(r,0,i,()=>Xr(o,i)));for(let s=n.length-1;s>=0;s--)l=s===n.length-1?`${n[s]}
${l}`:`${n[s]}
${Jr(l)}`;return l}function Fp(e,t,r){if(!e[0])throw new Error("Could not compile `Comprehension`: no body");if(!e[1])throw new Error("Could not compile `Comprehension`: no indexing set");let o=e[0];if(_(o,"Block")){if(o.nops!==1)throw new Error("Could not compile `Comprehension`: a multi-statement body has no Python list-comprehension form.");o=o.ops[0]}if(at(o))throw new Error("Could not compile `Comprehension`: the body is a statement, which has no place in a Python list comprehension.");Qo("Comprehension",o);let{headers:a,bodyTarget:n}=$l(e.slice(1),t),i=p.withCseScope(r,0,n,()=>p.compile(o,n)),l=a.map(s=>s.slice(0,-1)).join(" ");return`[${i} ${l}]`}function Fo(e,t,r,o,a){let n=K(t.type.type);if(Ve(xt(n),"number")&&$s(r))throw new Error(`Could not compile \`${e}\`: an element of the collection may be absent, which this target spells as \`nan\`, and the searched value may be a number, which could be \`NaN\`; the interpreter keeps the two apart. The interpreter evaluates it instead.`);if(k(t,"Missing")||k(t,"Undefined")||no(n)&&Ve(xt(n),"number"))throw new Error(`Could not compile \`${e}\`: the searched value may be the absent value \`Missing\`, which this target spells as \`nan\` and could not tell from a \`NaN\` element. The interpreter evaluates it instead.`);return a(o(t))}var Ko={__proto__:null,Add:["+",11],Negate:["-",14],Subtract:["-",11],Multiply:["*",12],Divide:["/",13],Power:["**",15],LessEqual:["<=",9],GreaterEqual:[">=",9],Less:["<",9],Greater:[">",9],And:["and",4],Or:["or",3],Not:["not",14]};function xl(e,t,r){var a;let o=t.trim();return o.startsWith("-")||o.startsWith("+")?`(${t})`:_(e)?(((a=r==null?void 0:r.operators)==null?void 0:a.call(r,e.operator))??Ko[e.operator])===void 0?t:`(${t})`:t}function Me(e){let t=e.type;return t.matches("string")?!1:t.matches("list<any>")||t.matches("indexed_collection<any>")}function Ip(e){let t=e.rank;return t>0?t:yl(e.type.type)}function yl(e){var a;let t=K(e);if(typeof t!="object"||t.kind!=="list"||t.dimensions===null)return;let r=((a=t.dimensions)==null?void 0:a.length)??1;if(B(t.elements,"number"))return r;let o=yl(t.elements);return o===void 0?void 0:r+o}function jn(e){if(!(e===void 0||e<=2))throw new Error("Could not compile `Norm`: above rank 2 the interpreter computes only the Frobenius norm (the order 2, which is also the default), and `np.linalg.norm` raises for any explicit order on an input with more than two axes.")}function Np(e){let t=e.type.type;for(let r=0;t!==void 0&&r<16;r++){if(B(t,"finite_number"))return!0;t=na(t)}return!1}function Ap(e){let t=e.type.type;for(let r=0;t!==void 0&&r<16;r++){if(B(t,"integer"))return"integer";t=na(t)}return Np(e)?"finite":"any"}function ze(e,t,r){let o=t===void 0?"":`, ${t}`,a=r!=="integer"&&(t===void 0||t==="2"||t==="'fro'"||t==="_p"),n=a?`(lambda _m: np.linalg.norm(_a * 2.0**600${o}) * 2.0**-600 if 0 < _m < 2.0**-500 else np.linalg.norm(_a * 2.0**-600${o}) * 2.0**600 if _m > 2.0**500 else np.linalg.norm(_a${o}))(np.max(np.abs(_a), initial=0))`:`np.linalg.norm(${r==="any"?"_a":e}${o})`;if(r!=="any")return a?`(lambda _a: ${n})(np.asarray(${e}))`:n;let i="_a.dtype.kind in 'fc'";return`(lambda _a: float('inf') if ${i} and np.isinf(_a).any() else (float('nan') if ${i} and np.isnan(_a).any() else ${n}))(np.asarray(${e}))`}function Io(e,t,r,o){let a="float('nan')";return`(lambda _x: np.abs(_x) if np.ndim(_x) == 0 else ${r==="vector"?`${ze("_x",t,o)} if np.ndim(_x) == 1 else ${a}`:`${ze("_x",t,o)} if np.ndim(_x) <= 2 else ${r==="two"?ze("_x",void 0,o):a}`})(${e})`}function jp(e,t,r,o){let a="float('nan')";return Rr(e,t,r,n=>`(np.abs(_x) if _p > 0 else ${a}) if np.ndim(_x) == 0 else (${ze("_x","_p",o)} if _p > 0 else ${a}) if np.ndim(_x) == 1 else (${zl(n,o)}) if np.ndim(_x) == 2 else (${ze("_x",void 0,o)} if _p == 2 else ${a})`)}function zl(e,t){let r=`${ze("_x","_p",t)} if _p == 1 or _p == 2 or _p == np.inf else float('nan')`;return e===void 0?r:`${ze("_x","'fro'",t)} if ${e} else ${r}`}function Rr(e,t,r,o){return B(r,"number")||!Ve(r,"string")?`(lambda _x, _p: ${o(void 0)})(${e}, ${t})`:`(lambda _x, _q: (lambda _p: ${o("(isinstance(_q, str) and _q == 'Frobenius')")})(({'Infinity': np.inf, 'Frobenius': 2}.get(_q, float('nan')) if isinstance(_q, str) else _q)))(${e}, ${t})`}var kl=`def _ce_cplx(_v):
    return complex(_v) if isinstance(_v, (int, float)) and not isinstance(_v, bool) else _v
def _ce_cisreal(_v):
    return _v.imag == 0 if isinstance(_v, (complex, np.complexfloating)) else True
def _ce_creal(_v):
    return _v.real if isinstance(_v, (complex, np.complexfloating)) else _v
def _ce_creal_elems(_v):
    if isinstance(_v, (list, tuple)):
        return [_ce_creal_elems(_x) for _x in _v]
    if hasattr(_v, 'ndim') and _v.ndim > 0:
        return np.asarray([_ce_creal_elems(_x) for _x in _v])
    if hasattr(_v, 'ndim') and _v.ndim == 0:
        _v = _v.item()
    return _ce_creal(_v) if _ce_cisreal(_v) else float('nan')`,Cl=`def _ce_bcast_apply(_op, _arrs):
    if _op == 'clip':
        return np.clip(_arrs[0], _arrs[1], _arrs[2])
    if _op == 'smoothstep':
        return _ce_smoothstep(_arrs[0], _arrs[1], _arrs[2])
    _pair = np.maximum if _op == 'max' else np.minimum
    _r = _arrs[0]
    for _a in _arrs[1:]:
        _r = _pair(_r, _a)
    return _r

def _ce_bcast(_op, *args):
    _arrs = [np.asarray(a) for a in args]
    _cols = [a for a in _arrs if a.ndim > 0]
    if not _cols:
        return np.asarray(_ce_bcast_apply(_op, _arrs))
    _n = _cols[0].shape[0]
    if any(a.shape[0] != _n for a in _cols) or _n == 0:
        return np.asarray(float('nan'))
    if all(a.shape == _cols[0].shape for a in _cols):
        return np.asarray(_ce_bcast_apply(_op, _arrs))
    return np.asarray([
        _ce_bcast(_op, *[(a[_i] if a.ndim > 0 else a) for a in _arrs])
        for _i in range(_n)
    ])
`,Sl=`def _ce_rref(_m):
    _a = np.asarray(_m, dtype=float).copy()
    _rows, _cols = _a.shape
    _r = 0
    for _c in range(_cols):
        if _r >= _rows:
            break
        _piv = _r + int(np.argmax(np.abs(_a[_r:, _c])))
        if _a[_piv, _c] == 0:
            continue
        _a[[_piv, _r]] = _a[[_r, _piv]]
        _a[_r] = _a[_r] / _a[_r, _c]
        for _k in range(_rows):
            if _k != _r:
                _a[_k] = _a[_k] - _a[_k, _c] * _a[_r]
        _r += 1
    return _a
`,El=`def _ce_eqcoll(_a, _b):
    _al = isinstance(_a, (list, tuple, np.ndarray))
    _bl = isinstance(_b, (list, tuple, np.ndarray))
    if _al != _bl:
        return False
    if not _al:
        try:
            return bool(_a == _b)
        except TypeError:
            return False
    try:
        _x = np.asarray(_a)
        _y = np.asarray(_b)
        if _x.dtype.kind in 'iuf' and _y.dtype.kind in 'iuf':
            if _x.shape != _y.shape:
                return False
            with np.errstate(invalid='ignore'):
                return bool(np.all(_x == _y))
    except (ValueError, TypeError):
        pass
    if len(_a) != len(_b):
        return False
    return all(_ce_eqcoll(_x, _y) for _x, _y in zip(_a, _b))
`,Ll=`def _ce_same(_a, _b):
    if isinstance(_a, np.ndarray) or isinstance(_b, np.ndarray):
        return _ce_same(np.asarray(_a).tolist(), np.asarray(_b).tolist())
    if isinstance(_a, (bool, np.bool_)) != isinstance(_b, (bool, np.bool_)):
        return False
    if isinstance(_a, tuple) and isinstance(_b, tuple):
        return len(_a) == len(_b) and all(_ce_same(_x, _y) for _x, _y in zip(_a, _b))
    if isinstance(_a, list) and isinstance(_b, list):
        return len(_a) == len(_b) and all(_ce_same(_x, _y) for _x, _y in zip(_a, _b))
    if isinstance(_a, (float, np.floating)) and isinstance(_b, (float, np.floating)) and _a != _a and _b != _b:
        return True
    return bool(_a == _b)

def _ce_indexof(_l, _v):
    for _i, _x in enumerate(_l):
        if _ce_same(_x, _v):
            return _i + 1
    return 0
`;function wr(e,t){return`(lambda _x: (lambda _y: np.where(np.isinf(_y) & (_x != 0) & (np.abs(_x) < ${Math.PI/2}), _y, np.where(np.isinf(_y) | (np.abs(_y) * np.minimum(np.abs(_x), ${Us}.0) * ${Hs} >= 1), np.inf, _y))[()])(${t}))(${e})`}function xr(e,t){return Pl(e,t==="cos"?"_pc":t==="sin"?"_ps":t==="tan"?"(np.where(_pc == 0, np.inf, _ps / np.where(_pc == 0, 1.0, _pc)) + 0.0)[()]":"(_pc + 1j * _ps)")}function Pl(e,t){return`(lambda _pu: (lambda _pr: (lambda _pq: (lambda _pt, _pk: (lambda _c0, _s0: (lambda _pc, _ps: ${t})((np.select([_pk == 0, _pk == 1, _pk == 2], [_c0, -_s0, -_c0], _s0) + 0.0)[()], (np.select([_pk == 0, _pk == 1, _pk == 2], [_s0, _c0, -_s0], -_c0) + 0.0)[()]))(np.cos(np.pi * _pt), np.sin(np.pi * _pt)))(_pr - _pq / 2, (_pq + 4) % 4))(np.floor(2 * _pr + 0.5)))(_pu - 2 * np.floor(_pu / 2 + 0.5)))(${e})`}function Pt(e,t){let r="complex(np.inf, np.inf)",o=(n,i)=>`(np.where(${i} == 0, ${r}, 1j * ${n} / np.where(${i} == 0, 1.0, ${i})) + 0.0)[()]`,a={Sinh:"(1j * _ps + 0.0)",Cosh:"(_pc + 0j)",Tanh:o("_ps","_pc"),Csch:o("-1.0","_ps"),Sech:`(np.where(_pc == 0, ${r}, 1.0 / np.where(_pc == 0, 1.0, _pc) + 0j))[()]`,Coth:o("-_pc","_ps")}[t];return Pl(e,a)}function Tn(e){return e===1/0?"float('inf')":e===-1/0?"-float('inf')":Number.isNaN(e)?"float('nan')":String(e)}var wt=!1;function Fl(){return`import math
def _ce_pow_branch(_e):
    if not math.isfinite(_e) or _e == math.floor(_e):
        return None
    _tol = max(5e-324, abs(_e) * 4 * 2.220446049250313e-16, abs(_e) * 10.0 ** (1 - ${Fs()}))
    _x = _e
    _a = float(math.floor(_x))
    _h1, _k1, _h, _k = 1.0, 0.0, _a, 1.0
    if not abs(_h / _k - _e) <= _tol:
        while _x - _a > 1e-15 * _k * _k:
            _x = 1 / (_x - _a)
            _a = float(math.floor(_x))
            _h, _h1 = _h1 + _a * _h, _h
            _k, _k1 = _k1 + _a * _k, _k
            if abs(_h / _k - _e) <= _tol:
                break
    if not (math.isfinite(_h) and math.isfinite(_k)) or _k == 0:
        return None
    if abs(_h / _k - _e) > _tol:
        return None
    if (12 / math.pi ** 2) * _k * _k * _tol > ${Ps}:
        return None
    return (_h, _k)
def _ce_pow_real(_x, _y):
    if not (math.isfinite(_x) and _x < 0 and math.isfinite(_y)):
        return None
    _t = _ce_pow_branch(_y)
    if _t is None or _t[1] % 2 == 0:
        return None
    _m = float(np.power(-_x, _y))
    if not math.isfinite(_m):
        return None
    return -_m if _t[0] % 2 != 0 else _m
def _ce_cos_sin_pi(_v):
    _r = _v - 2 * math.floor(_v / 2 + 0.5)
    _q = math.floor(2 * _r + 0.5)
    _t = _r - _q / 2
    _c = math.cos(math.pi * _t)
    _s = 0.0 if _t == 0 else math.sin(math.pi * _t)
    return [(_c, _s), (-_s, _c), (-_c, -_s), (_s, -_c)][(_q + 4) % 4]
def _ce_pow_real_part(_v):
    if isinstance(_v, complex):
        return _v.real if _v.imag == 0 else None
    return float(_v)
def _ce_pow(_x, _y, _f=None):
    if np.ndim(_x) == 0 and np.ndim(_y) == 0:
        _xr = _ce_pow_real_part(_x)
        _yr = _ce_pow_real_part(_y)
        if _xr is not None and _yr is not None:
            _r = _ce_pow_real(_xr, _yr)
            if _r is not None:
                return _r
            if _xr < 0 and math.isfinite(_xr) and math.isfinite(_yr) and _yr != math.floor(_yr):
                _m = float(np.power(-_xr, _yr))
                _c, _s = _ce_cos_sin_pi(_yr)
                return complex(0.0 if _c == 0 else _m * _c, 0.0 if _s == 0 else _m * _s)
        return _x ** _y if _f is None else _f(_x, _y)
    _xa, _ya = np.broadcast_arrays(np.asarray(_x), np.asarray(_y))
    _r = np.array(_xa ** _ya if _f is None else _f(_xa, _ya), copy=True)
    _m = (np.real(_xa) < 0) & (np.imag(_xa) == 0) & (np.imag(_ya) == 0)
    for _i in zip(*np.nonzero(_m)):
        _v = _ce_pow_real(float(np.real(_xa[_i])), float(np.real(_ya[_i])))
        if _v is not None:
            _r[_i] = _v
    return _r
`}function yr(e,t,r,o,a=1){let[n,i]=r,l=m=>typeof t=="string"?`${t}(${m})`:t(m);if(n==null)throw new Error(`Could not compile \`${e}\`: no argument`);if(i==null)return l(o(n));let s=a===1?"_ce_q":"(_ce_q * 2)",f=a===1?"np.round(_ce_q)":"(np.round(_ce_q * 2) / 2)",u="__import__('fractions').Fraction",c=`(lambda _ce_q: (lambda _ce_n: np.where(_ce_n & (${`np.vectorize(lambda _ce_a, _ce_b, _ce_r: ${u}(repr(float(_ce_a))) == ${u}(float(_ce_r)) * ${u}(repr(float(_ce_b))), otypes=[bool])(_ce_x, _ce_k, ${f})`} if np.any(_ce_n) else False), ${f}, _ce_q))(np.isfinite(_ce_q) & (np.abs(${s} - np.round(${s})) <= 8.881784197001252e-16 * np.abs(${s}))))(np.where((_ce_x / _ce_k == 0) & (_ce_x != 0) & np.isfinite(_ce_k), np.sign(_ce_x) * 5e-324, _ce_x / _ce_k))`;return`(lambda _ce_x, _ce_k: np.where(np.isinf(_ce_x / _ce_k) & np.isfinite(_ce_x) & (_ce_k != 0), _ce_x, ${l(c)} * _ce_k))(np.asarray(${o(n)}, dtype=float), np.abs(${o(i)}))`}var Il=`def _ce_smoothstep(_e0, _e1, _x):
    _e0 = np.asarray(_e0, dtype=float)
    _e1 = np.asarray(_e1, dtype=float)
    _x = np.asarray(_x, dtype=float)
    with np.errstate(divide='ignore', invalid='ignore'):
        _t = np.clip((_x - _e0) / (_e1 - _e0), 0.0, 1.0)
    _r = np.where(_e0 == _e1, np.where(_x < _e0, 0.0, 1.0), _t * _t * (3.0 - 2.0 * _t))
    _r = np.where(np.isnan(_e0) | np.isnan(_e1) | np.isnan(_x), np.nan, _r)
    return _r[()]`,Nl=`def _ce_round(_x, _ties):
    _a = np.abs(_x)
    _m = np.floor(_a)
    _d = _a - _m
    if _ties == 'away-from-zero':
        _away = True
    elif _ties == 'toward-zero':
        _away = False
    elif _ties == 'toward-positive-infinity':
        _away = np.greater(_x, 0)
    else:
        _away = np.less(_x, 0)
    return np.sign(_x) * (_m + np.logical_or(_d > 0.5, np.logical_and(_d == 0.5, _away)))
`;function Jo(e,t){return t==="to-even"?`np.round(${e})`:wt?`(lambda _x: (lambda _a: (lambda _m: np.sign(_x) * (_m + np.logical_or(_a - _m > 0.5, np.logical_and(_a - _m == 0.5, ${{"away-from-zero":"True","toward-zero":"False","toward-positive-infinity":"np.greater(_x, 0)","toward-negative-infinity":"np.less(_x, 0)"}[t]}))))(np.floor(_a)))(np.abs(_x)))(${e})`:`_ce_round(${e}, '${t}')`}var Mn="9007199254740991.0";function Xo(e){return`(np.any(np.asarray(${e}) > ${Mn}) or np.any(np.asarray(${e}) < -${Mn}))`}var Al="np.asarray(_a).dtype.kind == 'f' or np.asarray(_b).dtype.kind == 'f' or np.result_type(_a if np.isscalar(_a) else np.asarray(_a), _b if np.isscalar(_b) else np.asarray(_b)).kind == 'f'";function jl(e,t){return`${e} + ': ' + str(${t}) + ' is beyond the safe integer range of compiled code (+/-9007199254740991); evaluate with the interpreter for the exact result'`}var Tl=`def _ce_int_operands(_op, _all, _a, _b):
    _all = _all or ${Al}
    for _x in (_a, _b):
        if _all and ${Xo("_x")}:
            raise ValueError(${jl("_op","_x")})
    return (_a, _b)
def _ce_remainder(_a, _b):
    _ce_int_operands('Remainder', True, _a, _b)
    _q = _a / _b
    _m = np.floor(np.abs(_q))
    _d = np.abs(_q) - _m
    return _a - _b * (np.sign(_q) * (_m + np.logical_or(_d > 0.5, np.logical_and(_d == 0.5, np.greater(_q, 0)))))`;function qn(e,t,r,o){let a=o(t),n=o(r),i=c=>V(c)&&!c.isComplex&&!Ds(c.re);if(e==="Mod"&&i(t)&&i(r))return`np.mod(${a}, ${n})`;if(!wt)return e==="Mod"?`np.mod(*_ce_int_operands('Mod', False, ${a}, ${n}))`:`_ce_remainder(${a}, ${n})`;let l=c=>`(_ for _ in ()).throw(ValueError(${jl(`'${e}'`,c)}))`,s=c=>e==="Mod"?`_f and ${Xo(c)}`:Xo(c),f=e==="Mod"?"np.mod(_a, _b)":`(_a - _b * ${Jo("_a / _b","toward-positive-infinity")})`,u=`${l("_a")} if ${s("_a")} else ${l("_b")} if ${s("_b")} else ${f}`;return`(lambda _a, _b: ${e==="Mod"?`(lambda _f: ${u})(${Al})`:u})(${a}, ${n})`}var Ml=`def _ce_ord(_f, _a, _b):
    def _ce_ord_len(_x):
        if isinstance(_x, np.ndarray):
            return len(_x) if _x.ndim > 0 else None
        if isinstance(_x, (list, tuple)):
            return len(_x)
        return None
    _la = _ce_ord_len(_a)
    _lb = _ce_ord_len(_b)
    if _la is not None and _lb is not None and _la != _lb:
        raise ValueError('incompatible dimensions')
    return _f(_a, _b)
`,ql=`def _ce_listpos(_op, _n, _i):
    if isinstance(_i, (bool, np.bool_)) or not isinstance(_i, (int, float, np.integer, np.floating)) or not float(_i).is_integer():
        raise IndexError(_op + ': the index is not an integer at run time')
    _k = int(_i)
    if _k == 0 or _k > _n or _k < -_n:
        raise IndexError(_op + ': the index ' + str(_k) + ' is not a position of the list at run time')
    return _k - 1 if _k > 0 else _n + _k
def _ce_listcopy(_op, _l):
    if isinstance(_l, str):
        raise TypeError(_op + ': the operand is a string at run time, and this target cannot split a string into characters')
    return list(_l)
def _ce_replaceat(_l, _i, _v):
    _o = _ce_listcopy('ReplaceAt', _l)
    _o[_ce_listpos('ReplaceAt', len(_o), _i)] = _v
    return _o
def _ce_deleteat(_l, _i):
    _o = _ce_listcopy('DeleteAt', _l)
    del _o[_ce_listpos('DeleteAt', len(_o), _i)]
    return _o
def _ce_insert(_l, _i, _v):
    _o = _ce_listcopy('Insert', _l)
    _o.insert(_ce_listpos('Insert', len(_o) + 1, _i), _v)
    return _o
def _ce_replaceat_inplace(_l, *_u):
    if isinstance(_l, str):
        _l = _ce_listcopy('ReplaceAt', _l)
    for _k in range(0, len(_u), 2):
        _l[_ce_listpos('ReplaceAt', len(_l), _u[_k])] = _u[_k + 1]
    return _l
def _ce_owned_copy(_x):
    return _x if isinstance(_x, str) else _ce_listcopy('Fold', _x)
`,No=new WeakSet,Rl=`def _ce_predicate(_f, _kind, _mode):
    def _p(_x):
        _v = _f(_x)
        if isinstance(_v, (bool, np.bool_)):
            return bool(_v)
        if _mode == 'prefix':
            return False
        _absent = _v is None or (isinstance(_v, (float, np.floating)) and _v != _v)
        if _mode == 'select' and _absent:
            return False
        if _absent:
            raise TypeError(_kind + ' predicate returned an absent value, which the interpreter combines by Kleene logic')
        raise TypeError(_kind + ' predicate must return "True" or "False"')
    return _p
`,Gl=`import math
import scipy.special
_ce_ug_zc = [float(scipy.special.zetac(_k)) / _k for _k in range(2, 48)]
def _ce_ug_cf(_s, _z):
    _b = _z + 1 - _s
    _c = 1e300
    _d = 1 / _b
    _h = _d
    _n = 0
    for _i in range(1, 5001):
        _an = -_i * (_i - _s)
        _b += 2
        _d = _an * _d + _b
        if abs(_d) < 1e-300:
            _d = 1e-300
        _c = _b + _an / _c
        if abs(_c) < 1e-300:
            _c = 1e-300
        _d = 1 / _d
        _e = _d * _c
        _h *= _e
        _n = _n + 1 if abs(_e - 1) < 8.881784197001252e-16 else 0
        if _n >= 3:
            return _h
    return math.nan
def _ce_ug_h(_s, _z):
    if _z >= 1 or _s > 0.5 or _s < -4096:
        return _ce_ug_cf(_s, _z)
    _m = round(-_s)
    _a = _s + _m
    if abs(_a) < 1e-200:
        _h = float(scipy.special.exp1(_z)) * math.exp(_z)
    else:
        _l = -0.5772156649015329 * _a + (_a - math.log1p(_a))
        _p = -_a
        for _c in _ce_ug_zc:
            _p *= -_a
            _l += _c * _p
        _t = 1.0
        _sum = 0.0
        for _k in range(1, 200):
            _t *= -_z / _k
            _d = _t / (_a + _k)
            _sum += _d
            if abs(_d) < 1e-17 * abs(_sum):
                break
        _h = math.exp(_z) * (math.expm1(_l - _a * math.log(_z)) / _a - _sum)
    for _k in range(_m):
        _h = (1 - _z * _h) / (1 - _a)
        _a -= 1
    return _h
def _ce_ug1(_s, _z, _reg):
    if math.isnan(_s) or math.isnan(_z):
        return math.nan
    if math.isinf(_s):
        if math.isinf(_z) or (_s < 0 and (_reg or _z <= 0)):
            return math.nan
        if _reg:
            return 1.0
        if _z < 0:
            return math.nan
        return math.inf if _s > 0 or _z < 1 else 0.0
    if _z < 0:
        return math.nan
    _int = _s <= 0 and _s == math.floor(_s)
    if _reg and _int:
        return 0.0 if _z > 0 else math.nan
    if _z == 0:
        if _s > 0:
            return 1.0 if _reg else float(scipy.special.gamma(_s))
        if _reg:
            return math.copysign(math.inf, scipy.special.gammasgn(_s))
        return math.inf if _int else float(scipy.special.gamma(_s))
    if _z == math.inf:
        return math.copysign(0.0, scipy.special.gammasgn(_s)) if _reg else 0.0
    if _s > 0.5 and not _reg:
        _q = float(scipy.special.gammaincc(_s, _z))
        if _q > 1e-300 and _z < _s + 1:
            return float(np.exp(scipy.special.gammaln(_s) + math.log(_q)))
    _h = _ce_ug_h(_s, _z)
    if not _h > 0:
        return math.nan
    _lg = _s * math.log(_z) - _z + math.log(_h)
    _g = float(_h * np.power(_z, _s) * np.exp(-_z))
    if not 2.2250738585072014e-308 <= _g < math.inf:
        _g = math.nan
    if not _reg:
        return _g if _g == _g else float(np.exp(_lg))
    _G = float(scipy.special.gamma(_s))
    if _g == _g and 2.2250738585072014e-308 <= abs(_G) < math.inf:
        return _g / _G
    _lG = scipy.special.gammaln(_s) if abs(_s) > 1e-300 else -math.log(abs(_s))
    return float(scipy.special.gammasgn(_s) * np.exp(_lg - _lG))
def _ce_ugamma(_s, _z, _reg):
    _s = np.asarray(_s)
    _z = np.asarray(_z)
    _nr = (np.imag(_s) != 0) | (np.imag(_z) != 0)
    with np.errstate(all='ignore'):
        _s, _z = np.broadcast_arrays(np.asarray(np.real(_s), dtype=float), np.asarray(np.real(_z), dtype=float))
        _nr = np.broadcast_to(_nr, _s.shape)
        _q = scipy.special.gammaincc(_s, _z)
        _r = np.array(_q if _reg else _q * scipy.special.gamma(_s), dtype=float)
        _slow = ~(_s >= 1e-20) | np.isinf(_s)
        if not _reg:
            _slow = _slow | ((_z > 0) & ~((_q > 1e-300) & (np.abs(_r) < np.inf)))
        for _i in np.flatnonzero(_slow & ~_nr):
            _r.flat[_i] = _ce_ug1(float(_s.flat[_i]), float(_z.flat[_i]), _reg)
        _r[_nr] = np.nan
    return _r[()]
`;function Rn(e){let t=e;return(t.includes("_ce_cplx(")||t.includes("_ce_cisreal(")||t.includes("_ce_creal(")||t.includes("_ce_creal_elems("))&&(t=`${kl}
${t}`),t.includes("_ce_rref(")&&(t=`${Sl}
${t}`),t.includes("_ce_bcast(")&&(t=`${Cl}
${t}`),t.includes("_ce_eqcoll(")&&(t=`${El}
${t}`),t.includes("_ce_indexof(")&&(t=`${Ll}
${t}`),t.includes("_ce_ord(")&&(t=`${Ml}
${t}`),t.includes("_ce_round(")&&(t=`${Nl}
${t}`),(t.includes("_ce_smoothstep(")||t.includes("_ce_bcast('smoothstep'"))&&(t=`${Il}
${t}`),(t.includes("_ce_int_operands(")||t.includes("_ce_remainder("))&&(t=`${Tl}
${t}`),t.includes("_ce_pow(")&&(t=`${Fl()}
${t}`),/_ce_(replaceat|replaceat_inplace|owned_copy|deleteat|insert)\(/.test(t)&&(t=`${ql}
${t}`),t.includes("_ce_predicate(")&&(t=`${Rl}
${t}`),t.includes("_ce_ugamma(")&&(t=`${Gl}
${t}`),t}function Tp(e,t){let r=t.includes(`
`);if(!r&&!/\breturn\b/.test(t.replace(/"(?:[^"\\]|\\.)*"/g,'""')))return;let o=(r?t.split(`
`)[0]:t).trim();throw new Error(`Could not compile ${We(e)}: this route emits a single Python EXPRESSION, but the body lowers to ${r?"a statement sequence":"a bare `return` statement"} (\`${o}${r?"…":""}\`). Python has no expression-level block, and \`return\`/\`for\`/\`while\` are statements, so there is no valid emission for this position. Compile a statement body with compileFunction() instead — that route emits a \`def\`.`)}function Qo(e,t){let r=Ot(t);if(r!==void 0)throw new Error(`Could not compile ${We(e)}: this route emits a single Python EXPRESSION, but the body `+(r==="Assign"?"is an assignment. Python assignment is a STATEMENT (this target does not emit the walrus operator), so the emitted `s = x` is not valid in an expression position.":"is a declaration. Python has no declaration statement, so this target emits the EMPTY string for it — the declared name and its initializer would be silently DROPPED.")+" Give the block a VALUE statement (`Block(s ≔ x; s)`) and compile it with compileFunction() instead — that route emits a `def`.")}function Gn(e,t){let r=new RegExp(`(?<![\\w.])${t}(?!\\w)`);for(let o of e.split(`
`))if(r.test(o))return o.startsWith(`${t} = `)?!r.test(o.slice(t.length+3)):!1;return!1}function Mp(e,t){if(Vl(e,t),ro(t))return;let r=Ot(t);if(r!==void 0)throw Ol(e,r)}function Vl(e,t,r=!1){let o=r?ea:at,a=t;for(;_(a,"Block")&&a.ops.length>0;)a=a.ops[a.ops.length-1];if(a=p.tailValue(a,!0),_(a,"If")&&(o(a.ops[1])||o(a.ops[2])))throw new Error(`Could not compile ${We(e)}: the body's value statement is a selection whose branches are statements, which Python writes as an \`if:\`/\`else:\` block — and a block cannot be returned, so this route would emit \`return if …:\`. Give the block a VALUE statement (\`Block(If(c, r ≔ 1, r ≔ 2); r)\`), which compiles to the \`if\` block followed by \`return r\`.`);if(r&&_(a,"If")){let n=Gr(a);if(n.has("control")&&n.has("value"))throw new Error(`Could not compile ${We(e)}: the body's value statement is a selection that mixes a control-flow branch (\`Break\`, \`Continue\` or a loop) with a value branch. Python writes such a selection as an \`if:\`/\`else:\` block, which has no value, so the value of the other branch would be lost.`)}}function qp(e,t,r){if(!ro(t))return;let o=r.split(`
`),a=/^return\s+([^\s;]+);?$/.exec(o[o.length-1]);if(!(o.length>1&&a!==null&&o[o.length-2].startsWith(`${a[1]} = `)))throw Ol(e,Ot(t)??"Assign")}function Ol(e,t){return new Error(`Could not compile ${We(e)}: the body's value statement is `+(t==="Assign"?"an assignment":"a declaration (which this target emits as nothing at all)")+`, and a Python statement cannot be returned — this route would emit \`return ${t==="Assign"?"s = x":""}\`, which does not parse. Give the block a VALUE statement (\`Block(s ≔ x; s)\`), which compiles to \`def f(x):\\n    s = x\\n    return s\`.`)}function Vn(e,t,r,o,a){let n=r.length===1?"float('nan')":"None",i=!1,l=r.map(f=>Me(f)?`${e}(${o(f)})`:Dl(f)||Gs(f.type.type)?(i=!0,`(lambda _v: float('nan') if _v is None else (${n} if np.size(_v) == 0 else ${e}(_v)))(${o(f)})`):o(f));if(l.length===0)return e==="np.max"?"-np.inf":"np.inf";if(l.length>1&&i)return`(lambda _ys: float('nan') if len(_ys) == 0 else ${e}(_ys))([_y for _y in (${l.join(", ")}) if _y is not None])`;if(l.length===1&&!Me(r[0]))return xl(r[0],l[0],a);let s=l[0];for(let f=1;f<l.length;f++)s=`${t}(${s}, ${l[f]})`;return s}function On(e,t,r){if(e[0]==null)throw new Error("Could not compile `Transpose`: missing argument");let o=r?`${r}(${t(e[0])})`:t(e[0]);if(e.length<3)return`np.transpose(${o})`;if(e.length>3||e[1]==null||e[2]==null)throw new Error("Could not compile `Transpose`: only the (value) and (value, axis1, axis2) forms compile.");return`np.swapaxes(${o}, int(${t(e[1])}) - 1, int(${t(e[2])}) - 1)`}function Bn(e,t){if(t!==void 0&&(Mo(p.collectionElementTypeOf(t))||Er(t.type.type,!1)))throw new Error(`Could not compile \`${e}\`: a built-in fold over elements that are collections. The interpreter evaluates it instead.`)}var Un={"np.mean":"Mean","np.median":"Median","np.var":"Variance","np.std":"StandardDeviation"};function zr(e,t,r,o=""){if(t.length===0||t[0]==null)throw new Error(`Could not compile \`${e}\`: no argument`);let a=t.length===1?t[0]:void 0;if(a!==void 0&&!Mo(er(K(a.type.type)))&&!Er(a.type.type,!0)&&Er(a.type.type,!1)){let i=Un[e]??e;return`(lambda _d: ${e}(_d${o}) if np.ndim(_d) <= 1 else (_ for _ in ()).throw(TypeError('${i}: an element of the data is a list at run time')))(${r(a)})`}if(t.some(i=>Mo(er(K(i.type.type)))||Er(i.type.type,!1)))throw new Error(`Could not compile \`${Un[e]??e}\`: an element of the data is a collection (a list, a string, a set or a dictionary). The interpreter evaluates it instead.`);if(t.length===1)return`${e}(${r(t[0])}${o})`;let n=t.map(i=>Me(i)?`*${r(i)}`:r(i));return`${e}([${n.join(", ")}]${o})`}function kr(e,t,r,o){if(t.length<2)throw new Error(`Could not compile \`${e}\`: expected at least two operands`);if(vl(o,t),sr(o,t),xp(o,t),kp(o,t),t.length===2)return`_ce_ord(${e}, ${r(t[0])}, ${r(t[1])})`;let a=t.map((i,l)=>`_r${l}`),n=`_ce_ord(${e}, ${a[0]}, ${a[1]})`;for(let i=1;i<t.length-1;i++)n=`np.logical_and(${n}, _ce_ord(${e}, ${a[i]}, ${a[i+1]}))`;return`(lambda ${a.join(", ")}: ${n})(${t.map(i=>r(i)).join(", ")})`}function Hn(e,t,r,o){if(r.length===0||r[0]==null)throw new Error(`Could not compile \`${t}\`: no operand`);Bl(e,r,"list<boolean>");let a=o(r[0]);for(let n=1;n<r.length;n++)a=`_ce_ord(${t}, ${a}, ${o(r[n])})`;return a}var Rp=new Set(["Not","Argument"]);function Bl(e,t,r){t.forEach((o,a)=>{let n=K(o.type.type);if(!(n!=="never"&&B(n,"boolean"))&&!(n!=="never"&&!oo(o)&&B(n,r)))throw new Error(`Could not compile \`${e}\`: operand ${a+1} has the type \`${o.type.toString()}\`. A logical connective over a collection compiles only when every operand is a boolean or a collection of the type \`${r}\`. The interpreter evaluates it instead.`)})}function Dn(e,t,r){if(t.length===0)return"[]";let o=t.findIndex(n=>k(n,"Missing")||k(n,"Undefined"));if(o>=0)throw new Error(`Could not compile \`${e}\`: operand ${o+1} is absent, and the interpreter answers \`Missing\` for the whole join. The interpreter evaluates it instead.`);let a=n=>eo(n)||!Ve(K(n.type.type),nr);return`[${t.map((n,i)=>a(n)?r(n):`*${D(e,n,r,i+1)}`).join(", ")}]`}function D(e,t,r,o){if(t&&t.type.matches("string"))throw new Error(`Could not compile \`${e}\`: a string collection — a string's elements are UAX #29 grapheme clusters and Python has no stdlib grapheme segmentation, so the emitted code would walk code points instead. The interpreter evaluates it.`);if(t&&sr(e,[t]),t&&ra(t))throw new Error(`Could not compile \`${e}\`: ${o!==void 0?`operand ${o}`:"the operand"} may be text at run time (type \`${t.type.toString()}\`), and Python has no stdlib grapheme segmentation. The interpreter evaluates it.`);if(!t||!(t.type.matches("list<any>")||t.type.matches("indexed_collection<any>")))throw new Error(`Could not compile \`${e}\`: ${o!==void 0?`operand ${o}`:"operand"} is not an indexed collection (list/vector/range).`);return r(t)}function Gp(e){let t=xt(K(e.type.type));return Ul(Vs(t))}function Ul(e){let t=e===void 0?void 0:xt(K(e)),r=t!==void 0&&typeof t!="string"&&t.kind==="union"&&!B(t,"number")&&t.types.some(o=>{let a=K(o);return a==="unknown"||a==="any"||B(a,"number")});return t!==void 0&&!r&&t!=="unknown"&&t!=="any"&&t!=="never"?B(t,"number")?"float('nan')":"None":`((lambda _c: float('nan') if len(_c) > 0 and all(isinstance(_x, (int, float, complex, np.number)) and not isinstance(_x, (bool, np.bool_)) for _x in _c) else None)([_x for _x in ${r?"list(_l)":"list(_l)[:10]"} if _x is not None]) if isinstance(_l, (list, tuple, np.ndarray)) else None)`}function Hl(e,t){let r=Gp(e);if(t===void 0||!Number.isInteger(t)||t===0)return{absent:r,outOfRange:r};let o=K(e.type.type),a=ys(o,t),n=a===void 0?r:Ul(a),i=K(xt(o)),l=typeof i!="string"&&i.kind==="tuple";return{absent:zs(e,t)?"float('nan')":l?"None":r,outOfRange:n}}function Cr(e,t,r,o){let a;if(t!==void 0&&no(t.type.type)){let s=xt(K(t.type.type));s==="never"||B(s,"string")||!B(s,Or)||ra(t)?a=D(e,t,o):(sr(e,[t]),a=o(t))}else a=D(e,t,o);let{absent:n,outOfRange:i}=Hl(t,r<0?r:r+1),l=r<0?`_l[${r}] if len(_l) >= ${-r}`:`_l[${r}] if len(_l) > ${r}`;return`(lambda _l: ${n} if _l is None else (${l} else ${i}))(${a})`}function Dl(e){let t=K(e.type.type);return t==="unknown"||t==="any"||t==="value"||t==="string"?!1:typeof t=="object"&&t.kind==="union"?t.types.some(r=>B(r,Or)):B(t,Or)}function Vp(e){return B(K(e.type.type),"number")}function he(e,t,r,o=[]){p.assertCallbackAnnotations(e,t,o);let a=ws[e];if(a!==void 0&&t!==void 0&&xs(e,t)){if(a==="select"){let n=Rs(K(t.type.type));if(n===void 0||Ve(n,"nan"))throw new Error(`Could not compile \`${e}\` to Python: the predicate may return \`NaN\``+(n===void 0?"":` (its result type is \`${Mt(n)}\`)`)+", which this target cannot tell apart from the absent value `Missing`. The interpreter reports `NaN` as a predicate result that is not a boolean, and skips `Missing`. The interpreter evaluates it instead.")}return`_ce_predicate(${Wn(e,t,r)}, '${e}', '${a}')`}return Wn(e,t,r)}function Wn(e,t,r){if(t&&_(t,"Function"))return r(t);if(t&&k(t)){let o={Add:"+",Subtract:"-",Multiply:"*",Divide:"/"}[t.symbol];if(o!==void 0)return`(lambda _a, _b: _a ${o} _b)`}throw new Error(`Could not compile \`${e}\`: the function operand has no Python form (only function literals and binary arithmetic operator symbols lower to a Python lambda).`)}var Op=e=>`${e} == ${e}`,Ft=e=>p.isAtomicSource(e)?e:`(${e})`,uo=/^[\w.]+$/,Bp=/^[-+]?(?:\d[\d_]*(?:\.[\d_]*)?|\.\d[\d_]*)(?:[eE][-+]?\d[\d_]*)?$/,or=e=>`isinstance(${e}, (bool, np.bool_))`,kt={decidedNumber:Op,and:"and",not:"not ",undecided:"None",trueValue:"True",falseValue:"False",isTrue:e=>`${e} is not None and ${e}`,isFalse:e=>`${e} is not None and not ${e}`,isUndecided:e=>`${e} is None`,kleeneOfValue:(e,t)=>`((${t?`not ${e}`:e}) if ${or(e)} else None)`,ternary:(e,t,r)=>`(${t} if ${e} else ${r})`,bind:(e,t,r)=>`(lambda ${e.join(", ")}: ${t})(${r.join(", ")})`};p.conditionDialects.set("python",kt);function Zn(e){return _(e,"When")||no(e.type.type)}function Ao(e,t){let r=e.flatMap(o=>o===void 0?[]:[o.type.type]);return p.absenceKind(r,t)==="object"?"None":"float('nan')"}function Wl(e){let t=e.test;return t.kind==="value"?!0:t.kind==="connective"?t.operands.some(Wl):!1}function Yn(e,t,r,o,a,n="float('nan')"){let i=p.conditionDecidability(e,a.bindExpr!==void 0,a);if(i===null)return`((${t}) if (${o(e)}) else (${r}))`;if(i.test.kind==="value"||i.test.kind==="connective"){let f=i.test.kind==="connective",{expr:u,negate:c}=f?{expr:e,negate:!1}:p.peelNegations(e),m=f?p.kleeneCondition(i,a,kt):o(u),h=d=>`((${t}) if (${or(d)} and ${c?`not ${d}`:d}) else ((${r}) if ${or(d)} else ${n}))`;return uo.test(m)?h(m):`(lambda _CND: ${h("_CND")})(${m})`}let{value:l,bindings:s}=p.withConditionOperands(i.test.operands,a,a.bindExpr!==void 0,f=>{let u=o(e);return f.length===0?`((${t}) if (${u}) else (${r}))`:`(((${t}) if (${u}) else (${r})) if (${f.join(" and ")}) else ${n})`},kt);return s.length===0?l:a.bindExpr(s,l)}function at(e){if(e===void 0)return!1;if(Ot(e)==="Assign")return!0;if(!_(e))return!1;let t=e.operator;return t==="Break"||t==="Continue"||t==="Return"||t==="Loop"?!0:t==="Block"?e.ops.length!==1||at(e.ops[0]):t==="If"?at(e.ops[1])||at(e.ops[2]):!1}function ea(e){if(!at(e))return!1;let t=e;for(;_(t,"Block")&&t.ops.length>0;)t=t.ops[t.ops.length-1];return _(t,"If")?ea(t.ops[1])||ea(t.ops[2]):!(_(t)&&["Break","Continue","Return","Loop"].includes(t.operator))}function Gr(e,t=new Set){return e===void 0||k(e,"Nothing")?t:_(e,"Block")?(e.ops.length>0&&Gr(e.ops[e.ops.length-1],t),t):_(e,"If")?(Gr(e.ops[1],t),Gr(e.ops[2],t),t):(_(e)&&["Break","Continue","Loop"].includes(e.operator)?t.add("control"):t.add("value"),t)}function Zl(e,t,r){let o=e[0];if(o===void 0||e[1]===void 0)throw new Error("Could not compile `If`: wrong number of arguments");let a=m=>p.withCseScope(r,m,t,()=>Xr(e[m],t)),n=m=>p.compileOp(r,0,t,0,m),i=(m,h)=>`${m}
${Jr(h)}`,l=e.length>2&&e[2]!==void 0,s=p.conditionDecidability(o,!0,t);if(s===null){let m=i(`if ${n(o)}:`,a(1));return l?`${m}
${i("else:",a(2))}`:m}let f=s.test.kind;if(f==="value"||f==="connective"){let m=f==="connective",{expr:h,negate:d}=m?{expr:o,negate:!1}:p.peelNegations(o),g=m?p.withCseOperand(r,0,t,()=>p.kleeneCondition(s,t,kt)):n(h),v="",b=g;uo.test(g)||(b=p.tempVar(t),v=`${b} = ${g}
`);let $=or(b),z=i(`if ${$} and ${d?`not ${b}`:b}:`,a(1));return l&&(z+=`
${i(`elif ${$}:`,a(2))}`),v+z}let{value:u,bindings:c}=p.withConditionOperands(s.test.operands,t,!0,m=>{let h=n(o);if(l){let g=`${i(`if ${h}:`,a(1))}
${i("else:",a(2))}`;return m.length===0?g:i(`if ${m.join(" and ")}:`,g)}let d=m.length===0?h:[...m,`(${h})`].join(" and ");return i(`if ${d}:`,a(1))},kt);return c.length===0?u:`${c.map(([m,h])=>`${m} = ${h}`).join(`
`)}
${u}`}function Kn([e,t],r,o){let a=o?"GammaRegularized":"Gamma";if(e==null||t==null)throw new Error(`Could not compile \`${a}\`: missing argument`);if(!o){let s=[e,t].find(f=>p.isProvablyNonReal(f));if(s!==void 0)throw new oa({code:"non-real-operand",kind:"capability",message:`Could not compile \`Gamma\`: the operand \`${s.toString()}\` is certainly not a real number, and this target's lowering of the upper incomplete gamma is real-only.`})}let n=r(e),i=r(t),l=Q(e);if(l!==void 0){if(o&&l>=1e-20)return`scipy.special.gammaincc(${n}, ${i})`;if(!o&&wt&&l>=25e-5&&l<=7.5)return`(scipy.special.gammaincc(${n}, ${i}) * scipy.special.gamma(${n}))`}return`_ce_ugamma(${n}, ${i}, ${o?"True":"False"})`}function Up(e,t,r,o,a){let n=t.isCollection===!0||t.type.matches("collection<any>");if(n?t.type.matches("collection<real>"):!p.isComplexValued(t))return`${e}(${o(t)})`;let i=p.tempVar(a);return n?`(lambda ${i}: ${e}(_ce_creal_elems(${i})))(${o(t)})`:`(lambda ${i}: (${e}(_ce_creal(${i})) if _ce_cisreal(${i}) else ${r(i)}))(${o(t)})`}var Hp={__proto__:null,Arcsin:{fn:"asin",cut:"real"},Arccos:{fn:"acos",cut:"real"},Arctan:{fn:"atan",cut:"atan"},Arsinh:{fn:"asinh",cut:"asinh"},Arcosh:{fn:"acosh",cut:"above"},Artanh:{fn:"atanh",cut:"real"},Arccsc:{fn:"asin",cut:"real",at0:"complex(float('nan'), float('nan'))"},Arcsec:{fn:"acos",cut:"real",at0:"complex(float('nan'), float('nan'))"},Arccot:{fn:"atan",cut:"atan"},Arcsch:{fn:"asinh",cut:"asinh",at0:"complex(float('nan'), float('nan'))"},Arsech:{fn:"acosh",cut:"above",at0:"complex(float('inf'), 0.0)"},Arcoth:{fn:"atanh",cut:"real",at0:"complex(0.0, np.pi / 2)"}};function Le(e,t){return(r,o,a)=>{let n=r[0];if(n==null)throw new Error(`Could not compile \`${e}\`: no argument`);let i=n.isCollection===!0||n.type.matches("collection<any>");if(i?n.type.matches("collection<real>"):!p.isComplexValued(n))return typeof t=="string"?`${t}(${o(n)})`:t(r,o,a);let{fn:l,cut:s,at0:f}=Hp[e],u=f!==void 0||e==="Arccot",c=(d,g)=>{let v=s==="real"?`(complex(${d}.real, -0.0 if ${d}.real > 0 else 0.0) if ${g}.imag == 0 else ${d})`:s==="above"?`(complex(${d}.real, 0.0) if ${g}.imag == 0 else ${d})`:`(complex(-0.0 if ${d}.imag < 0 else 0.0, ${d}.imag) if ${g}.real == 0 else ${d})`,b=`cmath.${l}(${v})`;return l==="atanh"?`(complex(${d}.real * float('inf'), 0.0) if ${d}.imag == 0 and abs(${d}.real) == 1 else ${b})`:l==="atan"?`(complex(float('inf'), float('inf')) if ${d}.real == 0 and abs(${d}.imag) == 1 else ${b})`:b},m=p.tempVar(a),h;if(!u)h=`lambda ${m}: ${c(m,m)}`;else{let d=p.tempVar(a),g=`(lambda ${d}: ${c(d,m)})(1 / ${m})`,v=e==="Arccot"?`complex(cmath.phase(complex(${m}.real, 1.0)), 0.0) if ${m}.imag == 0`:`${f} if ${m} == 0`;h=`lambda ${m}: ${v} else ${g}`}return i?`np.vectorize(${h}, otypes=[complex])(${o(n)})`:`(${h})(${o(n)})`}}var Qr={__proto__:null,Add:(e,t)=>e.length===0?"0":e.length===1?t(e[0]):e.map(r=>t(r)).join(" + "),Multiply:(e,t)=>e.length===0?"1":e.length===1?t(e[0]):e.map(r=>Ft(t(r))).join(" * "),Negate:(e,t)=>`(-(${t(e[0])}))`,Divide:(e,t)=>{if(e.length===0)return"1";if(e.length===1)return t(e[0]);if(e.length===2)return`(${t(e[0])}) / (${t(e[1])})`;let r=`(${t(e[0])})`;for(let o=1;o<e.length;o++)r=`${r} / (${t(e[o])})`;return r},Sin:(e,t)=>{if(p.isComplexValued(e[0]))return`cmath.sin(${t(e[0])})`;let r=p.piMultiple(e[0]);return r!==void 0?xr(t(r),"sin"):`np.sin(${t(e[0])})`},Cos:(e,t)=>{if(p.isComplexValued(e[0]))return`cmath.cos(${t(e[0])})`;let r=p.piMultiple(e[0]);return r!==void 0?xr(t(r),"cos"):`np.cos(${t(e[0])})`},Tan:(e,t)=>{if(p.isComplexValued(e[0]))return`cmath.tan(${t(e[0])})`;let r=p.piMultiple(e[0]);return r!==void 0?xr(t(r),"tan"):wr(t(e[0]),"np.tan(_x)")},Arcsin:Le("Arcsin","np.arcsin"),Arccos:Le("Arccos","np.arccos"),Arctan:Le("Arctan","np.arctan"),Arctan2:"np.arctan2",Sinh:(e,t)=>{if(p.isComplexValued(e[0])){let r=p.imaginaryPiMultiple(e[0]);return r!==void 0?Pt(t(r),"Sinh"):`cmath.sinh(${t(e[0])})`}return`np.sinh(${t(e[0])})`},Cosh:(e,t)=>{if(p.isComplexValued(e[0])){let r=p.imaginaryPiMultiple(e[0]);return r!==void 0?Pt(t(r),"Cosh"):`cmath.cosh(${t(e[0])})`}return`np.cosh(${t(e[0])})`},Tanh:(e,t)=>{if(p.isComplexValued(e[0])){let r=p.imaginaryPiMultiple(e[0]);return r!==void 0?Pt(t(r),"Tanh"):`cmath.tanh(${t(e[0])})`}return`np.tanh(${t(e[0])})`},Arsinh:Le("Arsinh","np.arcsinh"),Arcosh:Le("Arcosh","np.arccosh"),Artanh:Le("Artanh","np.arctanh"),Cot:([e],t)=>{if(e===null)throw new Error("Could not compile `Cot`: no argument");return p.isComplexValued(e)?`(np.cos(${t(e)}) / np.sin(${t(e)}))`:wr(t(e),"1 / np.tan(_x)")},Csc:([e],t)=>{if(e===null)throw new Error("Could not compile `Csc`: no argument");return p.isComplexValued(e)?`(1 / np.sin(${t(e)}))`:wr(t(e),"1 / np.sin(_x)")},Sec:([e],t)=>{if(e===null)throw new Error("Could not compile `Sec`: no argument");return p.isComplexValued(e)?`(1 / np.cos(${t(e)}))`:wr(t(e),"1 / np.cos(_x)")},Degrees:([e],t)=>{if(e===null)throw new Error("Could not compile `Degrees`: no argument");return`(${Ft(t(e))} * np.pi / 180)`},Arccot:Le("Arccot",([e],t)=>{if(e===null)throw new Error("Could not compile `Arccot`: no argument");return`(np.pi / 2 - np.arctan(${t(e)}))`}),Arccsc:Le("Arccsc",([e],t)=>{if(e===null)throw new Error("Could not compile `Arccsc`: no argument");return`np.arcsin(1 / (${t(e)}))`}),Arcsec:Le("Arcsec",([e],t)=>{if(e===null)throw new Error("Could not compile `Arcsec`: no argument");return`np.arccos(1 / (${t(e)}))`}),Coth:([e],t)=>{if(e===null)throw new Error("Could not compile `Coth`: no argument");let r=p.isComplexValued(e)?p.imaginaryPiMultiple(e):void 0;return r!==void 0?Pt(t(r),"Coth"):`(np.cosh(${t(e)}) / np.sinh(${t(e)}))`},Csch:([e],t)=>{if(e===null)throw new Error("Could not compile `Csch`: no argument");let r=p.isComplexValued(e)?p.imaginaryPiMultiple(e):void 0;return r!==void 0?Pt(t(r),"Csch"):`(1 / np.sinh(${t(e)}))`},Sech:([e],t)=>{if(e===null)throw new Error("Could not compile `Sech`: no argument");let r=p.isComplexValued(e)?p.imaginaryPiMultiple(e):void 0;return r!==void 0?Pt(t(r),"Sech"):`(1 / np.cosh(${t(e)}))`},Arcoth:Le("Arcoth",([e],t)=>{if(e===null)throw new Error("Could not compile `Arcoth`: no argument");return`np.arctanh(1 / (${t(e)}))`}),Arcsch:Le("Arcsch",([e],t)=>{if(e===null)throw new Error("Could not compile `Arcsch`: no argument");return`np.arcsinh(1 / (${t(e)}))`}),Arsech:Le("Arsech",([e],t)=>{if(e===null)throw new Error("Could not compile `Arsech`: no argument");return`np.arccosh(1 / (${t(e)}))`}),Lb:"np.log2",Square:([e],t)=>{if(e===null)throw new Error("Could not compile `Square`: no argument");return`np.square(${t(e)})`},Fract:([e],t)=>{if(e===null)throw new Error("Could not compile `Fract`: no argument");return`np.modf(${t(e)})[0]`},Exp:(e,t)=>p.isComplexValued(e[0])?`cmath.exp(${t(e[0])})`:`np.exp(${t(e[0])})`,Ln:(e,t)=>p.isComplexValued(e[0])?(p.recordPromotion("Ln",e),`cmath.log(${t(e[0])})`):p.promotesRadicalToComplex("Ln",e)?`np.emath.log(${t(e[0])})`:`np.log(${t(e[0])})`,Log:(e,t)=>{let r=p.promotesRadicalToComplex("Log",e),o=p.fixedLogBase(e);if(o!==void 0)return r?`np.emath.log${o}(${t(e[0])})`:`np.log${o}(${t(e[0])})`;if(e.length===2){let a=r?"np.emath.log":"np.log";return`(${a}(${t(e[0])}) / ${a}(${t(e[1])}))`}return"np.log10"},Log10:"np.log10",Log2:"np.log2",Exp2:"np.exp2",Power:(e,t,r)=>{if(e.length!==2)return"np.power";let o=p.negativeBaseFloatPower(e),a=!wt;if(k(e[0],"ExponentialE")){let i=p.eulerPiSplit(e[1]);if(i!==void 0){let l=xr(t(i.u),"exp");return i.a===void 0?l:`(np.exp(${t(i.a)}) * ${l})`}}if(p.isComplexValued(e[0])||p.isComplexValued(e[1]))return p.recordPromotion("Power",e),o!==void 0&&a?`_ce_pow(${t(e[0])}, ${t(e[1])})`:`(${Ft(t(e[0]))} ** ${Ft(t(e[1]))})`;let n=p.realPowerExponent(e)??(typeof o=="object"?o:void 0);if(n!==void 0){let i=p.tempVar(r),l=`np.power(np.abs(${i}), ${n.value})`,s=n.oddNumerator?`(np.where(${i} < 0, -1.0, 1.0) * ${l})`:l;return`(lambda ${i}: ${s})(${t(e[0])})`}return p.promotesRadicalToComplex("Power",e)?o==="runtime"&&a?`_ce_pow(${t(e[0])}, ${t(e[1])}, np.emath.power)`:`np.emath.power(${t(e[0])}, ${t(e[1])})`:o==="runtime"?a?`_ce_pow(${t(e[0])}, ${t(e[1])})`:`(${Ft(t(e[0]))} ** ${Ft(t(e[1]))})`:`np.power(${t(e[0])}, ${t(e[1])})`},Sqrt:(e,t)=>p.isComplexValued(e[0])?(p.recordPromotion("Sqrt",e),`cmath.sqrt(${t(e[0])})`):p.promotesRadicalToComplex("Sqrt",e)?`np.emath.sqrt(${t(e[0])})`:`np.sqrt(${t(e[0])})`,Root:(e,t)=>{if(e.length!==2)return"np.power";let[r,o]=e;if(p.isComplexValued(r)||p.isComplexValued(o))return p.recordPromotion("Root",e),`(lambda _z, _n: complex(np.sign(_z.real) * np.power(abs(_z.real), 1.0 / _n.real)) if _z.imag == 0 and _n.imag == 0 and _n.real % 2 == 1 else _z ** (1.0 / _n))(complex(${t(r)}), complex(${t(o)}))`;let a=Q(o),n=p.realRootDegreeTerms(o);if(a!==void 0&&(Number.isInteger(a)&&a%2!==0||(n==null?void 0:n.oddNumerator)===!0)){let i=t(r);return`(np.sign(${i}) * np.power(np.abs(${i}), 1.0 / ${t(o)}))`}return a!==void 0&&n!==void 0?`np.power(np.abs(${t(r)}), 1.0 / ${t(o)})`:p.promotesRadicalToComplex("Root",e)?`np.emath.power(${t(r)}, 1.0 / ${t(o)})`:`np.power(${t(r)}, 1.0 / ${t(o)})`},Abs:(e,t)=>p.isComplexValued(e[0])?`abs(${t(e[0])})`:`np.abs(${t(e[0])})`,Sign:(e,t,r)=>Up("np.sign",e[0],o=>`${o} / abs(${o})`,t,r),Floor:(e,t)=>yr("Floor","np.floor",e,t),Ceil:(e,t)=>yr("Ceil","np.ceil",e,t),Round:(e,t)=>{let r=e[0];if(r==null)throw new Error("Could not compile `Round`: no argument");let o=r.engine.roundingTies;return e.length<2?Jo(t(r),o):yr("Round",a=>Jo(a,o),e,t,.5)},Truncate:(e,t)=>yr("Truncate","np.trunc",e,t),Min:(e,t,r)=>Vn("np.min","np.minimum",e,t,r),Max:(e,t,r)=>Vn("np.max","np.maximum",e,t,r),ElementMax:(e,t)=>{if(!e.some(Me)){if(e.length===1)return _(e[0])?`(${t(e[0])})`:t(e[0]);let r=t(e[0]);for(let o=1;o<e.length;o++)r=`np.maximum(${r}, ${t(e[o])})`;return r}return`_ce_bcast('max', ${e.map(r=>t(r)).join(", ")})`},ElementMin:(e,t)=>{if(!e.some(Me)){if(e.length===1)return _(e[0])?`(${t(e[0])})`:t(e[0]);let r=t(e[0]);for(let o=1;o<e.length;o++)r=`np.minimum(${r}, ${t(e[o])})`;return r}return`_ce_bcast('min', ${e.map(r=>t(r)).join(", ")})`},Smoothstep:(e,t)=>e.some(Me)?`_ce_bcast('smoothstep', ${e.map(r=>t(r)).join(", ")})`:`_ce_smoothstep(${e.map(r=>t(r)).join(", ")})`,Clamp:(e,t)=>e.some(Me)?`_ce_bcast('clip', ${t(e[0])}, ${t(e[1])}, ${t(e[2])})`:`np.clip(${t(e[0])}, ${t(e[1])}, ${t(e[2])})`,Mod:([e,t],r)=>{if(e===null||t===null)throw new Error("Could not compile `Mod`: missing argument");return V(t)&&t.re===1&&!t.isComplex?`np.mod(${r(e)}, ${r(t)})`:qn("Mod",e,t,r)},Remainder:([e,t],r)=>{if(e===null||t===null)throw new Error("Could not compile `Remainder`: missing argument");return qn("Remainder",e,t,r)},Real:"np.real",Imaginary:"np.imag",Argument:(e,t)=>{if(e.length!==1)throw new Error("Could not compile `Argument`: expected one operand");return`np.angle(np.add(${t(e[0])}, 0))`},Conjugate:"np.conj",Sum:(e,t,r)=>Nn("Sum",e,r),Product:(e,t,r)=>Nn("Product",e,r),Mean:(e,t)=>zr("np.mean",e,t),Median:(e,t)=>zr("np.median",e,t),Variance:(e,t)=>zr("np.var",e,t,", ddof=1"),StandardDeviation:(e,t)=>zr("np.std",e,t,", ddof=1"),Covariance:([e,t],r)=>{if(e==null||t==null)throw new Error("Could not compile `Covariance`: expected two collection arguments");return`np.cov(${r(e)}, ${r(t)})[0][1]`},PopulationCovariance:([e,t],r)=>{if(e==null||t==null)throw new Error("Could not compile `PopulationCovariance`: expected two collection arguments");return`np.cov(${r(e)}, ${r(t)}, ddof=0)[0][1]`},Correlation:([e,t],r)=>{if(e==null||t==null)throw new Error("Could not compile `Correlation`: expected two collection arguments");return`np.corrcoef(${r(e)}, ${r(t)})[0][1]`},Dot:(e,t)=>{if(e[0]==null||e[1]==null)throw new Error("Could not compile `Dot`: missing argument");if(e.some(r=>p.isTupleOfTuples(r)))throw new Error("Could not compile `Dot`: a tuple of tuples is one point with nested coordinates, which the interpreter does not contract; write a list of points or a matrix.");if(e.some(r=>!Ms(r)&&La(r)))throw new Error("Could not compile `Dot`: a list of points has no single numpy spelling — `np.dot` contracts it as a matrix, but the interpreter answers one inner product per point.");if(e.some(r=>Zn(r)))throw new Error("Could not compile `Dot`: a restricted operand is absent when its condition is false, and `np.dot` has no answer for an absent operand where the interpreter answers the absence marker.");return`np.dot(${t(e[0])}, ${t(e[1])})`},Cross:(e,t)=>{if(e[0]==null||e[1]==null)throw new Error("Could not compile `Cross`: missing argument");if(e.some(r=>Zn(r)))throw new Error("Could not compile `Cross`: a restricted operand is absent when its condition is false, and `np.cross` has no answer for an absent operand where the interpreter answers the absence marker.");return`np.cross(${t(e[0])}, ${t(e[1])})`},Norm:(e,t)=>{if(e[0]==null)throw new Error("Could not compile `Norm`: missing argument");if(La(e[0]))throw new Error("Could not compile `Norm`: a list of points has no numpy spelling — `np.linalg.norm` flattens it into one scalar, but the interpreter answers one norm per point.");let r=e[0].type.type;if(no(r)){let l=er(K(xt(r)));if(l!==void 0&&qs(l))throw new Error("Could not compile `Norm`: a list of points that may hold absent points has no numpy spelling — `np.linalg.norm` flattens it into one scalar, but the interpreter answers one norm per point.")}let o=Ap(e[0]);if(e.length<2)return ze(t(e[0]),void 0,o);let a=e[1],n=Ip(e[0]);if(ar(a)){let l={Infinity:"np.inf",Frobenius:"'fro'"}[a.string];if(l===void 0)throw new Error(`Could not compile \`Norm\`: the norm type "${a.string}" has no numpy spelling.`);return a.string==="Frobenius"&&n!==2?ze(t(e[0]),void 0,o):n===void 0?e[0].type.matches("number")?`np.abs(${t(e[0])})`:Io(t(e[0]),l,"matrix",o):(jn(n),ze(t(e[0]),l,o))}let i=n===void 0&&e[0].type.matches("number");if(a.isSame(2)){if(n!==void 0&&n>=3)return ze(t(e[0]),void 0,o);if(i)return`np.abs(${t(e[0])})`;if(n===void 0)return Io(t(e[0]),t(a),"two",o)}else if(!V(a)&&!a.isInfinity){let l=a.type.type;return i?Rr(t(e[0]),t(a),l,()=>"np.abs(_x) if _p > 0 else float('nan')"):n===void 0?jp(t(e[0]),t(a),l,o):n>=3?Rr(t(e[0]),t(a),l,()=>`${ze("_x",void 0,o)} if _p == 2 else float('nan')`):Rr(t(e[0]),t(a),l,s=>n===1?`${ze("_x","_p",o)} if _p > 0 else float('nan')`:zl(s,o))}if(V(a)&&!(a.re>0))throw new Error("Could not compile `Norm`: the interpreter defines norms only for a positive order, but `np.linalg.norm` answers a value for this order.");if(n===2&&V(a)&&!a.isSame(1)&&!a.isSame(2)&&!(a.isInfinity&&a.isPositive===!0))throw new Error("Could not compile `Norm`: the interpreter defines matrix norms only for orders 1, 2 and +Infinity — `np.linalg.norm` would raise or diverge for this order.");if(n===void 0){if(i)return`np.abs(${t(e[0])})`;let l=a.isSame(1)||a.isInfinity===!0&&a.isPositive===!0;return Io(t(e[0]),t(a),l?"matrix":"vector",o)}return jn(n),ze(t(e[0]),t(a),o)},Determinant:"np.linalg.det",Inverse:"np.linalg.inv",Transpose:(e,t)=>On(e,t),MatrixMultiply:"np.matmul",ConjugateTranspose:(e,t)=>On(e,t,"np.conjugate"),Diagonal:"np.diag",MatrixPower:"np.linalg.matrix_power",Rank:(e,t)=>{if(e[0]==null)throw new Error("Could not compile `Rank`: missing argument");let r=ka(e[0]);if(r!==void 0)throw new Error(`Could not compile \`Rank\`: the operand ${r}.`);return`np.ndim(${t(e[0])})`},RowReduce:(e,t)=>`_ce_rref(${t(e[0])})`,Equal:(e,t,r)=>In("Equal",e,t,r),NotEqual:(e,t,r)=>In("NotEqual",e,t,r),Less:(e,t)=>kr("np.less",e,t,"Less"),LessEqual:(e,t)=>kr("np.less_equal",e,t,"LessEqual"),Greater:(e,t)=>kr("np.greater",e,t,"Greater"),GreaterEqual:(e,t)=>kr("np.greater_equal",e,t,"GreaterEqual"),And:(e,t)=>Hn("And","np.logical_and",e,t),Or:(e,t)=>Hn("Or","np.logical_or",e,t),Not:(e,t)=>{if(e.length!==1)throw new Error("Could not compile `Not`: expected one operand");return Bl("Not",e,"tensor<boolean>"),`np.logical_not(${t(e[0])})`},If:(e,t,r)=>{if(e.length!==3)throw new Error("Could not compile `If`: wrong number of arguments");return at(e[1])||at(e[2])?Zl(e,r,p.cseParentNode()):Yn(e[0],t(e[1],1),t(e[2],2),o=>t(o),r,Ao([e[1],e[2]],r))},When:(e,t,r)=>{if(e.length!==2)throw new Error("Could not compile `When`: expected exactly 2 arguments (expr, cond)");if(p.assertScalarCondition(e[1],r),k(e[1],"True"))return`(${t(e[0],0)})`;let o=Ao([e[0]],r);if(k(e[1],"False"))return o;let a=p.conditionDecidability(e[1],r.bindExpr!==void 0,r);if(a===null||!Wl(a)){let m=t(e[1]);return`((${t(e[0],0)}) if (${m}) else ${o})`}let n=a.test.kind==="connective",{expr:i,negate:l}=n?{expr:e[1],negate:!1}:p.peelNegations(e[1]),s=n?p.kleeneCondition(a,r,kt):t(i),f=t(e[0],0),u=m=>`((${f}) if (${or(m)} and ${l?`not ${m}`:m}) else ${o})`;if(uo.test(s))return u(s);let c=p.tempVar(r);return`(lambda ${c}: ${u(c)})(${s})`},Which:(e,t,r)=>{if(e.length<2||e.length%2!==0)throw new Error("Could not compile `Which`: expected condition/value pairs");for(let n=0;n<e.length;n+=2)p.assertScalarCondition(e[n],r);let o=Ao(e.filter((n,i)=>i%2===1),r),a=n=>{if(n>=e.length)return o;let i=e[n],l=e[n+1];return k(i,"True")?`(${t(l,n+1)})`:Yn(i,t(l,n+1),a(n+2),s=>n===0?t(s):t(s,n),r,o)};return a(0)},Match:()=>{throw new Error("Could not compile `Match`: pattern matching is not supported by the Python compile target in v1.")},Loop:(e,t,r)=>wl(e,r,p.cseParentNode()),Comprehension:(e,t,r)=>Fp(e,r,p.cseParentNode()),Erf:"scipy.special.erf",Erfc:"scipy.special.erfc",Gamma:(e,t)=>{let r=e[0];if(r==null)throw new Error("Could not compile `Gamma`: no argument");return e.length<2?`scipy.special.gamma(${t(r)})`:Kn(e,t,!1)},GammaLn:([e],t,r)=>{if(e===null)throw new Error("Could not compile `GammaLn`: no argument");let o="Could not compile `GammaLn`: scipy.special.loggamma takes another branch than the interpreter off the real axis; the compiled value would differ",a=()=>new oa({code:"non-real-operand",kind:"capability",message:`${o}.`});if(p.isProvablyNonReal(e))throw a();let n=e.isCollection===!0||e.type.matches("collection<any>");if(n?e.type.matches("collection<real>"):!p.isComplexValued(e))return`scipy.special.gammaln(${t(e)})`;if(!p.runtimeRealGuards)throw a();let i=`(_ for _ in ()).throw(ValueError('${o}'))`,l=p.tempVar(r);return n?`(lambda ${l}: scipy.special.gammaln(_ce_creal_elems(${l})) if np.all(np.isreal(${l})) else ${i})(${t(e)})`:`(lambda ${l}: scipy.special.gammaln(_ce_creal(${l})) if _ce_cisreal(${l}) else ${i})(${t(e)})`},Factorial:([e],t)=>{if(e===null)throw new Error("Could not compile `Factorial`: no argument");return`scipy.special.gamma((${t(e)}) + 1)`},GammaRegularized:(e,t)=>Kn(e,t,!0),BetaRegularized:([e,t,r],o)=>{if(e===null||t===null||r===null)throw new Error("Could not compile `BetaRegularized`: missing argument");return`scipy.special.betainc(${o(t)}, ${o(r)}, ${o(e)})`},List:(e,t)=>`[${e.map(r=>t(r)).join(", ")}]`,Matrix:(e,t)=>`np.array(${t(e[0])})`,Tuple:(e,t)=>{let r=e.map(o=>t(o));return r.length===1?`(${r[0]},)`:`(${r.join(", ")})`},Sequence:(e,t)=>`np.array([${e.map(r=>t(r)).join(", ")}])`,Range:(e,t)=>{if(e.length===0)return"[]";if(e.some(a=>a!=null&&vs(a)))throw new Error("Could not compile `Range`: a non-finite bound does not materialize.");let r=e.length===1?"1":t(e[0]),o=e.length===1?t(e[0]):t(e[1]);return e.length<=2?`(lambda _a, _b: (lambda _s: [float(_a + _s * _i) for _i in range(${Yo("_a","_b","_s")})])(1 if _b >= _a else -1))(${r}, ${o})`:`(lambda _a, _b, _s: [] if _s == 0 else [float(_a + _s * _i) for _i in range(${Yo("_a","_b","_s")})])(${r}, ${o}, ${t(e[2])})`},Function:(e,t,r)=>{if(e[0]==null)throw new Error("Could not compile `Function`: missing body");let o=e[0];for(;_(o,"Block")&&o.nops===1;)o=o.ops[0];if(_(o,"Block"))throw new Error("Could not compile `Function`: a multi-statement (Block) body has no Python lambda form.");p.assertNoDestructuringParams(e.slice(1)),p.assertNoRestParams(e.slice(1));let a=e.slice(1).map(l=>gt(aa(l)||"_")),n={...r,localFunctions:r.lexicalFunctions??r.localFunctions},i=p.compile(o.canonical,{...n,var:l=>a.includes(l)?l:r.var(l),...p.withBoundScope(n,a)});return`(lambda ${a.join(", ")}: ${i})`},Length:(e,t)=>`len(${D("Length",e[0],t)})`,Count:(e,t)=>{if(e.length!==1)throw new Error("Could not compile `Count`: only the single-argument cardinality form compiles; the value and predicate forms (`Count(xs, v)`, `Count(xs, p)`) are not supported.");return`len(${D("Count",e[0],t)})`},IsEmpty:(e,t)=>`(len(${D("IsEmpty",e[0],t)}) == 0)`,At:(e,t)=>{let r=e[0],o=e[1];if(r==null||o==null||e.length!==2)throw new Error("Could not compile `At`: only the single-index form compiles.");if(ra(r))throw new Error(`Could not compile \`At\`: the first operand may be text at run time (type \`${r.type.toString()}\`), and Python has no stdlib grapheme segmentation. The interpreter evaluates it.`);if(!(!r.type.matches("string")&&(r.type.matches("list<any>")||r.type.matches("indexed_collection<any>")))){if(!Dl(r))throw new Error("Could not compile `At`: operand is not an indexed collection (list/vector/range).");if(!Vp(o))throw new Error(`Could not compile \`At\`: the first operand is not provably an indexed collection (type \`${r.type.toString()}\`) and the index is not provably numeric, so a keyed (dictionary) access cannot be ruled out.`)}let{absent:a,outOfRange:n}=Hl(r,V(o)&&Number.isInteger(o.re)?o.re:void 0);return`(lambda _l, _i: (${a} if _l is None else float('nan')) if not isinstance(_l, (list, tuple, np.ndarray)) else (_l[int(_i) - 1] if 1 <= _i <= len(_l) else (_l[int(_i)] if -len(_l) <= _i <= -1 else ${n})))(${t(r)}, ${t(o)})`},First:(e,t)=>Cr("First",e[0],0,t),Second:(e,t)=>Cr("Second",e[0],1,t),Third:(e,t)=>Cr("Third",e[0],2,t),Last:(e,t)=>Cr("Last",e[0],-1,t),Rest:(e,t)=>`${D("Rest",e[0],t)}[1:]`,Most:(e,t)=>`${D("Most",e[0],t)}[:-1]`,Take:(e,t)=>{let r=D("Take",e[0],t);if(e[1]==null)throw new Error("Could not compile `Take`: missing count");return Fn("Take",r,e[1],t)},Drop:(e,t)=>{let r=D("Drop",e[0],t);if(e[1]==null)throw new Error("Could not compile `Drop`: missing count");return Fn("Drop",r,e[1],t)},Reverse:(e,t)=>`${D("Reverse",e[0],t)}[::-1]`,Sort:(e,t)=>{if(e.length>1)throw new Error("Could not compile `Sort`: a custom comparator is not supported; only the default ascending numeric sort is.");return`sorted(${D("Sort",e[0],t)})`},Ordering:(e,t)=>{if(e.length>1)throw new Error("Could not compile `Ordering`: a custom ordering function is not supported.");return`(lambda _l: [_i + 1 for _i in sorted(range(len(_l)), key=lambda _j: _l[_j])])(${D("Ordering",e[0],t)})`},Join:(e,t)=>Dn("Join",e,t),ListJoin:(e,t)=>Dn("ListJoin",e,t),Append:(e,t)=>{let r=D("Append",e[0],t),o=e.slice(1).map(a=>t(a));return`[*${r}${o.map(a=>`, ${a}`).join("")}]`},ReplaceAt:(e,t)=>{if(e[1]==null||e[2]==null)throw new Error("Could not compile `ReplaceAt`: missing argument");if(No.has(e)){let r=[],o=e;for(;r.unshift(t(o[1]),t(o[2])),!!_(o[0],"ReplaceAt");)o=o[0].ops;return`_ce_replaceat_inplace(${t(o[0])}, ${r.join(", ")})`}return`_ce_replaceat(${D("ReplaceAt",e[0],t)}, ${t(e[1])}, ${t(e[2])})`},DeleteAt:(e,t)=>{if(e[1]==null)throw new Error("Could not compile `DeleteAt`: missing index");return`_ce_deleteat(${D("DeleteAt",e[0],t)}, ${t(e[1])})`},Insert:(e,t)=>{if(e[1]==null||e[2]==null)throw new Error("Could not compile `Insert`: missing argument");return`_ce_insert(${D("Insert",e[0],t)}, ${t(e[1])}, ${t(e[2])})`},IndexOf:(e,t)=>{let r=D("IndexOf",e[0],t);if(e[1]==null)throw new Error("Could not compile `IndexOf`: missing value");return Fo("IndexOf",e[1],e[0],t,o=>`_ce_indexof(${r}, ${o})`)},Contains:(e,t)=>{e[0]&&po("Contains",e[0]);let r=D("Contains",e[0],t);if(e[1]==null)throw new Error("Could not compile `Contains`: missing value");return Fo("Contains",e[1],e[0],t,o=>`(_ce_indexof(${r}, ${o}) > 0)`)},Unique:(e,t)=>(e[0]&&po("Unique",e[0]),`list(dict.fromkeys(${D("Unique",e[0],t)}))`),Zip:(e,t)=>e.length===0?"[]":(p.assertLockstepSourcesPure("Zip",e,1),`[list(_t) for _t in zip(${e.map((r,o)=>D("Zip",r,t,o+1)).join(", ")})]`),Linspace:(e,t)=>{if(e[0]==null)throw new Error("Could not compile `Linspace`: missing argument");let r=e[1]==null?"1":t(e[0]),o=e[1]==null?t(e[0]):t(e[1]),a=e[2]==null?"50":t(e[2]);return`[float(_v) for _v in np.linspace(${r}, ${o}, max(0, int(${a})))]`},Map:(e,t)=>{if(e[1]==null)throw new Error("Could not compile `Map`: missing source collection");if(e.length>2){let a=e.slice(1);p.assertLockstepSourcesPure("Map",a,2);let n=a.map((i,l)=>D("Map",i,t,l+2));if(k(e[0])&&p.isBinaryInfixValueOperator(e[0].symbol)&&a.length!==2)throw new Error(`Could not compile \`Map\`: the operator symbol '${e[0].symbol}' used as the mapping compiles to a two-argument function, and ${a.length} collections supply ${a.length} arguments per call. The interpreter evaluates it instead.`);return`(lambda _f, *_ls: [_f(*_t) for _t in zip(*_ls)])(${he("Map",e[0],t,p.zipCallbackArgTypes("Map",a,2))}, ${n.join(", ")})`}let r=D("Map",e[1],t),o=he("Map",e[0],t,[p.collectionElementTypeOf(e[1])]);return`(lambda _f: [_f(_x) for _x in ${r}])(${o})`},Filter:(e,t)=>{let r=D("Filter",e[0],t);if(e[1]==null)throw new Error("Could not compile `Filter`: missing predicate");let o=he("Filter",e[1],t,[p.collectionElementTypeOf(e[0])]);return`(lambda _f: [_x for _x in ${r} if _f(_x)])(${o})`},CountIf:(e,t)=>{let r=D("CountIf",e[0],t);if(e[1]==null)throw new Error("Could not compile `CountIf`: missing predicate");let o=he("CountIf",e[1],t,[p.collectionElementTypeOf(e[0])]);return`(lambda _f: sum(1 for _x in ${r} if _f(_x)))(${o})`},Find:(e,t)=>{let r=D("Find",e[0],t);if(e[1]==null)throw new Error("Could not compile `Find`: missing predicate");let o=he("Find",e[1],t,[p.collectionElementTypeOf(e[0])]);return`(lambda _f: next((_x for _x in ${r} if _f(_x)), float('nan')))(${o})`},IndexWhere:(e,t)=>{let r=D("IndexWhere",e[0],t);if(e[1]==null)throw new Error("Could not compile `IndexWhere`: missing predicate");let o=he("IndexWhere",e[1],t,[p.collectionElementTypeOf(e[0])]);return`(lambda _f: next((_i + 1 for _i, _x in enumerate(${r}) if _f(_x)), 0))(${o})`},Position:(e,t)=>{let r=D("Position",e[0],t);if(e[1]==null)throw new Error("Could not compile `Position`: missing predicate");let o=he("Position",e[1],t,[p.collectionElementTypeOf(e[0])]);return`(lambda _f: [_i + 1 for _i, _x in enumerate(${r}) if _f(_x)])(${o})`},Any:(e,t)=>{let r=D("Any",e[0],t);if(e[1]==null)throw new Error("Could not compile `Any`: only the predicate form compiles.");Ea("Any",e[0],e[1]);let o=he("Any",e[1],t,[p.collectionElementTypeOf(e[0])]);return`(lambda _f: any(_f(_x) for _x in ${r}))(${o})`},All:(e,t)=>{let r=D("All",e[0],t);if(e[1]==null)throw new Error("Could not compile `All`: only the predicate form compiles.");Ea("All",e[0],e[1]);let o=he("All",e[1],t,[p.collectionElementTypeOf(e[0])]);return`(lambda _f: all(_f(_x) for _x in ${r}))(${o})`},TakeWhile:(e,t)=>{let r=D("TakeWhile",e[0],t);if(e[1]==null)throw new Error("Could not compile `TakeWhile`: missing predicate");return`(lambda _f, _l: _l[:next((_i for _i, _x in enumerate(_l) if not _f(_x)), len(_l))])(${he("TakeWhile",e[1],t,[p.collectionElementTypeOf(e[0])])}, ${r})`},DropWhile:(e,t)=>{let r=D("DropWhile",e[0],t);if(e[1]==null)throw new Error("Could not compile `DropWhile`: missing predicate");return`(lambda _f, _l: _l[next((_i for _i, _x in enumerate(_l) if not _f(_x)), len(_l)):])(${he("DropWhile",e[1],t,[p.collectionElementTypeOf(e[0])])}, ${r})`},FlatMap:(e,t)=>{let r=D("FlatMap",e[0],t);if(e[1]==null)throw new Error("Could not compile `FlatMap`: missing mapping function");return`(lambda _f, _l: [_y for _x in _l for _y in (lambda _r: _r if isinstance(_r, list) else [_r])(_f(_x))])(${he("FlatMap",e[1],t,[p.collectionElementTypeOf(e[0])])}, ${r})`},Reduce:(e,t,r)=>{let o=D("Reduce",e[0],t),a=e[1],n=e[2];if(a==null)throw new Error("Could not compile `Reduce`: missing combiner");let i=k(a)&&Ca(a,r)?{Add:"sum(_l)",Multiply:'__import__("math").prod(_l)',Min:"min(_l)",Max:"max(_l)"}[a.symbol]:void 0;if(i!==void 0)return Bn("Reduce",e[0]),n!=null?`(lambda _l: ${{"sum(_l)":`sum(_l, ${t(n)})`,'__import__("math").prod(_l)':`__import__("math").prod(_l, start=${t(n)})`,"min(_l)":`min([${t(n)}, *_l])`,"max(_l)":`max([${t(n)}, *_l])`}[i]})(${o})`:`(lambda _l: float('nan') if len(_l) == 0 else ${i})(${o})`;if(_(a,"Function")&&a.nops-1===2||k(a)){if(n==null)throw new Error("Could not compile `Reduce`: a custom combiner compiles only with an explicit initial value.");Sa("Reduce",a,n);let l=_s(a);for(let u of l??[])No.add(u);let s;try{s=he("Reduce",a,t,[p.foldAccumulatorArgType(e[0],a,n),p.collectionElementTypeOf(e[0])])}finally{for(let u of l??[])No.delete(u)}let f=l!==void 0?`_ce_owned_copy(${t(n)})`:t(n);return`__import__('functools').reduce(${s}, ${o}, ${f})`}throw new Error("Could not compile `Reduce`: the combiner has no compiled function form on the Python target.")},Scan:(e,t,r)=>{let o=D("Scan",e[0],t),a=e[1],n=e[2];if(a==null)throw new Error("Could not compile `Scan`: missing combiner");let i=k(a)&&Ca(a,r)?{Add:"(lambda _a, _b: _a + _b)",Multiply:"(lambda _a, _b: _a * _b)",Min:"(lambda _a, _b: min(_a, _b))",Max:"(lambda _a, _b: max(_a, _b))"}[a.symbol]:void 0;i!==void 0?Bn("Scan",e[0]):Sa("Scan",a,n);let l=i??(_(a,"Function")&&a.nops-1===2||k(a)?he("Scan",a,t,[p.foldAccumulatorArgType(e[0],a,n),p.collectionElementTypeOf(e[0])]):void 0);if(l===void 0)throw new Error("Could not compile `Scan`: the combiner has no compiled function form on the Python target.");return n!=null?`list(__import__('itertools').accumulate(${o}, ${l}, initial=${t(n)}))[1:]`:`list(__import__('itertools').accumulate(${o}, ${l}))`},Tabulate:(e,t)=>{if(e[0]==null||e[1]==null)throw new Error("Could not compile `Tabulate`: missing argument");if(e.length>3)throw new Error("Could not compile `Tabulate`: only the 1-D and 2-D forms compile.");for(let a=1;a<e.length;a++){let n=Q(e[a]);if(n!==void 0&&Math.round(n)<=0)throw new Error(`Could not compile \`Tabulate\`: a statically non-positive dimension (${n}) gives a constant empty list.`)}let r=he("Tabulate",e[0],t,["integer","integer"]),o=$r(e[1],t);return e.length===2?`(lambda _f: [_f(_i + 1) for _i in range(${o})])(${r})`:`(lambda _f: [[_f(_i + 1, _j + 1) for _j in range(${$r(e[2],t)})] for _i in range(${o})])(${r})`},Fill:(e,t)=>{let r=e[1];if(e[0]==null||r==null)throw new Error("Could not compile `Fill`: missing argument");if(!_(r)||r.ops.length!==2)throw new Error("Could not compile `Fill`: only the (function, (rows, cols)) form compiles.");let o=he("Fill",e[0],t,["integer","integer"]),a=$r(r.ops[0],t);return`(lambda _f: [[_f(_i + 1, _j + 1) for _j in range(${$r(r.ops[1],t)})] for _i in range(${a})])(${o})`},Boole:(e,t)=>{if(e[0]==null)throw new Error("Could not compile `Boole`: missing argument");if(!p.isBooleanValued(e[0]))throw new Error("Could not compile `Boole`: the argument is not provably boolean.");return`(1 if ${t(e[0])} else 0)`},KroneckerDelta:(e,t)=>{if(e.length===0||e[0]==null)throw new Error("Could not compile `KroneckerDelta`: missing argument");return e.length===1?`(1 if ${t(e[0])} == 0 else 0)`:`(lambda *_v: 1 if _v[0] is not None and all(_x == _v[0] for _x in _v) else 0)(${e.map(r=>t(r)).join(", ")})`},Element:(e,t)=>{if(e[0]==null||e[1]==null)throw new Error("Could not compile `Element`: missing argument");po("Element",e[1]);let r=D("Element",e[1],t);return Fo("Element",e[0],e[1],t,o=>`(_ce_indexof(${r}, ${o}) > 0)`)},Identity:(e,t,r)=>{if(e[0]==null)throw new Error("Could not compile `Identity`: missing argument");return xl(e[0],t(e[0]),r)},Apply:(e,t)=>{if(e[0]==null)throw new Error("Could not compile `Apply`: missing function");return`(${t(e[0])})(${e.slice(1).map(r=>t(r)).join(", ")})`},Flatten:(e,t)=>{if(e[1]!=null)throw new Error("Could not compile `Flatten`: an explicit depth is not supported on the Python target.");return`(lambda _l: (lambda _f: _f(_f, _l))(lambda _f, _x: [_y for _e in _x for _y in (_f(_f, _e) if isinstance(_e, list) else [_e])]))(${D("Flatten",e[0],t)})`},Shape:(e,t)=>{if(e[0]==null)throw new Error("Could not compile `Shape`: missing argument");let r=ka(e[0]);if(r!==void 0)throw new Error(`Could not compile \`Shape\`: the operand ${r}.`);return`list(np.shape(${t(e[0])}))`},Reshape:(e,t)=>{let r=D("Reshape",e[0],t),o=e[1];if(o==null)throw new Error("Could not compile `Reshape`: missing shape");if(!_(o)||o.ops.length===0||o.ops.length>2)throw new Error("Could not compile `Reshape`: only a 1-D or 2-D target shape compiles.");return`np.resize(np.asarray(${r}), (${o.ops.map(a=>t(a)).join(", ")},)).tolist()`},Trace:(e,t)=>{if(e.length>1)throw new Error("Could not compile `Trace`: explicit axes do not compile.");return`${p.linearAlgebraLane([e[0]])==="complex"?"complex":"float"}(np.trace(np.asarray(${D("Trace",e[0],t)})))`}};Qr.ApplyWhole=Qr.Apply;var Jn=["strict","complex","auto"],Dp=new Set(["Erf","Erfc","Lb","Log2","Log10","Exp2","Determinant","Inverse","MatrixMultiply","MatrixPower","Cross","Diagonal"]),Wp=new Set(["GammaRegularized"]);function Zp(e,t){return p.REAL_ONLY_BY_DEFINITION.has(e)||Wp.has(e)?!0:p.stringHelperIsRealOnly(e,t)&&!Dp.has(e)}function Xn(e,t,r){var a;let o=[];for(let n of t){let i=(a=e.engine.symbol(n).type)==null?void 0:a.type;i===void 0||!ss(i)||o.push([r(n),`"${n}" (type \`${p.declaredTypeText(i)}\`) is compiled as a Python sequence, and compiled code does not accept a string for it: it would read the string as code points, not as characters. Pass a list, or declare the parameter \`string\` to compile text.`])}return o}var Qn=e=>`__import__("builtins").isinstance(${e}, __import__("builtins").str)`,ei=e=>`__import__("builtins").TypeError(${JSON.stringify(e)})`,l0=class{constructor(e={}){ie(this,"includeImports");ie(this,"useScipy");this.includeImports=e.includeImports??!1,this.useScipy=e.useScipy??!1}getOperators(){return Ko}getFunctions(){return Qr}createTarget(e={}){return{language:"python",isRealOnlyLowering:Zp,supportedModes:Jn,complexLift:t=>`_ce_cplx(${t})`,complexIsReal:t=>`_ce_cisreal(${t})`,complexReal:t=>`_ce_creal(${t})`,complexRealElements:t=>`_ce_creal_elems(${t})`,realGuard:(t,r,o)=>t.length===0?`(${r})`:`((${r}) if (${t.join(" and ")}) else ${o==="boolean"?"False":"float('nan')"})`,chainOp:"and",bindExpr:(t,r)=>`(lambda ${t.map(o=>o[0]).join(", ")}: ${r})(${t.map(o=>o[1]).join(", ")})`,cseBind:(t,r)=>`[${r} ${t.map(([o,a])=>`for ${o} in [${a}]`).join(" ")}][0]`,shareSymbolSquares:!1,valueTailSelections:!1,broadcastUnary:(t,r,o,a)=>{let n=p.tempVar(a);return`[${o.element(n)} for ${n} in ${o.collection()}]`},collectionAwareHeads:Rp,operators:t=>Ko[t],functions:t=>Qr[t],var:t=>Po[t],mangleId:Ln,constant:t=>Po[t]??dl[t],complex:(t,r)=>`complex(${Tn(t)}, ${Tn(r)})`,string:t=>JSON.stringify(t),number:t=>isFinite(t)?t.toString():t===1/0?"np.inf":t===-1/0?"-np.inf":"np.nan",indent:0,ws:t=>t??"",preamble:"",absence:{numeric:{make:()=>"math.nan",isAbsent:t=>`(lambda _c: _c is None or math.isnan(_c))(${t})`,coalesce:(t,r)=>`(lambda _c: ${r} if (_c is None or math.isnan(_c)) else _c)(${t})`,readInput:t=>Bp.test(t)?t:uo.test(t)?`(float('nan') if ${t} is None else ${t})`:`(lambda _c: float('nan') if _c is None else _c)(${t})`},object:{nullLiteral:"None",isAbsent:t=>`(${t} is None)`,coalesce:(t,r)=>`(lambda _c: ${r} if _c is None else _c)(${t})`},raise:t=>`(_ for _ in ()).throw(ValueError(${t}))`,writtenSymbol:"numeric"},bareStatementBlocks:!0,declare:t=>"",block:t=>{if(t.length===0)return"";let r=t.length-1;if(/^(for|while)\b/.test(t[r]))t.push("return None");else{if(/^if\b/.test(t[r]))throw new Error("Could not compile `Block`: the block's value statement is a selection whose branches are statements, which Python writes as an `if:`/`else:` block — a block cannot be returned, and its value is not `None`. Give the block a VALUE statement after the selection.");if(!/^return\b/.test(t[r])&&!/\nreturn\b[^\n]*$/.test(t[r])){let o=/^([^\s()[\]{}'"=,:]+) = /.exec(t[r]);o!==null?t.push(`return ${o[1]}`):t[r]=`return ${t[r]}`}}return t.join(`
`)},naming:{counter:0,usedNames:new Set},...e}}makeVarResolver(e,t){return r=>{if(t!=null&&t.includes(r))return r;if(e&&Object.hasOwn(e,r)){let o=e[r];return typeof o!="string"?JSON.stringify(o):(/^[A-Za-z_]\w*$/.test(o)&&Ln(o),o)}return Po[r]}}compile(e,t={}){t.storage!==void 0&&ta(t.storage,[e],this.createTarget(),{vars:t.vars,functions:t.functions});let r=t.mode;try{return Vr(e,t.vars,()=>rs(r,Jn,o=>this.compileOrThrow(e,o===r?t:{...t,mode:o})))}catch(o){if(Xt(o,e.engine._deadlineFrame),t.fallback!==!0)throw o;let a=o.message;return console.warn(`Compilation fallback for "${e.operator}" (target: python): ${a}`),p.buildInterpreterFallback(e,a,"python",this.createTarget(),t.vars?new Set(Object.keys(t.vars)):void 0,pt(o,a))}}compileOrThrow(e,t={},r){let o=e;e=qo(e),e=To(e,{iterationBudget:t.iterationBudget,readsLiveSource:m=>{var h;return typeof((h=t.vars)==null?void 0:h[m])=="string"}});let a=t.vars,n=this.makeVarResolver(a),i=new Map,l=this.createTarget({var:m=>i.get(m)??n(m),inputWrites:new Set,inputLocals:i,varsKeys:a?new Set(Object.keys(a)):void 0,constantFold:t.constantFold,mode:t.mode,naming:p.newNamingContext(e,[t.preamble,...a?Object.values(a):[]])});p.openCseSession(e,l,{enabled:t.cse,isStringVar:m=>a!==void 0&&typeof a[m]=="string",isVarsKey:m=>a!==void 0&&Object.prototype.hasOwnProperty.call(a,m)});for(let m of r??[])i.set(m,p.tempVar(l));Vl("compile()",e,!0);let s=An(e,l);if(r===void 0&&l.inputWrites.size>0)return this.compileOrThrow(o,t,[...l.inputWrites]);let f=[...i].filter(([,m])=>!Gn(s,m)).map(([m,h])=>`${h} = ${n(m)??m}`);f.length>0&&(s=[...f,s].join(`
`)),s=br(s,{callerSources:Pn(a),hostNames:()=>p.analyzeReferences(e,l,a?new Set(Object.keys(a)):void 0).freeSymbols}).body;let u=Rn(s);Yt(u,e.symbols.filter(m=>typeof(a==null?void 0:a[m])!="string")),this.includeImports&&(u=this.withImports(u));let c={target:"python",success:!0,code:u};return p.withReferences(c,e,l,a?new Set(Object.keys(a)):void 0)}withImports(e){let t=`import numpy as np
`;return t+=`import cmath
`,this.useScipy&&(t+=`import scipy.special
`),/\bmath\./.test(e)&&(t+=`import math
`),`${t}
${e}`}compileToSource(e,t={}){Qo("compileToSource()",e);let r=t.vars,o=this.createTarget({var:this.makeVarResolver(r),varsKeys:r?new Set(Object.keys(r)):void 0,constantFold:t.constantFold,mode:t.mode,naming:p.newNamingContext(e,[t.preamble,...r?Object.values(r):[]])}),a=Vr(e,r,()=>(p.openCseSession(e,o,{enabled:t.cse,isStringVar:i=>r!==void 0&&typeof r[i]=="string",isVarsKey:i=>r!==void 0&&Object.prototype.hasOwnProperty.call(r,i)}),p.compileCseRoot(e,o)));Tp("compileToSource()",a);let n=Rn(br(a,{callerSources:Pn(r),hostNames:()=>p.analyzeReferences(e,o,r?new Set(Object.keys(r)):void 0).freeSymbols}).body);return Yt(n,e.symbols.filter(i=>typeof(r==null?void 0:r[i])!="string")),this.includeImports?this.withImports(n):n}compileFunction(e,t,r,o,a){Mp("compileFunction()",e),gt(t);for(let c of r)gt(c);let n=this.createTarget({var:this.makeVarResolver(void 0,r),constantFold:a==null?void 0:a.constantFold,naming:p.newNamingContext(e,void 0,r),inputWrites:new Set});p.openCseSession(e,n,{enabled:a==null?void 0:a.cse});let i=An(e,n);qp("compileFunction()",e,i);let l=br(i,{outside:[t,...r],hostNames:()=>[t,...p.analyzeReferences(e,n).freeSymbols.filter(c=>!r.includes(c))]});i=l.body;let s=[...n.inputWrites].filter(c=>!r.includes(c)&&!Gn(i,l.name(c)));if(s.length>0){if(r.includes("__import__")||e.symbols.includes("__import__"))throw new Error('"__import__" cannot be used as a symbol or parameter name in a Python function that assigns a module global. Rename it before compiling to Python (fail closed).');i=[...s.map(c=>`${l.name(c)} = __import__("builtins").globals().get(${JSON.stringify(l.name(c).normalize("NFKC"))})`),/^return\b/.test(i)||i.includes(`
`)?i:`return ${i}`].join(`
`)}let f=r.map(l.name).join(", "),u="";this.includeImports&&(u+=`import numpy as np
`,u+=`import cmath
`,this.useScipy&&(u+=`import scipy.special
`),/\bmath\./.test(i)&&(u+=`import math
`),u+=`
`),(i.includes("_ce_cplx(")||i.includes("_ce_cisreal(")||i.includes("_ce_creal(")||i.includes("_ce_creal_elems("))&&(u+=`${kl}
`),i.includes("_ce_rref(")&&(u+=`${Sl}
`),i.includes("_ce_bcast(")&&(u+=`${Cl}
`),i.includes("_ce_eqcoll(")&&(u+=`${El}
`),i.includes("_ce_indexof(")&&(u+=`${Ll}
`),i.includes("_ce_ord(")&&(u+=`${Ml}
`),(i.includes("_ce_smoothstep(")||i.includes("_ce_bcast('smoothstep'"))&&(u+=`${Il}
`),i.includes("_ce_round(")&&(u+=`${Nl}
`),(i.includes("_ce_int_operands(")||i.includes("_ce_remainder("))&&(u+=`${Tl}
`),i.includes("_ce_pow(")&&(u+=`${Fl()}
`),/_ce_(replaceat|replaceat_inplace|owned_copy|deleteat|insert)\(/.test(i)&&(u+=`${ql}
`),i.includes("_ce_predicate(")&&(u+=`${Rl}
`),i.includes("_ce_ugamma(")&&(u+=`${Gl}
`),u+=`def ${l.name(t)}(${f}):
`,o&&(u+=`    r"""${o}"""
`);for(let[c,m]of Xn(e,r,l.name))u+=`    if ${Qn(c)}:
        raise ${ei(m)}
`;if(i.includes(`
`)){let c=i.split(`
`).map(m=>`    ${m}`).join(`
`);u+=`${c}
`}else/^return\b/.test(i)?u+=`    ${i}
`:u+=`    return ${i}
`;return Yt(u,[t,...r,...e.symbols].map(l.name)),u}compileVectorized(e,t,r,o,a){gt(t);let n=this.compileFunction(e,`_${t}_scalar`,r,o,a)+`
`;return n+=`# Vectorized version
`,n+=`${t} = np.vectorize(_${t}_scalar)
`,Yt(n,[t]),n}compileLambda(e,t,r){Qo("compileLambda()",e);for(let c of t)gt(c);let o=this.createTarget({var:this.makeVarResolver(void 0,t),constantFold:r==null?void 0:r.constantFold,naming:p.newNamingContext(e,void 0,t)});p.openCseSession(e,o,{enabled:r==null?void 0:r.cse});let a,n=wt;wt=!0;try{a=p.compileCseRoot(e,o)}finally{wt=n}if(a.includes(`
`))throw new Error("Could not compile `compileLambda`: a multi-statement construct (loop-form Sum/Product, Loop, or Block) cannot be a Python lambda body — use compileFunction instead.");for(let[c,m]of[["_ce_bcast(","ElementMax/ElementMin/Clamp over a collection operand"],["_ce_rref(","RowReduce"],["_ce_indexof(","IndexOf"],["_ce_eqcoll(","equality over a collection or tuple operand"],["_ce_ord(","an ordering over a collection operand"],["_ce_pow(","a power whose base may be negative"],["_ce_round(","Round"],["_ce_predicate(","a predicate whose result is not provably a boolean"],["_ce_ugamma(","an upper incomplete gamma whose order is not known to be positive"],["_ce_cplx(","the complex lift of the complex modes"],["_ce_cisreal(","the realness test of the complex modes"],["_ce_creal(","the real projection of the complex modes"],["_ce_creal_elems(","the element-wise real projection of the complex modes"]])if(a.includes(c))throw new Error(`Could not compile \`compileLambda\`: ${m} needs the module-level ${c.slice(0,-1)} helper, which cannot ride along a bare lambda — use compileFunction instead.`);let i=br(a,{outside:t,hostNames:()=>p.analyzeReferences(e,o).freeSymbols.filter(c=>!t.includes(c))}),l=t.map(i.name).join(", "),s=i.body,f=Xn(e,t,i.name);f.length>0&&(s=`${f.map(([c,m])=>`(_ for _ in ()).throw(${ei(m)}) if ${Qn(c)} else `).join("")}(${s})`);let u=`lambda ${l}: ${s}`;return Yt(u,[...t,...e.symbols].map(i.name)),u}};export{n0 as L,i0 as V,l0 as x};
