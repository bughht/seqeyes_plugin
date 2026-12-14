/* SeqEyes WebView Bundle — auto-generated, do not edit */
"use strict";
var rfWorkerSource = "\"use strict\";(()=>{var N=new Map;function ie(e){return e>0&&(e&e-1)===0}function B(e){if(e<=1)return 1;let r=1;for(;r<e;)r*=2;return r}function ue(e){let r=N.get(e);if(r)return r;if(!ie(e))throw new Error(`FFT size must be a power of two, got ${e}`);let t=new Float64Array(e/2),u=new Float64Array(e/2);for(let o=0;o<e/2;o++){let c=-2*Math.PI*o/e;t[o]=Math.cos(c),u[o]=Math.sin(c)}let n=Math.round(Math.log2(e)),s=new Uint32Array(e);for(let o=0;o<e;o++){let c=0;for(let f=0;f<n;f++)o&1<<f&&(c|=1<<n-1-f);s[o]=c}let a={cos:t,sin:u,reverse:s};return N.set(e,a),a}function T(e,r,t){let{cos:u,sin:n,reverse:s}=ue(t);for(let a=0;a<t;a++){let o=s[a];if(o>a){let c=e[a];e[a]=e[o],e[o]=c,c=r[a],r[a]=r[o],r[o]=c}}for(let a=2;a<=t;a*=2){let o=a/2,c=t/a;for(let f=0;f<t;f+=a)for(let l=0;l<o;l++){let i=l*c,d=u[i],p=n[i],m=f+l,h=m+o,g=e[h]*d-r[h]*p,y=e[h]*p+r[h]*d;e[h]=e[m]-g,r[h]=r[m]-y,e[m]+=g,r[m]+=y}}}function F(e){if(!e.timeShape)return Math.min(e.magnitude.length,e.phaseCycles?.length??e.magnitude.length);let r=O(e);if(r<2)return r;let t=(e.timeShape[r-1]-e.timeShape[0])*e.raster;return Math.max(1,Math.round(t/e.raster))}function C(e,r){let{raster:t,magnitude:u,phaseCycles:n,timeShape:s}=e;if(!s){let d=F(e);for(let p=0;p<d;p++)r(p*t,t,u[p],n?n[p]:0);return}let a=O(e);if(a<2)return;let o=s[0]*t,c=s[a-1]*t,f=Math.max(1,Math.round((c-o)/t)),l=(c-o)/f,i=0;for(let d=0;d<f;d++){let p=o+d*l,m=p+.5*l;for(;i+1<a-1&&s[i+1]*t<=m;)i++;let h=s[i]*t,g=s[i+1]*t,y=g>h?(m-h)/(g-h):0,A=u[i],x=u[i+1],b=n?le(n[i],n[i+1],A,x,y):0;r(p,l,A+y*(x-A),b)}}function le(e,r,t,u,n){if(t===0)return r;if(u===0)return e;let s=r-e,a=s-Math.round(s);return Math.abs(a)===.5&&(a=Math.sign(s)*.5),e+n*a}function L(e){let r=ce(F(e),!e.timeShape),t=0;return C(e,(u,n,s,a)=>{r.start[t]=u,r.width[t]=n,r.magnitude[t]=s,r.phaseCycles[t]=a,t++}),r}function G(e){let r=e.length;if(r<2)return 0;let t=e[0],u=0;for(let s=0;s<r;s++)e[s]===t&&u++;if(u<2||r%u!==0)return 0;let n=r/u;for(let s=1;s<u;s++){let a=s*n;for(let o=0;o<n;o++)if(e[a+o]!==e[o])return 0}return u}function w(e,r){let t=r.shapes.get(e.magShapeId)?.samples;if(!t||t.length<1)return null;let u=e.phaseShapeId>0?r.shapes.get(e.phaseShapeId)?.samples??null:null,n=e.timeShapeId>0?r.shapes.get(e.timeShapeId)?.samples??null:null;if(n){let s=G(n);s>1&&(n=n.subarray(0,n.length/s))}return{raster:r.rasterTimes.rfRaster,magnitude:t,phaseCycles:u,timeShape:n}}function O(e){return Math.min(e.magnitude.length,e.phaseCycles?.length??e.magnitude.length,e.timeShape?.length??e.magnitude.length)}function ce(e,r){return{count:e,start:new Float64Array(e),width:new Float64Array(e),magnitude:new Float64Array(e),phaseCycles:new Float64Array(e),uniform:r}}function q(e){return e.t.length-1}function W(e,r,t){if(!(t>r))return{t:Float64Array.of(r,r),ga:new Float64Array(3),gb:new Float64Array(3)};let u=[r];for(let f of e)for(let l=0;l<f.times.length;l++){let i=f.times[l];i>r&&i<t&&u.push(i)}u.push(t),u.sort((f,l)=>f-l);let n=[];for(let f of u)(!n.length||f>n[n.length-1])&&n.push(f);let s=n.length-1,a=Float64Array.from(n),o=new Float64Array(3*s),c=new Float64Array(3*s);for(let f=0;f<3;f++){let{times:l,values:i}=e[f],d=0;for(let p=0;p<s;p++){let m=a[p],h=a[p+1];for(;d+1<l.length-1&&l[d+1]<=m;)d++;o[3*p+f]=z(l,i,d,m),c[3*p+f]=z(l,i,d,h)}}return{t:a,ga:o,gb:c}}function z(e,r,t,u){if(e.length===0)return 0;if(e.length===1)return r[0];let n=e[t],s=e[t+1],a=r[t],o=r[t+1];return s>n?a+(o-a)*(u-n)/(s-n):o}function U(e,r,t){let u=q(e),n=0,s=0,a=0,o=0;for(let c=0;c<r.length;c++){let f=r[c];for(;n<u-1&&e.t[n+1]<=f;){let p=e.t[n+1]-e.t[n],m=3*n;s+=.5*p*(e.ga[m]+e.gb[m]),a+=.5*p*(e.ga[m+1]+e.gb[m+1]),o+=.5*p*(e.ga[m+2]+e.gb[m+2]),n++}let l=e.t[n+1]-e.t[n],i=Math.min(Math.max(f-e.t[n],0),l),d=3*n;if(l>0){let p=(e.gb[d]-e.ga[d])/l,m=(e.gb[d+1]-e.ga[d+1])/l,h=(e.gb[d+2]-e.ga[d+2])/l;t[3*c]=s+i*(e.ga[d]+.5*p*i),t[3*c+1]=a+i*(e.ga[d+1]+.5*m*i),t[3*c+2]=o+i*(e.ga[d+2]+.5*h*i)}else t[3*c]=s,t[3*c+1]=a,t[3*c+2]=o}}function me(e,r,t,u,n=0){let s=q(e),a=n;for(;a<s-1&&e.t[a+1]<=r;)a++;for(let o=a;o<s&&e.t[o]<t;o++){let c=Math.max(r,e.t[o]),f=Math.min(t,e.t[o+1]);if(!(f>c))continue;let l=e.t[o+1]-e.t[o],i=3*o;for(let d=0;d<3;d++){let p=e.ga[i+d],m=(e.gb[i+d]-p)/l,h=p+m*(c-e.t[o]),g=p+m*(f-e.t[o]);u[d]+=.5*(h+g)*(f-c)}}return a}function X(e,r,t,u){let n=r.length,s=new Float64Array(3*n),a=new Float64Array(3),o=0;for(let c=0;c<n;c++){a.fill(0);let f=r[c]-u,l=f+t[c];o=me(e,f,l,a,o);for(let i=0;i<3;i++)s[3*c+i]=a[i]/t[c]}return s}var E=131072,fe=131072,de=8,pe=64,V=4,be=.5,$=.01,D=360,P=2*Math.PI,he=.05,ge=1,ye=.01;function v(e,r,t=e.use,u=null){if(Ae(e,r)>fe)return{carrierAreaDeg:Se(e,r),bands:[],spectrumAnalyzed:!1,limited:!0};let n=xe(e,r),s=j(n,0),a=t.toLowerCase(),o=a===\"i\"||a===\"inversion\",c=!1;if(u&&!o){let p=Me(n,u);if(p){let m=p.modelled?Fe(n,p,u.freqOffsetHz,s):null;if(m)return m;c=!0}}let f,l=!1,i=!1;o?f=[0]:n.uniform&&n.real.length<=E?(f=Re(n),l=!0):(f=[0],i=!0);let d=f.map(p=>{let m=j(n,p),h=Q(n,p);return{frequencyOffsetHz:p,spectralAreaDeg:m,polarFlipDeg:h.polarFlipDeg,mz:h.mz}});return{carrierAreaDeg:s,bands:d,spectrumAnalyzed:l,limited:i,...c?{domain:\"unmodelled\"}:{}}}function Se(e,r){let t=w(e,r);if(!t)return 0;let u=0,n=0;return C(t,(s,a,o,c)=>{let f=e.amplitude*o,l=P*c;!Number.isFinite(f)||!Number.isFinite(l)||(u+=f*Math.cos(l)*a,n+=f*Math.sin(l)*a)}),D*Math.hypot(u,n)}function Ae(e,r){let t=w(e,r);return t?F(t):0}function xe(e,r){let t=r.rasterTimes.rfRaster,u=w(e,r);if(!u)return K(t);let n=L(u);if(n.count<1)return K(t);let s=new Float64Array(n.count),a=new Float64Array(n.count),o=new Float64Array(n.count),c=new Float64Array(n.count),f=!0;for(let l=0;l<n.count;l++){let i=e.amplitude*n.magnitude[l],d=P*n.phaseCycles[l],p=n.width[l];o[l]=n.start[l]+.5*p,c[l]=Number.isFinite(p)&&p>0?p:0;let m=Number.isFinite(i)&&Number.isFinite(d);s[l]=m?i*Math.cos(d):0,a[l]=m?i*Math.sin(d):0,Math.abs(c[l]-t)>Math.max(1e-12,t*1e-6)&&(f=!1)}return{real:s,imaginary:a,starts:n.start,times:o,widths:c,uniform:f,dwell:f?t:c[0]}}function K(e){return{real:new Float64Array(0),imaginary:new Float64Array(0),starts:new Float64Array(0),times:new Float64Array(0),widths:new Float64Array(0),uniform:!0,dwell:e}}function j(e,r){return H(e,e.times,r)}function H(e,r,t){let u=0,n=0;for(let s=0;s<e.real.length;s++){let a=-P*t*r[s],o=Math.cos(a),c=Math.sin(a),f=e.widths[s];u+=(e.real[s]*o-e.imaginary[s]*c)*f,n+=(e.real[s]*c+e.imaginary[s]*o)*f}return D*Math.hypot(u,n)}function Re(e){let r=e.real.length;if(r===0||!Number.isFinite(e.dwell)||e.dwell<=0)return[0];let t=Z(r);if(t>E)return[0];let u=new Float64Array(t),n=new Float64Array(t);u.set(e.real),n.set(e.imaginary),T(u,n,t);let s=J(u,n,e.dwell,1/(t*e.dwell));return s.length>0?s:[0]}function Z(e){let r=e<=Math.floor(E/V)?e*V:e;return B(Math.max(pe,r))}function J(e,r,t,u){let n=e.length,s=n/2,a=i=>D*t*Math.sqrt(e[i]*e[i]+r[i]*r[i]),o=0;for(let i=0;i<n;i++)o=Math.max(o,a(i));if(!Number.isFinite(o)||o<$)return[];let c=Math.max($,o*be),f=[],l=null;for(let i=-s;i<s;i++){let d=a(i<0?i+n:i);if(d>=c){let p=d*d-c*c;l||(l={frequencySum:0,weightSum:0,peakAreaDeg:0}),l.frequencySum+=i*u*p,l.weightSum+=p,l.peakAreaDeg=Math.max(l.peakAreaDeg,d)}else l&&(f.push(l),l=null)}return l&&f.push(l),f.filter(i=>i.weightSum>0).sort((i,d)=>d.peakAreaDeg-i.peakAreaDeg).slice(0,de).map(i=>i.frequencySum/i.weightSum).sort((i,d)=>i-d)}function Me(e,r){let t=e.real.length;if(t===0)return null;let u=e.starts[0],n=e.starts[t-1]+e.widths[t-1],s=W([k(r.axes[0],u,n),k(r.axes[1],u,n),k(r.axes[2],u,n)],u,n),a=X(s,e.starts,e.widths,0),o=new Float64Array(3*t);U(s,e.times,o);let c=ee(e),f=0;for(let b=0;b<t;b++)f=Math.max(f,c[b]);if(!(f>0))return null;let l=-1,i=-1;for(let b=0;b<t;b++)c[b]<he*f||(l<0&&(l=b),i=b);let d=0,p=0;for(let b=l;b<=i;b++)d=Math.max(d,I(o[3*b]-o[3*l],o[3*b+1]-o[3*l+1],o[3*b+2]-o[3*l+2])),p=Math.max(p,I(a[3*b],a[3*b+1],a[3*b+2]));if(d<ge)return null;let m=[0,1,2].map(b=>o[3*i+b]-o[3*l+b]),h=I(m[0],m[1],m[2]),g=\"s\",y=h>0;if(y){let b=0;for(let S=1;S<3;S++)Math.abs(m[S])>Math.abs(m[b])&&(b=S);let R=Math.sign(m[b]);for(let S=0;S<3;S++)m[S]*=R/h;Math.abs(m[b])>1-1e-9&&(g=[\"x\",\"y\",\"z\"][b],m.fill(0),m[b]=1)}let A=new Float64Array(t),x=new Float64Array(t);for(let b=0;b<t;b++)A[b]=o[3*b]*m[0]+o[3*b+1]*m[1]+o[3*b+2]*m[2],x[b]=a[3*b]*m[0]+a[3*b+1]*m[1]+a[3*b+2]*m[2];if(y){let b=Math.sign(A[i]-A[l]),R=ye*p;for(let S=l;S<=i&&y;S++){let M=x[S];(I(a[3*S]-M*m[0],a[3*S+1]-M*m[1],a[3*S+2]-M*m[2])>R||b*M<-R)&&(y=!1)}}return{k:A,gradient:x,axis:g,first:l,last:i,modelled:y}}function k(e,r,t){let u=Math.min(e.times.length,e.values.length);if(u===0)return{times:[r,t],values:[0,0]};let n=e.times[0],s=e.times[u-1];if(n<=r&&s>=t)return e;let a=[],o=[];n>r&&(a.push(r,n),o.push(0,0));for(let c=0;c<u;c++)a.push(e.times[c]),o.push(e.values[c]);return s<t&&(a.push(s,t),o.push(0,0)),{times:a,values:o}}function Fe(e,r,t,u){let n=t!==0?we(e,t):e,s=Ee(n,r);if(!s)return null;let a=ee(n),o=0,c=0;for(let i=0;i<n.real.length;i++){let d=a[i]*n.widths[i];o+=d*r.gradient[i],c+=d}let f=c>0?o/c:0,l=s.map(i=>{let d=Q(e,-t,r.gradient,i);return{frequencyOffsetHz:f*i-t,positionM:i,spectralAreaDeg:H(n,r.k,i),polarFlipDeg:d.polarFlipDeg,mz:d.mz}});return{carrierAreaDeg:u,bands:l,spectrumAnalyzed:!0,limited:!1,domain:\"position\",axis:r.axis}}function we(e,r){let t=new Float64Array(e.real.length),u=new Float64Array(e.real.length);for(let n=0;n<t.length;n++){let s=P*r*e.times[n],a=Math.cos(s),o=Math.sin(s);t[n]=e.real[n]*a-e.imaginary[n]*o,u[n]=e.real[n]*o+e.imaginary[n]*a}return{...e,real:t,imaginary:u}}function Ee(e,r){let{k:t,gradient:u,first:n,last:s}=r,a=0;for(let m=n;m<=s;m++)a=Math.max(a,Math.abs(u[m])*e.widths[m]);if(!(a>0))return null;let o=a,c=Y(t,0,t.length-1),f=Math.floor((c.high-c.low)/o)+2;f>E&&(c=Y(t,n,s),f=Math.floor((c.high-c.low)/o)+2);let l=Z(f);if(l>E)return null;let i=new Float64Array(l),d=new Float64Array(l);for(let m=0;m<t.length;m++){if(t[m]<c.low||t[m]>c.high)continue;let h=(t[m]-c.low)/o,g=Math.min(Math.floor(h),f-2),y=h-g,A=e.widths[m];i[g]+=(1-y)*e.real[m]*A,d[g]+=(1-y)*e.imaginary[m]*A,i[g+1]+=y*e.real[m]*A,d[g+1]+=y*e.imaginary[m]*A}T(i,d,l);let p=J(i,d,1,1/(l*o));return p.length>0?p:null}function Y(e,r,t){let u=1/0,n=-1/0;for(let s=r;s<=t;s++)u=Math.min(u,e[s]),n=Math.max(n,e[s]);return{low:u,high:n}}function Q(e,r,t=null,u=0){let n=1,s=0,a=0,o=0;for(let d=0;d<e.real.length;d++){let p=e.real[d],m=e.imaginary[d],h=t?r+t[d]*u:r,g=Math.sqrt(p*p+m*m+h*h),y=e.widths[d];if(!(g>0)||!(y>0))continue;let A=Math.sin(Math.PI*g*y),x=Math.cos(Math.PI*g*y),b=-h/g*A,R=m/g*A,S=-p/g*A,M=x*n-b*s-R*a-S*o,_=x*s+b*n-R*o+S*a,ae=R*n-S*s+x*a+b*o,se=R*s+S*n+x*o-b*a;n=M,s=_,a=ae,o=se}let c=n*n+s*s,f=a*a+o*o,l=c+f,i=l>0?Ie((c-f)/l,-1,1):1;return{mz:i,polarFlipDeg:Math.acos(i)*180/Math.PI}}function ee(e){let r=new Float64Array(e.real.length);for(let t=0;t<r.length;t++)r[t]=Math.sqrt(e.real[t]*e.real[t]+e.imaginary[t]*e.imaginary[t]);return r}function I(e,r,t){return Math.sqrt(e*e+r*r+t*t)}function Ie(e,r,t){return Math.max(r,Math.min(t,e))}var te=Object.freeze({rfResponseCells:2e6,rfResponseEvents:2e3,kspaceRasterSamples:12e6,kspaceAdcSamples:8e6,kspaceGridCandidates:18e6,derivedRasterSamples:2e6,pnsOverviewRasterSamples:12e6,displayTransportSamples:12e6,spectrogramColumns:1024,spectrogramFftPoints:16384,spectrogramTotalCells:4e6,spectrogramInputSamples:8e6,audioSamples:54e5}),Xe=1024**3;var ne=Object.freeze({carrierAreaDeg:NaN,bands:[],spectrumAnalyzed:!1,limited:!0});var mt=te.derivedRasterSamples;var ft=2*Math.PI;function re(e){if(e===ne)return{deferred:!0};let r=e.domain===\"position\",t={a0:e.carrierAreaDeg,rs:Number(e.spectrumAnalyzed),rl:Number(e.limited),rb:e.bands.map(u=>{let n=[u.frequencyOffsetHz,u.spectralAreaDeg,u.polarFlipDeg,u.mz];return r&&n.push(u.positionM??NaN),n})};return r?(t.rd=\"p\",t.rx=e.axis??\"s\"):e.domain===\"unmodelled\"&&(t.rd=\"u\"),t}function oe(e){let{rf:r,sequence:t,use:u,gradient:n}=e;return re(v(r,t,u,n))}self.onmessage=({data:e})=>{let{key:r,input:t}=e;try{self.postMessage({key:r,response:oe(t)})}catch{self.postMessage({key:r,response:null})}};})();\n";
/* ══ prefs.js ══ */
/* ═══════════════════════════════════════════════════════════════════════
   Viewer preferences — one consent-gated gateway to localStorage

   Every host (VS Code webview, standalone web page, MATLAB) keeps its
   remembered settings under the `seqeyes.` prefix.  Before this module there
   were three near-identical copies of the get/set pair — kspace.js, panel.js
   and the inline script in web/index.html — and none of them asked whether
   the user wanted anything written down at all.

   Two rules shape the API:

     - Persistence is opt-out, not unconditional.  `seqeyes.rememberSettings`
       is the master switch.  With it off, `set()` keeps the value in memory
       so the control still behaves for the rest of the session and nothing
       reaches the disk; turning it off purges every key this module owns.

     - localStorage is only ever touched inside a function, so the file loads
       in a bare `node:vm` context for the unit tests the same way labels.js
       does.  Nothing here runs at load time.
   ═══════════════════════════════════════════════════════════════════════ */

var SeqEyesPrefs = (function () {
  var PREFIX = 'seqeyes.';

  /* Named so the standalone page's inline fork spells the keys the same way
     the bundle does; a typo there would look like "my settings reset again". */
  var KEYS = {
    remember: 'seqeyes.rememberSettings',
    theme: 'seqeyes.theme',
    timeUnit: 'seqeyes.timeUnit',
    gradUnit: 'seqeyes.gradUnit',
    showBlocks: 'seqeyes.showBlocks',
    panelWidth: 'seqeyes.panelWidth',
    panelHeight: 'seqeyes.panelHeight',
    noticesCollapsed: 'seqeyes.viewerNoticesCollapsed',
    kspaceUnit: 'seqeyes.kspace.unit',
    kspaceDotSize: 'seqeyes.kspace.dotSize',
    kspaceProjection: 'seqeyes.kspace.projection',
    markerSnap: 'seqeyes.markers.snap',
    markerTable: 'seqeyes.markers.table',
    channelOrder: 'seqeyes.channelOrder',
    ascName: 'seqeyes.asc.name',
    ascText: 'seqeyes.asc.text'
  };

  /* A profile bigger than this is not worth fighting the quota over: the
     whole origin gets about 5 MB, and a real Siemens gradient ASC is tens of
     kilobytes.  Anything this large means the picker found the wrong file. */
  var ASC_MAX_CHARS = 2 * 1024 * 1024;

  /* Values written while persistence is off, or refused by a full quota.
     Keeping them is what lets someone switch units, decide they do want the
     choice kept, and tick the box without redoing the work. */
  var session = {};

  function store() {
    try { return (typeof localStorage !== 'undefined') ? localStorage : null; } catch (e) { return null; }
  }
  function rawGet(key) {
    var s = store(); if (!s) return null;
    try { return s.getItem(key); } catch (e) { return null; }
  }
  function rawSet(key, value) {
    var s = store(); if (!s) return false;
    try { s.setItem(key, value); return true; } catch (e) { return false; }
  }
  function rawRemove(key) {
    var s = store(); if (!s) return;
    try { s.removeItem(key); } catch (e) { /* private mode */ }
  }

  /* Default on.  localStorage was already load-bearing here — theme, panel
     size and every spectrogram parameter — so defaulting off would quietly
     take away persistence people are already relying on. */
  function enabled() { return rawGet(KEYS.remember) !== '0'; }

  function get(key) {
    if (enabled()) {
      var stored = rawGet(key);
      if (stored !== null) return stored;
    }
    return Object.prototype.hasOwnProperty.call(session, key) ? session[key] : null;
  }

  /* Returns whether the value reached the disk, which setAsc uses to decide
     whether a restore will actually be possible next time.

     A successful write drops any session copy instead of mirroring it: the
     disk is then the single source of truth, so a key that later goes missing
     reads as missing rather than being answered from a stale shadow. */
  function set(key, value) {
    var text = String(value);
    if (enabled() && rawSet(key, text)) { delete session[key]; return true; }
    session[key] = text;
    return false;
  }

  function remove(key) {
    delete session[key];
    rawRemove(key);
  }

  function getNum(key, fallback) {
    var raw = get(key);
    var value = raw === null ? NaN : parseFloat(raw);
    return isFinite(value) ? value : fallback;
  }
  function getBool(key, fallback) {
    var raw = get(key);
    return raw === null ? !!fallback : raw === '1';
  }
  function setBool(key, value) { return set(key, value ? '1' : '0'); }

  /* The guard that keeps a stale or hand-edited key from putting the viewer
     into a state its own controls cannot express. */
  function getEnum(key, allowed, fallback) {
    var raw = get(key);
    return (raw !== null && allowed.indexOf(raw) >= 0) ? raw : fallback;
  }

  /* Every key this module owns, minus the master switch: a "no" has to
     survive the purge it triggers. */
  function storedKeys() {
    var s = store(); if (!s) return [];
    var found = [];
    try {
      for (var i = 0; i < s.length; i++) {
        var key = s.key(i);
        if (key && key.indexOf(PREFIX) === 0 && key !== KEYS.remember) found.push(key);
      }
    } catch (e) { return []; }
    return found;
  }

  function clearStored() {
    var doomed = storedKeys();
    for (var i = 0; i < doomed.length; i++) rawRemove(doomed[i]);
  }

  /* "Forget stored settings": wipe the disk and the in-memory shadow, so the
     next reload really does start from defaults. */
  function forget() {
    session = {};
    clearStored();
  }

  function setEnabled(on) {
    if (on) {
      rawSet(KEYS.remember, '1');
      /* Write through whatever the session accumulated while we were not
         allowed to, so ticking the box keeps the state now on screen. */
      var keys = Object.keys(session);
      for (var i = 0; i < keys.length; i++) rawSet(keys[i], session[keys[i]]);
    } else {
      clearStored();
      rawSet(KEYS.remember, '0');
    }
    return enabled();
  }

  /* ── ASC profile cache (standalone web and MATLAB hosts) ───────────────
     The VS Code host stores a path on the extension side instead; a browser
     file input hands over a File with no re-openable path, so the text is
     the only thing worth keeping. */
  function setAsc(name, text) {
    if (!name || typeof text !== 'string' || text.length > ASC_MAX_CHARS) { clearAsc(); return false; }
    var ok = set(KEYS.ascText, text);
    set(KEYS.ascName, name);
    return ok;
  }
  function getAsc() {
    var name = get(KEYS.ascName), text = get(KEYS.ascText);
    /* Both or nothing: a half-written pair (quota hit between the two sets)
       must not restore a button label for a profile we cannot re-parse. */
    return (name && text) ? { name: name, text: text } : null;
  }
  function clearAsc() {
    remove(KEYS.ascName);
    remove(KEYS.ascText);
  }

  return {
    KEYS: KEYS,
    ASC_MAX_CHARS: ASC_MAX_CHARS,
    enabled: enabled,
    setEnabled: setEnabled,
    get: get,
    set: set,
    remove: remove,
    getNum: getNum,
    getBool: getBool,
    setBool: setBool,
    getEnum: getEnum,
    storedKeys: storedKeys,
    forget: forget,
    setAsc: setAsc,
    getAsc: getAsc,
    clearAsc: clearAsc
  };
})();


/* ══ block-transport.js ══ */
/* ══════════════════════════════════════════════════════════════════════════
   block-transport.js — rehydrate the packed block payload from the extension.

   The standalone web app builds BL in this same heap, so its waveform arrays
   cost one copy and nothing more.  The VS Code extension has to cross a process
   boundary, and VS Code serialises webview messages with JSON.stringify: every
   sample becomes ~19 characters of text, the extension host and the renderer
   each hold that string alongside the object graph, and V8 refuses to build a
   string longer than 512 MiB at all.  Dense arbitrary waveforms reach ~18 KB of
   JSON per block, so a few tens of thousands of them cannot be delivered as
   JSON at any amount of memory.

   src/editor/blockTransport.ts therefore sends the samples as two shared binary
   buffers — Float64 times, Float32 amplitudes — plus an envelope carrying each
   waveform's offset and count.  Restoring the arrays as typed-array views over
   those buffers reproduces the exact block shape the renderer reads, without
   copying a single sample: the renderer only ever indexes these arrays and asks
   for their length, which a typed array answers identically.
   ══════════════════════════════════════════════════════════════════════════ */

/** Interpret a transferred buffer as `Ctor`, or null if it did not arrive. */
function asTypedView(buffer,Ctor){
  if(buffer instanceof Ctor)return buffer;
  if(buffer instanceof ArrayBuffer)return new Ctor(buffer);
  // Some hosts hand the transfer back as a byte view rather than the buffer.
  if(buffer&&buffer.buffer instanceof ArrayBuffer&&typeof buffer.byteLength==='number')
    return new Ctor(buffer.buffer,buffer.byteOffset||0,Math.floor(buffer.byteLength/Ctor.BYTES_PER_ELEMENT));
  return null;
}

/**
 * Attach typed-array views to the envelope in place and return it as BL.
 * Throws rather than returning partial blocks: a viewer that silently draws
 * half a sequence is worse than one that says why it cannot.
 */
function unpackSequenceBlocks(envelope,timeBuffer,valueBuffer,sampleCount){
  if(!envelope||!envelope.length)return [];
  var times=asTypedView(timeBuffer,Float64Array),values=asTypedView(valueBuffer,Float32Array);
  if(!times||!values)throw new Error('the waveform sample buffers did not arrive as binary data');
  var available=Math.min(times.length,values.length);
  if(sampleCount>available)
    throw new Error('the waveform sample buffers are short by '+(sampleCount-available)+' samples');
  for(var i=0;i<envelope.length;i++){
    var b=envelope[i];
    if(b.rf){
      b.rf.t=times.subarray(b.rf.o,b.rf.o+b.rf.n);
      b.rf.m=values.subarray(b.rf.o,b.rf.o+b.rf.n);
      b.rf.pt=times.subarray(b.rf.qo,b.rf.qo+b.rf.qn);
      b.rf.p=values.subarray(b.rf.qo,b.rf.qo+b.rf.qn);
    }
    if(b.gx)attachGradientSamples(b.gx,times,values);
    if(b.gy)attachGradientSamples(b.gy,times,values);
    if(b.gz)attachGradientSamples(b.gz,times,values);
  }
  return envelope;
}

function attachGradientSamples(gradient,times,values){
  gradient.t=times.subarray(gradient.o,gradient.o+gradient.n);
  gradient.w=values.subarray(gradient.o,gradient.o+gradient.n);
}

/* ── Base64 Float32 payloads ─────────────────────────────────────────────
   K-space ADC arrays, PNS series, spectrogram matrices and audio buffers all
   cross the VS Code boundary this way: Float32 is enough precision for every
   one of them, and base64 is roughly a third the size of the JSON numbers. */

/** Decode a base64 Float32 blob into a typed array of `n` values. */
function decodeB64F32(b64,n){
  var bin=atob(b64),len=bin.length,b=new Uint8Array(len);
  for(var i=0;i<len;i++)b[i]=bin.charCodeAt(i);
  return new Float32Array(b.buffer,0,n);
}

/** Rehydrate a serialized spectrogram into the shape panel.js renders. */
function deserializeSpectrogram(payload){
  if(!payload)return null;
  var cells=payload.nTime*payload.nFreq;
  var data={
    gx:decodeB64F32(payload.gxB64,cells),
    gy:decodeB64F32(payload.gyB64,cells),
    gz:decodeB64F32(payload.gzB64,cells),
    rss:decodeB64F32(payload.rssB64,cells)
  };
  /* RF blobs travel only when the RF proxy was computed. */
  if(payload.rfB64&&payload.rfThermoB64&&payload.rfControlB64){
    data.rfThermo=decodeB64F32(payload.rfThermoB64,cells);
    data.rfControl=decodeB64F32(payload.rfControlB64,cells);
    data.rf=decodeB64F32(payload.rfB64,cells);
  }
  return{
    nTime:payload.nTime,nFreq:payload.nFreq,
    tStartSec:payload.tStartSec,tStepSec:payload.tStepSec,
    fStartHz:payload.fStartHz,fStepHz:payload.fStepHz,
    dtResolutionSec:payload.dtResolutionSec,dfResolutionHz:payload.dfResolutionHz,
    unit:payload.unit,source:payload.source,
    data:data,
    rfIncluded:!!payload.rfIncluded,rfMaxValue:payload.rfMaxValue||0,
    minValue:payload.minValue,maxValue:payload.maxValue,
    decimationFactor:payload.decimationFactor,decimatedRateHz:payload.decimatedRateHz,
    windowSamples:payload.windowSamples,hopSamples:payload.hopSamples,fftPoints:payload.fftPoints,
    requestedStartSec:payload.requestedStartSec,requestedEndSec:payload.requestedEndSec,
    warnings:payload.warnings||[]
  };
}

/** Rehydrate a serialized stereo gradient-sound buffer. */
function deserializeGradientSound(payload){
  if(!payload)return null;
  return{
    sampleRate:payload.sampleRate,
    n:payload.n,
    startSec:payload.startSec,
    endSec:payload.endSec,
    silent:!!payload.silent,
    rfIncluded:!!payload.rfIncluded,
    warnings:payload.warnings||[],
    left:decodeB64F32(payload.leftB64,payload.n),
    right:decodeB64F32(payload.rightB64,payload.n)
  };
}

/* ── Viewport waveform detail ─────────────────────────────────────────────
   The initial payload is one bounded overview of the whole sequence: every
   waveform is reduced to at most a few hundred points so a large sequence can
   cross the transport at all.  That is the right trade for the first paint and
   for wide views, but it is irreversible — zooming into 0.5 ms of a 48 ms
   readout leaves the renderer connecting a handful of surviving extrema, which
   draws as straight polygonal segments instead of the real waveform.

   So when the view is zoomed far enough that it holds fewer transported
   samples than it has pixels, the host is asked to decode that block range
   again and reduce it against the visible interval instead of the whole event.
   The reply replaces only the blocks it covers, and only while it covers the
   view; everything outside keeps the overview.  Requests are debounced so a
   drag issues one decode at rest rather than one per frame, and each reply
   carries the sequence generation it was packed from so a load that lands
   mid-flight cannot paint the previous sequence's samples. */

/** Detail currently held: {blocks,startBlock,endBlock,startSec,endSec,generation}. */
var waveformDetail = null;
/**
 * Band held for windows carrying more samples than can be drawn one segment
 * each: {startSec,endSec,columns,values,generation}.  `values` is six runs of
 * `columns` floats — gxMin, gxMax, gyMin, gyMax, gzMin, gzMax — NaN where a
 * column holds no gradient, so a gap cannot be read as a zero.
 */
var waveformBand = null;
/** Set for one drawBlocks pass when the band, not samples, describes the view. */
var activeWaveformBand = null;
/**
 * Narrowest window the host refused as beyond its decode budget.  Anything at
 * least this wide would be refused too, so it is not asked for again; zooming
 * in narrows the request and lifts the block on its own.
 */
var waveformDetailRefusedSec = Infinity;
/** Set for the duration of one drawBlocks pass when detail covers the view. */
var activeWaveformDetail = null;
var waveformDetailPending = null;
var waveformDetailTimer = 0;
var waveformDetailRequestId = 0;
/** Bumped by the host on every sequence load; stale replies are dropped. */
var waveformDetailGeneration = 0;
/**
 * Installed by each host: VS Code posts a message to the extension, the
 * standalone web app packs the range in this same heap.  Receives
 * {requestId, generation, startSec, endSec, columns}.
 */
var requestWaveformDetailWindow = null;
/**
 * Installed by each host to surface a detail failure.  This bundle's notice
 * state is not what the standalone web app renders, so the message has to go
 * back out to whichever viewer is actually on screen.
 */
var waveformDetailNotice = null;

function reportWaveformDetail(message){
  if(typeof waveformDetailNotice==='function')waveformDetailNotice(message);
}

var WAVEFORM_DETAIL_DEBOUNCE_MS = 160;
/**
 * Refetch once the held window is this many times wider than the view.
 *
 * Time coverage alone is not enough: a window fetched for a 5 ms view still
 * covers a 0.5 ms view, so without this the detail would freeze at whatever
 * zoom first requested it and never sharpen as the user keeps zooming in.  A
 * fresh request pads to 1.5x the view, comfortably inside this bound, so
 * refetching settles in one step instead of oscillating.
 */
var WAVEFORM_DETAIL_REFINE_FACTOR = 2;
/** Mirrors the host's block ceiling so a hopeless request is never sent. */
var WAVEFORM_DETAIL_BLOCK_LIMIT = 20000;

/**
 * Discard detail and in-flight requests; call whenever BL is replaced.
 *
 * VS Code passes the extension host's own sequence generation so both sides
 * agree on which load a reply belongs to; the standalone web app owns the
 * counter itself and just advances it.
 */
function resetWaveformDetail(generation){
  waveformDetail=null;activeWaveformDetail=null;waveformDetailPending=null;
  waveformBand=null;activeWaveformBand=null;waveformDetailRefusedSec=Infinity;
  clearTimeout(waveformDetailTimer);waveformDetailTimer=0;
  waveformDetailGeneration=(typeof generation==='number'&&isFinite(generation))
    ?generation:waveformDetailGeneration+1;
}

function waveformDetailCovers(detail,vs,ve){
  return !!(detail&&detail.generation===waveformDetailGeneration
    &&detail.startSec<=vs+1e-12&&detail.endSec>=ve-1e-12);
}

/**
 * Whether a window is not just valid for this view but sharp enough for it.
 * A window far wider than the view spent most of its point budget off screen.
 */
function waveformWindowServes(win,vs,ve){
  if(!waveformDetailCovers(win,vs,ve))return false;
  return (win.endSec-win.startSec)<=(ve-vs)*WAVEFORM_DETAIL_REFINE_FACTOR;
}

/**
 * The block the renderer should draw for index `bi`.  Detail blocks carry the
 * same identity and timing as their overview counterparts and differ only in
 * waveform resolution, so substituting one is transparent to every caller.
 *
 * `blocks` is passed in rather than read from a global because the standalone
 * web app runs its renderer inside an IIFE with its own `BL`; every function
 * this bundle shares with it has to take the state it operates on.
 */
function blockAt(blocks,bi){
  var detail=activeWaveformDetail;
  if(detail&&bi>=detail.startBlock&&bi<detail.endBlock){
    var block=detail.blocks[bi-detail.startBlock];
    if(block)return block;
  }
  return blocks[bi];
}

/**
 * Decide whether detail applies to this view and, if it would help, ask for it.
 * Returns the detail to draw from, or null to keep the overview.
 */
function waveformDetailForView(vs,ve,pixelBudget,startBlock,endBlock){
  // Draw from any detail that covers the view, even while a sharper window is
  // in flight: coarse detail still beats the whole-sequence overview.
  activeWaveformDetail=waveformDetailCovers(waveformDetail,vs,ve)?waveformDetail:null;
  // Anything not already served by exact samples or a band is being drawn from
  // the reduced transport, which is the representation to get away from — so
  // ask, whatever the point count.  Held data is refetched once its window is
  // wider than the view deserves.  Loops are prevented by the coverage test and
  // by remembering a refusal, not by withholding the request.
  var wants=activeWaveformDetail
    ? !waveformWindowServes(waveformDetail,vs,ve)
    : (waveformDetailCovers(waveformBand,vs,ve)
      ? !waveformWindowServes(waveformBand,vs,ve)
      : true);
  if(wants&&endBlock-startBlock<=WAVEFORM_DETAIL_BLOCK_LIMIT)
    scheduleWaveformDetail(vs,ve,pixelBudget);
  return activeWaveformDetail;
}

/**
 * The band gradients should be drawn from, or null when exact samples are
 * available or the view is beyond what the host will decode.  Kept separate
 * from the sample path so a stale band is never drawn beside fresher samples.
 */
function waveformBandForView(vs,ve){
  activeWaveformBand=(!activeWaveformDetail&&waveformDetailCovers(waveformBand,vs,ve))
    ?waveformBand:null;
  return activeWaveformBand;
}

/** One column's [min,max] for a channel, or null where it holds nothing. */
function bandColumn(band,channelIndex,column){
  if(!band||column<0||column>=band.columns)return null;
  var base=channelIndex*2*band.columns;
  var lo=band.values[base+column],hi=band.values[base+band.columns+column];
  if(!(lo===lo)||!(hi===hi))return null;   // NaN marks an empty column
  return{lo:lo,hi:hi};
}

function scheduleWaveformDetail(vs,ve,pixelBudget){
  if(typeof requestWaveformDetailWindow!=='function'||!(ve>vs))return;
  var pad=(ve-vs)*0.25,start=Math.max(0,vs-pad),end=ve+pad;
  if(end-start>=waveformDetailRefusedSec)return;
  // Enough columns that the part inside the view still gets about one per
  // pixel once the padding either side is discounted.
  var columns=Math.max(1,Math.ceil((pixelBudget||1)*((end-start)/(ve-vs))));
  // Same adequacy test as the held detail, so an in-flight wide request cannot
  // suppress the narrower one a deeper zoom now needs.
  if(waveformWindowServes(waveformDetailPending,vs,ve))return;
  clearTimeout(waveformDetailTimer);
  waveformDetailTimer=setTimeout(function(){
    waveformDetailPending={startSec:start,endSec:end,generation:waveformDetailGeneration};
    waveformDetailRequestId++;
    try{
      requestWaveformDetailWindow({
        requestId:waveformDetailRequestId,
        generation:waveformDetailGeneration,
        startSec:start,endSec:end,
        columns:columns
      });
    }catch(err){waveformDetailPending=null;
      reportWaveformDetail('Waveform detail was not calculated: '+(err&&err.message||String(err))+'.');}
  },WAVEFORM_DETAIL_DEBOUNCE_MS);
}

/** Accept a detail reply. Ignores stale generations and superseded requests. */
function applyWaveformDetail(payload){
  if(!payload||payload.generation!==waveformDetailGeneration)return false;
  if(payload.requestId!==waveformDetailRequestId)return false;
  waveformDetailPending=null;
  waveformDetail={
    blocks:payload.blocks,startBlock:payload.startBlock,endBlock:payload.endBlock,
    startSec:payload.startSec,endSec:payload.endSec,generation:payload.generation
  };
  reportWaveformDetail(null);
  return true;
}

/** Accept a band for a window too dense to draw sample by sample. */
function applyWaveformBand(payload){
  if(!payload||payload.generation!==waveformDetailGeneration)return false;
  if(payload.requestId!==waveformDetailRequestId)return false;
  waveformDetailPending=null;
  waveformDetail=null;activeWaveformDetail=null;
  waveformBand={
    startSec:payload.startSec,endSec:payload.endSec,columns:payload.columns,
    values:payload.values,generation:payload.generation
  };
  reportWaveformDetail(null);
  return true;
}

/** Remember that this window exceeds the decode budget and stop asking. */
function refuseWaveformDetail(payload){
  if(!payload||payload.generation!==waveformDetailGeneration)return false;
  if(payload.requestId!==waveformDetailRequestId)return false;
  waveformDetailPending=null;
  var width=payload.endSec-payload.startSec;
  if(width>0&&width<waveformDetailRefusedSec)waveformDetailRefusedSec=width;
  return true;
}

/**
 * Record a failed detail request without discarding the overview.  Checks the
 * request id as well as the generation so a superseded failure cannot clear a
 * newer in-flight request or leave a notice about a window nobody is viewing.
 */
function failWaveformDetail(payload){
  if(!payload||payload.generation!==waveformDetailGeneration)return;
  if(payload.requestId!==waveformDetailRequestId)return;
  waveformDetailPending=null;
  reportWaveformDetail('Waveform detail was not calculated: '+(payload.message||'unknown error')+'.');
}


/* ══ labels.js ══ */
/* ═══════════════════════════════════════════════════════════════════════
   MDH label row — markers at each ADC centre, and their style controls
   ═══════════════════════════════════════════════════════════════════════
   Shared by both renderers: the VS Code webview and web/index.html (which
   the MATLAB toolbox and the Python package also load).  Each declares its
   own canvas state, so nothing here reads renderer globals — callers pass
   the 2-D context, the time→x mapping and the row geometry.

   The DOM and storage are only touched inside functions, so the tests can
   run the shipped file in a bare VM context.

   A "labels" argument is anything with `names` and `kinds`: the popup and the
   styles need nothing more, so ⚙ works before the per-ADC values arrive. */
var SeqEyesLabels = (function () {
  var STORAGE_KEY = 'seqeyes.labelStyles.v1';

  /* The unit tests load this file without the bundle's preferences gateway.
     Go through it when it is there, so the settings popover's master switch
     and Forget button cover marker styles too, and fall back to raw storage
     when it is not. */
  function prefsApi() { return (typeof SeqEyesPrefs !== 'undefined') ? SeqEyesPrefs : null; }
  function readStored(key) {
    var api = prefsApi();
    if (api) return api.get(key);
    try { return localStorage.getItem(key); } catch (_) { return null; }
  }
  function writeStored(key, value) {
    var api = prefsApi();
    if (api) { api.set(key, value); return; }
    try { localStorage.setItem(key, value); } catch (_) {}
  }
  // Tableau 10: distinct hues that stay readable on light and dark themes.
  var PALETTE = ['#4e79a7', '#f28e2b', '#e15759', '#76b7b2', '#59a14f', '#edc948', '#b07aa1', '#ff9da7', '#9c755f', '#bab0ac'];
  var SHAPES = ['circle', 'square', 'triangle', 'triangleDown', 'diamond', 'cross', 'plus'];
  var SHAPE_NAMES = {
    circle: '● Circle', square: '■ Square', triangle: '▲ Triangle', triangleDown: '▼ Triangle down',
    diamond: '◆ Diamond', cross: '✕ Cross', plus: '＋ Plus'
  };

  var overrides = null;
  var popover = null, popoverAnchor = null, popoverLabels = null, popoverChange = null, popoverRows = [];

  /* ── Table ─────────────────────────────────────────────────────────── */

  /* Same contract as asTypedView in block-transport.js, repeated because the
     unit tests load this file without the bundle. */
  function typedView(buffer, Ctor) {
    if (buffer instanceof Ctor) return buffer;
    if (buffer instanceof ArrayBuffer) return new Ctor(buffer);
    if (buffer && buffer.buffer instanceof ArrayBuffer && typeof buffer.byteLength === 'number')
      return new Ctor(buffer.buffer, buffer.byteOffset || 0, Math.floor(buffer.byteLength / Ctor.BYTES_PER_ELEMENT));
    return null;
  }

  function makeTable(names, kinds, count, timeSec, block, values, min, max) {
    var width = names.length, table = {
      names: Array.prototype.slice.call(names), kinds: [], count: count,
      timeSec: timeSec, block: block, values: values, min: [], max: []
    };
    for (var i = 0; i < width; i++) {
      table.kinds.push(kinds && kinds[i] === 'flag' ? 'flag' : 'counter');
      table.min.push(min && isFinite(min[i]) ? min[i] : 0);
      table.max.push(max && isFinite(max[i]) ? max[i] : 0);
    }
    return table;
  }

  /* Rebuild the table the extension host serialized (labelTransport.ts). */
  function fromPayload(payload) {
    if (!payload || !payload.names) throw new Error('the label table did not arrive from the extension host');
    var count = payload.count | 0, width = payload.names.length;
    var time = typedView(payload.timeSec, Float64Array), block = typedView(payload.block, Uint32Array),
        values = typedView(payload.values, Int32Array);
    if (!time || !block || !values) throw new Error('the label values did not arrive as binary data');
    if (time.length < count || block.length < count || values.length < count * width)
      throw new Error('the label values arrived truncated');
    return makeTable(payload.names, payload.kinds, count, time.subarray(0, count), block.subarray(0, count),
      values.subarray(0, count * width), payload.min, payload.max);
  }

  /* Wrap a table evaluated in the page by Pulseq.evaluateAdcLabels. */
  function fromTable(table) {
    return makeTable(table.names, table.kinds, table.count, table.timeSec, table.block, table.values, table.min, table.max);
  }

  /* ── Styles ────────────────────────────────────────────────────────── */

  function readOverrides() {
    if (overrides) return overrides;
    overrides = {};
    try {
      var saved = JSON.parse(readStored(STORAGE_KEY) || '{}');
      if (saved && typeof saved === 'object') overrides = saved;
    } catch (_) {}
    return overrides;
  }

  function writeOverrides() {
    writeStored(STORAGE_KEY, JSON.stringify(overrides));
  }

  /* Defaults follow the label's position in its sequence, so one sequence's
     labels get distinct colours.  A user's choice is saved per name and
     follows that label into every sequence. */
  function styleFor(labels, index) {
    var saved = readOverrides()[labels.names[index]] || {};
    return {
      shape: SHAPES.indexOf(saved.shape) >= 0 ? saved.shape : SHAPES[index % SHAPES.length],
      color: /^#[0-9a-f]{6}$/i.test(saved.color || '') ? saved.color : PALETTE[index % PALETTE.length],
      visible: saved.visible !== false
    };
  }

  function setStyle(name, patch) {
    var all = readOverrides(), current = all[name] || {};
    for (var key in patch) if (Object.prototype.hasOwnProperty.call(patch, key)) current[key] = patch[key];
    all[name] = current;
    writeOverrides();
  }

  function resetStyles(names) {
    var all = readOverrides();
    for (var i = 0; i < names.length; i++) delete all[names[i]];
    writeOverrides();
  }

  /* ── Drawing ───────────────────────────────────────────────────────── */

  function lowerBound(values, target, count) {
    var lo = 0, hi = count;
    while (lo < hi) { var mid = (lo + hi) >> 1; if (values[mid] < target) lo = mid + 1; else hi = mid; }
    return lo;
  }

  function upperBound(values, target, count) {
    var lo = 0, hi = count;
    while (lo < hi) { var mid = (lo + hi) >> 1; if (values[mid] <= target) lo = mid + 1; else hi = mid; }
    return lo;
  }

  function addMarker(ctx, shape, x, y, r) {
    if (shape === 'circle') { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, 6.283185); }
    else if (shape === 'square') { var h = r * .85; ctx.rect(x - h, y - h, 2 * h, 2 * h); }
    else if (shape === 'triangle') { ctx.moveTo(x, y - r); ctx.lineTo(x + r, y + r * .8); ctx.lineTo(x - r, y + r * .8); ctx.closePath(); }
    else if (shape === 'triangleDown') { ctx.moveTo(x, y + r); ctx.lineTo(x + r, y - r * .8); ctx.lineTo(x - r, y - r * .8); ctx.closePath(); }
    else if (shape === 'diamond') { ctx.moveTo(x, y - r); ctx.lineTo(x + r, y); ctx.lineTo(x, y + r); ctx.lineTo(x - r, y); ctx.closePath(); }
    else if (shape === 'cross') { ctx.moveTo(x - r, y - r); ctx.lineTo(x + r, y + r); ctx.moveTo(x + r, y - r); ctx.lineTo(x - r, y + r); }
    else { ctx.moveTo(x - r, y); ctx.lineTo(x + r, y); ctx.moveTo(x, y - r); ctx.lineTo(x, y + r); }
  }

  function paint(ctx, style) {
    if (style.shape === 'cross' || style.shape === 'plus') {
      ctx.strokeStyle = style.color; ctx.lineWidth = 1.5; ctx.stroke();
    } else {
      ctx.fillStyle = style.color; ctx.fill();
    }
  }

  /* Each counter spans its own min–max, so SLC 0–3 stays readable beside
     LIN 0–255.  Flags are pinned to 0/1; a constant label sits mid-row. */
  function valueScale(labels, index, top, span) {
    var flag = labels.kinds[index] === 'flag';
    var lo = flag ? 0 : labels.min[index], hi = flag ? 1 : labels.max[index];
    return { lo: lo, k: hi > lo ? span / (hi - lo) : 0, bottom: top + span, mid: top + span / 2 };
  }

  function yFor(scale, value) { return scale.k ? scale.bottom - (value - scale.lo) * scale.k : scale.mid; }

  /* Keep one pixel column's lowest and highest value per label. */
  function addColumnExtremes(ctx, table, label, first, last, left, plotW, scale, shape, r, t2x) {
    var width = table.names.length, columns = Math.max(1, Math.floor(plotW)), column = -1, lo = 0, hi = 0, drawn = 0;
    for (var adc = first; adc <= last; adc++) {
      var c = -2, v = 0;
      if (adc < last) {
        c = Math.floor(t2x(table.timeSec[adc]) - left);
        c = c < 0 ? 0 : (c >= columns ? columns - 1 : c);
        v = table.values[adc * width + label];
        if (c === column) { if (v < lo) lo = v; if (v > hi) hi = v; continue; }
      }
      if (column >= 0) {
        addMarker(ctx, shape, left + column + .5, yFor(scale, lo), r); drawn++;
        if (hi !== lo) { addMarker(ctx, shape, left + column + .5, yFor(scale, hi), r); drawn++; }
      }
      column = c; lo = v; hi = v;
    }
    return drawn;
  }

  /* A compact key in the row's top-left corner, so the markers read without
     opening the controls. */
  function drawKey(ctx, labels, geom) {
    var x = geom.left + 5, y = geom.top + 8, limit = geom.right - 8, items = [], widths = [], total = 6;
    ctx.save();
    ctx.font = '9px monospace'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    for (var i = 0; i < labels.names.length; i++) {
      var style = styleFor(labels, i);
      if (!style.visible) continue;
      var w = 10 + ctx.measureText(labels.names[i]).width + 8;
      if (x + total + w > limit) break;
      items.push({ index: i, style: style }); widths.push(w); total += w;
    }
    if (items.length) {
      ctx.globalAlpha = .78; ctx.fillStyle = geom.background || 'rgba(128,128,128,.15)';
      ctx.fillRect(x, y - 6, total, 12);
      ctx.globalAlpha = 1;
      var cursor = x + 6;
      for (var j = 0; j < items.length; j++) {
        ctx.beginPath(); addMarker(ctx, items[j].style.shape, cursor + 3, y, 3); paint(ctx, items[j].style);
        ctx.fillStyle = geom.foreground || items[j].style.color;
        ctx.fillText(labels.names[items[j].index], cursor + 10, y + .5);
        cursor += widths[j];
      }
    }
    ctx.restore();
  }

  /* Draw the label row.  geom = {left, right, top, height, background,
     foreground} in CSS pixels; t2x maps seconds to x.  Every ADC gets a
     marker while they sit at least three pixels apart; beyond that each pixel
     column keeps only its lowest and highest value per label, so the cost is
     bounded by the plot width rather than the ADC count.  Returns the number
     of markers drawn. */
  function drawRow(ctx, table, geom, vs, ve, t2x) {
    if (!table || !table.count || !table.names.length) return 0;
    var first = lowerBound(table.timeSec, vs, table.count), last = upperBound(table.timeSec, ve, table.count);
    var width = table.names.length, plotW = Math.max(1, geom.right - geom.left), drawn = 0;
    if (last > first) {
      var pad = Math.max(5, Math.min(16, geom.height * .2)), top = geom.top + pad, span = Math.max(1, geom.height - 2 * pad);
      var r = Math.max(2.5, Math.min(4.5, geom.height * .05)), dense = last - first > plotW / 3;
      ctx.save();
      for (var label = 0; label < width; label++) {
        var style = styleFor(table, label);
        if (!style.visible) continue;
        var scale = valueScale(table, label, top, span);
        ctx.beginPath();
        if (dense) drawn += addColumnExtremes(ctx, table, label, first, last, geom.left, plotW, scale, style.shape, r, t2x);
        else {
          for (var adc = first; adc < last; adc++) {
            addMarker(ctx, style.shape, t2x(table.timeSec[adc]), yFor(scale, table.values[adc * width + label]), r);
            drawn++;
          }
        }
        paint(ctx, style);
      }
      ctx.restore();
    }
    if (geom.height >= 34) drawKey(ctx, table, geom);
    return drawn;
  }

  /* The label state at the ADC of `block` ({i, s, d}, as in the renderers'
     block lists), or null when that block has no ADC. */
  function tooltipLine(table, block) {
    if (!table || !table.count || !block) return null;
    var index = lowerBound(table.timeSec, block.s, table.count);
    if (index >= table.count || table.block[index] !== block.i || table.timeSec[index] > block.s + block.d) return null;
    var width = table.names.length, parts = [];
    for (var label = 0; label < width; label++) {
      if (styleFor(table, label).visible) parts.push(table.names[label] + '=' + table.values[index * width + label]);
    }
    return parts.length ? 'Labels: ' + parts.join('  ') : null;
  }

  /* ── Controls popup ────────────────────────────────────────────────── */

  function isCompactLayout() {
    return !!(window.matchMedia && window.matchMedia('(max-width: 768px), (pointer: coarse)').matches);
  }

  function element(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function drawPreview(canvas, style) {
    var dpr = window.devicePixelRatio || 1, size = 16, context = canvas.getContext('2d');
    canvas.width = size * dpr; canvas.height = size * dpr;
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    context.clearRect(0, 0, size, size);
    context.beginPath(); addMarker(context, style.shape, size / 2, size / 2, 5); paint(context, style);
  }

  function controlRow(index) {
    var name = popoverLabels.names[index], row = element('div', 'lblc-row');
    var toggle = element('input'); toggle.type = 'checkbox'; toggle.setAttribute('aria-label', 'Show ' + name);
    var preview = element('canvas'); preview.setAttribute('aria-hidden', 'true');
    var title = element('span', 'lblc-name', name);
    if (popoverLabels.kinds[index] === 'flag') title.appendChild(element('span', 'lblc-kind', 'flag'));
    var shape = element('select'); shape.setAttribute('aria-label', name + ' marker shape');
    for (var s = 0; s < SHAPES.length; s++) {
      var option = element('option', null, SHAPE_NAMES[SHAPES[s]]); option.value = SHAPES[s]; shape.appendChild(option);
    }
    var custom = element('input'); custom.type = 'color'; custom.title = 'Custom colour';
    custom.setAttribute('aria-label', name + ' custom marker colour');
    var swatches = element('div', 'lblc-swatches'), swatchButtons = [];
    PALETTE.forEach(function (color) {
      var swatch = element('button', 'lblc-swatch'); swatch.type = 'button';
      swatch.style.background = color; swatch.title = color;
      swatch.setAttribute('aria-label', 'Use ' + color + ' for ' + name);
      swatch.onclick = function () { update({ color: color }); };
      swatches.appendChild(swatch); swatchButtons.push(swatch);
    });

    function refresh() {
      var style = styleFor(popoverLabels, index);
      row.classList.toggle('off', !style.visible);
      toggle.checked = style.visible; shape.value = style.shape;
      if (custom.value.toLowerCase() !== style.color.toLowerCase()) custom.value = style.color;
      for (var i = 0; i < swatchButtons.length; i++)
        swatchButtons[i].setAttribute('aria-pressed', PALETTE[i].toLowerCase() === style.color.toLowerCase() ? 'true' : 'false');
      drawPreview(preview, style);
    }
    function update(patch) { setStyle(name, patch); refresh(); if (popoverChange) popoverChange(); }

    toggle.onchange = function () { update({ visible: toggle.checked }); };
    shape.onchange = function () { update({ shape: shape.value }); };
    // Updating in place, never re-rendering, keeps a native picker open while it drags.
    custom.oninput = function () { update({ color: custom.value }); };

    row.appendChild(toggle); row.appendChild(preview); row.appendChild(title);
    row.appendChild(shape); row.appendChild(custom); row.appendChild(swatches);
    refresh();
    return { row: row, refresh: refresh };
  }

  function renderControls() {
    popover.textContent = ''; popoverRows = [];
    var head = element('div', 'lblc-head');
    head.appendChild(element('span', null, 'Label markers'));
    var close = element('button', 'lblc-close', '✕'); close.type = 'button'; close.setAttribute('aria-label', 'Close');
    close.onclick = function () { closeControls(true); };
    head.appendChild(close);
    var list = element('div', 'lblc-list');
    for (var i = 0; i < popoverLabels.names.length; i++) {
      var entry = controlRow(i); popoverRows.push(entry); list.appendChild(entry.row);
    }
    var foot = element('div', 'lblc-foot');
    function action(text, apply) {
      var button = element('button', null, text); button.type = 'button';
      button.onclick = function () {
        apply();
        for (var r = 0; r < popoverRows.length; r++) popoverRows[r].refresh();
        if (popoverChange) popoverChange();
      };
      foot.appendChild(button);
    }
    action('Show all', function () { popoverLabels.names.forEach(function (name) { setStyle(name, { visible: true }); }); });
    action('Hide all', function () { popoverLabels.names.forEach(function (name) { setStyle(name, { visible: false }); }); });
    action('Reset', function () { resetStyles(popoverLabels.names); });
    popover.appendChild(head); popover.appendChild(list); popover.appendChild(foot);
  }

  function positionPopover() {
    if (!popover) return;
    var compact = isCompactLayout();
    popover.classList.toggle('sheet', compact);
    if (compact) { popover.style.left = ''; popover.style.top = ''; return; }
    var rect = popoverAnchor && popoverAnchor.isConnected ? popoverAnchor.getBoundingClientRect() : { left: 8, top: 8, bottom: 8 };
    var width = popover.offsetWidth, height = popover.offsetHeight, vw = window.innerWidth, vh = window.innerHeight;
    var top = rect.bottom + 4;
    if (top + height > vh - 8) top = Math.max(8, rect.top - height - 4);
    if (top + height > vh - 8) top = Math.max(8, vh - height - 8);
    popover.style.left = Math.max(8, Math.min(rect.left, vw - width - 8)) + 'px';
    popover.style.top = top + 'px';
  }

  function onKeyDown(event) {
    if (event.key !== 'Escape') return;
    event.preventDefault(); event.stopPropagation();
    closeControls(true);
  }

  function onPointerDown(event) {
    var target = event.target;
    if (popover.contains(target)) return;
    // The chip toggles on its own click; closing here first would reopen it.
    if (target && target.closest && target.closest('.lbl-gear')) return;
    closeControls(false);
  }

  function openControls(anchor, labels, onChange) {
    closeControls(false);
    if (!labels || !labels.names || !labels.names.length) return;
    popover = element('div', 'lblc'); popover.id = 'labelControls';
    popover.setAttribute('role', 'dialog'); popover.setAttribute('aria-label', 'Label markers');
    popoverAnchor = anchor; popoverLabels = labels; popoverChange = onChange;
    renderControls();
    document.body.appendChild(popover);
    if (anchor) anchor.setAttribute('aria-expanded', 'true');
    positionPopover();
    document.addEventListener('keydown', onKeyDown, true);
    document.addEventListener('pointerdown', onPointerDown, true);
    window.addEventListener('resize', positionPopover);
    var first = popover.querySelector('.lblc-row input');
    if (first) first.focus();
  }

  function closeControls(restoreFocus) {
    if (!popover) return;
    document.removeEventListener('keydown', onKeyDown, true);
    document.removeEventListener('pointerdown', onPointerDown, true);
    window.removeEventListener('resize', positionPopover);
    if (popover.parentNode) popover.parentNode.removeChild(popover);
    var anchor = popoverAnchor;
    popover = null; popoverAnchor = null; popoverLabels = null; popoverChange = null; popoverRows = [];
    if (anchor) {
      anchor.setAttribute('aria-expanded', 'false');
      if (restoreFocus && anchor.isConnected) anchor.focus();
    }
  }

  /* The ⚙ chip that follows the Label chip.  Legends are rebuilt wholesale,
     so a fresh chip takes over as the anchor of a popup that is still open. */
  function createGearChip(labels, onChange) {
    var chip = element('div', 'li lbl-gear', '⚙');
    chip.title = 'Label marker shapes, colours and visibility';
    chip.tabIndex = 0;
    chip.setAttribute('role', 'button');
    chip.setAttribute('aria-haspopup', 'dialog');
    chip.setAttribute('aria-expanded', popover ? 'true' : 'false');
    if (popover) { popoverAnchor = chip; popoverLabels = labels; popoverChange = onChange; }
    function toggle() { if (popover) closeControls(false); else openControls(chip, labels, onChange); }
    chip.onclick = toggle;
    chip.onkeydown = function (event) {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle(); }
    };
    return chip;
  }

  return {
    PALETTE: PALETTE,
    SHAPES: SHAPES,
    fromPayload: fromPayload,
    fromTable: fromTable,
    styleFor: styleFor,
    setStyle: setStyle,
    resetStyles: resetStyles,
    drawRow: drawRow,
    tooltipLine: tooltipLine,
    createGearChip: createGearChip,
    openControls: openControls,
    closeControls: closeControls,
    isOpen: function () { return !!popover; }
  };
})();


/* ══ wheel-zoom.js ══ */
/* ═══════════════════════════════════════════════════════════════════════
   Wheel zoom step, shared by the waveform, minimap and k-space wheel handlers
   of both lanes (web/index.html calls these as globals of this bundle).
   ═══════════════════════════════════════════════════════════════════════ */

/* Calibration, to tune by feel.  *_NOTCH is the zoom for one notch of a
   standard mouse wheel (1.2 = 20 % per notch); *_MAX_STEP caps any single
   event, and is the fixed step every event took before zoom followed deltaY. */
var WHEEL_ZOOM_NOTCH=1.2,WHEEL_ZOOM_MAX_STEP=1.3;          // waveform time, amplitude, minimap
var KSPACE_WHEEL_ZOOM_NOTCH=1.2,KSPACE_WHEEL_ZOOM_MAX_STEP=1.25;

/* Pixels per deltaY unit in each deltaMode.  Chrome and Edge report a notch as
   100 px, Firefox in line mode as 3 lines, so a line is a third of a notch.
   A page has no standard size; 800 px is past the clamp at the calibration
   above, so a page event takes the maximum step. */
var WHEEL_NOTCH_PX=100,WHEEL_LINE_PX=100/3,WHEEL_PAGE_PX=800;

/**
 * Zoom factor for one wheel event: above 1 zooms in (deltaY < 0), below 1
 * out, exactly 1 with no vertical delta.  Exponential in the delta, so a
 * trackpad's many small events multiply to the zoom of one event carrying
 * their summed delta, within the per-event clamp [1/maxStep, maxStep].
 */
function wheelZoomFactor(e,notch,maxStep){
  var px=+e.deltaY;
  if(!isFinite(px)||px===0)return 1;
  if(e.deltaMode===1)px*=WHEEL_LINE_PX;else if(e.deltaMode===2)px*=WHEEL_PAGE_PX;
  return Math.max(1/maxStep,Math.min(maxStep,Math.pow(notch,-px/WHEEL_NOTCH_PX)));
}


/* ══ channel-order.js ══ */
/* ═══════════════════════════════════════════════════════════════════════
   Channel row order
   ═══════════════════════════════════════════════════════════════════════

   The waveform rows can be reordered, as SeqEyes Qt's subplots can: drag a
   channel's name in the left gutter, or right-click it for Top / Up / Down /
   Bottom and Reset order. A drop on the middle of a row swaps with it; near
   its top or bottom edge it inserts above or below. Moves count only the
   rows on screen, so a hidden channel keeps its slot for when it returns.

   A channel index stays the channel's identity everywhere (chColors[ci],
   ampZoom[ci], the derived series); only the renderer's CH_ORDER, the
   display order, changes. Both renderers install this module with accessors
   to their own state, the last install winning, as they do markers.js. The
   order is kept by name under seqeyes.channelOrder, behind the settings
   consent switch.

   The core takes everything it reads as arguments, so it runs in node:vm
   for the unit tests; only install() touches the DOM. */

var SeqEyesChannelOrder = (function () {
  /* Movement in CSS pixels before a press on a name becomes a drag (Qt's
     Manhattan threshold), and the long-press that opens the menu by touch. */
  var DRAG_START_PX = 4;
  var LONG_PRESS_MS = 500;
  var TOUCH_SLOP_PX = 8;
  var MOVES = [['top', 'Top'], ['up', 'Up'], ['down', 'Down'], ['bottom', 'Bottom']];

  /* ── Core ──────────────────────────────────────────────────────────── */

  function sameOrder(a, b) {
    if (!a || !b || a.length !== b.length) return false;
    for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
    return true;
  }

  /**
   * Channel indices for a stored list of channel names. Unknown names and
   * repeats are dropped, and a channel the list lacks (one added in a later
   * version) goes back in at its default position, so an old order can never
   * lose a row.
   */
  function normalize(stored, names, defaults) {
    var out = [], seen = {}, i;
    for (i = 0; stored && i < stored.length; i++) {
      var ci = names.indexOf(stored[i]);
      if (ci >= 0 && defaults.indexOf(ci) >= 0 && !seen[ci]) { seen[ci] = true; out.push(ci); }
    }
    for (i = 0; i < defaults.length; i++) {
      if (seen[defaults[i]]) continue;
      seen[defaults[i]] = true;
      out.splice(Math.min(i, out.length), 0, defaults[i]);
    }
    return out;
  }

  /** Which moves would change what is on screen, for the menu. */
  function movesFor(visible, ci) {
    var vi = visible.indexOf(ci), up = vi > 0, down = vi >= 0 && vi < visible.length - 1;
    return { top: up, up: up, down: down, bottom: down };
  }

  /**
   * Qt's moveVisibleAxis. Top and Bottom go to the ends of the whole order;
   * Up and Down step over the neighbouring row on screen rather than the next
   * entry, which may be hidden. Null when nothing would change.
   */
  function move(order, visible, ci, where) {
    var vi = visible.indexOf(ci);
    if (vi < 0) return null;
    var next = order.filter(function (c) { return c !== ci; });
    if (where === 'top') next.unshift(ci);
    else if (where === 'bottom') next.push(ci);
    else if (where === 'up' && vi > 0) next.splice(next.indexOf(visible[vi - 1]), 0, ci);
    else if (where === 'down' && vi < visible.length - 1) next.splice(next.indexOf(visible[vi + 1]) + 1, 0, ci);
    else return null;
    return sameOrder(next, order) ? null : next;
  }

  /**
   * Where the shown row `source` lands with the pointer at `y`, given `count`
   * rows of height `rowH` from `top`: {mode: 'swap' | 'insert', index}, the
   * index counted in rows shown (an insert index of `count` means after the
   * last). Each row's top and bottom bands insert above and below it and its
   * middle swaps, the bands a quarter of the row clamped to 8–40 px as in Qt.
   * Null for a drop that would change nothing.
   */
  function dropTarget(count, source, y, top, rowH) {
    if (!(count > 0) || !(rowH > 0) || source < 0 || source >= count || !isFinite(y)) return null;
    var target;
    if (y < top) target = { mode: 'insert', index: 0 };
    else if (y >= top + count * rowH) target = { mode: 'insert', index: count };
    else {
      var i = Math.min(count - 1, Math.floor((y - top) / rowH));
      var within = y - top - i * rowH, edge = Math.max(8, Math.min(40, rowH / 4));
      if (within < edge) target = { mode: 'insert', index: i };
      else if (within > rowH - edge) target = { mode: 'insert', index: i + 1 };
      else target = { mode: 'swap', index: i };
    }
    if (target.mode === 'swap' ? target.index === source : (target.index === source || target.index === source + 1)) return null;
    return target;
  }

  /** The order after dropping channel `ci` on a dropTarget() result. */
  function applyDrop(order, visible, ci, target) {
    if (!target || visible.indexOf(ci) < 0) return null;
    var next = order.slice();
    if (target.mode === 'swap') {
      var other = visible[target.index], a = next.indexOf(ci), b = next.indexOf(other);
      if (other === undefined || a < 0 || b < 0) return null;
      next[a] = other; next[b] = ci;
    } else {
      next.splice(next.indexOf(ci), 1);
      if (target.index < visible.length) next.splice(next.indexOf(visible[target.index]), 0, ci);
      else next.splice(next.indexOf(visible[visible.length - 1]) + 1, 0, ci);
    }
    return sameOrder(next, order) ? null : next;
  }

  /**
   * Hover-readout lines, given as [channel, text], in row order. A line that
   * speaks for several rows (M1) passes their indices and sits with the
   * highest of them; a line for no row in the order goes last. Stable.
   */
  function sortRows(rows, order) {
    function rank(ci) {
      var list = Array.isArray(ci) ? ci : [ci], best = Infinity;
      for (var i = 0; i < list.length; i++) {
        var at = order.indexOf(list[i]);
        if (at >= 0 && at < best) best = at;
      }
      return best;
    }
    return rows
      .map(function (row, i) { return { rank: rank(row[0]), i: i, text: row[1] }; })
      .sort(function (a, b) { return (a.rank === b.rank ? 0 : a.rank - b.rank) || a.i - b.i; })
      .map(function (row) { return row.text; });
  }

  /* ── Persistence ───────────────────────────────────────────────────── */

  function prefs() {
    var p = typeof SeqEyesPrefs !== 'undefined' ? SeqEyesPrefs : null;
    return p && p.KEYS.channelOrder ? p : null;
  }

  /** The remembered order, validated against this version's channels. */
  function restore(names, defaults) {
    var p = prefs(), raw = p ? p.get(p.KEYS.channelOrder) : null, stored = null;
    try { stored = raw ? JSON.parse(raw) : null; } catch (e) { stored = null; }
    return normalize(Array.isArray(stored) ? stored : [], names, defaults);
  }

  /* The default order is kept as no key at all, so Reset leaves nothing
     behind and a future default still reaches anyone who never reordered. */
  function save(order, names, defaults) {
    var p = prefs();
    if (!p) return;
    if (sameOrder(order, defaults)) p.remove(p.KEYS.channelOrder);
    else p.set(p.KEYS.channelOrder, JSON.stringify(order.map(function (ci) { return names[ci]; })));
  }

  /* ── Interaction (DOM) ─────────────────────────────────────────────── */

  var ctx = null;
  var wired = false;
  /** {ci, vi, x0, y0, dragging, target} for a mouse press on a row's name. */
  var press = null;
  /** {x0, y0, timer, fired} for a finger that may become a long-press. */
  var touchPress = null;
  var menu = null;
  var feedback = null;

  function el(id) { return document.getElementById(id); }

  function canvasPoint(event) {
    var rect = el('mc').getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top, width: rect.width };
  }

  /** The shown row whose name is under `p` in the left gutter, or -1. */
  function gutterRow(p) {
    var M = ctx.margins(), rows = ctx.visChannels(), vi = Math.floor((p.y - M.t) / ctx.cH());
    return p.x >= 0 && p.x < M.l && p.y >= M.t && vi >= 0 && vi < rows.length ? vi : -1;
  }

  function apply(next) {
    if (!next || !ctx) return;
    ctx.setOrder(next);
    save(next, ctx.names, ctx.defaults);
  }

  /* Drag feedback is DOM laid over the canvas rather than paint on it, so it
     needs no hook in either renderer's draw. */
  function buildFeedback(cc) {
    function layer(id, className) {
      var node = document.createElement('div');
      node.id = id; node.className = className; node.hidden = true;
      node.setAttribute('aria-hidden', 'true');
      cc.appendChild(node);
      return node;
    }
    feedback = {
      source: layer('coSource', 'co-box'), target: layer('coTarget', 'co-box'),
      line: layer('coLine', 'co-line'), ghost: layer('coGhost', 'co-ghost')
    };
  }

  function placeRow(node, vi, inset, width) {
    var M = ctx.margins(), ch = ctx.cH();
    node.style.left = inset + 'px';
    node.style.width = Math.max(0, width - M.r - 2 * inset) + 'px';
    node.style.top = (M.t + vi * ch + inset) + 'px';
    node.style.height = Math.max(0, ch - 2 * inset) + 'px';
    node.hidden = false;
  }

  function hideFeedback() {
    if (!feedback) return;
    for (var key in feedback) feedback[key].hidden = true;
  }

  function updateDrag(p) {
    var M = ctx.margins(), rows = ctx.visChannels(), ch = ctx.cH(), f = feedback;
    var target = dropTarget(rows.length, press.vi, p.y, M.t, ch), name = ctx.names[press.ci], hint = name;
    press.target = target;
    f.target.hidden = true; f.line.hidden = true;
    if (target && target.mode === 'swap') {
      placeRow(f.target, target.index, 3, p.width);
      hint = 'Swap ' + name + ' ↔ ' + ctx.names[rows[target.index]];
    } else if (target) {
      var y = M.t + target.index * ch;
      if (target.index === 0) y += 2; else if (target.index === rows.length) y -= 2;
      f.line.style.left = '4px';
      f.line.style.width = Math.max(0, p.width - M.r - 8) + 'px';
      f.line.style.top = y + 'px';
      f.line.hidden = false;
      hint = 'Insert ' + name + ' here';
    }
    f.ghost.textContent = hint;
    f.ghost.hidden = false;
    f.ghost.style.left = Math.max(0, Math.min(p.x + 16, p.width - f.ghost.offsetWidth - 4)) + 'px';
    f.ghost.style.top = p.y + 'px';
  }

  function endDrag(commit) {
    if (!press) return;
    var ended = press;
    press = null;
    hideFeedback();
    var cc = el('cc'); if (cc) cc.classList.remove('co-drag');
    if (commit && ended.dragging) apply(applyDrop(ctx.getOrder(), ctx.visChannels(), ended.ci, ended.target));
  }

  /* Capture phase on #cc runs before both renderers' mousedown on #mc, so a
     press on a name never starts a pan. Presses elsewhere pass through. */
  function onMouseDown(event) {
    if (!ctx || event.button !== 0 || event.ctrlKey || event.target !== el('mc')) return;
    var vi = gutterRow(canvasPoint(event));
    if (vi < 0) return;
    event.stopPropagation(); event.preventDefault();
    closeMenu();
    press = { ci: ctx.visChannels()[vi], vi: vi, x0: event.clientX, y0: event.clientY, dragging: false, target: null };
  }

  function onWindowMove(event) {
    if (!press || !ctx) return;
    if (!press.dragging) {
      if (Math.abs(event.clientX - press.x0) + Math.abs(event.clientY - press.y0) < DRAG_START_PX) return;
      press.dragging = true;
      var cc = el('cc');
      cc.classList.add('co-drag'); cc.classList.remove('co-grab');
      placeRow(feedback.source, press.vi, 1, canvasPoint(event).width);
    }
    event.preventDefault();
    updateDrag(canvasPoint(event));
  }

  function onWindowUp(event) {
    if (!press) return;
    if (press.dragging && event && isFinite(event.clientY)) updateDrag(canvasPoint(event));
    endDrag(true);
  }

  function onHoverMove(event) {
    if (!ctx || press) return;
    // Not while a button is held: a pan or marker drag keeps its own cursor.
    var over = !event.buttons && event.target === el('mc') && gutterRow(canvasPoint(event)) >= 0;
    el('cc').classList.toggle('co-grab', over);
  }

  function onHoverLeave() {
    var cc = el('cc'); if (cc && !press) cc.classList.remove('co-grab');
  }

  /* ── Menu ──────────────────────────────────────────────────────────── */

  /* Built from the marker menu's classes so the two read as one control. */
  function menuItem(label, enabled, onSelect) {
    var item = document.createElement('button'), text = document.createElement('span');
    item.type = 'button'; item.className = 'mk-item'; item.setAttribute('role', 'menuitem');
    text.className = 'mk-item-label'; text.textContent = label;
    item.appendChild(text);
    item.disabled = !enabled;
    item.addEventListener('click', function () { closeMenu(); onSelect(); });
    return item;
  }

  function openMenu(clientX, clientY, ci) {
    closeMenu();
    var name = ctx.names[ci], can = movesFor(ctx.visChannels(), ci);
    menu = document.createElement('div');
    menu.className = 'lblc mk-menu co-menu'; menu.id = 'channelOrderMenu';
    menu.setAttribute('role', 'menu'); menu.setAttribute('aria-label', 'Move the ' + name + ' row');
    var title = document.createElement('div');
    title.className = 'co-menu-title'; title.textContent = 'Move ' + name;
    menu.appendChild(title);
    MOVES.forEach(function (m) {
      menu.appendChild(menuItem(m[1], can[m[0]], function () { apply(move(ctx.getOrder(), ctx.visChannels(), ci, m[0])); }));
    });
    var sep = document.createElement('div'); sep.className = 'mk-sep';
    menu.appendChild(sep);
    menu.appendChild(menuItem('Reset order', !sameOrder(ctx.getOrder(), ctx.defaults), function () { apply(ctx.defaults.slice()); }));
    document.body.appendChild(menu);
    positionMenu(clientX, clientY);
    el('cc').classList.add('co-menu-open');
    document.addEventListener('pointerdown', onOutsidePointer, true);
    window.addEventListener('resize', closeMenu);
    var first = menu.querySelector('.mk-item:not(:disabled)');
    if (first) first.focus();
  }

  function positionMenu(clientX, clientY) {
    var compact = !!(window.matchMedia && window.matchMedia('(max-width: 768px), (pointer: coarse)').matches);
    menu.classList.toggle('sheet', compact);
    if (compact) { menu.style.left = ''; menu.style.top = ''; return; }
    var width = menu.offsetWidth, height = menu.offsetHeight, vw = window.innerWidth, vh = window.innerHeight;
    menu.style.left = Math.max(8, Math.min(clientX + 2, vw - width - 8)) + 'px';
    menu.style.top = Math.max(8, clientY + 2 + height > vh - 8 ? clientY - height - 2 : clientY + 2) + 'px';
  }

  function closeMenu() {
    if (!menu) return;
    document.removeEventListener('pointerdown', onOutsidePointer, true);
    window.removeEventListener('resize', closeMenu);
    if (menu.parentNode) menu.parentNode.removeChild(menu);
    menu = null;
    var cc = el('cc'); if (cc) cc.classList.remove('co-menu-open');
  }

  function onOutsidePointer(event) {
    if (menu && !menu.contains(event.target)) closeMenu();
  }

  function onContextMenu(event) {
    if (!ctx || event.target !== el('mc')) return;
    var vi = gutterRow(canvasPoint(event));
    if (vi < 0) return;
    event.preventDefault();
    openMenu(event.clientX, event.clientY, ctx.visChannels()[vi]);
  }

  function onKeyDown(event) {
    if (event.key === 'Escape' && (menu || press)) {
      event.preventDefault(); event.stopPropagation();
      if (menu) closeMenu(); else endDrag(false);
      return;
    }
    if (menu && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      event.preventDefault();
      var items = Array.prototype.slice.call(menu.querySelectorAll('.mk-item:not(:disabled)'));
      var at = items.indexOf(document.activeElement), step = event.key === 'ArrowDown' ? 1 : -1;
      var next = items[(at + step + items.length) % items.length];
      if (next) next.focus();
    }
  }

  /* ── Touch ──────────────────────────────────────────────────────────

     A finger held still on a name opens the menu, as a long-press in the plot
     opens the marker menu; its later moves and lift are swallowed so the view
     does not pan. A finger that moves first is the renderer's pan, as before.
     Touch has no drag reorder. */

  function endTouch() {
    if (touchPress && touchPress.timer) clearTimeout(touchPress.timer);
    touchPress = null;
  }

  function onTouchStart(event) {
    endTouch();
    if (!ctx || event.target !== el('mc') || event.touches.length !== 1) return;
    var finger = event.touches[0], vi = gutterRow(canvasPoint(finger));
    if (vi < 0) return;
    var x0 = finger.clientX, y0 = finger.clientY, ci = ctx.visChannels()[vi];
    touchPress = { x0: x0, y0: y0, fired: false, timer: setTimeout(function () {
      if (!touchPress) return;
      touchPress.fired = true; touchPress.timer = 0;
      var cc = el('cc'); if (cc) cc.classList.remove('pan');
      openMenu(x0, y0, ci);
    }, LONG_PRESS_MS) };
  }

  function onTouchMove(event) {
    if (!touchPress) return;
    if (touchPress.fired) { event.stopPropagation(); event.preventDefault(); return; }
    var finger = event.touches[0];
    if (event.touches.length !== 1 || Math.abs(finger.clientX - touchPress.x0) > TOUCH_SLOP_PX || Math.abs(finger.clientY - touchPress.y0) > TOUCH_SLOP_PX) endTouch();
  }

  function onTouchEnd(event) {
    if (!touchPress) return;
    if (touchPress.fired) {
      event.stopPropagation(); event.preventDefault();
      var cc = el('cc'); if (cc) cc.classList.remove('pan');
    }
    endTouch();
  }

  function names(list) { return list.map(function (ci) { return ctx.names[ci]; }); }

  function wire() {
    var cc = el('cc');
    if (!cc || !el('mc')) return;
    wired = true;
    buildFeedback(cc);
    cc.addEventListener('mousedown', onMouseDown, true);
    cc.addEventListener('contextmenu', onContextMenu);
    cc.addEventListener('mousemove', onHoverMove);
    cc.addEventListener('mouseleave', onHoverLeave);
    window.addEventListener('mousemove', onWindowMove);
    window.addEventListener('mouseup', onWindowUp);
    window.addEventListener('blur', function () { endDrag(false); });
    document.addEventListener('keydown', onKeyDown, true);
    cc.addEventListener('touchstart', onTouchStart, { capture: true, passive: false });
    cc.addEventListener('touchmove', onTouchMove, { capture: true, passive: false });
    cc.addEventListener('touchend', onTouchEnd, { capture: true, passive: false });
    cc.addEventListener('touchcancel', onTouchEnd, { capture: true, passive: false });
    var dev = window.SeqEyesDev = window.SeqEyesDev || {};
    dev.channelOrder = function () { return ctx ? names(ctx.getOrder()) : []; };
    dev.channelOrderState = function () {
      var target = press && press.target;
      return {
        visible: ctx ? names(ctx.visChannels()) : [],
        dragging: !!(press && press.dragging),
        menuOpen: !!menu,
        target: target ? { mode: target.mode, index: target.index } : null
      };
    };
  }

  /**
   * Hand the module a renderer's state. ctx: names (CH), defaults (the
   * default order), margins(), visChannels(), cH(), getOrder(), and
   * setOrder(order), which adopts the order and redraws. A later install
   * replaces an earlier one; the DOM is wired once.
   */
  function install(context) {
    ctx = context;
    if (!wired && typeof document !== 'undefined') wire();
  }

  return {
    install: install,
    restore: restore,
    sortRows: sortRows,
    // Pure core, exported for the unit tests.
    core: {
      normalize: normalize,
      movesFor: movesFor,
      move: move,
      dropTarget: dropTarget,
      applyDrop: applyDrop,
      sortRows: sortRows,
      sameOrder: sameOrder,
      save: save
    }
  };
})();


/* ══ minimap.js ══ */
/* The overview has its own canvas, spanning the whole sequence. Both hosts
   pass the same packed events and the main plot's visible time interval. */
var SeqEyesMinimap = (function(){
  'use strict';

  function buildBands(canvas,blocks,total,dpr,style){
    var width=canvas.width,height=canvas.height,scale=width/total;
    var cache=document.createElement('canvas');
    cache.width=width;cache.height=height;
    var ctx=cache.getContext('2d');
    ctx.fillStyle=style.getPropertyValue('--trbg').trim();
    ctx.fillRect(0,0,width,height);

    // Count in backing pixels. Even a subpixel event can be the only RF
    // pulse in a long interval, so never stride through the block list.
    var rf=new Uint8Array(width),gx=new Uint8Array(width),gy=new Uint8Array(width);
    var gz=new Uint8Array(width),adc=new Uint8Array(width);
    function mark(row,start,end){
      if(!(end>start))return;
      var left=Math.max(0,Math.floor(start*scale));
      var right=Math.min(width,Math.ceil(end*scale));
      for(var x=left;x<right;x++)if(row[x]<3)row[x]++;
    }
    function gradient(row,g){
      if(!g||g.ty==='none'||!g.t.length)return;
      // Delayed trapezoids include a drawing anchor at the block start.
      var first=g.ty==='trap'&&g.t.length===5?1:0;
      mark(row,g.t[first],g.t[g.t.length-1]);
    }
    for(var i=0;i<blocks.length;i++){
      var b=blocks[i];
      if(b.rf)mark(rf,b.rf.s,b.rf.s+b.rf.d);
      gradient(gx,b.gx);gradient(gy,b.gy);gradient(gz,b.gz);
      if(b.adc){
        var start=b.adc.s+b.adc.d;
        mark(adc,start,start+b.adc.n*b.adc.dw);
      }
    }

    // Paint runs with identical density once. Snap both edges to the same
    // integer row at fractional OS scaling (e.g. 125% on Windows).
    function band(row,colour,top,bottom,weight,limit){
      ctx.fillStyle=style.getPropertyValue(colour).trim();
      var y=Math.round(top*dpr),h=Math.round(bottom*dpr)-y;
      for(var x=0,next;x<width;x=next){
        next=x+1;
        while(next<width&&row[next]===row[x])next++;
        if(!row[x])continue;
        ctx.globalAlpha=Math.min(limit,row[x]*weight)/255;
        ctx.fillRect(x,y,next-x,h);
      }
    }
    band(rf,'--rf',0,5,55,140);
    band(gx,'--gx',5,7,60,150);
    band(gy,'--gy',7,9,60,150);
    band(gz,'--gz',9,11,60,150);
    band(adc,'--adc',11,height/dpr,50,130);
    return {canvas:cache,dpr:dpr};
  }

  function durationText(seconds){
    if(seconds>=1)return seconds.toFixed(2)+'s';
    if(seconds>=0.001)return (seconds*1e3).toFixed(1)+'ms';
    return (seconds*1e6).toFixed(0)+'µs';
  }

  function draw(ctx,cache,blocks,total,timing,offset,span){
    var canvas=ctx.canvas,dpr=window.devicePixelRatio||1;
    var w=canvas.width/dpr,h=canvas.height/dpr;
    ctx.globalAlpha=1;
    ctx.clearRect(0,0,w,h);
    if(!(total>0)||!blocks.length||!w||!h)return null;
    var style=getComputedStyle(document.body);
    if(!cache||cache.canvas.width!==canvas.width||cache.canvas.height!==canvas.height||cache.dpr!==dpr){
      cache=buildBands(canvas,blocks,total,dpr,style);
    }
    ctx.drawImage(cache.canvas,0,0,w,h);
    var scale=w/total,fg=style.getPropertyValue('--fg').trim();
    var tr=timing&&timing.trTimeSec,count=timing&&timing.trCount;
    // A nominal TR can describe only part of a multi-rate sequence. Avoid
    // extrapolating a partial grid or piling many ticks onto the same pixel.
    var regular=tr>0&&count>1&&Math.abs(total-count*tr)<tr;
    if(regular&&tr*scale>=4){
      ctx.strokeStyle=fg;ctx.globalAlpha=0.10;ctx.lineWidth=0.4;ctx.beginPath();
      for(var i=1;i<count;i++){
        var x=i*tr*scale;
        ctx.moveTo(x,0);ctx.lineTo(x,h);
      }
      ctx.stroke();
    }

    var info='';
    if(tr>0)info+='TR='+durationText(tr)+(timing.hasExplicitTR?'':'~')+'  ';
    if(timing&&timing.teTimeSec>0)info+='TE='+durationText(timing.teTimeSec)+'  ';
    if(regular)info+=count+' TRs';
    if(info){
      ctx.globalAlpha=0.9;ctx.font='9px monospace';ctx.textAlign='left';
      ctx.fillStyle=fg;ctx.fillText(info,4,h-4);
    }

    var left=Math.max(0,offset*scale),right=Math.min(w,(offset+span)*scale);
    var size=right-left;
    if(size<2){
      // At high zoom the real span is narrower than a pixel. Keep its
      // marker centered on the same time, including at either endpoint.
      var center=(left+right)/2;
      ctx.globalAlpha=1;ctx.fillStyle=fg;
      ctx.fillRect(Math.max(0,Math.min(w-2,center-1)),0,2,h);
    }else{
      ctx.fillStyle=fg;ctx.globalAlpha=0.18;ctx.fillRect(left,0,size,h);
      ctx.globalAlpha=0.65;ctx.fillStyle=style.getPropertyValue('--adc').trim();
      if(left>0.5)ctx.fillRect(left,0,1,h);
      if(right<w-0.5)ctx.fillRect(right-1,0,1,h);
    }
    ctx.globalAlpha=1;
    return cache;
  }

  function offsetAt(canvas,clientX,total,span){
    var r=canvas.getBoundingClientRect();
    var fraction=Math.max(0,Math.min(1,(clientX-r.left)/Math.max(1,r.width)));
    return total*fraction-span/2;
  }

  return {draw:draw,offsetAt:offsetAt};
})();


/* ══ state.js ══ */
/* ═══════════════════════════════════════════════════════════════════════
   Application state & configuration
   ═══════════════════════════════════════════════════════════════════════ */
var cc=document.getElementById('cc'),mc=document.getElementById('mc'),ctx=mc.getContext('2d'),
 moc=document.getElementById('moc'),moctx=moc.getContext('2d'),
 tt=document.getElementById('tt'),curEl=document.getElementById('cur'),legend=document.getElementById('legend'),
 tuSel=document.getElementById('tu'),guSel=document.getElementById('gu');
var exportBtn=document.getElementById('exportKspaceBtn');
var pnsBtn=document.getElementById('pnsBtn');
var BL=[],waveformOverview=null,TD=0,GR=1e-5,RR=1e-6,AR=1e-7,BR=1e-5; // blocks, duration, rasters [s]
var M={t:8,r:30,b:22,l:92};                // margins
var CH=['RF','\u03c6','Gx','Gy','Gz','ADC','Trig','PNS','M1x','M1y','M1z','Label'];
var chColors=['var(--rf)','var(--rf)','var(--gx)','var(--gy)','var(--gz)','var(--adc)','var(--tr)','var(--fg)','var(--gx)','var(--gy)','var(--gz)','var(--fg)'];
var chVis=[true,true,true,true,true,true,true,false,false,false,false,false];                   // visibility toggles
var gMax=[1,6.28318,1,1,1,0,0,1,0.001,0.001,0.001,0];          // global max per channel
// Row and legend order.  Label is channel 11 so every existing index keeps its
// meaning, but it is shown directly after Trig.  The user can reorder the rows
// (channel-order.js); indices keep naming channels, only CH_ORDER changes.
var CH_DEFAULT_ORDER=[0,1,2,3,4,5,6,11,7,8,9,10];
var CH_ORDER=SeqEyesChannelOrder.restore(CH,CH_DEFAULT_ORDER);
var ox=0,sc=1;                             // view offset [s] & scale [px/s]
var dr=false,dsx=0,dso=0;                  // drag state
var cursorT=0,cursorActive=false;            // mouse time position
/* Validating a remembered unit against the dropdown it came from, rather than
   against a second hard-coded list, keeps a stale or hand-edited key from
   putting the viewer in a state its own toolbar cannot express. */
function selectOptionValues(sel){var out=[],i;if(!sel)return out;for(i=0;i<sel.options.length;i++)out.push(sel.options[i].value);return out;}
var timeUnit=SeqEyesPrefs.getEnum(SeqEyesPrefs.KEYS.timeUnit,selectOptionValues(tuSel),'ms'),
    gradUnit=SeqEyesPrefs.getEnum(SeqEyesPrefs.KEYS.gradUnit,selectOptionValues(guSel),'mT/m');
var showBB=SeqEyesPrefs.getBool(SeqEyesPrefs.KEYS.showBlocks,false);  // show block boundaries
var GAMMA=42576;                            // Hz/m per mT/m for 1H

var ampZoom=[1,1,1,1,1,1,1];
ampZoom[7]=1;ampZoom[8]=1;ampZoom[9]=1;ampZoom[10]=1;ampZoom[11]=1;
/* K‑space data — pre‑computed on the extension side */
var kTraj=null,kAdc=null,kTime=null,kAdcTime=null;
var m1Data=null,m1WindowData=null,m1WindowPending=null,m1WindowRequestId=0,pnsData=null,pnsWindowData=null,pnsWindowPending=null,pnsWindowRequestId=0,pnsBusy=false,m1Busy=false,m1RequestedChannel=8,m1ReferenceMode=readM1ReferenceMode(),m1RestoreChannels=null;
/* MDH labels: the names arrive with the sequence, the per-ADC values only when
   the Label row is first switched on (see requestLabels). */
var labelInfo={names:[],kinds:[]},labelTable=null,labelBusy=false,labelGeneration=null,labelMarkerCount=0;
var viewerNotices={},viewerNoticesCollapsed=readViewerNoticesCollapsed();
var kspaceSafetyWarning=null,kspaceSafetyBusy=false,kspaceSafetyPopupTimer=0;
var derivedRenderPointCount=0,derivedEnvelopeCurveCount=0,derivedRawCurveCount=0,waveformOverviewActive=false,rfRenderPointCount=0,rfRawCurveCount=0,rfReducedCurveCount=0,rfOverviewBucketCount=0,gradViewPointCount=0,lastDrawDurationMs=0,viewerDrawCount=0,viewerCursorDrawCount=0;
var viewerDrawFrame=0,viewerDrawMinimap=false;
function isMobileSafetyLayout(){return !!(window.matchMedia&&window.matchMedia('(max-width: 768px), (pointer: coarse)').matches);}
function viewerNoticeMessages(value){
  var values=Array.isArray(value)?value:[value],messages=[];
  for(var i=0;i<values.length;i++)if(values[i])messages.push(String(values[i]));
  return messages;
}
function readViewerNoticesCollapsed(){var saved=SeqEyesPrefs.get(SeqEyesPrefs.KEYS.noticesCollapsed);return saved===null?isMobileSafetyLayout():saved==='1';}
function setViewerNoticesCollapsed(collapsed){
  viewerNoticesCollapsed=!!collapsed;
  SeqEyesPrefs.setBool(SeqEyesPrefs.KEYS.noticesCollapsed,viewerNoticesCollapsed);
  renderViewerNotices();
}
function renderViewerNotices(){
  var el=document.getElementById('viewerNotice'),list=document.getElementById('viewerNoticeList'),summary=document.getElementById('viewerNoticeSummary'),toggle=document.getElementById('viewerNoticeToggle');if(!el||!list)return;list.textContent='';
  var keys=Object.keys(viewerNotices),visible=0;
  for(var i=0;i<keys.length;i++){
    if(keys[i]==='kspace'&&kspaceSafetyWarning&&isMobileSafetyLayout())continue;
    var messages=viewerNoticeMessages(viewerNotices[keys[i]]);
    for(var j=0;j<messages.length;j++){
      var row=document.createElement('div');row.className='viewer-notice-item';
      var span=document.createElement('span');span.textContent=messages[j];row.appendChild(span);
      if(keys[i]==='kspace'&&j===messages.length-1&&kspaceSafetyWarning&&!isMobileSafetyLayout()){
        var action=document.createElement('button');action.type='button';action.className='notice-action';action.textContent=kspaceSafetyBusy?'Calculating…':'Calculate anyway…';action.disabled=kspaceSafetyBusy;
        action.onclick=showKspaceSafetyDialog;row.appendChild(action);
      }
      list.appendChild(row);visible++;
    }
  }
  if(summary)summary.textContent='Warnings ('+visible+')';
  if(toggle){toggle.textContent=viewerNoticesCollapsed?'Expand':'Collapse';toggle.setAttribute('aria-expanded',viewerNoticesCollapsed?'false':'true');}
  list.hidden=viewerNoticesCollapsed;
  el.classList.toggle('collapsed',viewerNoticesCollapsed);
  el.style.display=visible?'block':'none';
}
var viewerNoticeToggle=document.getElementById('viewerNoticeToggle');
if(viewerNoticeToggle)viewerNoticeToggle.onclick=function(){setViewerNoticesCollapsed(!viewerNoticesCollapsed);};
function setViewerNotice(key,message){
  var messages=viewerNoticeMessages(message);
  if(!messages.length&&!Object.prototype.hasOwnProperty.call(viewerNotices,key))return;
  if(messages.length)viewerNotices[key]=messages;else delete viewerNotices[key];
  renderViewerNotices();
}
function setKspaceSafetyWarning(message){
  clearTimeout(kspaceSafetyPopupTimer);kspaceSafetyWarning=message||null;kspaceSafetyBusy=false;
  setViewerNotice('kspace',message?(message+' Calculating anyway may freeze or crash SeqEyes or its host, exhaust system memory, and cause unsaved work to be lost.'):null);
  if(kspaceSafetyWarning&&isMobileSafetyLayout())kspaceSafetyPopupTimer=setTimeout(showKspaceSafetyDialog,650);
  if(!kspaceSafetyWarning)hideKspaceSafetyDialog();
}
function showKspaceSafetyDialog(){
  if(!kspaceSafetyWarning)return false;
  var overlay=document.getElementById('kspaceSafetyOverlay'),text=document.getElementById('kspaceSafetyText'),proceed=document.getElementById('kspaceSafetyProceed');
  if(!overlay||!text||!proceed)return false;
  text.textContent=kspaceSafetyWarning+'\n\nCalculating anyway may freeze or crash SeqEyes or its host, exhaust system memory, and cause unsaved work to be lost. Continue only if you accept this risk.';
  proceed.disabled=kspaceSafetyBusy;proceed.textContent=kspaceSafetyBusy?'Calculating…':'Calculate anyway (dangerous)';
  overlay.style.display='flex';overlay.setAttribute('aria-hidden','false');
  var acknowledge=document.getElementById('kspaceSafetyAcknowledge');if(acknowledge)acknowledge.focus();return true;
}
function hideKspaceSafetyDialog(){
  var overlay=document.getElementById('kspaceSafetyOverlay');if(!overlay)return;overlay.style.display='none';overlay.setAttribute('aria-hidden','true');
}
function requestDangerousKspaceCalculation(){
  if(!kspaceSafetyWarning||kspaceSafetyBusy)return;kspaceSafetyBusy=true;hideKspaceSafetyDialog();renderViewerNotices();
  if(vscApi)vscApi.postMessage({command:'calculateKspaceUnsafe'});
}
function requestKspaceCalculation(){
  if(kspaceSafetyWarning||kspaceSafetyBusy||(kAdc&&kAdc[0]&&kAdc[0].length))return;
  kspaceSafetyBusy=true;renderViewerNotices();
  if(vscApi)vscApi.postMessage({command:'calculateKspace'});
}
function finishDangerousKspaceCalculation(error){
  kspaceSafetyBusy=false;
  if(!error){setViewerNotice('kspaceOverrideFailure',null);setKspaceSafetyWarning(null);return;}
  setViewerNotice('kspaceOverrideFailure','The requested K-space calculation failed: '+error);
  renderViewerNotices();
}
document.getElementById('kspaceSafetyAcknowledge').onclick=hideKspaceSafetyDialog;
document.getElementById('kspaceSafetyProceed').onclick=requestDangerousKspaceCalculation;
window.addEventListener('resize',renderViewerNotices);

function scheduleViewerDraw(includeMinimap){
  viewerDrawMinimap=viewerDrawMinimap||includeMinimap;
  if(viewerDrawFrame)return;
  viewerDrawFrame=requestAnimationFrame(function(){
    viewerDrawFrame=0;draw();
    if(typeof drawKs==='function')drawKs();
    if(viewerDrawMinimap)drawMinimap();
    viewerDrawMinimap=false;
  });
}

/* Timing metadata (TR/TE info for minimap tooltip) */
var seqTiming=null;  // {trTimeSec,trCount,hasExplicitTR,teTimeSec,hasExplicitTE,rfUseGuessed,derivedDetailMaxViewSec}

/* Block positions for minimap: [{i,s,d}, ...] */
var blockPos=[];

/* VS Code API — acquired once, used for postMessage to extension host */
var vscApi=(typeof acquireVsCodeApi!=='undefined')?acquireVsCodeApi():null;

/* Viewport waveform detail crosses the extension boundary; the standalone web
   app installs its own in-heap implementation instead. */
waveformDetailNotice=function(message){setViewerNotice('waveformDetail',message);};
if(vscApi)requestWaveformDetailWindow=function(request){
  vscApi.postMessage({
    command:'requestWaveformDetail',
    requestId:request.requestId,
    sequenceGeneration:request.generation,
    startSec:request.startSec,endSec:request.endSec,
    columns:request.columns
  });
};

function normalizeM1ReferenceMode(mode){return mode==='observationTime'?'observationTime':'rfCenter';}
function readM1ReferenceMode(){
  try{localStorage.removeItem('seqeyes.m1ReferenceMode');}catch(_){}
  return 'rfCenter';
}
function setM1ReferenceMode(mode){
  var next=normalizeM1ReferenceMode(mode);
  if(next===m1ReferenceMode)return m1ReferenceMode;
  var restore=[!!chVis[8],!!chVis[9],!!chVis[10]];
  var shouldRecalc=!!m1Data&&(chVis[8]||chVis[9]||chVis[10]);
  m1ReferenceMode=next;
  m1Data=null;m1WindowData=null;m1WindowPending=null;chVis[8]=false;chVis[9]=false;chVis[10]=false;
  computeGlobalMax();buildLegend();draw();
  if(shouldRecalc){
    m1RestoreChannels=restore;
    requestM1(restore[0]?8:(restore[1]?9:(restore[2]?10:(m1RequestedChannel||8))));
  }
  return m1ReferenceMode;
}
window.SeqEyesDev=window.SeqEyesDev||{};
window.SeqEyesDev.getM1ReferenceMode=function(){return m1ReferenceMode;};
window.SeqEyesDev.setM1ReferenceMode=setM1ReferenceMode;

/* ── Shared touch utilities (used by kspace.js & interaction.js) ──────── */
function isTouchDevice(){return('ontouchstart' in window)||(navigator.maxTouchPoints>0);}
function getTouchPos(touch,el){var r=el.getBoundingClientRect();return {x:touch.clientX-r.left, y:touch.clientY-r.top};}
function getTouchMid(touches){return {x:(touches[0].clientX+touches[1].clientX)/2, y:(touches[0].clientY+touches[1].clientY)/2};}
function getTouchDist(touches){var dx=touches[0].clientX-touches[1].clientX, dy=touches[0].clientY-touches[1].clientY;return Math.sqrt(dx*dx+dy*dy);}

/* ── Responsive layout ────────────────────────────────────────────────── */
var layoutMode='horizontal';  // 'horizontal' (kspace right) or 'vertical' (kspace bottom)
function detectLayoutMode(){
  var was=layoutMode;
  layoutMode=(window.innerHeight>window.innerWidth)?'vertical':'horizontal';
  return layoutMode!==was;
}
function applyLayoutMode(){
  document.body.classList.remove('layout-vertical','layout-horizontal');
  document.body.classList.add('layout-'+layoutMode);
  
  var main=document.getElementById('main');
  var left=document.getElementById('left');
  var right=document.getElementById('right');
  var handle=document.getElementById('khandle');
  var rc=document.getElementById('rc');
  
  if(layoutMode==='vertical'){
    // Direct inline !important styles — beats everything in CSS cascade
    main.style.setProperty('flex-direction','column','important');
    left.style.setProperty('flex','1 1 0%','important');
    left.style.setProperty('min-height','0','important');
    left.style.setProperty('min-width','0','important');
    right.style.setProperty('width','100%','important');
    right.style.setProperty('height','0','important');
    right.style.setProperty('border-left','none','important');
    right.style.setProperty('border-top','1px solid var(--gr)','important');
    right.style.setProperty('transition','height .25s','important');
    right.style.setProperty('flex-shrink','0','important');
    right.style.setProperty('overflow','hidden','important');
    right.style.setProperty('position','relative','important');
    handle.style.setProperty('cursor','row-resize','important');
    handle.style.setProperty('left','0','important');
    handle.style.setProperty('right','0','important');
    handle.style.setProperty('top','0','important');
    handle.style.setProperty('width','100%','important');
    handle.style.setProperty('height','5px','important');
    handle.style.setProperty('bottom','auto','important');
    if(rc){rc.style.setProperty('flex-direction','row','important');}
    // If the analysis panel is open, apply open height inline
    if(panelOpen){
      right.style.setProperty('height',panelStoredHeight()+'px','important');
    }
  }else{
    // Remove all inline !important overrides — base CSS takes over
    main.style.cssText='';
    left.style.cssText='';
    right.style.cssText='';
    handle.style.cssText='';
    if(rc)rc.style.cssText='';
    // If the analysis panel is open, restore width
    if(panelOpen){
      right.style.width=panelStoredWidth()+'px';
    }
  }
}
function panelStoredWidth(){return SeqEyesPrefs.getNum(SeqEyesPrefs.KEYS.panelWidth,500);}
function panelMaxHeight(){var main=document.getElementById('main'),available=main?main.getBoundingClientRect().height:window.innerHeight;return Math.max(100,available-120);}
function panelStoredHeight(){var available=document.getElementById('main'),height=available?available.getBoundingClientRect().height:window.innerHeight,max=panelMaxHeight(),min=Math.min(180,max);var raw=SeqEyesPrefs.getNum(SeqEyesPrefs.KEYS.panelHeight,isMobileSafetyLayout()?height*.58:300);return Math.max(min,Math.min(raw,max));}
function refreshLayout(){
  var changed=detectLayoutMode();
  if(changed){
    applyLayoutMode();
    rs();
    if(typeof drawKs==='function')drawKs();
    if(typeof drawMinimap==='function')drawMinimap();
    // The split direction is inverted relative to the dock (R5), and the
    // ratio is persisted per orientation, so the panel re-reads both here.
    if(typeof SeqEyesPanel!=='undefined')SeqEyesPanel.onLayoutChanged();
  }
  else if(layoutMode==='vertical'&&panelOpen){
    document.getElementById('right').style.setProperty('height',panelStoredHeight()+'px','important');
  }
}
applyLayoutMode();
// Use ResizeObserver on #main for reliable layout detection
var _mainEl=document.getElementById('main');
if(_mainEl&&typeof ResizeObserver!=='undefined'){
  new ResizeObserver(function(){refreshLayout();}).observe(_mainEl);
}
// Fallback listeners
window.addEventListener('resize',function(){refreshLayout();});
if(typeof window.matchMedia==='function'){
  window.matchMedia('(orientation: portrait)').addEventListener('change',function(){refreshLayout();});
}

/* ── Unit conversion helpers ──────────────────────────────────────────── */
function gradConv(v){if(gradUnit==='mT/m')return v/GAMMA;if(gradUnit==='G/cm')return v/(GAMMA*10);return v;}
function gradUnitStr(){return gradUnit;}
function timeConv(t){if(timeUnit==='ms')return t*1e3;if(timeUnit==='us')return t*1e6;return t;}
function timeUnitStr(){return timeUnit;}

/* ── Build legend ─────────────────────────────────────────────────────── */
function buildLegend(){
  legend.innerHTML='';
  CH_ORDER.forEach(function(i){
    var c=chColors[i];
    var d=document.createElement('div');d.className='li'+(chVis[i]?'':' off');d.title='Toggle '+CH[i];
    d.innerHTML='<div class="ld" style="background:'+c+'"></div>'+CH[i];
    if(i>=8&&i<=10&&!m1Data)d.title='Calculate and show '+CH[i];
    else if(i===7&&!pnsData)d.title='Select a PNS ASC file before showing PNS';
    else if(i===11)d.title=!labelInfo.names.length?'This sequence sets no labels':(labelBusy?'Evaluating labels…':'Toggle the MDH label row');
    d.onclick=function(){
      if(i>=8&&i<=10&&!m1Data){requestM1(i);return;}
      if(i===7&&!pnsData)return;
      if(i===11){requestLabels();return;}
      chVis[i]=!chVis[i];
      buildLegend();computeGlobalMax();draw();
    };
    legend.appendChild(d);
    if(i===11&&labelInfo.names.length)legend.appendChild(SeqEyesLabels.createGearChip(labelInfo,draw));
  });
}
buildLegend();
tuSel.value=timeUnit;guSel.value=gradUnit;
tuSel.onchange=function(){timeUnit=tuSel.value;SeqEyesPrefs.set(SeqEyesPrefs.KEYS.timeUnit,timeUnit);draw();};
guSel.onchange=function(){gradUnit=guSel.value;SeqEyesPrefs.set(SeqEyesPrefs.KEYS.gradUnit,gradUnit);draw();};
/**
 * Fill a hover readout, one row per line, hanging each wrapped row under the
 * content rather than the margin.
 *
 * A row like "Labels: SLC=30  SEG=5  ..." that does not fit continues under the
 * "SLC=30", not under the "Labels:", so a continuation cannot be mistaken for a
 * new field. The indent is that line's own label width — four columns for
 * "RF: ", eight for "Labels: " — which `ch` gives exactly, the readout being
 * monospace.
 *
 * It takes the element rather than reaching for one, because the standalone
 * viewer calls this with its own `tt` from inside its own scope.
 */
function renderTooltipLines(target,lines){
  target.textContent='';
  for(var i=0;i<lines.length;i++){
    var row=document.createElement('div');
    row.textContent=lines[i];
    var marker=lines[i].indexOf(': ');
    if(marker>0){
      var indent=(marker+2)+'ch';
      row.style.paddingLeft=indent;
      row.style.textIndent='-'+indent;
    }
    target.appendChild(row);
  }
}
function setExportButtonEnabled(enabled){if(exportBtn)exportBtn.disabled=!enabled;}
/* Throws rather than drawing an empty panel when a trajectory arrives without
   its ADC samples.  A reply that lost its arrays in transit used to clear the
   safety notice and leave a blank k-space view, which reads as "this sequence
   has no k-space" instead of "the trajectory never got here". */
function applySerializedKspace(payload){
  kTraj=null;kAdc=null;kTime=null;kAdcTime=null;
  if(!payload)return;
  kTraj=[payload.kx,payload.ky,payload.kz];kTime=payload.tk;
  if(typeof payload.nAdc!=='number')
    throw new Error('the trajectory arrived without its ADC sample count');
  var n=payload.nAdc;
  if(n<=0)return;
  var ax=asTypedView(payload.adcX,Float32Array),ay=asTypedView(payload.adcY,Float32Array),
      az=asTypedView(payload.adcZ,Float32Array),at=asTypedView(payload.adcTime,Float32Array);
  if(!ax||!ay||!az||!at)
    throw new Error('the K‑space ADC samples did not arrive as binary data');
  if(ax.length<n||ay.length<n||az.length<n||at.length<n)
    throw new Error('the K‑space ADC samples arrived truncated ('+
      Math.min(ax.length,ay.length,az.length,at.length)+' of '+n+' samples)');
  kAdc=[ax.subarray(0,n),ay.subarray(0,n),az.subarray(0,n)];
  kAdcTime=at.subarray(0,n);uploadKSpaceGPU();
}

/* Report a load that did not arrive. Clearing the previous sequence matters as
   much as the message: the progress overlay reaches "Ready" either way, so
   leaving stale blocks on screen would read as a successful load. */
function showSequenceLoadFailure(message){
  BL=[];waveformOverview=null;blockPos=[];mmCache=null;resetWaveformDetail();SeqEyesMarkers.reset();
  labelInfo={names:[],kinds:[]};labelTable=null;labelBusy=false;chVis[11]=false;SeqEyesLabels.closeControls(false);buildLegend();
  setViewerNotice('sequence',message);
  setExportButtonEnabled(false);
  draw();drawMinimap();
}

/* ── Data reception ───────────────────────────────────────────────────── */
window.addEventListener('message',function(e){
  var m=e.data;
  if(m.type==='progress'){
    var overlay=document.getElementById('poverlay'),fill=document.getElementById('pfill2'),
        text=document.getElementById('ptext'),pct=document.getElementById('ppct');
    if(m.phase==='start'){
      setExportButtonEnabled(false);
      overlay.style.display='flex';fill.style.width='0%';
      text.textContent=m.text||'Loading sequence\u2026';pct.textContent='0%';
    }else if(m.phase==='done'){
      fill.style.width='100%';pct.textContent='100%';
      text.textContent=m.text||'Ready';
      overlay.style.display='none';
    }else{
      fill.style.width=(m.percent||0)+'%';
      pct.textContent=(m.percent||0)+'%';
      text.textContent=m.text||'';
    }
    return;
  }
  if(m.type==='sequenceData'){
    resetRfDetails(m.sequenceGeneration,null);
    resetWaveformDetail(m.sequenceGeneration);SeqEyesMarkers.reset();
    try{
      BL=unpackSequenceBlocks(m.blocks,m.sampleTimes,m.sampleValues,m.sampleCount||0);
    }catch(err){
      showSequenceLoadFailure('Failed to load the sequence waveforms: '+(err&&err.message||err)+'.');
      return;
    }
    TD=m.totalDuration||0;GR=m.gradRaster||1e-5;
    setViewerNotice('sequence',m.notices&&m.notices.length?m.notices:null);
    setViewerNotice('kspaceOverrideFailure',null);setKspaceSafetyWarning(m.kspaceSafety||null);
    setViewerNotice('m1',null);setViewerNotice('pns',null);setViewerNotice('pnsThreshold',null);
    setViewerNotice('pnsCoarse',null);setViewerNotice('pnsDetail',null);
    waveformOverview=createWaveformOverview(BL);
    RR=m.rfRaster||RR;AR=m.adcRaster||AR;BR=m.blockRaster||BR;
    blockPos=m.blockPositions||[];
    mmCache=null;  // invalidate minimap cache on new data
    applySerializedKspace(m.kspace);
    m1Data=null;m1WindowData=null;m1WindowPending=null;pnsData=null;pnsWindowData=null;pnsWindowPending=null;chVis[7]=false;chVis[8]=false;chVis[9]=false;chVis[10]=false;
    labelInfo=m.labels&&m.labels.names?m.labels:{names:[],kinds:[]};labelTable=null;labelBusy=false;labelGeneration=m.sequenceGeneration;chVis[11]=false;
    SeqEyesLabels.closeControls(false);setViewerNotice('labels',null);
    // Store timing metadata for minimap tooltip
    if(m.timing) seqTiming=m.timing; else seqTiming=null;
    computeGlobalMax();
    buildLegend();
    // Auto-zoom: if TR is known, zoom to first TR; otherwise fit full sequence
    if(seqTiming&&seqTiming.trTimeSec>0){fitToFirstTR();}else{fit();}
    draw();drawKs();drawMinimap();
    setExportButtonEnabled(true);
    simSequence={generation:m.sequenceGeneration,bytes:null,name:'',pending:false,error:null};
    SeqEyesPanel.onSequenceLoaded();
    /* Ask the host to re-apply the ASC profile it remembered from an earlier
       session.  Sent only now because PNS needs the sequence's blocks, and
       gated on the settings switch so one "no" covers both hosts. */
    if(vscApi&&SeqEyesPrefs.enabled())vscApi.postMessage({command:'restoreAsc'});
    requestAnimationFrame(function(){refreshLayout();draw();drawKs();drawMinimap();});
  }else if(m.type==='rfResponse'){
    if(m.sequenceGeneration===rfDetails.generation)finishRfDetail(m.key,m.response);
  }else if(m.type==='waveformDetailData'){
    var detailBlocks;
    try{
      detailBlocks=unpackSequenceBlocks(m.blocks,m.sampleTimes,m.sampleValues,m.sampleCount||0);
    }catch(err){
      failWaveformDetail({requestId:m.requestId,generation:m.sequenceGeneration,message:(err&&err.message||String(err))});
      return;
    }
    if(applyWaveformDetail({
      requestId:m.requestId,generation:m.sequenceGeneration,
      startBlock:m.startBlock,endBlock:m.endBlock,
      startSec:m.startSec,endSec:m.endSec,blocks:detailBlocks
    }))draw();
  }else if(m.type==='waveformBandData'){
    var bandValues=asTypedView(m.values,Float32Array);
    if(!bandValues){
      failWaveformDetail({requestId:m.requestId,generation:m.sequenceGeneration,
        message:'the waveform band did not arrive as binary data'});
      return;
    }
    if(applyWaveformBand({
      requestId:m.requestId,generation:m.sequenceGeneration,
      startSec:m.startSec,endSec:m.endSec,columns:m.columns,values:bandValues
    }))draw();
  }else if(m.type==='waveformDetailUnavailable'){
    if(refuseWaveformDetail({requestId:m.requestId,generation:m.sequenceGeneration,
      startSec:m.startSec,endSec:m.endSec}))draw();
  }else if(m.type==='waveformDetailError'){
    failWaveformDetail({requestId:m.requestId,generation:m.sequenceGeneration,message:m.message});
  }else if(m.type==='loadError'){
    showSequenceLoadFailure(m.message||'The sequence could not be loaded.');
  }else if(m.type==='kspaceData'){
    try{
      if(!m.kspace)throw new Error('the trajectory did not arrive from the extension host');
      applySerializedKspace(m.kspace);
    }catch(err){
      finishDangerousKspaceCalculation(err&&err.message||String(err));drawKs();return;
    }
    finishDangerousKspaceCalculation(null);drawKs();
    SeqEyesPanel.showKspaceIfClosed();
    SeqEyesPanel.refreshKspace();
  }else if(m.type==='kspaceError'){
    finishDangerousKspaceCalculation(m.message||'Unknown error.');
  }else if(m.type==='m1Data'){
    m1Busy=false;
    if(m.m1&&m.m1.valid){
      setViewerNotice('m1',null);
      m1Data=createM1SeriesPayload(m.m1);
      m1WindowData=null;m1WindowPending=null;
      if(m1RestoreChannels){
        chVis[8]=!!m1RestoreChannels[0];chVis[9]=!!m1RestoreChannels[1];chVis[10]=!!m1RestoreChannels[2];m1RestoreChannels=null;
      }else chVis[m1RequestedChannel]=true;
      computeGlobalMax();buildLegend();draw();
      if(m.m1.warnings&&m.m1.warnings.length)console.warn('[SeqEyes M1]',m.m1.warnings.join('\n'));
      setViewerNotice('m1Coarse',m.m1.coarse?'Large sequence: showing bounded full-sequence M1. Zoom in for automatic detail.':null);
    }else{
      setViewerNotice('m1','M1 calculation failed: '+((m.m1&&m.m1.error)||'unknown error')+' Zoom in to inspect waveform detail.');
    }
  }else if(m.type==='m1WindowData'){
    if(m1WindowPending&&m.requestId!==m1WindowPending.requestId)return;
    m1WindowPending=null;
    if(m.m1&&m.m1.valid){m1WindowData=createM1SeriesPayload(m.m1);draw();}
    else if(m.m1&&m.m1.error)setViewerNotice('m1Detail','M1 detail was not calculated: '+m.m1.error);
  }else if(m.type==='m1Error'){
    m1Busy=false;
    setViewerNotice('m1',(m.message||'M1 calculation failed.')+(m.message&&/zoom in/i.test(m.message)?'':' Zoom in to inspect waveform detail.'));
  }else if(m.type==='labelData'){
    // A reply for a sequence that has since been replaced must not draw.
    if(m.sequenceGeneration!==labelGeneration)return;
    labelBusy=false;
    try{
      labelTable=SeqEyesLabels.fromPayload(m.labels);
    }catch(err){
      labelTable=null;buildLegend();
      setViewerNotice('labels','The MDH labels could not be shown: '+(err&&err.message||String(err))+'.');
      return;
    }
    setViewerNotice('labels',null);chVis[11]=true;buildLegend();draw();
  }else if(m.type==='labelError'){
    if(m.sequenceGeneration!==labelGeneration)return;
    labelBusy=false;buildLegend();
    setViewerNotice('labels','The MDH labels could not be evaluated: '+(m.message||'unknown error')+'.');
  }else if(m.type==='pnsWindowOnly'){
    if(m.sequenceGeneration!==labelGeneration)return;
    pnsBusy=false;if(pnsBtn)pnsBtn.disabled=false;
    pnsData={windowOnly:true,coarse:true};pnsWindowData=null;pnsWindowPending=null;
    setViewerNotice('pns',null);setViewerNotice('pnsDetail',null);setViewerNotice('pnsThreshold',null);
    chVis[7]=true;gMax[7]=100;buildLegend();draw();
  }else if(m.type==='pnsData'){
    pnsBusy=false;if(pnsBtn)pnsBtn.disabled=false;
    if(m.pns&&m.pns.valid){
      setViewerNotice('pns',null);
      pnsData=createPnsSeriesPayload(m.pns);
      pnsWindowData=null;pnsWindowPending=null;chVis[7]=true;
      computeGlobalMax();buildLegend();draw();
      setViewerNotice('pnsThreshold',m.pns.ok?null:'PNS warning: predicted level reaches or exceeds 100%.');
      setViewerNotice('pnsCoarse',m.pns.coarse?'Large sequence: showing bounded full-sequence PNS. Zoom in for automatic detail.':null);
    }else{
      setViewerNotice('pns','PNS calculation failed: '+((m.pns&&m.pns.error)||'unknown error')+' Zoom in to inspect waveform detail.');
    }
  }else if(m.type==='pnsWindowData'){
    if(!pnsWindowPending||m.requestId!==pnsWindowPending.requestId)return;
    var requested=pnsWindowPending;
    pnsWindowPending=null;
    if(m.pns&&m.pns.valid){
      pnsWindowData=createPnsSeriesPayload(m.pns);
      // The samples can end before the requested time in a gradient-free
      // delay. That gap has already been queried and needs no further request.
      pnsWindowData.startSec=requested.startSec;pnsWindowData.endSec=requested.endSec;
      if(pnsData.windowOnly){
        gMax[7]=pnsPlotMax(pnsData,pnsWindowData);
        pnsWindowData.ok=m.pns.ok;
        setViewerNotice('pnsDetail',null);
      }
      draw();
      if(m.confirmRender&&vscApi&&pnsSeriesShown(ox,ox+visibleDuration())===pnsWindowData&&
         mc.width>0&&mc.height>0&&document.getElementById('poverlay').style.display==='none'){
        vscApi.postMessage({command:'pnsWindowRendered',sequenceGeneration:labelGeneration});
      }
    }else if(pnsData.windowOnly){
      setViewerNotice('pnsDetail','PNS detail unavailable: '+((m.pns&&m.pns.error)||'no samples in view'));
    }
  }else if(m.type==='pnsError'){
    pnsBusy=false;if(pnsBtn)pnsBtn.disabled=false;
    setViewerNotice('pns',(m.message||'PNS calculation failed.')+(m.message&&/zoom in/i.test(m.message)?'':' Zoom in to inspect waveform detail.'));
  }else if(m.type==='pnsSelectionCancelled'){
    pnsBusy=false;if(pnsBtn)pnsBtn.disabled=false;
  }else if(m.type==='ascProfileData'){
    applyAscProfile(m);
  }else if(m.type==='spectrogramData'){
    SeqEyesPanel.deliverSpectrogram(m.requestId,deserializeSpectrogram(m.spectrogram));
  }else if(m.type==='spectrogramError'){
    SeqEyesPanel.deliverSpectrogramError(m.requestId,m.message);
  }else if(m.type==='gradientSoundData'){
    SeqEyesPanel.deliverAudio(m.requestId,deserializeGradientSound(m));
  }else if(m.type==='gradientSoundError'){
    SeqEyesPanel.deliverAudioError(m.requestId,m.message);
  }else if(m.type==='simulationWorker'){
    settleSimulationWorkerScript(m.source||null,m.message);
  }else if(m.type==='sequenceSource'){
    if(m.sequenceGeneration!==simSequence.generation)return;
    simSequence.pending=false;
    if(!m.bytes){simSequence.error=m.message||'The sequence file could not be read.';return;}
    simSequence.bytes=new Uint8Array(m.bytes);simSequence.name=m.name||'';simSequence.error=null;
    // The panel saw no sequence until now; this is when it arrives for it.
    if(typeof SeqEyesSimulation!=='undefined')SeqEyesSimulation.onSequenceLoaded();
  }
});

/* Acoustic bands and the ASC button label are shared by both hosts, so the
   handling lives beside the message plumbing rather than in panel.js. */
function applyAscProfile(payload){
  pnsBusy=false;if(pnsBtn)pnsBtn.disabled=false;
  var bands=payload.acoustic||[];
  SeqEyesPanel.setAcousticBands(bands);
  setAscButtonLabel(payload.fileName,bands.length,!!payload.hasPns);
  setViewerNotice('asc',payload.notice||null);
}

function setAscButtonLabel(fileName,bandCount,hasPns){
  if(!pnsBtn)return;
  if(!fileName){pnsBtn.textContent='Load ASC (PNS/Acoustic)';return;}
  var stem=String(fileName).replace(/\.[^.]*$/,'');
  pnsBtn.textContent='ASC: '+stem;
  pnsBtn.title='Loaded '+fileName+' \u2014 '
    +(hasPns?'PNS coefficients':'no PNS coefficients')+', '
    +(bandCount?bandCount+' acoustic band'+(bandCount===1?'':'s'):'no acoustic resonance table')
    +'. Click to load a different profile.';
}


/* decodeB64F32, deserializeSpectrogram and deserializeGradientSound live in
   block-transport.js, which loads first and stays DOM-free so the tests can
   run the shipped decoders directly. */


/* ── Global amplitude ranges ──────────────────────────────────────────── */
function computeGlobalMax(){
  gMax=[0.001,6.28318,0.001,0.001,0.001,1,1,0.001,0.001,0.001,0.001,0];
  for(var i=0;i<BL.length;i++){var b=BL[i];
    if(b.rf){var a=Math.abs(b.rf.a||0);if(a>gMax[0])gMax[0]=a;}
    if(b.gx&&b.gx.ty!=='none'&&Math.abs(b.gx.a||0)>gMax[2])gMax[2]=Math.abs(b.gx.a);
    if(b.gy&&b.gy.ty!=='none'&&Math.abs(b.gy.a||0)>gMax[3])gMax[3]=Math.abs(b.gy.a);
    if(b.gz&&b.gz.ty!=='none'&&Math.abs(b.gz.a||0)>gMax[4])gMax[4]=Math.abs(b.gz.a);
  }
  if(pnsData)gMax[7]=pnsPlotMax(pnsData,pnsWindowData);
  if(m1Data){gMax[8]=Math.max(gMax[8],m1Data.x.maxAbs);gMax[9]=Math.max(gMax[9],m1Data.y.maxAbs);gMax[10]=Math.max(gMax[10],m1Data.z.maxAbs);}
  gMax[0]=Math.max(gMax[0],100);
}

function pnsPlotMax(overview,detail){
  var data=overview.windowOnly?detail:overview;
  if(!data)return 100;
  return Math.max(overview.windowOnly?100:0.001,data.x.maxAbs,data.y.maxAbs,data.z.maxAbs,data.n.maxAbs);
}

function pnsWindowNotice(detailed){
  return 'PNS covers the displayed window only. No full-sequence PNS check was performed.'+
    (detailed?'':' Zoom in to see local PNS.');
}

function createPnsSeriesPayload(pns){
  function series(prefix,timeKey,valueKey){
    return pns.coarse
      ?createEnvelopeSeries(pns[prefix+'0'],pns[prefix+'1'],pns[prefix+'min'],pns[prefix+'max'],pns[prefix+'first'],pns[prefix+'last'],1)
      :createDerivedSeries(pns[timeKey]||pns.t,pns[valueKey],1);
  }
  return{
    coarse:!!pns.coarse,
    startSec:isFinite(pns.startSec)?pns.startSec:null,
    endSec:isFinite(pns.endSec)?pns.endSec:null,
    x:series('x','tx','x'),
    y:series('y','ty','y'),
    z:series('z','tz','z'),
    n:series('n','tn','n')
  };
}

function createM1SeriesPayload(m1){
  function series(prefix,timeKey,valueKey){
    return m1.coarse
      ?createEnvelopeSeries(m1[prefix+'0'],m1[prefix+'1'],m1[prefix+'min'],m1[prefix+'max'],m1[prefix+'first'],m1[prefix+'last'],1)
      :createDerivedSeries(m1[timeKey]||m1.t,m1[valueKey],1);
  }
  return{
    coarse:!!m1.coarse,
    startSec:isFinite(m1.startSec)?m1.startSec:null,
    endSec:isFinite(m1.endSec)?m1.endSec:null,
    referenceMode:m1.referenceMode||m1ReferenceMode,
    warnings:m1.warnings||[],
    x:series('x','tx','x'),
    y:series('y','ty','y'),
    z:series('z','tz','z')
  };
}

function shouldRequestFineDerivedWindow(vs,ve){
  var dur=ve-vs,maxView=seqTiming&&Number(seqTiming.derivedDetailMaxViewSec);
  return !!(dur>0&&isFinite(maxView)&&maxView>0&&dur<=maxView+1e-12);
}

function shouldRequestFineM1Window(vs,ve){
  if(!vscApi||!m1Data||!m1Data.coarse||!(chVis[8]||chVis[9]||chVis[10]))return false;
  return shouldRequestFineDerivedWindow(vs,ve);
}

function derivedWindowCovers(data,vs,ve){
  return !!(data&&data.startSec!==null&&data.endSec!==null&&data.startSec<=vs+1e-12&&data.endSec>=ve-1e-12);
}

function requestM1Window(vs,ve){
  if(!shouldRequestFineM1Window(vs,ve))return;
  if(derivedWindowCovers(m1WindowData,vs,ve)||derivedWindowCovers(m1WindowPending,vs,ve))return;
  var dur=Math.max(ve-vs,minRasterTime()),pad=Math.max(dur*.5,seqTiming&&seqTiming.trTimeSec?seqTiming.trTimeSec:0);
  var start=Math.max(0,vs-pad),end=Math.min(TD||ve,ve+pad);
  m1WindowPending={startSec:start,endSec:end,requestId:++m1WindowRequestId};
  vscApi.postMessage({command:'calculateM1Window',requestId:m1WindowPending.requestId,startSec:start,endSec:end,maxPoints:120000,referenceMode:m1ReferenceMode});
}

function m1SeriesForView(vs,ve){
  if(!m1Data)return null;
  if(shouldRequestFineM1Window(vs,ve)){
    requestM1Window(vs,ve);
    if(derivedWindowCovers(m1WindowData,vs,ve)){setViewerNotice('m1Detail',null);setViewerNotice('m1Coarse','Large sequence: full sequence uses bounded M1; the current view is detailed.');return m1WindowData;}
  }
  if(m1Data.coarse)setViewerNotice('m1Coarse','Large sequence: showing bounded full-sequence M1. Zoom in for automatic detail.');
  return m1Data;
}

function shouldRequestFinePnsWindow(vs,ve){
  if(!vscApi||!pnsData||!pnsData.coarse||!chVis[7])return false;
  return shouldRequestFineDerivedWindow(vs,ve);
}

function pnsWindowCovers(data,vs,ve){
  return derivedWindowCovers(data,vs,ve);
}

function requestPnsWindow(vs,ve){
  if(!shouldRequestFinePnsWindow(vs,ve))return;
  if(pnsWindowCovers(pnsWindowData,vs,ve)||pnsWindowCovers(pnsWindowPending,vs,ve))return;
  var dur=Math.max(ve-vs,minRasterTime()),pad=Math.max(dur*.5,seqTiming&&seqTiming.trTimeSec?seqTiming.trTimeSec:0);
  pad=Math.min(pad,seqTiming.derivedDetailMaxViewSec*.5);
  var start=Math.max(0,vs-pad),end=Math.min(TD||ve,ve+pad);
  pnsWindowPending={startSec:start,endSec:end,requestId:++pnsWindowRequestId};
  vscApi.postMessage({command:'calculatePnsWindow',requestId:pnsWindowPending.requestId,startSec:start,endSec:end,maxPoints:120000});
}

/**
 * The PNS series the plot is currently drawing, choosing it exactly as
 * `pnsSeriesForView` does but without asking for a window or touching the
 * notices. The readout runs on every mouse move and must report what is on
 * screen, not what a hover happened to request.
 */
function pnsSeriesShown(vs,ve){
  if(!pnsData)return null;
  if(shouldRequestFinePnsWindow(vs,ve)&&pnsWindowCovers(pnsWindowData,vs,ve))return pnsWindowData;
  return pnsData.windowOnly?null:pnsData;
}

function pnsSeriesForView(vs,ve){
  if(!pnsData)return null;
  if(pnsData.windowOnly){
    var detailed=shouldRequestFinePnsWindow(vs,ve);
    setViewerNotice('pnsCoarse',pnsWindowNotice(detailed));
    if(detailed)requestPnsWindow(vs,ve);
    var shown=pnsSeriesShown(vs,ve);
    setViewerNotice('pnsThreshold',shown&&shown.ok===false?'PNS warning: predicted level reaches or exceeds 100% in the detailed view.':null);
    return shown;
  }
  if(shouldRequestFinePnsWindow(vs,ve)){
    requestPnsWindow(vs,ve);
    if(pnsWindowCovers(pnsWindowData,vs,ve)){setViewerNotice('pnsCoarse','Large sequence: full sequence uses bounded PNS; the current view is detailed.');return pnsWindowData;}
  }
  if(pnsData.coarse)setViewerNotice('pnsCoarse','Large sequence: showing bounded full-sequence PNS. Zoom in for automatic detail.');
  return pnsData;
}

/* ── Minimap ──────────────────────────────────────────────────────────── */
var mmCanvas=document.getElementById('mmc'),mmCtx=mmCanvas.getContext('2d');
var mmCache=null;
function drawMinimap(){
  mmCache=SeqEyesMinimap.draw(mmCtx,mmCache,BL,TD,seqTiming,ox,visibleDuration());
}

/* ── Canvas resize ────────────────────────────────────────────────────── */
function rs(){
  var dpr=window.devicePixelRatio||1,r=cc.getBoundingClientRect();
  mc.width=r.width*dpr;mc.height=r.height*dpr;
  mc.style.width=r.width+'px';mc.style.height=r.height+'px';
  ctx.setTransform(dpr,0,0,dpr,0,0);
  moc.width=r.width*dpr;moc.height=r.height*dpr;
  moc.style.width=r.width+'px';moc.style.height=r.height+'px';
  moctx.setTransform(dpr,0,0,dpr,0,0);
  // Adaptive margins for small/narrow screens
  if(layoutMode==='vertical'||r.width<600){
    M.l=60;M.r=3;M.t=5;M.b=18;
  }else{
    M.l=92;M.r=4;M.t=8;M.b=22;
  }
  // Resize minimap canvas too
  var mr=document.getElementById('mmap').getBoundingClientRect();
  mmCanvas.width=mr.width*dpr;mmCanvas.height=mr.height*dpr;
  mmCanvas.style.width=mr.width+'px';mmCanvas.style.height=mr.height+'px';
  mmCtx.setTransform(dpr,0,0,dpr,0,0);
  draw();drawMinimap();
  notifyPanelViewChanged();
}
window.addEventListener('resize',rs);new ResizeObserver(rs).observe(cc);

/* ── Coordinate mapping ───────────────────────────────────────────────── */
function visChannels(){var v=[];for(var k=0;k<CH_ORDER.length;k++)if(chVis[CH_ORDER[k]])v.push(CH_ORDER[k]);return v;}
function cy(vi){var vc=visChannels(),h=(mc.height/(window.devicePixelRatio||1)-M.t-M.b)/Math.max(vc.length,1);return M.t+vi*h+h/2;}
function cH(){var vc=visChannels();return(mc.height/(window.devicePixelRatio||1)-M.t-M.b)/Math.max(vc.length,1);}
function t2x(t){return M.l+(t-ox)*sc}
function x2t(x){return ox+(x-M.l)/sc}

/* ── Viewport bounds ───────────────────────────────────────────────────── */
function plotWidth(){
  var dpr=window.devicePixelRatio||1,w=mc.width/dpr;
  return Math.max(1,w-M.l-M.r);
}
function minRasterTime(){
  var vals=[GR,RR,AR,BR].filter(function(v){return isFinite(v)&&v>0;});
  return vals.length?Math.min.apply(null,vals):1e-7;
}
function visibleDuration(){return plotWidth()/Math.max(sc,1e-12);}
function clampView(){
  var pw=plotWidth();
  if(!isFinite(TD)||TD<=0){ox=0;sc=1;return;}
  if(!isFinite(sc)||sc<=0)sc=pw/TD;
  var minDur=Math.min(TD,minRasterTime());
  var dur=visibleDuration();
  if(!isFinite(dur)||dur<=0)dur=TD;
  dur=Math.max(minDur,Math.min(TD,dur));
  sc=pw/dur;
  var maxOx=Math.max(0,TD-dur);
  if(!isFinite(ox))ox=0;
  ox=Math.max(0,Math.min(ox,maxOx));
  notifyPanelViewChanged();
}

/* Every pan/zoom path ends in clampView(), so this is the single place the
   spectrogram needs to learn that its time window moved (R4). */
function notifyPanelViewChanged(){
  if(typeof SeqEyesPanel==='undefined'||!SeqEyesPanel)return;
  SeqEyesPanel.onViewChanged();
}
function zoomAt(screenX,zf){
  if(!isFinite(zf)||zf<=0)return false;
  var oldSc=sc,oldOx=ox;
  var tm=x2t(screenX);
  sc*=zf;
  var dur=visibleDuration();
  if(!isFinite(dur)||dur<=0)dur=TD||minRasterTime();
  var maxDur=TD||dur,minDur=Math.min(maxDur,minRasterTime());
  dur=Math.max(minDur,Math.min(maxDur,dur));
  sc=plotWidth()/dur;
  ox=tm-(screenX-M.l)/sc;
  clampView();
  var scaleTol=Math.max(1,Math.abs(oldSc))*1e-12,offsetTol=Math.max(1,TD)*1e-12;
  return Math.abs(sc-oldSc)>scaleTol||Math.abs(ox-oldOx)>offsetTol;
}
function zoomAtCenter(zf){
  return zoomAt(M.l+plotWidth()/2,zf);
}

/* ── Initial view: zoom to first TR ───────────────────────────────────── */
function fitToFirstTR(){
  if(!seqTiming||seqTiming.trTimeSec<=0){fit();return;}
  var w=mc.width/(window.devicePixelRatio||1);
  var view=initialRfView(BL,seqTiming.trTimeSec);
  sc=(w-M.l-M.r)/view.duration;
  ox=view.start;
  clampView();
}

/* ── Simulation sources (VS Code webview) ───────────────────────────────
   The Simulation panel runs its engine in workers inside this webview and
   reads the sequence file itself, neither of which the extension otherwise
   sends: the waveforms arrive already decoded. Both are fetched on first use.

   A VS Code webview starts workers only from blob: URLs, so the worker script
   arrives as text, once. Until it has, createSimulationWorker() returns a
   stand-in that queues messages; the panel only ever uses postMessage,
   terminate and the three handlers, so that is all the stand-in has.

   The sequence bytes are tagged with the load they belong to. A reply for an
   earlier sequence is dropped, and the panel hears about the bytes through
   onSequenceLoaded(), as it does when a sequence opens on the web. */
var simWorkerScript={url:null,error:null,pending:false,waiting:[]};
var simSequence={generation:-1,bytes:null,name:'',pending:false,error:null};

function whenSimulationWorkerScript(callback){
  if(simWorkerScript.url){callback(simWorkerScript.url,null);return;}
  simWorkerScript.waiting.push(callback);
  if(simWorkerScript.pending)return;
  simWorkerScript.pending=true;
  vscApi.postMessage({command:'requestSimulationWorker'});
}

function settleSimulationWorkerScript(source,error){
  simWorkerScript.pending=false;
  if(source){
    simWorkerScript.url=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));
    simWorkerScript.error=null;
  }else{
    simWorkerScript.error=error||'The simulation worker script could not be loaded.';
  }
  var waiting=simWorkerScript.waiting;simWorkerScript.waiting=[];
  for(var i=0;i<waiting.length;i++)waiting[i](simWorkerScript.url,simWorkerScript.url?null:simWorkerScript.error);
}

function createSimulationWorkerStandIn(){
  var queue=[],worker=null,closed=false;
  var standIn={
    onmessage:null,onmessageerror:null,onerror:null,
    postMessage:function(message,transfer){
      if(closed)return;
      if(worker)worker.postMessage(message,transfer||[]);
      else queue.push([message,transfer||[]]);
    },
    terminate:function(){closed=true;queue=[];if(worker)worker.terminate();}
  };
  function fail(text){if(standIn.onerror)standIn.onerror({message:text,preventDefault:function(){}});}
  whenSimulationWorkerScript(function(url,error){
    if(closed)return;
    if(!url){fail(error);return;}
    try{worker=new Worker(url,{name:'seqeyes-sim'});}
    catch(err){fail('Could not start the simulation worker: '+(err&&err.message||err));return;}
    worker.onmessage=function(event){if(standIn.onmessage)standIn.onmessage(event);};
    worker.onmessageerror=function(event){if(standIn.onmessageerror)standIn.onmessageerror(event);};
    worker.onerror=function(event){if(standIn.onerror)standIn.onerror(event);};
    var pending=queue;queue=[];
    for(var i=0;i<pending.length;i++)worker.postMessage(pending[i][0],pending[i][1]);
  });
  return standIn;
}

function simulationSequenceSource(){
  if(simSequence.bytes)return{bytes:simSequence.bytes,name:simSequence.name};
  // A failed read is retried on the next use, and keeps its error until then.
  if(!simSequence.pending&&simSequence.generation>=0){
    simSequence.pending=true;
    vscApi.postMessage({command:'requestSequenceSource',sequenceGeneration:simSequence.generation});
  }
  return null;
}

function simulationSequenceStatus(){
  if(simSequence.bytes)return'ready';
  if(simSequence.error)return'error: '+simSequence.error;
  return simSequence.pending?'loading':'idle';
}

/* ── Analysis panel host adapter (VS Code webview) ──────────────────────
   panel.js reads the host only through this object, which is what lets
   web/index.html swap in its own without duplicating the panel code. */
window.SeqEyesPanelHost={
  getView:function(){var d=visibleDuration();return{startSec:ox,endSec:ox+d,totalDuration:TD};},
  getLayoutMode:function(){return layoutMode;},
  getGradientRaster:function(){return GR;},
  getTrTimeSec:function(){return seqTiming&&seqTiming.trTimeSec>0?seqTiming.trTimeSec:0;},
  getTimeUnit:function(){return timeUnit;},
  getWaveformLeftMargin:function(){return M.l;},
  getPanelHeight:function(){return panelStoredHeight();},
  refreshLayout:function(){refreshLayout();},
  hasKspaceData:function(){return !!(kAdc&&kAdc[0]&&kAdc[0].length);},
  requestKspace:function(){requestKspaceCalculation();},
  showKspaceSafetyDialog:function(){
    return typeof showKspaceSafetyDialog==='function'?showKspaceSafetyDialog():false;
  },
  onKspaceShown:function(){kAutoFit=true;drawKs_init();},
  onKspaceHidden:function(){resizeKc();drawKs();},
  setNotice:function(key,message){setViewerNotice(key,message);},
  setWaveformMarker:function(timeSec){
    panelMarkerTimeSec=(timeSec===null||timeSec===undefined)?NaN:timeSec;
    drawCursorOverlay();
  },
  requestSpectrogram:function(requestId,startSec,endSec,params){
    if(!vscApi)return;
    vscApi.postMessage({command:'calculateSpectrogram',requestId:requestId,startSec:startSec,endSec:endSec,params:params});
  },
  requestAudio:function(requestId,startSec,endSec,options){
    if(!vscApi)return;
    /* The whole options object crosses, the way requestSpectrogram already
       ships `params`. Enumerating fields here meant every audio option added to
       panel.js was silently dropped on this lane only: the RF proxy reached the
       extension as `undefined`, so it synthesised no RF and fell back to its
       default mix. There is no per-field list left to drift. */
    var message={};
    for(var key in options)if(Object.prototype.hasOwnProperty.call(options,key))message[key]=options[key];
    message.command='synthesizeGradientSound';
    message.requestId=requestId;
    message.startSec=startSec;
    message.endSec=endSec;
    vscApi.postMessage(message);
  },
  /* Simulation: only inside VS Code, where the extension answers these. Any
     page that loads this bundle without a VS Code host keeps the Simulation
     button hidden, unless it installs a host of its own as web/index.html
     does. */
  createSimulationWorker:vscApi?createSimulationWorkerStandIn:undefined,
  getSequenceSource:vscApi?simulationSequenceSource:undefined,
  getSequenceSourceStatus:vscApi?simulationSequenceStatus:undefined,
  saveBytes:vscApi?function(name,bytes,mime){
    var view=bytes instanceof Uint8Array?bytes:new Uint8Array(bytes);
    var copy=view.slice().buffer;
    vscApi.postMessage({command:'saveSimulationFile',name:name,mime:mime||'',bytes:copy});
  }:undefined,
  revealTimeRange:function(startSec,endSec){
    if(!isFinite(startSec)||!isFinite(endSec)||endSec<=startSec)return false;
    ox=Math.max(0,startSec);sc=plotWidth()/(endSec-startSec);clampView();
    scheduleViewerDraw(true);
    return true;
  }
};


/* ══ derived-series.js ══ */
/* Multiresolution first/min/max/last summaries for derived waveform rendering. */
function createDerivedSeries(time,values,scale){
  var n=Math.min(time?time.length:0,values?values.length:0),maxAbs=0;
  var series={t:time||[],v:values||[],n:n,scale:scale||1,maxAbs:0,levels:[]};
  for(var i=0;i<n;i++)if(isFinite(values[i]))maxAbs=Math.max(maxAbs,Math.abs(values[i]*(scale||1)));
  series.maxAbs=maxAbs;
  if(n<16)return series;

  var bucketSize=8,child=null;
  while(bucketSize<n){
    var count=Math.ceil(n/bucketSize),mins=new Int32Array(count),maxs=new Int32Array(count);
    mins.fill(-1);maxs.fill(-1);
    for(var b=0;b<count;b++){
      var minIndex=-1,maxIndex=-1;
      if(!child){
        var start=b*bucketSize,end=Math.min(n,start+bucketSize);
        for(var j=start;j<end;j++){
          var value=values[j];if(!isFinite(value))continue;
          if(minIndex<0||value<values[minIndex])minIndex=j;
          if(maxIndex<0||value>values[maxIndex])maxIndex=j;
        }
      }else{
        var childStart=b*4,childEnd=Math.min(child.mins.length,childStart+4);
        for(var c=childStart;c<childEnd;c++){
          var candidates=[child.mins[c],child.maxs[c]];
          for(var k=0;k<2;k++){
            var index=candidates[k];if(index<0)continue;
            if(minIndex<0||values[index]<values[minIndex])minIndex=index;
            if(maxIndex<0||values[index]>values[maxIndex])maxIndex=index;
          }
        }
      }
      mins[b]=minIndex;maxs[b]=maxIndex;
    }
    child={bucketSize:bucketSize,mins:mins,maxs:maxs};
    series.levels.push(child);
    if(count<=1)break;
    bucketSize*=4;
  }
  return series;
}

/* Explicit time-bucket envelopes used by bounded full-sequence M1/PNS. */
function createEnvelopeSeries(startTime,endTime,minValues,maxValues,firstValues,lastValues,scale){
  var n=Math.min(startTime?startTime.length:0,endTime?endTime.length:0,minValues?minValues.length:0,maxValues?maxValues.length:0);
  var series={kind:'envelope',n:n,scale:scale||1,maxAbs:0,levels:[]};
  if(n<1)return series;
  var base={count:n,bucketSize:1,t0:startTime,t1:endTime,min:minValues,max:maxValues,first:firstValues||minValues,last:lastValues||maxValues};
  series.levels.push(base);
  for(var i=0;i<n;i++){
    if(isFinite(minValues[i]))series.maxAbs=Math.max(series.maxAbs,Math.abs(minValues[i]*(scale||1)));
    if(isFinite(maxValues[i]))series.maxAbs=Math.max(series.maxAbs,Math.abs(maxValues[i]*(scale||1)));
  }
  var level=base;
  while(level.count>1){level=mergeEnvelopeLevel(level);series.levels.push(level);}
  return series;
}

function mergeEnvelopeLevel(child){
  var count=Math.ceil(child.count/4),level={count:count,bucketSize:child.bucketSize*4,t0:new Float64Array(count),t1:new Float64Array(count),min:new Float64Array(count),max:new Float64Array(count),first:new Float64Array(count),last:new Float64Array(count)};
  level.min.fill(Infinity);level.max.fill(-Infinity);
  for(var bucket=0;bucket<count;bucket++){
    var start=bucket*4,end=Math.min(child.count,start+4);
    level.t0[bucket]=child.t0[start];level.t1[bucket]=child.t1[end-1];level.first[bucket]=child.first[start];level.last[bucket]=child.last[end-1];
    for(var i=start;i<end;i++){if(child.min[i]<level.min[bucket])level.min[bucket]=child.min[i];if(child.max[i]>level.max[bucket])level.max[bucket]=child.max[i];}
  }
  return level;
}

function envelopeLevelWindow(level,viewStart,viewEnd){
  var i0=Math.max(0,lowerBoundSeries(level.t1,viewStart));
  var i1=Math.min(level.count,upperBoundSeries(level.t0,viewEnd));
  return{i0:i0,i1:i1,count:Math.max(0,i1-i0)};
}

function selectEnvelopeLevel(series,viewStart,viewEnd,maxBuckets){
  if(!series||series.kind!=='envelope'||!series.levels.length)return null;
  var selected=series.levels[series.levels.length-1];
  for(var i=0;i<series.levels.length;i++){
    var candidate=series.levels[i];
    if(envelopeLevelWindow(candidate,viewStart,viewEnd).count<=maxBuckets){selected=candidate;break;}
  }
  return selected;
}

function forEachEnvelopeRange(series,viewStart,viewEnd,maxBuckets,visit){
  var level=selectEnvelopeLevel(series,viewStart,viewEnd,maxBuckets);if(!level)return 0;
  var range=envelopeLevelWindow(level,viewStart,viewEnd),emitted=0;
  for(var i=range.i0;i<range.i1;i++){
    if(!isFinite(level.t0[i])||!isFinite(level.t1[i])||!isFinite(level.min[i])||!isFinite(level.max[i]))continue;
    visit(Math.max(viewStart,level.t0[i]),Math.min(viewEnd,level.t1[i]),level.min[i]*series.scale,level.max[i]*series.scale,level.first[i]*series.scale,level.last[i]*series.scale);
    emitted++;
  }
  return emitted;
}

function sampleEnvelopeRangeAtTime(series,timeSec){
  if(!series||series.kind!=='envelope'||!series.levels.length||!isFinite(timeSec))return null;
  var base=series.levels[0];if(!base||base.count<1)return null;
  var index=Math.max(0,lowerBoundSeries(base.t1,timeSec));
  if(index>=base.count||timeSec<base.t0[index]||timeSec>base.t1[index])return null;
  return{
    startTime:base.t0[index],endTime:base.t1[index],
    min:base.min[index]*series.scale,max:base.max[index]*series.scale,
    first:base.first[index]*series.scale,last:base.last[index]*series.scale
  };
}

function lowerBoundSeries(values,target){
  var lo=0,hi=values.length;
  while(lo<hi){var mid=(lo+hi)>>1;if(values[mid]<target)lo=mid+1;else hi=mid}
  return lo;
}
function upperBoundSeries(values,target){
  var lo=0,hi=values.length;
  while(lo<hi){var mid=(lo+hi)>>1;if(values[mid]<=target)lo=mid+1;else hi=mid}
  return lo;
}

function derivedSeriesWindow(series,viewStart,viewEnd){
  if(!series||series.n<1)return{i0:0,i1:0,count:0};
  var i0=Math.max(0,lowerBoundSeries(series.t,viewStart)-1);
  var i1=Math.min(series.n,upperBoundSeries(series.t,viewEnd)+1);
  return{i0:i0,i1:i1,count:Math.max(0,i1-i0)};
}

function forEachDerivedRange(series,viewStart,viewEnd,maxBuckets,visit){
  var windowRange=derivedSeriesWindow(series,viewStart,viewEnd);
  if(windowRange.count<1)return 0;
  var i0=windowRange.i0,i1=windowRange.i1,t=series.t,v=series.v,n=series.n;
  var level=series.levels[series.levels.length-1];
  for(var li=0;li<series.levels.length;li++){
    var candidate=series.levels[li];
    var visibleBuckets=Math.ceil(i1/candidate.bucketSize)-Math.floor(i0/candidate.bucketSize);
    if(visibleBuckets<=maxBuckets){level=candidate;break}
  }
  var emitted=0,size=level.bucketSize;
  var firstBucket=Math.floor(i0/size),lastBucket=Math.floor((i1-1)/size);
  function emitRange(start,end,minIndex,maxIndex){
    if(end<=start)return;
    if(minIndex===undefined||maxIndex===undefined){
      minIndex=-1;maxIndex=-1;
      for(var index=start;index<end;index++){
        if(!isFinite(v[index]))continue;
        if(minIndex<0||v[index]<v[minIndex])minIndex=index;
        if(maxIndex<0||v[index]>v[maxIndex])maxIndex=index;
      }
    }
    if(minIndex<0||maxIndex<0)return;
    var center=0.5*(t[start]+t[end-1]);
    if(!isFinite(center))return;
    visit(center,v[minIndex]*series.scale,v[maxIndex]*series.scale);
    emitted++;
  }
  if(firstBucket===lastBucket){
    emitRange(i0,i1);
    return emitted;
  }
  emitRange(i0,Math.min(i1,(firstBucket+1)*size));
  for(var bucket=firstBucket+1;bucket<lastBucket;bucket++){
    var start=bucket*size,end=Math.min(n,start+size);
    emitRange(start,end,level.mins[bucket],level.maxs[bucket]);
  }
  emitRange(Math.max(i0,lastBucket*size),i1);
  return emitted;
}

function forEachDerivedPoint(series,viewStart,viewEnd,maxPoints,visit){
  if(!series||series.n<1)return 0;
  var t=series.t,v=series.v,n=series.n;
  var windowRange=derivedSeriesWindow(series,viewStart,viewEnd);
  var i0=windowRange.i0,i1=windowRange.i1;
  if(i1<=i0)return 0;
  var count=i1-i0,emitted=0;
  function emit(index){
    if(index<i0||index>=i1||!isFinite(t[index])||!isFinite(v[index]))return;
    visit(t[index],v[index]*series.scale);emitted++;
  }
  if(count<=maxPoints||!series.levels.length){
    for(var raw=i0;raw<i1;raw++)emit(raw);
    return emitted;
  }

  var maxBuckets=Math.max(1,Math.floor(maxPoints/4)),level=series.levels[series.levels.length-1];
  for(var li=0;li<series.levels.length;li++){
    var candidate=series.levels[li],visibleBuckets=Math.ceil(i1/candidate.bucketSize)-Math.floor(i0/candidate.bucketSize);
    if(visibleBuckets<=maxBuckets){level=candidate;break}
  }
  var size=level.bucketSize,firstBucket=Math.floor(i0/size),lastBucket=Math.floor((i1-1)/size);
  function emitRange(start,end){
    var minIndex=-1,maxIndex=-1;
    for(var index=start;index<end;index++){
      if(!isFinite(v[index]))continue;
      if(minIndex<0||v[index]<v[minIndex])minIndex=index;
      if(maxIndex<0||v[index]>v[maxIndex])maxIndex=index;
    }
    emitOrdered([start,minIndex,maxIndex,end-1]);
  }
  function emitOrdered(indices){
    indices.sort(function(a,b){return a-b});
    var previous=-1;
    for(var index=0;index<indices.length;index++){
      var sample=indices[index];if(sample<0||sample===previous)continue;
      emit(sample);previous=sample;
    }
  }
  if(firstBucket===lastBucket){
    emitRange(i0,i1);
    return emitted;
  }
  var firstEnd=Math.min(i1,(firstBucket+1)*size);
  emitRange(i0,firstEnd);
  for(var bucket=firstBucket+1;bucket<lastBucket;bucket++){
    var start=bucket*size,end=Math.min(n,start+size);
    emitOrdered([start,level.mins[bucket],level.maxs[bucket],end-1]);
  }
  emitRange(Math.max(i0,lastBucket*size),i1);
  return emitted;
}

/* Ordered M4-style reduction for one waveform. Keeps both extrema per bucket. */
function forEachWaveformPoint(time,values,maxPoints,visit){
  var n=Math.min(time?time.length:0,values?values.length:0);if(n<1||maxPoints<1)return 0;
  if(n<=maxPoints){for(var direct=0;direct<n;direct++)visit(time[direct],values[direct]);return n;}
  var bucketCount=Math.max(1,Math.floor(maxPoints/4)),emitted=0;
  for(var bucket=0;bucket<bucketCount;bucket++){
    var start=Math.floor(bucket*n/bucketCount),end=Math.max(start+1,Math.floor((bucket+1)*n/bucketCount));end=Math.min(n,end);
    var minIndex=start,maxIndex=start;
    for(var i=start+1;i<end;i++){if(values[i]<values[minIndex])minIndex=i;if(values[i]>values[maxIndex])maxIndex=i;}
    var indices=[start,minIndex,maxIndex,end-1].sort(function(a,b){return a-b;}),previous=-1;
    for(var j=0;j<indices.length;j++){var index=indices[j];if(index===previous)continue;visit(time[index],values[index]);previous=index;emitted++;}
  }
  return emitted;
}

function createRfEventOverview(blocks){
  var starts=[],ends=[],peaks=[],peakTimes=[],areas=[],waveforms=[];
  for(var bi=0;bi<blocks.length;bi++){
    var rf=blocks[bi]&&blocks[bi].rf;if(!rf)continue;
    var start=isFinite(rf.s)?rf.s:(rf.t&&rf.t.length?rf.t[0]:NaN),end=isFinite(rf.d)&&isFinite(start)?start+Math.max(0,rf.d):(rf.t&&rf.t.length?rf.t[rf.t.length-1]:NaN);
    if(!isFinite(start)||!isFinite(end))continue;
    var n=Math.min(rf.t?rf.t.length:0,rf.m?rf.m.length:0),peak=isFinite(rf.pk)?Math.abs(rf.pk):0,peakTime=(start+end)*.5,area=isFinite(rf.ar)?Math.max(0,rf.ar):0,samplePeak=-1;
    for(var i=0;i<n;i++)if(isFinite(rf.m[i])&&isFinite(rf.t[i])&&Math.abs(rf.m[i])>samplePeak){samplePeak=Math.abs(rf.m[i]);peakTime=rf.t[i];}
    if(!isFinite(rf.pk))peak=Math.max(0,samplePeak);
    if(!isFinite(rf.ar))for(var sample=1;sample<n;sample++){
      var dt=rf.t[sample]-rf.t[sample-1];if(!isFinite(dt)||dt<=0)continue;
      area+=.5*(Math.abs(rf.m[sample-1]||0)+Math.abs(rf.m[sample]||0))*dt;
    }
    if(n<2&&peak>0&&end>start)area=peak*(end-start);
    starts.push(start);ends.push(end);peaks.push(peak);peakTimes.push(peakTime);areas.push(area);waveforms.push(rf);
  }
  return{count:starts.length,start:new Float64Array(starts),end:new Float64Array(ends),peak:new Float64Array(peaks),peakTime:new Float64Array(peakTimes),area:new Float64Array(areas),waveforms:waveforms};
}

function binRfEvents(series,viewStart,viewEnd,pixelCount,widePixelThreshold){
  var count=Math.max(1,Math.floor(pixelCount)),peak=new Float64Array(count),peakTime=new Float64Array(count),occupiedStart=new Float64Array(count),occupiedEnd=new Float64Array(count),area=new Float64Array(count),events=new Uint32Array(count),wide=[];
  if(!series||series.count<1||!isFinite(viewStart)||!isFinite(viewEnd)||viewEnd<=viewStart)return{peak:peak,peakTime:peakTime,occupiedStart:occupiedStart,occupiedEnd:occupiedEnd,area:area,events:events,wide:wide,secondsPerPixel:0};
  var secondsPerPixel=(viewEnd-viewStart)/count,first=Math.max(0,lowerBoundSeries(series.end,viewStart));
  for(var i=first;i<series.count;i++){
    var start=series.start[i],end=series.end[i];if(start>viewEnd)break;if(end<viewStart)continue;
    var clippedStart=Math.max(viewStart,start),clippedEnd=Math.min(viewEnd,end),duration=Math.max(0,end-start);
    if(duration/secondsPerPixel>=widePixelThreshold){wide.push(i);continue;}
    var firstBin=Math.max(0,Math.min(count-1,Math.floor((clippedStart-viewStart)/secondsPerPixel)));
    var lastBin=Math.max(firstBin,Math.min(count-1,Math.ceil((clippedEnd-viewStart)/secondsPerPixel)-1));
    for(var bin=firstBin;bin<=lastBin;bin++){
      var binStart=viewStart+bin*secondsPerPixel,binEnd=binStart+secondsPerPixel;
      var overlap=Math.max(0,Math.min(clippedEnd,binEnd)-Math.max(clippedStart,binStart));
      if(duration<=0){if(bin!==firstBin)continue;overlap=secondsPerPixel;}
      if(overlap<=0)continue;
      var overlapStart=Math.max(clippedStart,binStart),overlapEnd=Math.min(clippedEnd,binEnd),eventPeak=series.peak[i];
      if(events[bin]<1){occupiedStart[bin]=overlapStart;occupiedEnd[bin]=overlapEnd;peakTime[bin]=Math.max(overlapStart,Math.min(overlapEnd,series.peakTime[i]));}
      else{occupiedStart[bin]=Math.min(occupiedStart[bin],overlapStart);occupiedEnd[bin]=Math.max(occupiedEnd[bin],overlapEnd);}
      if(eventPeak>peak[bin]){peak[bin]=eventPeak;peakTime[bin]=Math.max(overlapStart,Math.min(overlapEnd,series.peakTime[i]));}
      area[bin]+=series.area[i]*(duration>0?overlap/duration:1);events[bin]++;
    }
  }
  return{peak:peak,peakTime:peakTime,occupiedStart:occupiedStart,occupiedEnd:occupiedEnd,area:area,events:events,wide:wide,secondsPerPixel:secondsPerPixel};
}

/* Block-indexed min/max summaries for RF, gradients, and ADC occupancy. */
function createWaveformOverview(blocks){
  if(!blocks||!blocks.length)return null;
  var level=buildWaveformOverviewLevel(blocks,1),levels=[level];
  while(level.count>1){level=mergeWaveformOverviewLevel(level);levels.push(level);}
  return{levels:levels,blockCount:blocks.length,pointPrefix:createWaveformPointPrefixes(blocks),rfEvents:createRfEventOverview(blocks)};
}

function createEmptyWaveformOverviewLevel(count,bucketSize){
  var level={count:count,bucketSize:bucketSize,t0:new Float64Array(count),t1:new Float64Array(count),
    rfMin:new Float64Array(count),rfMax:new Float64Array(count),gxMin:new Float64Array(count),gxMax:new Float64Array(count),
    rfStart:new Float64Array(count),rfEnd:new Float64Array(count),
    gyMin:new Float64Array(count),gyMax:new Float64Array(count),gzMin:new Float64Array(count),gzMax:new Float64Array(count),
    gxStart:new Float64Array(count),gxEnd:new Float64Array(count),gyStart:new Float64Array(count),gyEnd:new Float64Array(count),gzStart:new Float64Array(count),gzEnd:new Float64Array(count),
    adcStart:new Float64Array(count),adcEnd:new Float64Array(count)};
  var mins=[level.rfMin,level.rfStart,level.gxMin,level.gyMin,level.gzMin,level.gxStart,level.gyStart,level.gzStart,level.adcStart];
  var maxs=[level.rfMax,level.rfEnd,level.gxMax,level.gyMax,level.gzMax,level.gxEnd,level.gyEnd,level.gzEnd,level.adcEnd];
  for(var m=0;m<mins.length;m++)mins[m].fill(Infinity);
  for(var x=0;x<maxs.length;x++)maxs[x].fill(-Infinity);
  return level;
}

function createWaveformPointPrefixes(blocks){
  var keys=['rf','rfEvents','phase','gx','gy','gz','adc'],prefix={};
  for(var ki=0;ki<keys.length;ki++)prefix[keys[ki]]=new Float64Array(blocks.length+1);
  for(var i=0;i<blocks.length;i++){
    var block=blocks[i],rf=block.rf,adc=block.adc;
    prefix.rf[i+1]=prefix.rf[i]+(rf&&rf.t&&rf.m?Math.min(rf.t.length,rf.m.length):0);
    prefix.rfEvents[i+1]=prefix.rfEvents[i]+(rf?1:0);
    var rfPhase=rf&&(rf.pt||rf.t)&&rf.p?Math.min((rf.pt||rf.t).length,rf.p.length):0,adcPhase=0;
    if(adc&&adc.n>1){var step=Math.max(1,Math.ceil(adc.n/200));adcPhase=Math.floor(adc.n/step)+1;}
    prefix.phase[i+1]=prefix.phase[i]+rfPhase+adcPhase;
    prefix.gx[i+1]=prefix.gx[i]+overviewGradientPointCount(block.gx);
    prefix.gy[i+1]=prefix.gy[i]+overviewGradientPointCount(block.gy);
    prefix.gz[i+1]=prefix.gz[i]+overviewGradientPointCount(block.gz);
    prefix.adc[i+1]=prefix.adc[i]+(adc?1:0);
  }
  return prefix;
}

function overviewGradientPointCount(gradient){
  return gradient&&gradient.ty!=='none'&&gradient.t&&gradient.w?Math.min(gradient.t.length,gradient.w.length):0;
}

function includeOverviewValues(values,minArray,maxArray,bucket){
  if(!values)return;
  for(var i=0;i<values.length;i++){
    var value=values[i];if(!isFinite(value))continue;
    if(value<minArray[bucket])minArray[bucket]=value;
    if(value>maxArray[bucket])maxArray[bucket]=value;
  }
}

function includeOverviewRf(rf,level,bucket){
  if(!rf)return;
  includeOverviewValues(rf.m,level.rfMin,level.rfMax,bucket);
  if(level.rfMin[bucket]===Infinity)includeOverviewValues([rf.a||0],level.rfMin,level.rfMax,bucket);
  var start=isFinite(rf.s)?rf.s:(rf.t&&rf.t.length?rf.t[0]:NaN),end=isFinite(rf.d)&&isFinite(start)?start+rf.d:(rf.t&&rf.t.length?rf.t[rf.t.length-1]:NaN);
  if(isFinite(start)&&start<level.rfStart[bucket])level.rfStart[bucket]=start;
  if(isFinite(end)&&end>level.rfEnd[bucket])level.rfEnd[bucket]=end;
}

function includeOverviewGradient(gradient,level,key,bucket){
  if(!gradient||gradient.ty==='none'||!gradient.t||!gradient.w)return;
  var n=Math.min(gradient.t.length,gradient.w.length);if(n<2)return;
  var maxAbs=0;for(var i=0;i<n;i++)if(isFinite(gradient.w[i]))maxAbs=Math.max(maxAbs,Math.abs(gradient.w[i]));
  var epsilon=Math.max(1e-12,maxAbs*1e-12),minArray=level[key+'Min'],maxArray=level[key+'Max'],startArray=level[key+'Start'],endArray=level[key+'End'];
  for(var segment=0;segment<n-1;segment++){
    var t0=gradient.t[segment],t1=gradient.t[segment+1],v0=gradient.w[segment],v1=gradient.w[segment+1];
    if(!isFinite(t0)||!isFinite(t1)||!isFinite(v0)||!isFinite(v1)||t1<t0)continue;
    if(Math.abs(v0)<=epsilon&&Math.abs(v1)<=epsilon)continue;
    if(t0<startArray[bucket])startArray[bucket]=t0;if(t1>endArray[bucket])endArray[bucket]=t1;
    if(v0<minArray[bucket])minArray[bucket]=v0;if(v1<minArray[bucket])minArray[bucket]=v1;
    if(v0>maxArray[bucket])maxArray[bucket]=v0;if(v1>maxArray[bucket])maxArray[bucket]=v1;
  }
}

function buildWaveformOverviewLevel(blocks,bucketSize){
  var count=Math.ceil(blocks.length/bucketSize),level=createEmptyWaveformOverviewLevel(count,bucketSize);
  for(var bucket=0;bucket<count;bucket++){
    var start=bucket*bucketSize,end=Math.min(blocks.length,start+bucketSize);
    level.t0[bucket]=blocks[start].s;level.t1[bucket]=blocks[end-1].s+blocks[end-1].d;
    for(var bi=start;bi<end;bi++){
      var block=blocks[bi],rf=block.rf;
      if(rf)includeOverviewRf(rf,level,bucket);
      includeOverviewGradient(block.gx,level,'gx',bucket);includeOverviewGradient(block.gy,level,'gy',bucket);includeOverviewGradient(block.gz,level,'gz',bucket);
      if(block.adc){
        var adcStart=block.adc.s+block.adc.d,adcEnd=adcStart+block.adc.n*block.adc.dw;
        if(adcStart<level.adcStart[bucket])level.adcStart[bucket]=adcStart;
        if(adcEnd>level.adcEnd[bucket])level.adcEnd[bucket]=adcEnd;
      }
    }
  }
  return level;
}

function mergeWaveformOverviewLevel(child){
  var count=Math.ceil(child.count/4),level=createEmptyWaveformOverviewLevel(count,child.bucketSize*4);
  var channels=[['rfMin','rfMax'],['rfStart','rfEnd'],['gxMin','gxMax'],['gyMin','gyMax'],['gzMin','gzMax'],['gxStart','gxEnd'],['gyStart','gyEnd'],['gzStart','gzEnd'],['adcStart','adcEnd']];
  for(var bucket=0;bucket<count;bucket++){
    var start=bucket*4,end=Math.min(child.count,start+4);
    level.t0[bucket]=child.t0[start];level.t1[bucket]=child.t1[end-1];
    for(var ci=0;ci<channels.length;ci++){
      var minKey=channels[ci][0],maxKey=channels[ci][1];
      for(var i=start;i<end;i++){
        if(child[minKey][i]<level[minKey][bucket])level[minKey][bucket]=child[minKey][i];
        if(child[maxKey][i]>level[maxKey][bucket])level[maxKey][bucket]=child[maxKey][i];
      }
    }
  }
  return level;
}

function waveformVisiblePointCount(overview,key,startBlock,endBlock){
  if(!overview||!overview.pointPrefix||!overview.pointPrefix[key])return 0;
  var prefix=overview.pointPrefix[key],start=Math.max(0,Math.min(startBlock,prefix.length-1)),end=Math.max(start,Math.min(endBlock,prefix.length-1));
  return prefix[end]-prefix[start];
}

function waveformVisibleGradientPointCount(blocks,key,startBlock,endBlock,viewStart,viewEnd){
  var count=0;
  for(var blockIndex=startBlock;blockIndex<endBlock;blockIndex++){
    var gradient=blocks[blockIndex]&&blocks[blockIndex][key];
    if(!gradient||gradient.ty==='none'||!gradient.t||!gradient.w)continue;
    var n=Math.min(gradient.t.length,gradient.w.length);
    if(n<1)continue;
    var first=lowerBoundSeries(gradient.t,viewStart),last=upperBoundSeries(gradient.t,viewEnd);
    count+=Math.max(0,Math.min(n,last)-Math.min(n,first));
  }
  return count;
}

function selectWaveformOverview(overview,startBlock,endBlock,maxBuckets){
  if(!overview||endBlock<=startBlock)return null;
  var selected=overview.levels[overview.levels.length-1];
  for(var i=0;i<overview.levels.length;i++){
    var candidate=overview.levels[i];
    var count=Math.ceil(endBlock/candidate.bucketSize)-Math.floor(startBlock/candidate.bucketSize);
    if(count<=maxBuckets){selected=candidate;break;}
  }
  return{level:selected,first:Math.floor(startBlock/selected.bucketSize),last:Math.min(selected.count,Math.ceil(endBlock/selected.bucketSize))};
}


/* ══ drawing.js ══ */
var panelMarkerTimeSec=NaN;
/* ═══════════════════════════════════════════════════════════════════════
   Main draw loop
   ═══════════════════════════════════════════════════════════════════════ */
function draw(){
  var drawStarted=performance.now();derivedRenderPointCount=0;derivedEnvelopeCurveCount=0;derivedRawCurveCount=0;rfRenderPointCount=0;rfRawCurveCount=0;rfReducedCurveCount=0;rfOverviewBucketCount=0;gradViewPointCount=0;viewerDrawCount++;
  var w=mc.width/(window.devicePixelRatio||1),h=mc.height/(window.devicePixelRatio||1);
  var s=getComputedStyle(document.body);
  ctx.clearRect(0,0,w,h);
  ctx.fillStyle=s.getPropertyValue('--bg').trim();ctx.fillRect(0,0,w,h);
  var visibleRange=visibleDuration();var vs=ox,ve=ox+visibleRange;
  drawGrid(w,h,vs,ve,s);
  drawZeroLines(w,h,s);
  if(showBB)drawBlockBounds(w,h,vs,ve,s);
  drawBlocks(vs,ve,s);
  drawDerivedChannels(vs,ve,s);
  drawLabelRow(vs,ve,s);
  drawAxes(w,h,vs,ve,s);
  lastDrawDurationMs=performance.now()-drawStarted;
  drawCursorOverlay();
}

/* ── Vertical cursor ──────────────────────────────────────────────────── */
function drawCursorOverlay(){
  viewerCursorDrawCount++;
  var dpr=window.devicePixelRatio||1,w=moc.width/dpr,h=moc.height/dpr;
  moctx.clearRect(0,0,w,h);
  drawPanelMarker(w,h);
  if(typeof SeqEyesMarkers!=='undefined')SeqEyesMarkers.drawOverlay(moctx,w,h);
  if(!cursorActive)return;var cx=t2x(cursorT);
  if(cx<M.l||cx>w-M.r)return;
  var color=getComputedStyle(document.body).getPropertyValue('--cr').trim();
  moctx.strokeStyle=color;moctx.lineWidth=0.8;moctx.setLineDash([4,3]);
  moctx.beginPath();moctx.moveTo(cx,M.t);moctx.lineTo(cx,h-M.b);moctx.stroke();moctx.setLineDash([]);
  moctx.fillStyle=color;moctx.font='10px monospace';moctx.textAlign='center';
  var label=fmtT(timeConv(cursorT)),tw=moctx.measureText(label).width;
  moctx.fillText(label,Math.max(M.l+tw/2+4,Math.min(cx,w-M.r-tw/2-4)),M.t-1);
}

/* Mirror of the spectrogram panel marker (R9): a faint dashed line so the
   operator can see which part of the sequence the spectrum belongs to. */
function drawPanelMarker(w,h){
  if(typeof panelMarkerTimeSec==='undefined'||!isFinite(panelMarkerTimeSec))return;
  var mx=t2x(panelMarkerTimeSec);
  if(mx<M.l||mx>w-M.r)return;
  var color=getComputedStyle(document.body).getPropertyValue('--cr').trim();
  moctx.save();
  moctx.globalAlpha=0.45;moctx.strokeStyle=color;moctx.lineWidth=1;moctx.setLineDash([2,4]);
  moctx.beginPath();moctx.moveTo(mx,M.t);moctx.lineTo(mx,h-M.b);moctx.stroke();
  moctx.restore();
}

/* ── Zero lines & grid ────────────────────────────────────────────────── */
function drawZeroLines(w,h,s){
  ctx.strokeStyle=s.getPropertyValue('--gr').trim();ctx.lineWidth=0.4;ctx.setLineDash([2,4]);
  var vc=visChannels();for(var vi=0;vi<vc.length;vi++){var i=vc[vi];if((i>=2&&i<=4)||(i>=8&&i<=10)){ctx.beginPath();ctx.moveTo(M.l,cy(vi));ctx.lineTo(w-M.r,cy(vi));ctx.stroke();}}
  ctx.setLineDash([]);
}
function drawBlockBounds(w,h,vs,ve,s){
  ctx.strokeStyle=s.getPropertyValue('--ax').trim();ctx.lineWidth=0.6;ctx.setLineDash([3,6]);
  var range=visibleBlockRange(vs,ve);
  for(var i=range.start;i<range.end;i++){
    var x=t2x(BL[i].s);if(x<M.l||x>w-M.r)continue;
    ctx.beginPath();ctx.moveTo(x,M.t);ctx.lineTo(x,h-M.b);ctx.stroke();
    ctx.fillStyle=s.getPropertyValue('--ax').trim();ctx.font='9px monospace';ctx.textAlign='center';
    ctx.fillText('#'+BL[i].i,x,M.t-2);
  }
  ctx.setLineDash([]);
}
function drawGrid(w,h,vs,ve,s){
  ctx.strokeStyle=s.getPropertyValue('--gr').trim();ctx.lineWidth=0.5;
  var st=nice((ve-vs)/8),t=Math.floor(vs/st)*st;
  while(t<=ve){var x=t2x(t);if(x>=M.l){ctx.beginPath();ctx.moveTo(x,M.t);ctx.lineTo(x,h-M.b);ctx.stroke();}t+=st;}
  var ch=cH(),vc=visChannels();
  for(var i=0;i<=vc.length;i++){ctx.beginPath();ctx.moveTo(M.l,M.t+i*ch);ctx.lineTo(w-M.r,M.t+i*ch);ctx.stroke();}
}

function channelRange(ci){
  var z=ampZoom[ci]||1;
  if(ci===0)return Math.max((gMax[0]||1)*z,1e-9);
  if(ci===1)return Math.max(6.28318*z,1e-9);
  if(ci>=2&&ci<=4)return Math.max((gMax[ci]||1)*z,0.001);
  if(ci===7)return Math.max((gMax[7]||1)*z,0.001);
  if(ci>=8&&ci<=10)return Math.max((gMax[ci]||1)*z,1e-12);
  return 1;
}
function fmtPhase(v){if(Math.abs(v-6.28318)<1e-3)return'2\u03c0';if(Math.abs(v-3.14159)<1e-3)return'\u03c0';if(v>=1)return v.toFixed(2);if(v>=0.01)return v.toFixed(3);return v.toExponential(1);}
function rowClip(vi,ch,fn){
  var w=mc.width/(window.devicePixelRatio||1),top=M.t+vi*ch,bottom=M.t+(vi+1)*ch,rw=Math.max(0,w-M.l-M.r);
  if(rw<=0||bottom<=top)return;
  ctx.save();ctx.beginPath();ctx.rect(M.l,top,rw,bottom-top);ctx.clip();
  try{fn();}finally{ctx.restore();}
}

/* ── Axes (X time + Y per channel) ────────────────────────────────────── */
function drawAxes(w,h,vs,ve,s){
  var narrow=(typeof layoutMode!=='undefined'&&layoutMode==='vertical')||w<600;
  var axFont=narrow?'9px monospace':'10px monospace';
  var chFont=narrow?'bold 14px monospace':'bold 18px monospace';
  // X-axis
  ctx.fillStyle=s.getPropertyValue('--lb').trim();ctx.font=axFont;ctx.textAlign='center';
  ctx.strokeStyle=s.getPropertyValue('--ax').trim();ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(M.l,h-M.b);ctx.lineTo(w-M.r,h-M.b);ctx.stroke();
  var st=nice((ve-vs)/8),t=Math.floor(vs/st)*st;
  while(t<=ve){ctx.fillText(fmtT(timeConv(t)),t2x(t),h-M.b+14);t+=st;}
  ctx.textAlign='right';
  ctx.fillText('time ('+timeUnitStr()+')',w-4,h-M.b+4);

  // Y-axes — one per visible channel
  var vc=visChannels(),ch=cH();
  for(var vi=0;vi<vc.length;vi++){
    var ci=vc[vi],y0=cy(vi);
    // Channel label (bold, coloured) — left-aligned on narrow to avoid off-screen overflow
    if(narrow){
      ctx.textAlign='left';ctx.font=chFont;
      ctx.fillStyle=chColors[ci];ctx.fillText(CH[ci],4,y0+4);
    }else{
      ctx.textAlign='right';ctx.font=chFont;
      ctx.fillStyle=chColors[ci];ctx.fillText(CH[ci],M.l-40,y0+4);
    }
    // Tick values — left-aligned on narrow to stay within reduced margin
    ctx.fillStyle=s.getPropertyValue('--lb').trim();ctx.font=axFont;
    var lblX=narrow?4:M.l-12;
    ctx.textAlign=narrow?'left':'right';
    if(ci===0){ctx.fillText(fmtAmp(channelRange(0))+'Hz',lblX,M.t+vi*ch+12);ctx.fillText('0',lblX,y0+ch/2-2);}
    else if(ci===1){var ph=channelRange(1);ctx.fillText(fmtPhase(ph),lblX,M.t+vi*ch+12);ctx.fillText(fmtPhase(ph/2),lblX,y0+4);ctx.fillText('0',lblX,y0+ch/2-2);}
    else if(ci>=2&&ci<=4){var d=gradConv(channelRange(ci));ctx.fillText('\u00b1'+fmtAmp(d)+gradUnitStr(),lblX,M.t+vi*ch+12);ctx.fillText('0',lblX,y0+4);}
    else if(ci===5){ctx.fillText('on',lblX,M.t+vi*ch+12);}
    else if(ci===6){ctx.fillText('ch',lblX,M.t+vi*ch+12);}
    else if(ci===7){ctx.fillText(fmtAmp(channelRange(7))+'%',lblX,M.t+vi*ch+12);ctx.fillText('0',lblX,M.t+(vi+1)*ch-4);}
    else if(ci>=8&&ci<=10){ctx.fillText('\u00b1'+fmtAmp(channelRange(ci))+'s/m',lblX,M.t+vi*ch+12);ctx.fillText('0',lblX,y0+4);}
    else if(ci===11){ctx.fillText('max',lblX,M.t+vi*ch+12);ctx.fillText('min',lblX,M.t+(vi+1)*ch-4);}

    // Small tick marks
    ctx.strokeStyle=s.getPropertyValue('--ax').trim();ctx.lineWidth=0.5;
    ctx.beginPath();ctx.moveTo(M.l-2,M.t+vi*ch);ctx.lineTo(M.l+2,M.t+vi*ch);ctx.stroke();
    ctx.beginPath();ctx.moveTo(M.l-2,y0);ctx.lineTo(M.l+2,y0);ctx.stroke();
    ctx.beginPath();ctx.moveTo(M.l-2,M.t+(vi+1)*ch);ctx.lineTo(M.l+2,M.t+(vi+1)*ch);ctx.stroke();
  }
}

/* ── Derived calculation overlays: PNS and M1 ────────────────────────── */
function drawDerivedChannels(vs,ve,s){
  var ch=cH(),vc=visChannels();
  var viP=-1,viM1x=-1,viM1y=-1,viM1z=-1;
  for(var vi=0;vi<vc.length;vi++){
    if(vc[vi]===7)viP=vi;if(vc[vi]===8)viM1x=vi;if(vc[vi]===9)viM1y=vi;if(vc[vi]===10)viM1z=vi;
  }
  var pnsDrawData=pnsSeriesForView(vs,ve);
  if(pnsDrawData&&viP>=0){
    drawPercentSeries(pnsDrawData.x,viP,7,s.getPropertyValue('--gx').trim(),ch,vs,ve);
    drawPercentSeries(pnsDrawData.y,viP,7,s.getPropertyValue('--gy').trim(),ch,vs,ve);
    drawPercentSeries(pnsDrawData.z,viP,7,s.getPropertyValue('--gz').trim(),ch,vs,ve);
    ctx.setLineDash([5,3]);
    drawPercentSeries(pnsDrawData.n,viP,7,s.getPropertyValue('--fg').trim(),ch,vs,ve);
    ctx.setLineDash([]);
  }
  var m1DrawData=m1SeriesForView(vs,ve);
  if(m1DrawData){
    if(viM1x>=0)drawBipolarSeries(m1DrawData.x,viM1x,8,s.getPropertyValue('--gx').trim(),ch,vs,ve);
    if(viM1y>=0)drawBipolarSeries(m1DrawData.y,viM1y,9,s.getPropertyValue('--gy').trim(),ch,vs,ve);
    if(viM1z>=0)drawBipolarSeries(m1DrawData.z,viM1z,10,s.getPropertyValue('--gz').trim(),ch,vs,ve);
  }
}

/* ── MDH label row (markers drawn by labels.js) ───────────────────────── */
function drawLabelRow(vs,ve,s){
  labelMarkerCount=0;
  if(!chVis[11]||!labelTable)return;
  var vi=visChannels().indexOf(11);if(vi<0)return;
  var ch=cH(),w=mc.width/(window.devicePixelRatio||1);
  rowClip(vi,ch,function(){
    labelMarkerCount=SeqEyesLabels.drawRow(ctx,labelTable,{
      left:M.l,right:w-M.r,top:M.t+vi*ch,height:ch,
      background:s.getPropertyValue('--bg').trim(),foreground:s.getPropertyValue('--fg').trim()
    },vs,ve,t2x);
  });
}

function groupEnvelopeRanges(ranges,maxGapPx){
  var groups=[],group=[];
  for(var i=0;i<ranges.length;i++){
    if(group.length&&ranges[i][0]-group[group.length-1][1]>maxGapPx){groups.push(group);group=[];}
    group.push(ranges[i]);
  }
  if(group.length)groups.push(group);return groups;
}

function drawStepEnvelopeGroups(groups,color,fillAlpha){
  for(var groupIndex=0;groupIndex<groups.length;groupIndex++){
    var ranges=groups[groupIndex];if(!ranges.length)continue;
    ctx.fillStyle=color;ctx.globalAlpha=fillAlpha;ctx.beginPath();ctx.moveTo(ranges[0][0],ranges[0][2]);
    for(var upperIndex=0;upperIndex<ranges.length;upperIndex++){ctx.lineTo(ranges[upperIndex][0],ranges[upperIndex][2]);ctx.lineTo(ranges[upperIndex][1],ranges[upperIndex][2]);}
    for(var lowerIndex=ranges.length-1;lowerIndex>=0;lowerIndex--){ctx.lineTo(ranges[lowerIndex][1],ranges[lowerIndex][3]);ctx.lineTo(ranges[lowerIndex][0],ranges[lowerIndex][3]);}
    ctx.closePath();ctx.fill();
    ctx.strokeStyle=color;ctx.lineWidth=.8;ctx.globalAlpha=.72;ctx.beginPath();ctx.moveTo(ranges[0][0],ranges[0][2]);
    for(var upper=0;upper<ranges.length;upper++){ctx.lineTo(ranges[upper][0],ranges[upper][2]);ctx.lineTo(ranges[upper][1],ranges[upper][2]);}ctx.stroke();
    ctx.globalAlpha=.38;ctx.beginPath();ctx.moveTo(ranges[0][0],ranges[0][3]);
    for(var lower=0;lower<ranges.length;lower++){ctx.lineTo(ranges[lower][0],ranges[lower][3]);ctx.lineTo(ranges[lower][1],ranges[lower][3]);}ctx.stroke();ctx.globalAlpha=1;
  }
}

function drawPercentSeries(series,vi,ci,c,ch,vs,ve){
  if(!series||series.n<(series.kind==='envelope'?1:2))return;
  rowClip(vi,ch,function(){
    var maxA=channelRange(ci),base=M.t+(vi+1)*ch-ch*.08,scale=ch*.84/maxA;
    var clipL=M.l,clipR=mc.width/(window.devicePixelRatio||1)-M.r;
    var plotW=Math.max(1,clipR-clipL);
    if(series.kind==='envelope'){
      derivedEnvelopeCurveCount++;
      var ranges=[];
      var count=forEachEnvelopeRange(series,vs,ve,Math.max(32,Math.ceil(plotW)),function(t0,t1,minValue,maxValue){
        var x0=t2x(t0),x1=t2x(t1),upper=base-maxValue*scale,lower=base-minValue*scale;
        if(isFinite(x0)&&isFinite(x1)&&isFinite(upper)&&isFinite(lower)&&x1>=clipL&&x0<=clipR)ranges.push([Math.max(clipL,x0),Math.min(clipR,x1),upper,lower]);
      });
      derivedRenderPointCount+=count*4;drawStepEnvelopeGroups(groupEnvelopeRanges(ranges,1),c,.12);return;
    }
    var rawLimit=Math.max(64,Math.ceil(plotW*2));
    var fineLimit=Math.max(128,Math.ceil(plotW*8));
    var windowRange=derivedSeriesWindow(series,vs,ve);
    var useFinePns=shouldUseFinePnsRendering(windowRange.count,plotW,vs,ve);
    ctx.strokeStyle=c;ctx.lineWidth=1;ctx.beginPath();
    if(windowRange.count<=rawLimit||useFinePns){
      derivedRawCurveCount++;
      var f=1;
      derivedRenderPointCount+=forEachDerivedPoint(series,vs,ve,useFinePns?fineLimit:rawLimit,function(tv,vv){
        var sx=t2x(tv);if(!isFinite(sx)||sx<clipL||sx>clipR){f=1;return}
        var sy=base-vv*scale;if(!isFinite(sy)){f=1;return}
        if(f){ctx.moveTo(sx,sy);f=0}else ctx.lineTo(sx,sy);
      });
    }else{
      derivedEnvelopeCurveCount++;
      var first=1;
      derivedRenderPointCount+=forEachDerivedRange(series,vs,ve,Math.max(32,Math.ceil(clipR-clipL)),function(tv,_minValue,maxValue){
        var sx=t2x(tv),sy=base-maxValue*scale;
        if(!isFinite(sx)||!isFinite(sy)||sx<clipL||sx>clipR){first=1;return}
        if(first){ctx.moveTo(sx,sy);first=0}else ctx.lineTo(sx,sy);
      });
    }
    ctx.stroke();
  });
}

function shouldUseFinePnsRendering(count,plotW,vs,ve){
  var dur=ve-vs;
  if(seqTiming&&seqTiming.trTimeSec>0&&dur<=seqTiming.trTimeSec*10.5)return true;
  return count<=Math.max(256,Math.ceil(plotW*12));
}

function drawBipolarSeries(series,vi,ci,c,ch,vs,ve){
  if(!series||series.n<(series.kind==='envelope'?1:2))return;
  rowClip(vi,ch,function(){
    var maxA=channelRange(ci),y=cy(vi),scale=ch*.4/maxA;
    var clipL=M.l,clipR=mc.width/(window.devicePixelRatio||1)-M.r;
    if(series.kind==='envelope'){
      derivedEnvelopeCurveCount++;
      var envelopeRanges=[];
      var envelopeCount=forEachEnvelopeRange(series,vs,ve,Math.max(32,Math.ceil(clipR-clipL)),function(t0,t1,minValue,maxValue){
        var x0=t2x(t0),x1=t2x(t1),upper=y-maxValue*scale,lower=y-minValue*scale;
        if(isFinite(x0)&&isFinite(x1)&&isFinite(upper)&&isFinite(lower)&&x1>=clipL&&x0<=clipR)envelopeRanges.push([Math.max(clipL,x0),Math.min(clipR,x1),upper,lower]);
      });
      derivedRenderPointCount+=envelopeCount*4;drawStepEnvelopeGroups(groupEnvelopeRanges(envelopeRanges,1),c,.14);return;
    }
    var rawLimit=Math.max(128,Math.ceil((clipR-clipL)*8));
    if(derivedSeriesWindow(series,vs,ve).count<=rawLimit){
      derivedRawCurveCount++;
      ctx.strokeStyle=c;ctx.lineWidth=1;ctx.beginPath();var f=1;
      derivedRenderPointCount+=forEachDerivedPoint(series,vs,ve,rawLimit,function(tv,vv){
        var sx=t2x(tv);if(!isFinite(sx)||sx<clipL||sx>clipR){f=1;return}
        var sy=y-vv*scale;if(!isFinite(sy)){f=1;return}
        if(f){ctx.moveTo(sx,sy);f=0}else ctx.lineTo(sx,sy);
      });
      ctx.stroke();
    }else{
      derivedEnvelopeCurveCount++;
      var ranges=[];
      var rangeCount=forEachDerivedRange(series,vs,ve,Math.max(32,Math.ceil(clipR-clipL)),function(tv,minValue,maxValue){
        var sx=t2x(tv),upper=y-maxValue*scale,lower=y-minValue*scale;
        if(isFinite(sx)&&isFinite(upper)&&isFinite(lower)&&sx>=clipL&&sx<=clipR)ranges.push([sx,upper,lower]);
      });
      derivedRenderPointCount+=rangeCount*2;
      if(ranges.length){
        ctx.fillStyle=c;ctx.globalAlpha=.14;ctx.beginPath();
        ctx.moveTo(ranges[0][0],ranges[0][1]);
        for(var ri=1;ri<ranges.length;ri++)ctx.lineTo(ranges[ri][0],ranges[ri][1]);
        for(var rj=ranges.length-1;rj>=0;rj--)ctx.lineTo(ranges[rj][0],ranges[rj][2]);
        ctx.closePath();ctx.fill();
        ctx.globalAlpha=.65;ctx.strokeStyle=c;ctx.lineWidth=.8;
        ctx.beginPath();ctx.moveTo(ranges[0][0],(ranges[0][1]+ranges[0][2])*.5);
        for(var rk=1;rk<ranges.length;rk++)ctx.lineTo(ranges[rk][0],(ranges[rk][1]+ranges[rk][2])*.5);
        ctx.stroke();ctx.globalAlpha=1;
      }
    }
  });
}

/* ═══════════════════════════════════════════════════════════════════════
   Block waveform rendering
   ═══════════════════════════════════════════════════════════════════════ */
function drawBlocks(vs,ve,s){
  var range=visibleBlockRange(vs,ve);if(range.start>=range.end)return;
  var ch=cH(),vc=visChannels(),rows=[-1,-1,-1,-1,-1,-1,-1];
  for(var vi=0;vi<vc.length;vi++)if(vc[vi]>=0&&vc[vi]<=6)rows[vc[vi]]=vi;
  var colors={
    rf:s.getPropertyValue('--rf').trim(),rff:s.getPropertyValue('--rff').trim(),
    gx:s.getPropertyValue('--gx').trim(),gy:s.getPropertyValue('--gy').trim(),gz:s.getPropertyValue('--gz').trim(),
    adc:s.getPropertyValue('--adc').trim(),adf:s.getPropertyValue('--adf').trim(),
    tr:s.getPropertyValue('--tr').trim(),fg:s.getPropertyValue('--fg').trim()
  };
  var pixelBudget=Math.max(1,Math.floor(plotWidth()));
  var overview=selectWaveformOverview(waveformOverview,range.start,range.end,pixelBudget);
  function useOverview(key){return !!overview&&waveformVisiblePointCount(waveformOverview,key,range.start,range.end)>pixelBudget;}
  var gradVisible={gx:waveformVisibleGradientPointCount(BL,'gx',range.start,range.end,vs,ve),
    gy:waveformVisibleGradientPointCount(BL,'gy',range.start,range.end,vs,ve),
    gz:waveformVisibleGradientPointCount(BL,'gz',range.start,range.end,vs,ve)};
  function useGradientOverview(key){return !!overview&&gradVisible[key]>pixelBudget*8;}
  var rfPoints=waveformVisiblePointCount(waveformOverview,'rf',range.start,range.end),rfEvents=waveformVisiblePointCount(waveformOverview,'rfEvents',range.start,range.end);
  var aggregateRf=!!overview&&rfEvents>pixelBudget*2,reduceRf=aggregateRf||rfPoints>pixelBudget*8;
  var overviewUse={rf:reduceRf,phase:useOverview('phase'),gx:useGradientOverview('gx'),gy:useGradientOverview('gy'),gz:useGradientOverview('gz'),adc:useOverview('adc')};
  var dense=overviewUse.rf||overviewUse.phase||overviewUse.gx||overviewUse.gy||overviewUse.gz||overviewUse.adc;
  waveformOverviewActive=dense;
  setViewerNotice('dense',dense?'Dense overview mode is active. Zoom in for full waveform detail.':null);
  // Raw level draws whatever the transport delivered, so this is where an
  // over-reduced view has to be refilled with samples clipped to the viewport.
  // Keyed on the waveform rows specifically: phase or ADC switching to the
  // overview says nothing about the gradients, which may still be drawing
  // transported samples and still be the thing that looks wrong.
  var rawWaveformRows=!(overviewUse.gx&&overviewUse.gy&&overviewUse.gz&&reduceRf);
  if(rawWaveformRows)waveformDetailForView(vs,ve,pixelBudget,range.start,range.end);
  else activeWaveformDetail=null;
  if(rows[0]>=0){if(aggregateRf)drawRfOverview(overview,rows[0],ch,colors,vs,ve);else drawRfBlocks(range.start,range.end,rows[0],ch,colors,vs,ve,pixelBudget*8);}
  if(rows[1]>=0){if(overviewUse.phase)drawPhaseSampled(range.start,range.end,rows[1],ch,colors,vs,ve,pixelBudget);else drawPhaseBlocks(range.start,range.end,rows[1],ch,colors,vs,ve);}
  // Band first: where it covers the view it is the accurate representation, and
  // the block polyline would be drawing an already-reduced transport instead.
  var band=waveformBandForView(vs,ve);
  var gradKeys=['gx','gy','gz'];
  for(var gi=0;gi<3;gi++){
    var row=rows[2+gi],key=gradKeys[gi];
    if(row<0)continue;
    if(band)drawGradientBand(band,gi,key,row,2+gi,ch,colors[key],vs,ve);
    else if(overviewUse[key])drawGradientOverview(overview,key,row,2+gi,ch,colors[key],vs,ve);
    else drawGradientBlocks(range.start,range.end,key,row,2+gi,ch,colors[key],vs,ve);
  }
  if(rows[5]>=0){if(overviewUse.adc)drawAdcOverview(overview,rows[5],ch,colors,vs,ve);else drawAdcBlocks(range.start,range.end,rows[5],ch,colors,vs,ve);}
  if(rows[6]>=0&&range.end-range.start<=pixelBudget)drawTriggerBlocks(range.start,range.end,rows[6],ch,colors,vs,ve);
}

function drawRfOverview(summary,vi,ch,colors,vs,ve){
  var y=cy(vi),base=y+ch*.45,scale=ch*.9/channelRange(0),pixelCount=Math.max(1,Math.ceil(plotWidth()));
  var bins=binRfEvents(waveformOverview.rfEvents,vs,ve,pixelCount,2),series=waveformOverview.rfEvents;
  rowClip(vi,ch,function(){
    ctx.fillStyle=colors.rf;ctx.globalAlpha=.28;
    for(var bin=0;bin<bins.peak.length;bin++){
      if(bins.events[bin]<1||bins.peak[bin]<=0)continue;
      var mean=Math.min(bins.peak[bin],bins.area[bin]/bins.secondsPerPixel),x=t2x(vs+(bin+.5)*bins.secondsPerPixel);
      if(mean>0)ctx.fillRect(x-.5,base-mean*scale,1,Math.max(1,mean*scale));
    }
    ctx.globalAlpha=.75;ctx.strokeStyle=colors.rf;ctx.lineWidth=1.1;
    for(var peakBin=0;peakBin<bins.peak.length;peakBin++){
      if(bins.events[peakBin]<1||bins.peak[peakBin]<=0)continue;
      var leftX=t2x(bins.occupiedStart[peakBin]),rightX=t2x(bins.occupiedEnd[peakBin]),peakX=t2x(bins.peakTime[peakBin]);
      if(rightX-leftX<2){var centerX=(leftX+rightX)*.5;leftX=centerX-1;rightX=centerX+1;}
      peakX=Math.max(leftX+.25,Math.min(rightX-.25,peakX));
      ctx.beginPath();ctx.moveTo(leftX,base);ctx.lineTo(peakX,base-bins.peak[peakBin]*scale);ctx.lineTo(rightX,base);ctx.stroke();
      rfOverviewBucketCount++;rfRenderPointCount+=3;
    }
    ctx.globalAlpha=1;
    for(var wi=0;wi<bins.wide.length;wi++){
      var rf=series.waveforms[bins.wide[wi]],x0=t2x(Math.max(vs,rf.s)),x1=t2x(Math.min(ve,rf.s+rf.d));
      ctx.fillStyle=colors.rff;ctx.fillRect(x0,y-ch*.45,Math.max(1,x1-x0),ch*.9);
      var n=Math.min(rf.t?rf.t.length:0,rf.m?rf.m.length:0),pointBudget=Math.max(8,Math.ceil(Math.max(1,x1-x0)*4)),first=true;
      ctx.strokeStyle=colors.rf;ctx.lineWidth=1.1;ctx.beginPath();
      var emitted=rf.bp?appendBlockRfPath(rf,base,scale):forEachWaveformPoint(rf.t,rf.m,pointBudget,function(time,value){var sx=t2x(time),sy=base-value*scale;if(first){ctx.moveTo(sx,sy);first=false;}else ctx.lineTo(sx,sy);});
      if(emitted>1)ctx.stroke();rfRenderPointCount+=emitted;if(n<=pointBudget)rfRawCurveCount++;else rfReducedCurveCount++;
    }
  });
}

function appendBlockRfPath(rf,base,scale){
  var amplitude=isFinite(rf.pk)?rf.pk:(rf.m&&rf.m.length?Math.abs(rf.m[0]):0),top=base-amplitude*scale,x0=t2x(rf.s),x1=t2x(rf.s+rf.d);
  ctx.moveTo(x0,base);ctx.lineTo(x0,top);ctx.lineTo(x1,top);ctx.lineTo(x1,base);return 4;
}

function drawPhaseSampled(start,end,vi,ch,colors,vs,ve,maxPoints){
  var prefix=waveformOverview.pointPrefix.phase,first=prefix[start],last=prefix[end],count=last-first;
  if(count<=0)return;
  var y=cy(vi),scale=ch*.9/channelRange(1),sampleCount=Math.min(maxPoints,count),sampleStep=count/sampleCount;
  rowClip(vi,ch,function(){
    for(var sampleIndex=0;sampleIndex<sampleCount;sampleIndex++){
      var ordinal=Math.min(last-1,Math.floor(first+(sampleIndex+.5)*sampleStep)),lo=start,hi=end;
      while(lo<hi){var mid=(lo+hi)>>1;if(prefix[mid+1]<=ordinal)lo=mid+1;else hi=mid;}
      if(lo>=end)continue;
      var block=BL[lo],rf=block.rf,phaseTime=rf&&(rf.pt||rf.t),rfCount=phaseTime&&rf.p?Math.min(phaseTime.length,rf.p.length):0;
      var local=ordinal-prefix[lo],time=NaN,value=NaN,isAdc=false;
      if(local<rfCount){time=phaseTime[local];value=rf.p[local];}
      else if(block.adc&&block.adc.n>1){
        var adc=block.adc,adcStep=Math.max(1,Math.ceil(adc.n/200)),adcSample=(local-rfCount)*adcStep;
        var adcStart=adc.s+adc.d,adcEnd=adcStart+adc.n*adc.dw;
        time=adcSample<adc.n?adcStart+(adcSample+.5)*adc.dw:adcEnd;
        value=((adc.po||0)+6.283185*(adc.fo||0)*(time-adcStart))%6.28318;value=(value+6.28318)%6.28318;isAdc=true;
      }
      if(!isFinite(time)||!isFinite(value)||time<vs||time>ve)continue;
      ctx.fillStyle=isAdc?colors.adc:colors.rf;
      ctx.fillRect(t2x(time)-.5,y+ch*.45-value*scale-.5,1,1);
    }
  });
}

function drawGradientOverview(summary,key,vi,ci,ch,color,vs,ve){
  var level=summary.level,minValues=level[key+'Min'],maxValues=level[key+'Max'],startValues=level[key+'Start'],endValues=level[key+'End'],y=cy(vi),scale=ch*.4/channelRange(ci);
  rowClip(vi,ch,function(){
    var ranges=[];
    for(var i=summary.first;i<summary.last;i++){
      if(endValues[i]<vs||startValues[i]>ve||minValues[i]===Infinity)continue;
      var x0=t2x(Math.max(vs,startValues[i])),x1=t2x(Math.min(ve,endValues[i]));
      ranges.push([x0,x1,y-maxValues[i]*scale,y-minValues[i]*scale]);
    }
    drawStepEnvelopeGroups(groupEnvelopeRanges(ranges,1),color,.14);
  });
}

function drawAdcOverview(summary,vi,ch,colors,vs,ve){
  var level=summary.level,y=cy(vi);
  rowClip(vi,ch,function(){
    ctx.fillStyle=colors.adf;ctx.strokeStyle=colors.adc;ctx.lineWidth=1;ctx.beginPath();var hasRect=false;
    for(var i=summary.first;i<summary.last;i++){
      if(level.adcStart[i]===Infinity||level.adcEnd[i]<vs||level.adcStart[i]>ve)continue;
      var x0=t2x(Math.max(vs,level.adcStart[i])),x1=t2x(Math.min(ve,level.adcEnd[i]));
      ctx.rect(x0,y-ch*.28,Math.max(1,x1-x0),ch*.56);hasRect=true;
    }
    if(hasRect){ctx.fill();ctx.stroke();}
  });
}

function visibleBlockRange(vs,ve){
  var lo=0,hi=BL.length,mid;
  while(lo<hi){mid=(lo+hi)>>1;if(BL[mid].s+BL[mid].d<vs)lo=mid+1;else hi=mid;}
  var start=lo;hi=BL.length;
  while(lo<hi){mid=(lo+hi)>>1;if(BL[mid].s<=ve)lo=mid+1;else hi=mid;}
  return{start:Math.max(0,start-1),end:Math.min(BL.length,lo+1)};
}

function drawRfBlocks(start,end,vi,ch,colors,vs,ve,maxPoints){
  var y=cy(vi),scale=ch*.9/channelRange(0);
  rowClip(vi,ch,function(){
    var visibleEvents=[];
    for(var bi=start;bi<end;bi++){
      var rf=blockAt(BL,bi).rf;if(!rf||rf.s+rf.d<vs||rf.s>ve)continue;
      visibleEvents.push(rf);
    }
    var pointBudget=Math.max(4,Math.floor((maxPoints||Infinity)/Math.max(1,visibleEvents.length)));
    ctx.strokeStyle=colors.rf;ctx.lineWidth=1.1;ctx.beginPath();var hasPath=false;
    for(var eventIndex=0;eventIndex<visibleEvents.length;eventIndex++){
      var rf=visibleEvents[eventIndex];
      var x0=t2x(rf.s),x1=t2x(rf.s+rf.d);
      ctx.fillStyle=colors.rff;ctx.fillRect(x0,y-ch*.45,x1-x0,ch*.9);
      if(!rf.t||!rf.m||rf.t.length<2)continue;
      var n=Math.min(rf.t.length,rf.m.length);
      var first=true,emitted=rf.bp?appendBlockRfPath(rf,y+ch*.45,scale):forEachWaveformPoint(rf.t,rf.m,pointBudget,function(time,value){
        var sx=t2x(time),sy=y+ch*.45-value*scale;if(first){ctx.moveTo(sx,sy);first=false;}else ctx.lineTo(sx,sy);
      });
      rfRenderPointCount+=emitted;if(n<=pointBudget)rfRawCurveCount++;else rfReducedCurveCount++;hasPath=hasPath||emitted>1;
    }
    if(hasPath)ctx.stroke();
  });
}

function drawPhaseBlocks(start,end,vi,ch,colors,vs,ve){
  var y=cy(vi),scale=ch*.9/channelRange(1);
  rowClip(vi,ch,function(){
    ctx.strokeStyle=colors.rf;ctx.lineWidth=.8;ctx.beginPath();var hasRf=false;
    for(var bi=start;bi<end;bi++){
      var rf=blockAt(BL,bi).rf,phaseTime=rf&&(rf.pt||rf.t);if(!rf||!rf.p||!phaseTime||rf.s+rf.d<vs||rf.s>ve)continue;
      var n=Math.min(phaseTime.length,rf.p.length);
      for(var i=0;i<n;i++){
        var sx=t2x(phaseTime[i]),sy=y+ch*.45-rf.p[i]*scale;
        if(i===0)ctx.moveTo(sx,sy);else ctx.lineTo(sx,sy);
      }
      hasRf=hasRf||n>1;
    }
    if(hasRf)ctx.stroke();

    ctx.strokeStyle=colors.adc;ctx.lineWidth=.8;ctx.beginPath();var hasAdc=false;
    var clipL=M.l,clipR=mc.width/(window.devicePixelRatio||1)-M.r;
    for(var bj=start;bj<end;bj++){
      var adc=BL[bj].adc;if(!adc||adc.n<=1)continue;
      var t0=adc.s+adc.d,nAdc=adc.n,te=t0+nAdc*adc.dw;
      if(te<=vs||t0>=ve)continue;
      var step=Math.max(1,Math.ceil(nAdc/200)),first=true,fo=adc.fo||0,po=adc.po||0;
      for(var sample=0;sample<=nAdc;sample+=step){
        var t=(sample<nAdc)?t0+(sample+.5)*adc.dw:te;
        var phase=((po+6.283185*fo*(t-t0))%6.28318+6.28318)%6.28318;
        var x=t2x(t);if(x<clipL||x>clipR){first=true;continue;}
        var py=y+ch*.45-phase*scale;
        if(first){ctx.moveTo(x,py);first=false;}else ctx.lineTo(x,py);
        hasAdc=true;
      }
    }
    if(hasAdc)ctx.stroke();ctx.setLineDash([]);
  });
}

/**
 * Draw one gradient channel as a min/max band.
 *
 * Used where the view holds more samples than pixels: each column is filled
 * between the extremes the waveform actually reached while crossing it, so the
 * shape stays truthful without asserting a path between samples that are not
 * adjacent.  Empty columns break the shape rather than being drawn at zero.
 */
function drawGradientBand(band,channelIndex,key,vi,ci,ch,color,vs,ve){
  var y=cy(vi),scale=ch*.4/channelRange(ci);
  var span=band.endSec-band.startSec;if(!(span>0))return;
  var perColumn=span/band.columns;
  var first=Math.max(0,Math.floor((vs-band.startSec)/perColumn));
  var last=Math.min(band.columns-1,Math.ceil((ve-band.startSec)/perColumn));
  rowClip(vi,ch,function(){
    ctx.fillStyle=color;ctx.globalAlpha=.55;ctx.beginPath();var drew=false;
    for(var c=first;c<=last;c++){
      var col=bandColumn(band,channelIndex,c);if(!col)continue;
      var x0=t2x(band.startSec+c*perColumn),x1=t2x(band.startSec+(c+1)*perColumn);
      var w=Math.max(x1-x0,.75);
      var yTop=y-col.hi*scale,yBottom=y-col.lo*scale;
      // A flat run would be an invisible zero-height rectangle.
      ctx.rect(x0,yTop,w,Math.max(yBottom-yTop,.75));drew=true;
      gradViewPointCount++;
    }
    if(drew)ctx.fill();
    ctx.globalAlpha=1;
  });
}

function drawGradientBlocks(start,end,key,vi,ci,ch,color,vs,ve){
  var y=cy(vi),scale=ch*.4/channelRange(ci);
  rowClip(vi,ch,function(){
    ctx.strokeStyle=color;ctx.lineWidth=1;ctx.beginPath();var hasPath=false;
    for(var bi=start;bi<end;bi++){
      var g=blockAt(BL,bi)[key];if(!g||g.ty==='none'||!g.t||!g.w||g.t.length<2)continue;
      var n=Math.min(g.t.length,g.w.length);
      if(n<2)continue;
      if(g.t[n-1]<vs||g.t[0]>ve)continue;
      for(var i=0;i<n;i++){
        var sx=t2x(g.t[i]),sy=y-g.w[i]*scale;
        if(i===0)ctx.moveTo(sx,sy);else ctx.lineTo(sx,sy);
        // Counted per visible point, not per event: an over-reduced waveform
        // still draws a whole long event, it just has almost nothing in view.
        if(g.t[i]>=vs&&g.t[i]<=ve)gradViewPointCount++;
      }
      hasPath=true;
    }
    if(hasPath)ctx.stroke();
  });
}

function drawAdcBlocks(start,end,vi,ch,colors,vs,ve){
  var y=cy(vi),labels=[];
  rowClip(vi,ch,function(){
    ctx.beginPath();var hasRect=false;
    for(var bi=start;bi<end;bi++){
      var adc=BL[bi].adc;if(!adc)continue;
      var eventStart=adc.s+adc.d,eventEnd=eventStart+adc.n*adc.dw;
      if(eventEnd<=vs||eventStart>=ve)continue;
      var x0=t2x(Math.max(eventStart,vs)),x1=t2x(Math.min(eventEnd,ve));
      ctx.rect(x0,y-ch*.28,x1-x0,ch*.56);hasRect=true;
      if(x1-x0>30)labels.push({text:adc.n+'pts',x:(x0+x1)/2});
    }
    if(hasRect){ctx.fillStyle=colors.adf;ctx.fill();ctx.strokeStyle=colors.adc;ctx.lineWidth=1;ctx.stroke();}
    ctx.fillStyle=colors.fg;ctx.font='9px monospace';ctx.textAlign='center';
    for(var li=0;li<labels.length;li++)ctx.fillText(labels[li].text,labels[li].x,y+3);
  });
}

function drawTriggerBlocks(start,end,vi,ch,colors,vs,ve){
  var y=cy(vi),labels=[];
  rowClip(vi,ch,function(){
    ctx.fillStyle=colors.tr;ctx.beginPath();var hasTrigger=false;
    for(var bi=start;bi<end;bi++){
      var triggers=BL[bi].trg;if(!triggers)continue;
      for(var ti=0;ti<triggers.length;ti++){
        var tg=triggers[ti],eventStart=tg.s+tg.d,eventEnd=eventStart+tg.dr;
        if(eventEnd<vs||eventStart>ve)continue;
        var x=t2x((eventStart+eventEnd)/2);
        ctx.moveTo(x,y-ch*.05);ctx.lineTo(x-5,y+ch*.05);ctx.lineTo(x+5,y+ch*.05);ctx.closePath();
        labels.push({text:'ch'+tg.c,x:x});hasTrigger=true;
      }
    }
    if(hasTrigger)ctx.fill();ctx.font='8px monospace';ctx.textAlign='center';
    for(var li=0;li<labels.length;li++)ctx.fillText(labels[li].text,labels[li].x,y+ch*.28);
  });
}


/* ══ kspace.js ══ */
/* Camera presets, declared first because the remembered projection is
   validated against this list and seeds the opening rotation. */
var K_VIEWS=["3d","xy","xz","yz"];
function kProjectionAngles(view){
  if(view==="xy")return{x:0,y:0};
  if(view==="xz")return{x:-Math.PI/2,y:0};
  if(view==="yz")return{x:0,y:Math.PI/2};
  return{x:-0.5,y:0.7};   // 3d — default perspective
}
var kOpen=false, kView=SeqEyesPrefs.getEnum(SeqEyesPrefs.KEYS.kspaceProjection,K_VIEWS,"3d");
var kSpaceTrajectoryDrawCount=0,kSpaceOverlayDrawCount=0;
/**
 * Pan is a screen offset in CSS pixels, applied after rotation; the rotation
 * pivot is k = 0 and never moves.
 *
 * These used to be one world-space point that was both the pivot and whatever
 * sat at canvas centre, so panning relocated the pivot and a later rotation
 * swung the cloud around empty space beside it.  Separating them costs the
 * ability to orbit an off-centre feature, which is recorded as a deliberate
 * trade in plans/todo/KSPACE_ROTATION_CENTER.md.
 */
var kPanX=0, kPanY=0, kScl=1;
var kAutoFit=true;
var _kOpeningAngles=kProjectionAngles(kView);
var kRotX=_kOpeningAngles.x, kRotY=_kOpeningAngles.y;   // matches the restored projection
var kDragging=false, kDragPrev=null, kDragBtn=0;
/**
 * Pending coalesced drag redraw.  A drag updates the rotation on every
 * mousemove but only needs one draw per displayed frame; the frames in between
 * are overwritten before anyone sees them.  The inertial path is already
 * requestAnimationFrame-driven, so this only brings the drag into line with it.
 */
var _kDragRaf=0;
var kCanvas=document.getElementById("kc"), kCtx=kCanvas.getContext("2d");
/* Clamped to the slider's own range so a hand-edited key cannot produce a dot
   size the control has no position for. */
var kDotSize=Math.max(1,Math.min(12,Math.round(SeqEyesPrefs.getNum(SeqEyesPrefs.KEYS.kspaceDotSize,2)))),
    kUnit=SeqEyesPrefs.getEnum(SeqEyesPrefs.KEYS.kspaceUnit,["cyc","rad"],"cyc");   // cyc=1/m, rad=rad/m

// ── Smooth animation targets ──────────────────────────────────────────
var _tRotX=kRotX, _tRotY=kRotY, _tScl=kScl, _tPanX=kPanX, _tPanY=kPanY;
var _kAnimId=null;
var _kEasing=0.12;  // higher = snappier, lower = smoother (0.06–0.20)

function startKSpaceAnim() {
  if (_kAnimId || kDragging) return;
  function tick() {
    var changed = false;
    var eps = 0.0005;
    if (Math.abs(_tRotX - kRotX) > eps)  { kRotX += (_tRotX - kRotX) * _kEasing; changed = true; }
    if (Math.abs(_tRotY - kRotY) > eps)  { kRotY += (_tRotY - kRotY) * _kEasing; changed = true; }
    if (Math.abs(_tScl  - kScl)  > 0.001){ kScl  += (_tScl  - kScl)  * _kEasing; changed = true; }
    if (Math.abs(_tPanX - kPanX) > 0.01) { kPanX += (_tPanX - kPanX) * _kEasing; changed = true; }
    if (Math.abs(_tPanY - kPanY) > 0.01) { kPanY += (_tPanY - kPanY) * _kEasing; changed = true; }
    if (changed) {
      drawKsFast();
      _kAnimId = requestAnimationFrame(tick);
    } else {
      // Snap to exact targets
      kRotX=_tRotX; kRotY=_tRotY; kScl=_tScl; kPanX=_tPanX; kPanY=_tPanY;
      _kAnimId = null;
      drawKsFast();   // no longer moving: redraw the complete cloud
    }
  }
  _kAnimId = requestAnimationFrame(tick);
}

function setKSpaceTarget(rx, ry, s, panX, panY, instant) {
  if (instant) {
    kRotX=_tRotX=rx; kRotY=_tRotY=ry; kScl=_tScl=s; kPanX=_tPanX=panX; kPanY=_tPanY=panY;
    drawKs();
  } else {
    _tRotX=rx; _tRotY=ry; _tScl=s; _tPanX=panX; _tPanY=panY;
    startKSpaceAnim();
  }
}
function kUnitLabel(){return kUnit==="cyc"?"Unit: 1/m":"Unit: rad/m";}
var kDotSlider=document.getElementById("kdot"),kUnitBtn=document.getElementById("kunit");
kDotSlider.value=String(kDotSize);
kUnitBtn.textContent=kUnitLabel();
kDotSlider.oninput=function(){
  kDotSize=parseInt(this.value);SeqEyesPrefs.set(SeqEyesPrefs.KEYS.kspaceDotSize,kDotSize);drawKs();
};
kUnitBtn.onclick=function(){
  kUnit=kUnit==="cyc"?"rad":"cyc";this.textContent=kUnitLabel();
  SeqEyesPrefs.set(SeqEyesPrefs.KEYS.kspaceUnit,kUnit);drawKs();
};

/* ── Theme selector (toolbar) ─────────────────────────────────────── */
var themeSelect=document.getElementById("theme");
var systemThemeQuery=(typeof window.matchMedia==="function")?window.matchMedia("(prefers-color-scheme: dark)"):null;
var inVsCode=!!vscApi;
function clearThemeClasses(){
  var b=document.body,rm=[];
  b.classList.forEach(function(c){if(c.indexOf("theme-")===0)rm.push(c);});
  rm.forEach(function(c){b.classList.remove(c);});
}
function redrawAfterThemeChange(){
  mmCache=null;
  draw();drawKs();drawMinimap();
  if(typeof SeqEyesPanel!=='undefined')SeqEyesPanel.onThemeChanged();
}
function applyThemeChoice(value,persist){
  if(!value)value="system";
  clearThemeClasses();
  if(value!=="system"){
    document.body.classList.add("theme-"+value);
  }else if(!inVsCode){
    document.body.classList.add(systemThemeQuery&&systemThemeQuery.matches?"theme-github":"theme-githublight");
  }
  if(themeSelect&&themeSelect.value!==value)themeSelect.value=value;
  if(persist)SeqEyesPrefs.set(SeqEyesPrefs.KEYS.theme,value);
  redrawAfterThemeChange();
}
if(themeSelect){
  var savedTheme=SeqEyesPrefs.get(SeqEyesPrefs.KEYS.theme)||"system";
  if(!themeSelect.querySelector('option[value="'+savedTheme+'"]'))savedTheme="system";
  themeSelect.onchange=function(){applyThemeChoice(this.value,true);};
  applyThemeChoice(savedTheme,false);
}
if(systemThemeQuery){
  var onSystemTheme=function(){if(!themeSelect||themeSelect.value==="system")applyThemeChoice("system",false);};
  if(systemThemeQuery.addEventListener)systemThemeQuery.addEventListener("change",onSystemTheme);
  else if(systemThemeQuery.addListener)systemThemeQuery.addListener(onSystemTheme);
}

/* ═══════════════════════════════════════════════════════════════════════
   WebGL state
   ═══════════════════════════════════════════════════════════════════════ */
var gl=null, glProgram=null, glBuf=null, glN=0;
/* Decimation index buffer.  WebGL caps a vertex attribute stride at 255 bytes
   and this buffer is 16 bytes a point, so `16*stride` is rejected outright for
   any stride above 15 — silently, since a failed vertexAttribPointer only sets
   an error nobody reads.  The attribute then keeps its previous unstrided
   setup while the draw range is still scaled down, so what reaches the screen
   is one contiguous run of the acquisition rather than a thinned cloud: a slab
   at one end of the encode.  Selecting the same points through an index buffer
   has no such limit. */
var glIdxBuf=null, glUint32Indices=false;
var _idxFirst=-1, _idxCount=-1, _idxStride=-1, _idxN=0;
/* Why the GPU layer has nothing to draw, or null when it is healthy.  A
   failure here used to be a console warning at most, so the panel opened
   with its axes and no points — indistinguishable from a sequence whose
   trajectory never arrived. */
var kGpuFailure=null;
var glAttribPos=-1, glAttribTime=-1;
var glU_cy=-1,glU_sy=-1,glU_cx=-1,glU_sx=-1,glU_pan=-1,glU_scale=-1;
var glU_halfRes=-1,glU_tMin=-1,glU_tMax=-1,glU_dot=-1,glU_color=-1;

// ── Cached bounds (computed once when data is uploaded) ──────────────
var _kBxmin=0,_kBxmax=0,_kBymin=0,_kBymax=0,_kBzmin=0,_kBzmax=0,_kBrng=0;
var _kBoundsDirty=true;  // set true when new data arrives

function initWebGL(){
  var c=document.getElementById("kg");
  gl=c.getContext("webgl2",{antialias:true,alpha:true,premultipliedAlpha:false})
     ||c.getContext("webgl",{antialias:true,alpha:true,premultipliedAlpha:false});
  if(!gl){
    console.warn("[SeqEyes] WebGL unavailable");
    kGpuFailure="this viewer has no WebGL context, so K\u2011space points cannot be drawn";
    return false;
  }
  // A lost context blanks every later frame in silence; say so instead.
  c.addEventListener("webglcontextlost",function(ev){
    ev.preventDefault();
    gl=null;glProgram=null;glBuf=null;glN=0;
    kGpuFailure="the graphics context was lost while drawing K\u2011space";
    if(typeof drawKs==="function")drawKs();
  },false);
  // WebGL2 always has 32-bit indices; WebGL1 needs the extension for a cloud
  // longer than 65535 points, which every sequence reaching the stride has.
  glUint32Indices=(typeof WebGL2RenderingContext!=='undefined'&&gl instanceof WebGL2RenderingContext)
    ||!!gl.getExtension('OES_element_index_uint');
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);

  var vs=gl.createShader(gl.VERTEX_SHADER), fs=gl.createShader(gl.FRAGMENT_SHADER);
  gl.shaderSource(vs,'\
    attribute vec3 aPos; attribute float aTime;\
    uniform float uCy,uSy,uCx,uSx,uScale;\
    uniform vec2 uPan; uniform vec2 uHalfRes;\
    uniform float uTMin,uTMax,uDot;\
    varying float vVis;\
    void main(){\
      float dx=aPos.x,dy=aPos.y,dz=aPos.z;\
      float rx=dx*uCy-dz*uSy;\
      float rz=dx*uSy+dz*uCy;\
      float ry=dy*uCx-rz*uSx;\
      float sx=(rx*uScale+uPan.x)/uHalfRes.x;\
      float sy=(ry*uScale-uPan.y)/uHalfRes.y;\
      vVis=(aTime>=uTMin&&aTime<=uTMax)?1.0:-1.0;\
      gl_Position=vec4(sx,sy,0.0,1.0);\
      gl_PointSize=vVis>0.0?uDot:0.0;\
    }');
  gl.shaderSource(fs,'\
    precision mediump float;\
    uniform vec4 uColor; varying float vVis;\
    void main(){\
      if(vVis<0.0)discard;\
      float d=length(gl_PointCoord-vec2(0.5));\
      float a=1.0-smoothstep(0.40,0.50,d);\
      gl_FragColor=vec4(uColor.rgb,uColor.a*a);\
    }');
  gl.compileShader(vs);if(!gl.getShaderParameter(vs,gl.COMPILE_STATUS)){kGpuFailure="the K\u2011space vertex shader did not compile";console.warn("[SeqEyes] VS:",gl.getShaderInfoLog(vs));return false;}
  gl.compileShader(fs);if(!gl.getShaderParameter(fs,gl.COMPILE_STATUS)){kGpuFailure="the K\u2011space fragment shader did not compile";console.warn("[SeqEyes] FS:",gl.getShaderInfoLog(fs));return false;}
  glProgram=gl.createProgram();
  gl.attachShader(glProgram,vs);gl.attachShader(glProgram,fs);
  gl.linkProgram(glProgram);
  if(!gl.getProgramParameter(glProgram,gl.LINK_STATUS)){kGpuFailure="the K\u2011space shader program did not link";console.warn("[SeqEyes] Link:",gl.getProgramInfoLog(glProgram));return false;}

  glAttribPos=gl.getAttribLocation(glProgram,"aPos");
  glAttribTime=gl.getAttribLocation(glProgram,"aTime");
  glU_cy=gl.getUniformLocation(glProgram,"uCy");glU_sy=gl.getUniformLocation(glProgram,"uSy");
  glU_cx=gl.getUniformLocation(glProgram,"uCx");glU_sx=gl.getUniformLocation(glProgram,"uSx");
  glU_pan=gl.getUniformLocation(glProgram,"uPan");glU_scale=gl.getUniformLocation(glProgram,"uScale");
  glU_halfRes=gl.getUniformLocation(glProgram,"uHalfRes");glU_dot=gl.getUniformLocation(glProgram,"uDot");
  glU_tMin=gl.getUniformLocation(glProgram,"uTMin");glU_tMax=gl.getUniformLocation(glProgram,"uTMax");
  glU_color=gl.getUniformLocation(glProgram,"uColor");
  return !!(kDragging||_kTouchActive||_kAnimId);
}

/** Points to keep on screen while the camera is moving. */
var KSPACE_MOVING_POINT_TARGET = 600000;

/**
 * Stride to draw the cloud with while the camera is moving.
 *
 * Window culling cannot help when the whole sequence is in view: every point
 * really is visible, and 6.4 million of them onto a few hundred thousand
 * pixels costs about a second a frame.  While the camera moves, every k-th
 * point is drawn instead.
 *
 * This is a true subset — each drawn point is a real ADC k-space location, and
 * nothing is interpolated or invented.  The moment the drag or the easing
 * settles the full set is redrawn, so the image actually being read is always
 * exact; only the motion is cheaper.  A subset also needs no extra memory: the
 * buffer is interleaved x,y,z,t at 16 bytes, so widening the attribute stride
 * to 16k selects every k-th vertex with no CPU work and no second upload.
 *
 * Returns 1 below the target, so narrow views and modest sequences are drawn
 * exactly even in motion.
 *
 * The stride is rounded up to a prime, which costs a handful of points and
 * avoids aliasing with the readout.  Sampling every k-th sample of a sequence
 * whose readouts are R samples long only ever lands on R/gcd(k,R) of the R
 * positions within a readout — and on the same ones in every readout.  When an
 * axis is swept during the readout, as in a wave or CAIPI sequence, those
 * positions are k-space planes, so a shared factor drops whole planes rather
 * than thinning the cloud evenly.  gre_3d_wave_FC.seq sweeps kz across its
 * full range inside each 1000-sample readout; at stride 56, gcd 8 with 1000
 * left 125 of the 1000 positions and 12% of the planes.  An odd prime shares
 * no factor with a readout length it does not divide, which restores 96% —
 * indistinguishable from sampling at random.
 *
 * Odd, not merely prime: readout lengths are usually even, so a stride of 2
 * would reach only every second position and lose half the planes.  The point
 * target is a ceiling rather than a goal, so rounding 2 up to 3 draws somewhat
 * fewer points and stays well inside budget.
 */
function kSpaceMovingStride(count){
  // The target is overridable so the settle-exactness guarantee can be tested
  // against a fixture small enough to ship; no repository fixture exceeds it.
  var target=(typeof window!=='undefined'&&window.__kMovingPointTarget>0)
    ?window.__kMovingPointTarget:KSPACE_MOVING_POINT_TARGET;
  if(!(count>target))return 1;
  return nextOddPrimeAtLeast(Math.ceil(count/target));
}

/** Smallest odd prime >= n, for n small enough that trial division is free. */
function nextOddPrimeAtLeast(n){
  var candidate=(n>3)?n:3;
  if(candidate%2===0)candidate++;
  while(!isSmallPrime(candidate))candidate+=2;
  return candidate;
}

function isSmallPrime(n){
  if(n<2)return false;
  if(n%2===0)return n===2;
  for(var d=3;d*d<=n;d+=2)if(n%d===0)return false;
  return true;
}

/**
 * Upload indices selecting every `stride`-th point of [first, first+count),
 * returning how many there are.  Cached on the range, so a drag uploads once
 * rather than per frame.
 */
function kSpaceStrideIndices(first,count,stride){
  if(_idxFirst===first&&_idxCount===count&&_idxStride===stride)return _idxN;
  var n=Math.floor(count/stride);
  _idxFirst=first;_idxCount=count;_idxStride=stride;_idxN=n;
  if(n<=0)return 0;
  var idx=new Uint32Array(n);
  for(var i=0;i<n;i++)idx[i]=first+i*stride;
  if(!glIdxBuf)glIdxBuf=gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,glIdxBuf);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,idx,gl.DYNAMIC_DRAW);
  return n;
}

/** True while a drag, touch gesture, or camera easing is in progress. */
function kSpaceCameraMoving(){
  return !!(kDragging||_kTouchActive||_kAnimId);
}

/**
 * First index and count of the ADC points whose time lies in `[vs, ve]`.
 *
 * `kAdcTime` ascends by construction — src/pulseq/kspace.ts fills it block by
 * block in sequence order — and `uploadKSpaceGPU` writes the GPU buffer in that
 * same order, so the visible window is one contiguous run of vertices.
 *
 * Drawing only that run is not a reduction.  The vertex shader already rejects
 * everything outside the window with `gl_PointSize = 0` and a `discard`, so the
 * pixels are identical; the GPU simply stops transforming millions of points in
 * order to throw them away.  A 1.1 ms view of a 16 s sequence was submitting
 * 3.38 million vertices to draw about 218 of them.
 *
 * The range is padded by one point on each side and the shader keeps its own
 * time test, so an off-by-one here cannot change what is drawn.
 *
 * Pure and parameterised on purpose: the standalone app runs its renderer in an
 * IIFE with its own state and calls this global.  Do not copy it into
 * web/index.html — a copy there would shadow this one and diverge.
 */
function kSpaceWindowRange(times,total,vs,ve){
  if(!times||!(total>0)||!(ve>=vs))return{first:0,count:0};
  var n=Math.min(total,times.length),lo=0,hi=n,mid;
  while(lo<hi){mid=(lo+hi)>>1;if(times[mid]<vs)lo=mid+1;else hi=mid;}
  var first=Math.max(0,lo-1);
  lo=first;hi=n;
  while(lo<hi){mid=(lo+hi)>>1;if(times[mid]<=ve)lo=mid+1;else hi=mid;}
  return{first:first,count:Math.max(0,Math.min(n,lo+1)-first)};
}

/* ── Upload ADC k‑space data to GPU (called after base64 decode) ────── */
function uploadKSpaceGPU(){
  if(!kAdc||!kAdc[0]||kAdc[0].length===0){glN=0;return;}
  kGpuFailure=null;
  if(!gl&&!initWebGL()){glN=0;return;}
  var n=kAdc[0].length;
  var data;
  try{
    data=new Float32Array(n*4);
  }catch(err){
    glN=0;
    kGpuFailure="there was not enough memory to stage "+n.toLocaleString()+" K\u2011space points for the GPU";
    return;
  }
  var ax=kAdc[0],ay=kAdc[1],az=kAdc[2],at=kAdcTime;
  for(var i=0;i<n;i++){var j=i*4;data[j]=ax[i];data[j+1]=ay[i];data[j+2]=az[i];data[j+3]=at[i];}
  if(glBuf)gl.deleteBuffer(glBuf);
  glBuf=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,glBuf);
  while(gl.getError()!==gl.NO_ERROR){/* drain errors from earlier frames */}
  gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
  // An upload the driver refused reports here and nowhere else: every later
  // draw call simply renders nothing.
  var uploadError=gl.getError();
  if(uploadError!==gl.NO_ERROR){
    glN=0;
    kGpuFailure=(uploadError===gl.OUT_OF_MEMORY?"the graphics driver ran out of memory uploading ":
      "the graphics driver rejected ")+n.toLocaleString()+" K\u2011space points";
    return;
  }
  glN=n;
  _idxStride=-1;  // the indices point into the buffer just replaced
  // Compute bounds once
  var xmin=Infinity,xmax=-Infinity,ymin=Infinity,ymax=-Infinity,zmin=Infinity,zmax=-Infinity;
  for(var a=0;a<n;a++){var xi=ax[a],yi=ay[a],zi=az[a];if(isFinite(xi)){if(xi<xmin)xmin=xi;if(xi>xmax)xmax=xi;}if(isFinite(yi)){if(yi<ymin)ymin=yi;if(yi>ymax)ymax=yi;}if(isFinite(zi)){if(zi<zmin)zmin=zi;if(zi>zmax)zmax=zi;}}
  _kBxmin=xmin;_kBxmax=xmax;_kBymin=ymin;_kBymax=ymax;_kBzmin=zmin;_kBzmax=zmax;
  _kBrng=Math.max(xmax-xmin,ymax-ymin,zmax-zmin,1e-6);
  _kBoundsDirty=false;
}

/* ═══════════════════════════════════════════════════════════════════════
   Toggle / View cycle / Canvas sizing
   ═══════════════════════════════════════════════════════════════════════ */
/* The panel toggle moved to panel.js: one button now cycles
   off -> k-space -> spectrogram -> off, and only the off -> k-space
   transition passes through the safety gate. `kOpen` is still the flag the
   drawing and interaction code reads, and panel.js keeps it in sync. */
/* A free rotation is no longer any of the axis presets.  Guarded on the
   current value so the drag handlers that call it on every move write once. */
function kLeavePreset(){
  if(kView==="3d")return;
  kView="3d";
  document.getElementById("kax").textContent="3D";
  SeqEyesPrefs.set(SeqEyesPrefs.KEYS.kspaceProjection,"3d");
}
/* One place that moves the camera to a named projection, so the reset button,
   the cycle button and the restore path cannot drift apart on the angles. */
function applyKProjection(view,persist){
  kView=view;
  var angles=kProjectionAngles(view),af=_kAutoFitVals();
  document.getElementById("kax").textContent=view.toUpperCase();
  if(persist)SeqEyesPrefs.set(SeqEyesPrefs.KEYS.kspaceProjection,view);
  setKSpaceTarget(angles.x, angles.y, af.scl, af.panX, af.panY, false);
}
document.getElementById("kax").textContent=kView.toUpperCase();
document.getElementById("krst").onclick=function(){applyKProjection("3d",true);};
// Camera presets: smoothly rotate to look straight down an axis
document.getElementById("kax").onclick=function(){
  applyKProjection(K_VIEWS[(K_VIEWS.indexOf(kView)+1)%K_VIEWS.length],true);
};

function resizeKc(){
  var r=document.getElementById("right").getBoundingClientRect();
  if(r.width<=0||r.height<=0)return;
  var dpr=window.devicePixelRatio||1;
  // Resize both canvases
  var kg=document.getElementById("kg");
  kg.width=r.width*dpr;kg.height=r.height*dpr;
  kg.style.width=r.width+"px";kg.style.height=r.height+"px";
  kCanvas.width=r.width*dpr;kCanvas.height=r.height*dpr;
  kCanvas.style.width=r.width+"px";kCanvas.style.height=r.height+"px";
  kCtx.setTransform(dpr,0,0,dpr,0,0);
}

/* ── Convert k-space value to display units ──────────────────────────── */
function kUnitVal(v){if(kUnit==="rad")return v*6.283185;return v;}
function kUnitStr(){return kUnit==="rad"?"rad/m":"1/m";}
function kTickVal(v){var u=kUnitVal(v);if(Math.abs(u)>=1000)return (u/1000).toFixed(1)+"k";if(Math.abs(u)>=1)return u.toFixed(1);if(Math.abs(u)>=0.01)return u.toFixed(2);return u.toExponential(1);}

/* ── Cursor-linked trajectory sample ─────────────────────────────────── */
function nearestTimeIndex(times,t){
  if(!times||!times.length||!isFinite(t))return -1;
  var lo=0,hi=times.length-1;
  if(t<=times[0])return 0;
  if(t>=times[hi])return hi;
  while(lo<hi){
    var mid=(lo+hi)>>1;
    if(times[mid]<t)lo=mid+1;else hi=mid;
  }
  var a=lo,b=lo-1;
  if(b<0)return a;
  return Math.abs(times[a]-t)<Math.abs(times[b]-t)?a:b;
}
function sampleSeriesAtTime(times,series,t){
  if(!times||!series||!series[0]||!times.length)return null;
  var n=Math.min(times.length,series[0].length,series[1].length,series[2].length);
  if(n<=0)return null;
  var idx=nearestTimeIndex(times,t);
  if(idx<0)return null;
  if(t<=times[0]||t>=times[n-1]){
    idx=Math.max(0,Math.min(n-1,idx));
    return {x:series[0][idx],y:series[1][idx],z:series[2][idx],t:times[idx],source:"traj"};
  }
  var upper=idx;
  if(times[upper]<t)upper++;
  upper=Math.max(1,Math.min(n-1,upper));
  var lower=upper-1,t0=times[lower],t1=times[upper];
  if(!isFinite(t0)||!isFinite(t1)||Math.abs(t1-t0)<1e-15){
    return {x:series[0][idx],y:series[1][idx],z:series[2][idx],t:times[idx],source:"traj"};
  }
  var a=Math.max(0,Math.min(1,(t-t0)/(t1-t0)));
  return {
    x:series[0][lower]+(series[0][upper]-series[0][lower])*a,
    y:series[1][lower]+(series[1][upper]-series[1][lower])*a,
    z:series[2][lower]+(series[2][upper]-series[2][lower])*a,
    t:t,
    source:"traj"
  };
}
function getKCursorSample(){
  if(!cursorActive||!isFinite(cursorT))return null;
  if(kAdc&&kAdcTime&&kAdc[0]&&kAdcTime.length){
    var idx=nearestTimeIndex(kAdcTime,cursorT);
    if(idx>=0){
      var prev=idx>0?Math.abs(kAdcTime[idx]-kAdcTime[idx-1]):Infinity;
      var next=idx+1<kAdcTime.length?Math.abs(kAdcTime[idx+1]-kAdcTime[idx]):Infinity;
      var localStep=Math.min(prev,next);
      if(!isFinite(localStep))localStep=minRasterTime();
      var tol=Math.max(minRasterTime()*0.5,localStep*0.75);
      if(Math.abs(kAdcTime[idx]-cursorT)<=tol){
        return {x:kAdc[0][idx],y:kAdc[1][idx],z:kAdc[2][idx],t:kAdcTime[idx],source:"adc"};
      }
    }
  }
  return sampleSeriesAtTime(kTime,kTraj,cursorT);
}
function fmtKShort(v){
  var u=kUnitVal(v);
  if(!isFinite(u))return "--";
  if(Math.abs(u)>=1000)return (u/1000).toFixed(1)+"k";
  if(Math.abs(u)>=10)return u.toFixed(1);
  if(Math.abs(u)>=0.01)return u.toFixed(2);
  return u.toExponential(1);
}
function formatKCursorReadout(){
  var s=getKCursorSample();
  if(!s)return "";
  return "kxyz="+fmtKShort(s.x)+","+fmtKShort(s.y)+","+fmtKShort(s.z)+" "+kUnitStr();
}
function drawKCursorMarker(ctx,proj,cs,W,H){
  var s=getKCursorSample();
  if(!s||!isFinite(s.x)||!isFinite(s.y)||!isFinite(s.z))return;
  var p=proj(s.x,s.y,s.z);
  if(p.x<-12||p.x>W+12||p.y<-12||p.y>H+12)return;
  ctx.save();
  ctx.lineWidth=2;
  ctx.strokeStyle=cs.getPropertyValue("--cr").trim()||"#ee0000";
  ctx.fillStyle="rgba(255,215,0,0.90)";
  ctx.beginPath();ctx.arc(p.x,p.y,Math.max(5,kDotSize+4),0,6.283);ctx.fill();ctx.stroke();
  ctx.fillStyle=cs.getPropertyValue("--fg").trim();
  ctx.font="10px monospace";
  ctx.textAlign="left";
  ctx.fillText(s.source==="adc"?"ADC":"ktraj",p.x+8,p.y-8);
  ctx.restore();
}

/* ── Mouse ───────────────────────────────────────────────────────────── */
kCanvas.addEventListener("mousedown",function(e){
  kDragging=true;kDragPrev={x:e.clientX,y:e.clientY};kDragBtn=e.button;
  // Cancel any running animation so it doesn't fight the drag
  if(_kAnimId){cancelAnimationFrame(_kAnimId);_kAnimId=null;}
  e.preventDefault();
});
kCanvas.addEventListener("contextmenu",function(e){e.preventDefault();});

kCanvas.addEventListener("wheel",function(e){e.preventDefault();
  var zf=wheelZoomFactor(e,KSPACE_WHEEL_ZOOM_NOTCH,KSPACE_WHEEL_ZOOM_MAX_STEP);
  if(zf===1)return;
  var r=kCanvas.getBoundingClientRect(),dpr=window.devicePixelRatio||1;
  // Client coordinates are already CSS px, the unit of the pan and projection.
  var mx=e.clientX-r.left, my=e.clientY-r.top;
  var W=kCanvas.width/dpr, H=kCanvas.height/dpr;
  // Build on a running ease's target, not the frame on screen: events that
  // arrive faster than the ease then compound like one larger event.
  var s0=_kAnimId?_tScl:kScl, px0=_kAnimId?_tPanX:kPanX, py0=_kAnimId?_tPanY:kPanY;
  kAutoFit=false;
  // Keep whatever is under the cursor under the cursor.  With pan in screen
  // space this is the same arithmetic at every rotation; the previous form
  // added a screen delta straight to world coordinates and only aimed
  // correctly in the unrotated view.
  setKSpaceTarget(kRotX, kRotY, s0*zf,
    px0+(mx-W/2-px0)*(1-zf), py0+(my-H/2-py0)*(1-zf), false);
},{passive:false});

window.addEventListener("mousemove",function(e){
  if(!kDragging||!kDragPrev||!kOpen||panelMode!=="kspace")return;
  var dx=e.clientX-kDragPrev.x, dy=e.clientY-kDragPrev.y;
  kDragPrev={x:e.clientX,y:e.clientY};
  kLeavePreset();
  if(kDragBtn===0){
    // left drag = instant rotate (no lerp — feels responsive)
    kRotY+=dx*0.008; kRotX-=dy*0.008;
    _tRotY=kRotY; _tRotX=kRotX;  // sync targets
  }else{
    // right/middle drag = instant pan.  Pan is a screen offset now, so it
    // needs no inverse rotation and cannot move the rotation pivot.
    kPanX+=dx; kPanY+=dy;
    _tPanX=kPanX; _tPanY=kPanY;  // sync targets
    kAutoFit=false;
  }
  scheduleKsDragDraw();
});
window.addEventListener("mouseup",function(){
  if(!kDragging)return;
  kDragging=false;kDragPrev=null;
  drawKsFast();   // settled: replace the moving subset with every point
});

/** Draw at most once per frame, always from the latest rotation. */
function scheduleKsDragDraw(){
  if(_kDragRaf)return;
  _kDragRaf=requestAnimationFrame(function(){_kDragRaf=0;drawKsFast();});
}

/* ── Touch: 3D k-space viewer ─────────────────────────────────────── */
var _kTouchActive=false,_kTouchPrev=null,_kTouchPinch0=0,_kTouchMid=null,_kTouchBtn=0;
kCanvas.addEventListener("touchstart",function(e){
  if(_kAnimId){cancelAnimationFrame(_kAnimId);_kAnimId=null;}
  if(e.touches.length===1){
    _kTouchActive=true;_kTouchBtn=0;
    _kTouchPrev={x:e.touches[0].clientX,y:e.touches[0].clientY};
  }else if(e.touches.length===2){
    _kTouchActive=true;_kTouchBtn=1;
    _kTouchPinch0=getTouchDist(e.touches);
    _kTouchMid=getTouchMid(e.touches);
    _kTouchPrev={x:_kTouchMid.x,y:_kTouchMid.y};
  }
  e.preventDefault();
},{passive:false});
kCanvas.addEventListener("touchmove",function(e){
  if(!_kTouchActive||!_kTouchPrev||!kOpen||panelMode!=="kspace")return;
  kLeavePreset();
  if(e.touches.length===1&&_kTouchBtn===0){
    // 1‑finger rotate
    var dx=e.touches[0].clientX-_kTouchPrev.x;
    var dy=e.touches[0].clientY-_kTouchPrev.y;
    _kTouchPrev={x:e.touches[0].clientX,y:e.touches[0].clientY};
    kRotY+=dx*0.008; kRotX-=dy*0.008;
    _tRotY=kRotY; _tRotX=kRotX;
    drawKsFast();
  }else if(e.touches.length===2){
    // 2‑finger pinch-zoom + pan
    var d=getTouchDist(e.touches);
    if(_kTouchPinch0>0){
      var zf=d/_kTouchPinch0;
      kScl*=zf; kScl=Math.max(0.001,Math.min(1e6,kScl));
      _tScl=kScl; kAutoFit=false;
      _kTouchPinch0=d;
    }
    var mid=getTouchMid(e.touches);
    var pdx=(mid.x-_kTouchPrev.x), pdy=(mid.y-_kTouchPrev.y);
    _kTouchPrev={x:mid.x,y:mid.y};
    kPanX+=pdx; kPanY+=pdy;
    _tPanX=kPanX; _tPanY=kPanY; kAutoFit=false;
    drawKsFast();
  }
  e.preventDefault();
},{passive:false});
kCanvas.addEventListener("touchend",function(e){
  _kTouchActive=false;_kTouchPrev=null;_kTouchPinch0=0;_kTouchMid=null;
  if(!e.touches.length)drawKsFast();
  if(e.touches.length===1){
    // Transition from 2‑finger to 1‑finger
    _kTouchActive=true;_kTouchBtn=0;
    _kTouchPrev={x:e.touches[0].clientX,y:e.touches[0].clientY};
  }
});
kCanvas.addEventListener("touchcancel",function(){
  _kTouchActive=false;_kTouchPrev=null;_kTouchPinch0=0;_kTouchMid=null;
  drawKsFast();
});

/* ── Resize handle ───────────────────────────────────────────────────── */
/* Seeded from storage, not from the 500/300 defaults: the panel size now
   survives a reload, so starting a drag from the default would snap the panel
   back to it before the first mouse move is applied. */
var kResizing=false, kResizeStart=0,
    kResizeW=panelStoredWidth(), kResizeH=panelStoredHeight();
document.getElementById("khandle").addEventListener("mousedown",function(e){
  kResizing=true;
  if(typeof layoutMode!=='undefined'&&layoutMode==='vertical')kResizeStart=e.clientY;
  else kResizeStart=e.clientX;
  e.preventDefault();e.stopPropagation();
});
document.getElementById("khandle").addEventListener("touchstart",function(e){
  kResizing=true;
  if(typeof layoutMode!=='undefined'&&layoutMode==='vertical')kResizeStart=e.touches[0].clientY;
  else kResizeStart=e.touches[0].clientX;
  e.preventDefault();e.stopPropagation();
},{passive:false});
window.addEventListener("mousemove",function(e){
  if(!kResizing||!panelOpen)return;
  var p=document.getElementById("right");
  var vertical=(typeof layoutMode!=='undefined'&&layoutMode==='vertical');
  if(vertical){
    kResizeH=Math.max(120,Math.min(typeof panelMaxHeight==='function'?panelMaxHeight():800,kResizeH-(e.clientY-kResizeStart)));
    kResizeStart=e.clientY;
    p.style.setProperty('height',kResizeH+'px','important');p.style.setProperty('transition','none','important');
  }else{
    kResizeW=Math.max(200,Math.min(1200,kResizeW-(e.clientX-kResizeStart)));
    kResizeStart=e.clientX;
    p.style.width=kResizeW+"px";p.style.transition="none";
  }
  persistPanelSize();
  panelHandleResize();
});
window.addEventListener("touchmove",function(e){
  if(!kResizing||!panelOpen||e.touches.length!==1)return;
  var p=document.getElementById("right");
  var vertical=(typeof layoutMode!=='undefined'&&layoutMode==='vertical');
  if(vertical){
    kResizeH=Math.max(120,Math.min(typeof panelMaxHeight==='function'?panelMaxHeight():800,kResizeH-(e.touches[0].clientY-kResizeStart)));
    kResizeStart=e.touches[0].clientY;
    p.style.setProperty('height',kResizeH+'px','important');p.style.setProperty('transition','none','important');
  }else{
    kResizeW=Math.max(200,Math.min(1200,kResizeW-(e.touches[0].clientX-kResizeStart)));
    kResizeStart=e.touches[0].clientX;
    p.style.width=kResizeW+"px";p.style.transition="none";
  }
  persistPanelSize();
  panelHandleResize();
},{passive:false});
window.addEventListener("mouseup",function(){
  if(kResizing){
    kResizing=false;
    var p=document.getElementById("right");
    var vertical=(typeof layoutMode!=='undefined'&&layoutMode==='vertical');
    if(vertical){p.style.setProperty('transition','height .25s','important');}
    else{p.style.transition='';}
  }
});
window.addEventListener("touchend",function(){
  if(kResizing){
    kResizing=false;
    var p=document.getElementById("right");
    var vertical=(typeof layoutMode!=='undefined'&&layoutMode==='vertical');
    if(vertical){p.style.setProperty('transition','height .25s','important');}
    else{p.style.transition='';}
  }
});
window.addEventListener("resize",function(){if(kOpen){resizeKc();drawKs();}});

/* The panel size is shared by both panes, so it is stored once and
   applyLayoutMode()/setPanelMode() read it back on every open. */
function persistPanelSize(){
  try{
    if(typeof layoutMode!=='undefined'&&layoutMode==='vertical')SeqEyesPrefs.set('seqeyes.panelHeight',kResizeH);
    else SeqEyesPrefs.set('seqeyes.panelWidth',kResizeW);
  }catch(_){/* private mode */}
}

/* ═══════════════════════════════════════════════════════════════════════
   Nice tick spacing
   ═══════════════════════════════════════════════════════════════════════ */
function kNice(range){var ms=[1,2,5,10,20,50,100,200,500];for(var i=0;i<ms.length;i++){var b=Math.pow(10,Math.floor(Math.log10(range)));if(ms[i]*b>=range/4)return ms[i]*b;}return 1;}

function _kAutoFitVals(){
  var W=kCanvas.width/(window.devicePixelRatio||1),H=kCanvas.height/(window.devicePixelRatio||1);
  // The pivot is k = 0, so what has to fit is the furthest point from the
  // origin, not the width of the bounding box.
  var reach=Math.max(Math.abs(_kBxmin),Math.abs(_kBxmax),Math.abs(_kBymin),
                     Math.abs(_kBymax),Math.abs(_kBzmin),Math.abs(_kBzmax));
  if(!(reach>0)||!isFinite(reach))reach=(_kBrng||1)/2;
  return{panX:0,panY:0,scl:Math.min(W,H)/(reach*2*1.15)};
}

/* ═══════════════════════════════════════════════════════════════════════
   Drawing  (Canvas 2D axes + WebGL scatter)
   ═══════════════════════════════════════════════════════════════════════ */

/** First‑open initialisation: sizes canvases to the KNOWN CSS target
 *  dimensions so auto‑fit never sees a mid‑transition partial size. */
function drawKs_init(){
  var dpr=window.devicePixelRatio||1;
  var vertical=(typeof layoutMode!=='undefined'&&layoutMode==='vertical');
  var targetW=vertical?document.getElementById("right").getBoundingClientRect().width||500:500;
  var targetH=vertical?300:document.getElementById("right").getBoundingClientRect().height||500;
  if(targetW<=0)targetW=500;
  if(targetH<=0)targetH=500;
  // Size both canvases directly — no DOM width read
  var kg=document.getElementById("kg");
  kg.width=targetW*dpr;kg.height=targetH*dpr;
  kg.style.width=targetW+"px";kg.style.height=targetH+"px";
  kCanvas.width=targetW*dpr;kCanvas.height=targetH*dpr;
  kCanvas.style.width=targetW+"px";kCanvas.style.height=targetH+"px";
  kCtx.setTransform(dpr,0,0,dpr,0,0);
  drawKs_core(targetW,targetH,dpr);
}

/** Normal draw: reads current canvas size from DOM. */
function drawKs(){
  resizeKc();
  var dpr=window.devicePixelRatio||1;
  var W=kCanvas.width/dpr, H=kCanvas.height/dpr;
  drawKs_core(W,H,dpr);
}

/** Fast draw: skips canvas resize (use during drag for responsiveness). */
function drawKsFast(){
  var dpr=window.devicePixelRatio||1;
  var W=kCanvas.width/dpr, H=kCanvas.height/dpr;
  drawKs_core(W,H,dpr);
}

/** Core rendering — assumes canvases are already sized, W & H in CSS px. */
function drawKs_core(W,H,dpr){
  if(W<=0||H<=0)return;

  var ctx=kCtx,cs=getComputedStyle(document.body);
  // Clear Canvas 2D (axes layer) — transparent so WebGL shows through
  ctx.clearRect(0,0,W,H);
  if(!kOpen)return;

  // ── Check data ──
  if(!kAdc||!kAdcTime||!kAdc[0]||kAdc[0].length===0){
    ctx.fillStyle="#f00";ctx.font="11px monospace";ctx.fillText("NO ADC data",10,20);return;
  }
  /* ADC samples are loaded but the GPU layer cannot draw them.  Without this
     the panel shows its axes over an empty field, which looks like a
     sequence that simply has no trajectory. */
  // The panel may have been closed when the samples arrived, leaving the
  // canvas unsized; retry once before calling it a failure.
  if(!kGpuFailure&&(!gl||!glBuf||glN===0))uploadKSpaceGPU();
  if(kGpuFailure||!gl||!glBuf||glN===0){
    ctx.fillStyle="#f00";ctx.font="11px monospace";
    ctx.fillText("K\u2011space cannot be drawn: "+
      (kGpuFailure||"the GPU layer holds no points"),10,20);
    ctx.fillText(kAdc[0].length.toLocaleString()+" ADC samples were received.",10,36);
    return;
  }
  var adcX=kAdc[0],adcY=kAdc[1],adcZ=kAdc[2], nAdc=adcX.length;

  // ── Use cached bounds (computed once in uploadKSpaceGPU) ──────────
  if (_kBoundsDirty || !isFinite(_kBxmin)) {
    // Recompute if needed (shouldn't happen normally)
    var xmin=Infinity,xmax=-Infinity,ymin=Infinity,ymax=-Infinity,zmin=Infinity,zmax=-Infinity;
    for(var a=0;a<nAdc;a++){var xi=adcX[a],yi=adcY[a],zi=adcZ[a];if(isFinite(xi)){if(xi<xmin)xmin=xi;if(xi>xmax)xmax=xi;}if(isFinite(yi)){if(yi<ymin)ymin=yi;if(yi>ymax)ymax=yi;}if(isFinite(zi)){if(zi<zmin)zmin=zi;if(zi>zmax)zmax=zi;}}
    _kBxmin=xmin;_kBxmax=xmax;_kBymin=ymin;_kBymax=ymax;_kBzmin=zmin;_kBzmax=zmax;
    _kBrng=Math.max(xmax-xmin,ymax-ymin,zmax-zmin,1e-6);
    _kBoundsDirty=false;
  }
  if(!isFinite(_kBxmin)){ctx.fillStyle="#f00";ctx.font="11px monospace";ctx.fillText("ALL NaN",10,20);return;}

  // ── Auto-fit (initial open only) ──
  if(kAutoFit){
    kAutoFit=false;
    var af=_kAutoFitVals();
    setKSpaceTarget(kRotX, kRotY, af.scl, af.panX, af.panY, false);
  }

  // ── Time window ──
  var visibleRange=visibleDuration(),vs=ox,ve=ox+visibleRange;

  // ═══════════════════════════════════════════════════════════════════
  // WebGL scatter  (GPU — renders millions of points at 60 fps)
  // ═══════════════════════════════════════════════════════════════════
  if(gl&&glBuf&&glN>0){
    gl.useProgram(glProgram);
    var hW=W*dpr*0.5, hH=H*dpr*0.5;
    gl.viewport(0,0,W*dpr,H*dpr);
    gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);

    gl.uniform1f(glU_cy,Math.cos(kRotY));gl.uniform1f(glU_sy,Math.sin(kRotY));
    gl.uniform1f(glU_cx,Math.cos(kRotX));gl.uniform1f(glU_sx,Math.sin(kRotX));
    gl.uniform2f(glU_pan,kPanX*dpr,kPanY*dpr);
    gl.uniform1f(glU_scale,kScl);
    gl.uniform2f(glU_halfRes,hW,hH);
    gl.uniform1f(glU_tMin,vs);gl.uniform1f(glU_tMax,ve);
    gl.uniform1f(glU_dot,kDotSize*dpr);

    var ac=cs.getPropertyValue("--adc").trim();
    var rgb=parseCSSColor(ac);
    gl.uniform4f(glU_color,rgb[0],rgb[1],rgb[2],0.85);

    var win=kSpaceWindowRange(kAdcTime,glN,vs,ve);
    var stride=kSpaceCameraMoving()?kSpaceMovingStride(win.count):1;
    if(stride>1&&!glUint32Indices)stride=1;  // draw it all rather than wrongly

    gl.bindBuffer(gl.ARRAY_BUFFER,glBuf);
    gl.enableVertexAttribArray(glAttribPos);
    gl.vertexAttribPointer(glAttribPos,3,gl.FLOAT,false,16,0);
    gl.enableVertexAttribArray(glAttribTime);
    gl.vertexAttribPointer(glAttribTime,1,gl.FLOAT,false,16,12);

    kSpaceTrajectoryDrawCount++;
    if(stride>1){
      var drawn=kSpaceStrideIndices(win.first,win.count,stride);
      if(drawn>0){
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,glIdxBuf);
        gl.drawElements(gl.POINTS,drawn,gl.UNSIGNED_INT,0);
      }
    }else if(win.count>0){
      gl.drawArrays(gl.POINTS,win.first,win.count);
    }
  }

  drawKsOverlay(W,H,dpr,cs);
}

/** Redraw only the lightweight 2D axes/cursor layer. The WebGL trajectory
 * remains untouched when waveform hover changes cursorT. */
function drawKsOverlayFast(){
  if(!kOpen||!kAdc||!kAdcTime||!kAdc[0]||kAdc[0].length===0)return;
  var dpr=window.devicePixelRatio||1;
  var W=kCanvas.width/dpr,H=kCanvas.height/dpr;
  if(W<=0||H<=0)return;
  drawKsOverlay(W,H,dpr,getComputedStyle(document.body));
}

function drawKsOverlay(W,H,dpr,cs){
  kSpaceOverlayDrawCount++;
  var ctx=kCtx;ctx.clearRect(0,0,W,H);
  if(!kOpen||!isFinite(_kBxmin))return;
  var rng3=_kBrng;
  var cz=Math.cos(kRotY),sz=Math.sin(kRotY),cxR=Math.cos(kRotX),sxR=Math.sin(kRotX);
  var invDpr=1/dpr;
  function proj(px,py,pz){
    var rx=px*cz-pz*sz;
    var rz2=px*sz+pz*cz;
    var ry=py*cxR-rz2*sxR;
    return {x:W/2+rx*kScl*invDpr+kPanX, y:H/2-ry*kScl*invDpr+kPanY};
  }
  var tick=kNice(rng3);
  function drawAxis3D(fx,fy,fz,label,col){
    var al=rng3*0.65;
    var t1=proj(fx*al,fy*al,fz*al);
    var t2=proj(-fx*al,-fy*al,-fz*al);
    ctx.strokeStyle=col;ctx.lineWidth=1.6;ctx.setLineDash([]);
    ctx.beginPath();ctx.moveTo(t2.x,t2.y);ctx.lineTo(t1.x,t1.y);ctx.stroke();
    ctx.fillStyle=col;ctx.beginPath();ctx.arc(t1.x,t1.y,4,0,6.283);ctx.fill();
    ctx.fillStyle=col;ctx.font="bold 11px monospace";ctx.fillText(label,t1.x+5,t1.y-5);
    ctx.fillStyle=cs.getPropertyValue("--lb").trim();ctx.font="8px monospace";
    for(var v=tick;v<=al;v+=tick){
      var tp=proj(fx*v,fy*v,fz*v);
      var tm=proj(-fx*v,-fy*v,-fz*v);
      ctx.strokeStyle=col;ctx.lineWidth=0.5;
      ctx.beginPath();ctx.moveTo(tp.x-3,tp.y);ctx.lineTo(tp.x+3,tp.y);ctx.stroke();
      ctx.beginPath();ctx.moveTo(tm.x-3,tm.y);ctx.lineTo(tm.x+3,tm.y);ctx.stroke();
      ctx.fillText(kTickVal(v),tp.x+5,tp.y-2);
    }
  }
  drawAxis3D(1,0,0,"kx",cs.getPropertyValue("--gx").trim());
  drawAxis3D(0,1,0,"ky",cs.getPropertyValue("--gy").trim());
  drawAxis3D(0,0,1,"kz",cs.getPropertyValue("--gz").trim());
  var oo=proj(0,0,0);
  ctx.fillStyle=cs.getPropertyValue("--fg").trim();ctx.beginPath();ctx.arc(oo.x,oo.y,4,0,6.283);ctx.fill();
  drawKCursorMarker(ctx,proj,cs,W,H);
}

/* ── Parse CSS hex colour to [r,g,b] 0‑1 ────────────────────────────── */
function parseCSSColor(c){
  if(!c)return[0.26,0.83,0.96];
  var m=c.match(/^#([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/);
  if(m)return[parseInt(m[1],16)/255,parseInt(m[2],16)/255,parseInt(m[3],16)/255];
  m=c.match(/rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/);
  if(m)return[+m[1]/255,+m[2]/255,+m[3]/255];
  return[0.26,0.83,0.96];
}


/* ══ colormaps.js ══ */
/* ═══════════════════════════════════════════════════════════════════════
   Colormaps for the gradient spectrogram

   Pure module: every entry point takes its inputs as arguments and reads no
   host globals, so the same code serves the VS Code webview, the standalone
   web app and the MATLAB toolbox.

   The perceptual maps are stored as 17 anchor colours sampled at 1/16 steps
   and interpolated to 256 entries at first use. Anchors rather than full
   tables because 5 x 256 x 3 literals would dominate the bundle; 17 anchors
   reproduce these maps to within a couple of 8-bit levels, which is well
   below what is visible in a spectrogram.

   Viridis is the default: perceptually uniform, and legible in both light and
   dark themes. Turbo is offered because people ask for it, and its tooltip
   says it is not perceptually uniform.
   ═══════════════════════════════════════════════════════════════════════ */

var SG_COLORMAP_ANCHORS={
  viridis:[[68,1,84],[72,26,108],[71,47,125],[65,68,135],[57,86,140],[49,104,142],[42,120,142],[35,136,142],[31,152,139],[34,168,132],[53,183,121],[84,197,104],[122,209,81],[165,219,54],[210,226,27],[247,230,38],[253,231,37]],
  magma:[[0,0,4],[10,7,35],[28,16,68],[54,15,104],[81,18,124],[107,28,129],[132,37,129],[158,47,127],[183,55,121],[209,64,109],[230,81,93],[244,106,85],[251,136,97],[254,166,118],[254,196,144],[253,226,175],[252,253,191]],
  inferno:[[0,0,4],[9,6,32],[25,11,62],[49,10,93],[74,12,107],[98,24,108],[120,34,107],[143,44,103],[166,54,96],[188,66,87],[208,81,75],[226,100,60],[240,122,43],[248,149,25],[251,178,21],[246,215,70],[252,255,164]],
  turbo:[[48,18,59],[65,69,171],[70,116,240],[57,162,252],[34,204,214],[28,231,162],[54,246,112],[109,253,62],[160,253,58],[196,240,62],[226,220,55],[248,193,44],[254,160,32],[250,122,22],[237,86,12],[215,55,7],[122,4,3]],
  grey:[[0,0,0],[255,255,255]]
};

var SG_COLORMAP_LABELS={
  viridis:'Viridis',
  magma:'Magma',
  inferno:'Inferno',
  turbo:'Turbo',
  grey:'Greyscale',
  theme:'Theme'
};

var SG_COLORMAP_TOOLTIPS={
  viridis:'Viridis — perceptually uniform (default)',
  magma:'Magma — perceptually uniform',
  inferno:'Inferno — perceptually uniform',
  turbo:'Turbo — high contrast, but NOT perceptually uniform: equal colour steps do not mean equal dB steps',
  grey:'Greyscale',
  theme:'Theme-tinted ramp built from the current colour scheme'
};

var SG_COLORMAP_NAMES=['viridis','magma','inferno','turbo','grey','theme'];

var _sgLutCache={};

/** Build a 256x3 Uint8Array LUT by interpolating evenly spaced anchors. */
function sgBuildLut(anchors){
  var lut=new Uint8Array(256*3),n=anchors.length-1;
  for(var i=0;i<256;i++){
    var position=i/255*n,lo=Math.floor(position),hi=Math.min(n,lo+1),a=position-lo;
    var c0=anchors[lo],c1=anchors[hi],o=i*3;
    lut[o]=Math.round(c0[0]+(c1[0]-c0[0])*a);
    lut[o+1]=Math.round(c0[1]+(c1[1]-c0[1])*a);
    lut[o+2]=Math.round(c0[2]+(c1[2]-c0[2])*a);
  }
  return lut;
}

/** Parse '#rgb' / '#rrggbb' / 'rgb(r,g,b)' to [r,g,b]; grey on failure. */
function sgParseColor(value){
  if(!value)return[128,128,128];
  var text=String(value).trim();
  if(text.charAt(0)==='#'){
    var hex=text.substring(1);
    if(hex.length===3)hex=hex[0]+hex[0]+hex[1]+hex[1]+hex[2]+hex[2];
    if(hex.length>=6){
      return[parseInt(hex.substring(0,2),16),parseInt(hex.substring(2,4),16),parseInt(hex.substring(4,6),16)];
    }
  }
  var m=text.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
  if(m)return[+m[1],+m[2],+m[3]];
  return[128,128,128];
}

/**
 * LUT for a named colormap.
 *
 * `theme` is rebuilt on every call from the supplied computed style, because
 * it depends on the active colour scheme; the fixed maps are cached.
 */
function sgColormapLut(name,computedStyle){
  if(name==='theme'){
    var bg=sgParseColor(computedStyle&&computedStyle.getPropertyValue('--trbg'));
    var mid=sgParseColor(computedStyle&&computedStyle.getPropertyValue('--adc'));
    var hot=sgParseColor(computedStyle&&computedStyle.getPropertyValue('--rf'));
    return sgBuildLut([bg,mid,hot]);
  }
  if(_sgLutCache[name])return _sgLutCache[name];
  var anchors=SG_COLORMAP_ANCHORS[name]||SG_COLORMAP_ANCHORS.viridis;
  _sgLutCache[name]=sgBuildLut(anchors);
  return _sgLutCache[name];
}

/** Colour of one normalised value in [0,1], as [r,g,b]. */
function sgLutSample(lut,normalized){
  var index=Math.max(0,Math.min(255,Math.round(normalized*255)))*3;
  return[lut[index],lut[index+1],lut[index+2]];
}

/** `rgb(...)` string for one normalised value — for legends and colorbars. */
function sgLutCss(lut,normalized){
  var c=sgLutSample(lut,normalized);
  return'rgb('+c[0]+','+c[1]+','+c[2]+')';
}


/* ══ spectrogram.js ══ */
/* ═══════════════════════════════════════════════════════════════════════
   Gradient spectrogram & spectrum rendering

   Pure module. Every entry point takes an explicit context object and reads
   no host globals (BL, ox, sc, TD, layoutMode …), which is what lets the VS
   Code webview, the standalone web app and the MATLAB toolbox share one
   implementation instead of three that drift apart.

   Two canvases, deliberately:
     #sgImg  — the colourmapped matrix, built as ImageData and blitted with a
               single putImageData (roughly 20x faster than per-cell
               fillRect). Rebuilt only when
               the data, the colormap or the window/level change.
     #sgOvl  — axes, ticks, forbidden bands, marker, playhead, crosshair.
               Redrawn every frame during playback, which stays cheap because
               it never touches the image layer.
   ═══════════════════════════════════════════════════════════════════════ */

/** A fixed warning hue, not a theme colour: acoustic bands must never blend
 *  into whichever colormap is active. Matches #viewerNotice's border. */
var SG_BAND_COLOR = '#b8860b';
var SG_BAND_FILL = 'rgba(184,134,11,0.16)';
var SG_BAND_HOT = '#e0521b';

var SG_MARGIN = { l: 46, r: 42, t: 7, b: 20 };
var SG_SPECTRUM_MARGIN = { l: 46, r: 10, t: 7, b: 20 };

/* ── Scalar helpers ──────────────────────────────────────────────────── */

function sgClamp(v, lo, hi) { return v < lo ? lo : (v > hi ? hi : v); }

/** dB relative to 1 unit (1 mT/m, or 1 T/m/s for dG/dt). */
function sgToDb(value, floorValue) {
  var v = value > floorValue ? value : floorValue;
  return 20 * Math.log10(v);
}

/** Magnitude floor that keeps an all-zero window off -Infinity. */
function sgValueFloor(spec) {
  var m = spec && spec.maxValue > 0 ? spec.maxValue : 0;
  return m > 0 ? m * 1e-6 : 1e-12;
}

var SG_RF_CHANNELS = { rf: 1, rfThermo: 1, rfControl: 1 };

function sgIsRfChannel(key) { return SG_RF_CHANNELS[key] === 1; }

/**
 * dB reference for one channel.
 *
 * Gradient channels are absolute — dB re 1 mT/m (or 1 T/m/s) — so their
 * reference is 1 and the number means the same thing in every view. The RF
 * proxy has no unit at all, so it is referenced to its own peak in the current
 * view: 0 dB is "the loudest thing the RF proxy does here". Those two readings
 * are not comparable, which is the honest situation; pretending otherwise would
 * need a coil transfer function nobody has measured.
 */
function sgChannelRefDb(spec, key) {
  if (!sgIsRfChannel(key)) return 0;
  var peak = spec && spec.rfMaxValue > 0 ? spec.rfMaxValue : 0;
  return peak > 0 ? 20 * Math.log10(peak) : 0;
}

/** Per-channel magnitude floor, scaled to that channel's own peak. */
function sgValueFloorFor(spec, key) {
  if (!sgIsRfChannel(key)) return sgValueFloor(spec);
  var peak = spec && spec.rfMaxValue > 0 ? spec.rfMaxValue : 0;
  return peak > 0 ? peak * 1e-6 : 1e-12;
}

function sgFmtDb(v) {
  if (!isFinite(v)) return '--';
  return (v >= 0 ? '+' : '') + v.toFixed(1);
}

function sgFmtHz(v) {
  if (!isFinite(v)) return '--';
  if (Math.abs(v) >= 10000) return (v / 1000).toFixed(1) + 'k';
  if (Math.abs(v) >= 1000) return (v / 1000).toFixed(2) + 'k';
  if (Math.abs(v) >= 10) return v.toFixed(0);
  return v.toFixed(1);
}

/** Duration in the caller's display unit — the panel and the waveform agree. */
function sgFmtTime(seconds, unit) {
  if (!isFinite(seconds)) return '--';
  if (unit === 'us') return (seconds * 1e6).toFixed(1) + ' µs';
  if (unit === 's') return seconds.toFixed(4) + ' s';
  return (seconds * 1e3).toFixed(3) + ' ms';
}

function sgFmtResolution(seconds) {
  if (!isFinite(seconds) || seconds <= 0) return '--';
  if (seconds >= 1) return seconds.toFixed(2) + ' s';
  if (seconds >= 1e-3) return (seconds * 1e3).toFixed(2) + ' ms';
  return (seconds * 1e6).toFixed(1) + ' µs';
}

/** "Nice" tick values covering [lo, hi] with roughly `target` divisions. */
function sgNiceTicks(lo, hi, target) {
  var out = [];
  if (!isFinite(lo) || !isFinite(hi) || hi <= lo) return out;
  var raw = (hi - lo) / Math.max(1, target);
  var magnitude = Math.pow(10, Math.floor(Math.log10(raw)));
  var normalized = raw / magnitude;
  var step = magnitude * (normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10);
  var first = Math.ceil(lo / step) * step;
  for (var v = first; v <= hi + step * 1e-6 && out.length < 64; v += step) {
    out.push(Math.abs(v) < step * 1e-9 ? 0 : v);
  }
  return out;
}

/* ── Window / level ──────────────────────────────────────────────────── */

/**
 * Auto window/level from the value distribution.
 *
 * Percentiles come from a strided sample rather than a full sort: a 512x1024
 * matrix is half a million cells and sorting it on every first paint would be
 * the slowest step in the pipeline.
 */
function sgAutoWindowLevel(spec, key, previous) {
  var fallback = previous && isFinite(previous.level) && isFinite(previous.width)
    ? { level: previous.level, width: previous.width }
    : { level: -40, width: 60 };
  if (!spec || !spec.nTime || !spec.nFreq) return fallback;
  var data = spec.data[key] || spec.data.rss;
  var n = data.length;
  if (!n) return fallback;

  var floorValue = sgValueFloorFor(spec, key);
  var refDb = sgChannelRefDb(spec, key);
  var stride = Math.max(1, Math.floor(n / 4096));
  var samples = [];
  for (var i = 0; i < n; i += stride) samples.push(sgToDb(data[i], floorValue) - refDb);
  if (!samples.length) return fallback;
  samples.sort(function (a, b) { return a - b; });

  function percentile(p) {
    var index = sgClamp(Math.round((samples.length - 1) * p), 0, samples.length - 1);
    return samples[index];
  }
  var lower = percentile(0.02);
  var upper = percentile(0.995);
  if (!(upper > lower + 1e-6)) return fallback;
  return { level: (lower + upper) / 2, width: Math.max(6, upper - lower) };
}

/** Normalised display position of a magnitude under the current window/level. */
function sgNormalize(value, floorValue, wl) {
  var low = wl.level - wl.width / 2;
  return sgClamp((sgToDb(value, floorValue) - low) / wl.width, 0, 1);
}

/* ── Geometry ────────────────────────────────────────────────────────── */

/**
 * Plot rectangle of the spectrogram pane, in CSS pixels.
 *
 * `leftMargin` lets the vertical layout adopt the waveform panel's own left
 * margin so the two time axes line up pixel-for-pixel (§6.3).
 */
function sgPlotRect(width, height, leftMargin) {
  var l = isFinite(leftMargin) && leftMargin > 0 ? leftMargin : SG_MARGIN.l;
  var w = Math.max(1, width - l - SG_MARGIN.r);
  var h = Math.max(1, height - SG_MARGIN.t - SG_MARGIN.b);
  return { x: l, y: SG_MARGIN.t, w: w, h: h };
}

function sgSpectrumRect(width, height, leftMargin) {
  var l = isFinite(leftMargin) && leftMargin > 0 ? leftMargin : SG_SPECTRUM_MARGIN.l;
  var w = Math.max(1, width - l - SG_SPECTRUM_MARGIN.r);
  var h = Math.max(1, height - SG_SPECTRUM_MARGIN.t - SG_SPECTRUM_MARGIN.b);
  return { x: l, y: SG_SPECTRUM_MARGIN.t, w: w, h: h };
}

function sgTimeToX(rect, view, timeSec) {
  var span = view.endSec - view.startSec;
  if (!(span > 0)) return rect.x;
  return rect.x + (timeSec - view.startSec) / span * rect.w;
}

function sgXToTime(rect, view, x) {
  var span = view.endSec - view.startSec;
  if (!(rect.w > 0)) return view.startSec;
  return view.startSec + (x - rect.x) / rect.w * span;
}

/** Frequency grows upward, so row 0 sits at the bottom of the pane. */
function sgFreqToY(rect, range, freqHz) {
  var span = range.fMax - range.fMin;
  if (!(span > 0)) return rect.y + rect.h;
  return rect.y + rect.h - (freqHz - range.fMin) / span * rect.h;
}

function sgYToFreq(rect, range, y) {
  var span = range.fMax - range.fMin;
  if (!(rect.h > 0)) return range.fMin;
  return range.fMin + (rect.y + rect.h - y) / rect.h * span;
}

/* ── Image layer ─────────────────────────────────────────────────────── */

/**
 * Colourmap the matrix into an ImageData sized to the plot rectangle.
 *
 * Nearest-neighbour in both axes: the matrix is already at or below display
 * resolution (targetColumns is derived from the pane width), so interpolating
 * would invent structure that was never computed.
 */
function sgBuildImageData(context) {
  var spec = context.spectrogram;
  var outW = Math.max(1, Math.round(context.pixelWidth));
  var outH = Math.max(1, Math.round(context.pixelHeight));
  var image = context.reuse && context.reuse.width === outW && context.reuse.height === outH
    ? context.reuse
    : new ImageData(outW, outH);
  var pixels = image.data;

  if (!spec || !spec.nTime || !spec.nFreq) {
    for (var clear = 0; clear < pixels.length; clear += 4) pixels[clear + 3] = 0;
    return image;
  }

  var data = spec.data[context.channel] || spec.data.rss;
  var lut = context.lut;
  var wl = context.windowLevel;
  var floorValue = sgValueFloorFor(spec, context.channel);
  // The channel reference folds into the window's lower edge, so a per-cell
  // subtraction never enters the inner loop.
  var low = wl.level - wl.width / 2 + sgChannelRefDb(spec, context.channel);
  var invWidth = wl.width > 0 ? 1 / wl.width : 1;
  var logScale = 20 / Math.LN10;

  // Column index per output pixel column, computed once.
  var columnOf = new Int32Array(outW);
  var view = context.view;
  var viewSpan = view.endSec - view.startSec;
  for (var px = 0; px < outW; px++) {
    var t = view.startSec + (px + 0.5) / outW * viewSpan;
    var column = spec.tStepSec > 0 ? Math.round((t - spec.tStartSec) / spec.tStepSec) : 0;
    columnOf[px] = sgClamp(column, 0, spec.nTime - 1);
  }

  var range = context.frequencyRange;
  var freqSpan = range.fMax - range.fMin;
  for (var py = 0; py < outH; py++) {
    var f = range.fMin + (outH - py - 0.5) / outH * freqSpan;
    var row = spec.fStepHz > 0 ? Math.round((f - spec.fStartHz) / spec.fStepHz) : 0;
    var inRange = row >= 0 && row < spec.nFreq;
    var base = row * spec.nTime;
    var rowOffset = py * outW * 4;
    for (var x = 0; x < outW; x++) {
      var offset = rowOffset + x * 4;
      if (!inRange) { pixels[offset + 3] = 0; continue; }
      var value = data[base + columnOf[x]];
      var db = logScale * Math.log(value > floorValue ? value : floorValue);
      var normalized = (db - low) * invWidth;
      var index = normalized <= 0 ? 0 : (normalized >= 1 ? 255 : (normalized * 255) | 0);
      index *= 3;
      pixels[offset] = lut[index];
      pixels[offset + 1] = lut[index + 1];
      pixels[offset + 2] = lut[index + 2];
      pixels[offset + 3] = 255;
    }
  }
  return image;
}

/* ── Overlay layer ───────────────────────────────────────────────────── */

/**
 * Axes, colorbar, forbidden bands, marker and playhead.
 *
 * `context` carries everything: {ctx, width, height, dpr, css, spectrogram,
 * view, frequencyRange, windowLevel, lut, leftMargin, bands, showBands,
 * markerTimeSec, playheadTimeSec, hover, timeUnit, hotBands}.
 */
function sgDrawOverlay(context) {
  var ctx = context.ctx;
  var css = context.css;
  var width = context.width;
  var height = context.height;
  ctx.clearRect(0, 0, width, height);
  if (width <= 0 || height <= 0) return null;

  var rect = sgPlotRect(width, height, context.leftMargin);
  var spec = context.spectrogram;
  var range = context.frequencyRange;
  var view = context.view;
  var fg = (css.getPropertyValue('--fg') || '#222').trim();
  var lb = (css.getPropertyValue('--lb') || '#888').trim();
  var ax = (css.getPropertyValue('--ax') || '#aaa').trim();
  var cr = (css.getPropertyValue('--cr') || '#e00').trim();

  ctx.save();
  ctx.font = '9px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace';
  ctx.lineWidth = 1;

  // ── Frame ──
  ctx.strokeStyle = ax;
  ctx.strokeRect(rect.x + 0.5, rect.y + 0.5, rect.w - 1, rect.h - 1);

  if (!spec || !spec.nTime) {
    ctx.fillStyle = lb;
    ctx.textAlign = 'center';
    ctx.fillText(context.emptyMessage || 'No spectrogram for this view.', rect.x + rect.w / 2, rect.y + rect.h / 2);
    ctx.restore();
    return rect;
  }

  // ── Frequency axis (left) ──
  ctx.fillStyle = lb;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  var fTicks = sgNiceTicks(range.fMin, range.fMax, Math.max(2, Math.floor(rect.h / 34)));
  ctx.strokeStyle = ax;
  for (var i = 0; i < fTicks.length; i++) {
    var y = sgFreqToY(rect, range, fTicks[i]);
    ctx.beginPath();
    ctx.moveTo(rect.x - 3, y);
    ctx.lineTo(rect.x, y);
    ctx.stroke();
    ctx.fillText(sgFmtHz(fTicks[i]), rect.x - 5, y);
  }
  ctx.save();
  ctx.translate(10, rect.y + rect.h / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.textAlign = 'center';
  ctx.fillText('Hz', 0, 0);
  ctx.restore();

  // ── Time axis (bottom) ──
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  var tTicks = sgNiceTicks(view.startSec, view.endSec, Math.max(2, Math.floor(rect.w / 68)));
  for (var j = 0; j < tTicks.length; j++) {
    var tx = sgTimeToX(rect, view, tTicks[j]);
    if (tx < rect.x - 1 || tx > rect.x + rect.w + 1) continue;
    ctx.beginPath();
    ctx.moveTo(tx, rect.y + rect.h);
    ctx.lineTo(tx, rect.y + rect.h + 3);
    ctx.stroke();
    ctx.fillText(sgAxisTimeLabel(tTicks[j], context.timeUnit), tx, rect.y + rect.h + 4);
  }

  // ── Acoustic resonance bands (R12) ──
  if (context.showBands && context.bands && context.bands.length) {
    sgDrawBandsHorizontal(ctx, rect, range, context.bands, context.hotBands);
  }

  // ── Marker (R9) and playhead (R14) ──
  ctx.textBaseline = 'top';
  if (isFinite(context.markerTimeSec)) {
    var mx = sgTimeToX(rect, view, context.markerTimeSec);
    if (mx >= rect.x - 1 && mx <= rect.x + rect.w + 1) {
      ctx.save();
      ctx.strokeStyle = cr;
      ctx.lineWidth = 1.4;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(mx, rect.y);
      ctx.lineTo(mx, rect.y + rect.h);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = cr;
      ctx.textAlign = mx > rect.x + rect.w - 60 ? 'right' : 'left';
      ctx.fillText(sgFmtTime(context.markerTimeSec, context.timeUnit),
        mx + (ctx.textAlign === 'right' ? -3 : 3), rect.y + 2);
      ctx.restore();
    }
  }
  if (isFinite(context.playheadTimeSec)) {
    var px2 = sgTimeToX(rect, view, context.playheadTimeSec);
    if (px2 >= rect.x - 1 && px2 <= rect.x + rect.w + 1) {
      ctx.save();
      ctx.strokeStyle = cr;
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.9;
      ctx.beginPath();
      ctx.moveTo(px2, rect.y);
      ctx.lineTo(px2, rect.y + rect.h);
      ctx.stroke();
      ctx.restore();
    }
  }

  // ── Hover crosshair ──
  if (context.hover && context.hover.inside) {
    ctx.save();
    ctx.strokeStyle = fg;
    ctx.globalAlpha = 0.32;
    ctx.setLineDash([2, 3]);
    ctx.beginPath();
    ctx.moveTo(rect.x, context.hover.y);
    ctx.lineTo(rect.x + rect.w, context.hover.y);
    ctx.moveTo(context.hover.x, rect.y);
    ctx.lineTo(context.hover.x, rect.y + rect.h);
    ctx.stroke();
    ctx.restore();
  }

  sgDrawColorbar(ctx, rect, width, context.lut, context.windowLevel, spec.unit, lb, ax);
  ctx.restore();
  return rect;
}

/** Time-axis label; the panel follows the waveform panel's unit selection. */
function sgAxisTimeLabel(seconds, unit) {
  if (unit === 'us') return (seconds * 1e6).toFixed(0);
  if (unit === 's') return seconds.toFixed(3);
  return (seconds * 1e3).toFixed(2);
}

/** Bands as horizontal spans across the full time width (spectrogram). */
function sgDrawBandsHorizontal(ctx, rect, range, bands, hotBands) {
  ctx.save();
  for (var i = 0; i < bands.length; i++) {
    var band = bands[i];
    var half = (band.bwHz || 0) / 2;
    var top = sgFreqToY(rect, range, band.freqHz + half);
    var bottom = sgFreqToY(rect, range, band.freqHz - half);
    if (bottom < rect.y || top > rect.y + rect.h) continue;
    var y0 = Math.max(rect.y, top);
    var y1 = Math.min(rect.y + rect.h, bottom);
    var hot = hotBands && hotBands[i];
    if (y1 > y0) {
      ctx.fillStyle = SG_BAND_FILL;
      ctx.fillRect(rect.x, y0, rect.w, y1 - y0);
      ctx.strokeStyle = hot ? SG_BAND_HOT : SG_BAND_COLOR;
      ctx.lineWidth = hot ? 1.6 : 1;
      ctx.setLineDash(hot ? [] : [3, 3]);
      ctx.beginPath();
      ctx.moveTo(rect.x, y0 + 0.5); ctx.lineTo(rect.x + rect.w, y0 + 0.5);
      ctx.moveTo(rect.x, y1 - 0.5); ctx.lineTo(rect.x + rect.w, y1 - 0.5);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    var centre = sgFreqToY(rect, range, band.freqHz);
    if (centre >= rect.y && centre <= rect.y + rect.h) {
      ctx.strokeStyle = hot ? SG_BAND_HOT : SG_BAND_COLOR;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(rect.x, centre + 0.5);
      ctx.lineTo(rect.x + rect.w, centre + 0.5);
      ctx.stroke();
    }
  }
  ctx.restore();
}

/** Colorbar strip with dB ticks, in the right margin. */
function sgDrawColorbar(ctx, rect, width, lut, wl, unit, lb, ax) {
  var barWidth = 9;
  var x = Math.min(width - SG_MARGIN.r + 6, width - barWidth - 26);
  if (x <= rect.x + rect.w) x = rect.x + rect.w + 5;
  if (x + barWidth > width - 2) return;

  var steps = Math.max(2, Math.round(rect.h));
  for (var i = 0; i < steps; i++) {
    var normalized = 1 - i / (steps - 1);
    var index = sgClamp(Math.round(normalized * 255), 0, 255) * 3;
    ctx.fillStyle = 'rgb(' + lut[index] + ',' + lut[index + 1] + ',' + lut[index + 2] + ')';
    ctx.fillRect(x, rect.y + i * rect.h / steps, barWidth, rect.h / steps + 1);
  }
  ctx.strokeStyle = ax;
  ctx.lineWidth = 1;
  ctx.strokeRect(x + 0.5, rect.y + 0.5, barWidth - 1, rect.h - 1);

  ctx.fillStyle = lb;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  var high = wl.level + wl.width / 2;
  var low = wl.level - wl.width / 2;
  var ticks = sgNiceTicks(low, high, Math.max(2, Math.floor(rect.h / 40)));
  for (var t = 0; t < ticks.length; t++) {
    var y = rect.y + rect.h - (ticks[t] - low) / wl.width * rect.h;
    ctx.fillText(ticks[t].toFixed(0), x + barWidth + 2, y);
  }
  ctx.save();
  ctx.translate(x + barWidth + 20, rect.y + rect.h / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.textAlign = 'center';
  ctx.fillText('dB re 1 ' + unit, 0, 0);
  ctx.restore();
}

/* ── Spectrum sub-pane (R9, R10) ─────────────────────────────────────── */

/**
 * Plot the four traces of one spectrum slice.
 *
 * Orientation-aware per D2: docked bottom the panes sit side by side, so
 * frequency becomes the shared *vertical* axis and the forbidden bands line
 * up across both sub-panes. Docked right they stack, so frequency stays on x.
 */
function sgDrawSpectrum(context) {
  var ctx = context.ctx;
  var css = context.css;
  var width = context.width;
  var height = context.height;
  ctx.clearRect(0, 0, width, height);
  if (width <= 0 || height <= 0) return null;

  var rotated = context.orientation === 'vertical';
  var rect = sgSpectrumRect(width, height, context.leftMargin);
  var lb = (css.getPropertyValue('--lb') || '#888').trim();
  var ax = (css.getPropertyValue('--ax') || '#aaa').trim();

  ctx.save();
  ctx.font = '9px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace';
  ctx.lineWidth = 1;
  ctx.strokeStyle = ax;
  ctx.strokeRect(rect.x + 0.5, rect.y + 0.5, rect.w - 1, rect.h - 1);

  var slice = context.slice;
  if (!slice || !context.spectrogram || !context.spectrogram.nFreq) {
    ctx.fillStyle = lb;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('No spectrum yet.', rect.x + rect.w / 2, rect.y + rect.h / 2);
    ctx.restore();
    return rect;
  }

  var spec = context.spectrogram;
  var range = context.frequencyRange;
  var floorValue = sgValueFloor(spec);
  var scale = context.magnitudeScale;   // {min, max} in dB

  function freqPos(freqHz) {
    return rotated
      ? sgFreqToY(rect, range, freqHz)
      : rect.x + (freqHz - range.fMin) / Math.max(1e-9, range.fMax - range.fMin) * rect.w;
  }
  function magPos(db) {
    var normalized = sgClamp((db - scale.min) / Math.max(1e-9, scale.max - scale.min), 0, 1);
    return rotated
      ? rect.x + normalized * rect.w
      : rect.y + rect.h - normalized * rect.h;
  }

  // ── Bands, drawn under the traces ──
  if (context.showBands && context.bands && context.bands.length) {
    ctx.save();
    for (var b = 0; b < context.bands.length; b++) {
      var band = context.bands[b];
      var half = (band.bwHz || 0) / 2;
      var a = freqPos(band.freqHz - half);
      var c = freqPos(band.freqHz + half);
      var lo = Math.min(a, c), hi = Math.max(a, c);
      var hot = context.hotBands && context.hotBands[b];
      ctx.fillStyle = SG_BAND_FILL;
      ctx.strokeStyle = hot ? SG_BAND_HOT : SG_BAND_COLOR;
      ctx.lineWidth = hot ? 1.6 : 1;
      if (rotated) {
        var y0 = sgClamp(lo, rect.y, rect.y + rect.h);
        var y1 = sgClamp(hi, rect.y, rect.y + rect.h);
        if (y1 > y0) ctx.fillRect(rect.x, y0, rect.w, y1 - y0);
        var cy = freqPos(band.freqHz);
        if (cy >= rect.y && cy <= rect.y + rect.h) {
          ctx.beginPath(); ctx.moveTo(rect.x, cy + 0.5); ctx.lineTo(rect.x + rect.w, cy + 0.5); ctx.stroke();
        }
      } else {
        var x0 = sgClamp(lo, rect.x, rect.x + rect.w);
        var x1 = sgClamp(hi, rect.x, rect.x + rect.w);
        if (x1 > x0) ctx.fillRect(x0, rect.y, x1 - x0, rect.h);
        var cx = freqPos(band.freqHz);
        if (cx >= rect.x && cx <= rect.x + rect.w) {
          ctx.beginPath(); ctx.moveTo(cx + 0.5, rect.y); ctx.lineTo(cx + 0.5, rect.y + rect.h); ctx.stroke();
        }
      }
    }
    ctx.restore();
  }

  // ── Axes ──
  ctx.fillStyle = lb;
  var fTicks = sgNiceTicks(range.fMin, range.fMax,
    Math.max(2, Math.floor((rotated ? rect.h : rect.w) / (rotated ? 34 : 60))));
  ctx.strokeStyle = ax;
  for (var i = 0; i < fTicks.length; i++) {
    var p = freqPos(fTicks[i]);
    if (rotated) {
      if (p < rect.y - 1 || p > rect.y + rect.h + 1) continue;
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.beginPath(); ctx.moveTo(rect.x - 3, p); ctx.lineTo(rect.x, p); ctx.stroke();
      ctx.fillText(sgFmtHz(fTicks[i]), rect.x - 5, p);
    } else {
      if (p < rect.x - 1 || p > rect.x + rect.w + 1) continue;
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.beginPath(); ctx.moveTo(p, rect.y + rect.h); ctx.lineTo(p, rect.y + rect.h + 3); ctx.stroke();
      ctx.fillText(sgFmtHz(fTicks[i]), p, rect.y + rect.h + 4);
    }
  }
  var dbTicks = sgNiceTicks(scale.min, scale.max,
    Math.max(2, Math.floor((rotated ? rect.w : rect.h) / (rotated ? 60 : 30))));
  for (var d = 0; d < dbTicks.length; d++) {
    var q = magPos(dbTicks[d]);
    if (rotated) {
      ctx.textAlign = 'center'; ctx.textBaseline = 'top';
      ctx.fillText(dbTicks[d].toFixed(0), q, rect.y + rect.h + 4);
    } else {
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.fillText(dbTicks[d].toFixed(0), rect.x - 5, q);
    }
  }

  // ── Traces ──
  var traces = context.traces;
  for (var t = 0; t < traces.length; t++) {
    var trace = traces[t];
    if (!trace.visible) continue;
    var values = slice[trace.key];
    if (!values || !values.length) continue;
    ctx.strokeStyle = trace.color;
    ctx.lineWidth = trace.key === 'rss' ? 1.6 : 1.1;
    ctx.globalAlpha = trace.key === 'rss' ? 1 : 0.9;
    // Dashed for the RF proxies: the same dB axis carries two different
    // references, and a reader should not have to consult the legend to see
    // which traces are the uncalibrated ones.
    ctx.setLineDash(sgIsRfChannel(trace.key) ? [4, 3] : []);
    var traceFloor = sgValueFloorFor(spec, trace.key);
    var traceRefDb = sgChannelRefDb(spec, trace.key);
    ctx.beginPath();
    var started = false;
    for (var row = 0; row < values.length; row++) {
      var f = spec.fStartHz + row * spec.fStepHz;
      if (f < range.fMin || f > range.fMax) continue;
      var fp = freqPos(f);
      var mp = magPos(sgToDb(values[row], traceFloor) - traceRefDb);
      var xx = rotated ? mp : fp;
      var yy = rotated ? fp : mp;
      if (!started) { ctx.moveTo(xx, yy); started = true; } else ctx.lineTo(xx, yy);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  ctx.setLineDash([]);
  ctx.restore();
  return rect;
}

/** dB range for the spectrum pane: shared with the image, or autoscaled. */
function sgSpectrumScale(spec, slice, windowLevel, freeY, traces) {
  if (!freeY) {
    return { min: windowLevel.level - windowLevel.width / 2, max: windowLevel.level + windowLevel.width / 2 };
  }
  if (!spec || !slice) return { min: -80, max: 0 };
  var max = -Infinity;
  var keys = [];
  for (var t = 0; t < traces.length; t++) if (traces[t].visible) keys.push(traces[t].key);
  if (!keys.length) keys = ['rss'];
  for (var k = 0; k < keys.length; k++) {
    var values = slice[keys[k]];
    if (!values) continue;
    var floorValue = sgValueFloorFor(spec, keys[k]);
    var refDb = sgChannelRefDb(spec, keys[k]);
    for (var i = 0; i < values.length; i++) {
      var db = sgToDb(values[i], floorValue) - refDb;
      if (db > max) max = db;
    }
  }
  if (!isFinite(max)) return { min: -80, max: 0 };
  return { min: max - 70, max: max + 5 };
}

/* ── Hit testing and advisory checks ─────────────────────────────────── */

/** Nearest band index to a frequency, or -1 when none is within its width. */
function sgBandAtFrequency(bands, freqHz) {
  if (!bands) return -1;
  for (var i = 0; i < bands.length; i++) {
    var half = Math.max((bands[i].bwHz || 0) / 2, 1);
    if (Math.abs(freqHz - bands[i].freqHz) <= half) return i;
  }
  return -1;
}

/**
 * Advisory in-band energy detection (§8.3).
 *
 * Flags a band when any cell inside it renders at the top of the current
 * window — i.e. above `level + width/2`. This is a *display-relative* hint,
 * not a scanner-grade compliance check, and every surface that shows it says
 * so. Returns a boolean per band.
 */
function sgDetectHotBands(spec, bands, windowLevel, channel) {
  var flags = [];
  if (!spec || !spec.nTime || !bands || !bands.length) return flags;
  var data = spec.data[channel] || spec.data.rss;
  var floorValue = sgValueFloorFor(spec, channel);
  var threshold = windowLevel.level + windowLevel.width / 2 + sgChannelRefDb(spec, channel);
  for (var i = 0; i < bands.length; i++) {
    var half = (bands[i].bwHz || 0) / 2;
    var rowLow = Math.max(0, Math.floor((bands[i].freqHz - half - spec.fStartHz) / spec.fStepHz));
    var rowHigh = Math.min(spec.nFreq - 1, Math.ceil((bands[i].freqHz + half - spec.fStartHz) / spec.fStepHz));
    var hot = false;
    for (var row = rowLow; row <= rowHigh && !hot; row++) {
      var base = row * spec.nTime;
      for (var col = 0; col < spec.nTime; col++) {
        if (sgToDb(data[base + col], floorValue) >= threshold) { hot = true; break; }
      }
    }
    flags.push(hot);
  }
  return flags;
}

/** Value of one cell, for the hover readout. */
function sgSampleCell(spec, channel, timeSec, freqHz) {
  if (!spec || !spec.nTime || !spec.nFreq) return null;
  var col = spec.tStepSec > 0 ? Math.round((timeSec - spec.tStartSec) / spec.tStepSec) : 0;
  var row = spec.fStepHz > 0 ? Math.round((freqHz - spec.fStartHz) / spec.fStepHz) : 0;
  if (col < 0 || col >= spec.nTime || row < 0 || row >= spec.nFreq) return null;
  var index = row * spec.nTime + col;
  return {
    column: col,
    row: row,
    timeSec: spec.tStartSec + col * spec.tStepSec,
    freqHz: spec.fStartHz + row * spec.fStepHz,
    gx: spec.data.gx[index],
    gy: spec.data.gy[index],
    gz: spec.data.gz[index],
    rss: spec.data[channel] ? spec.data[channel][index] : spec.data.rss[index],
    /* null, not 0, when RF was not computed: the readout must be able to tell
       "no RF proxy in this matrix" from "the RF proxy is silent here". */
    rfThermo: spec.data.rfThermo ? spec.data.rfThermo[index] : null,
    rfControl: spec.data.rfControl ? spec.data.rfControl[index] : null,
    rf: spec.data.rf ? spec.data.rf[index] : null
  };
}


/* ══ audio.js ══ */
/* ═══════════════════════════════════════════════════════════════════════
   Simulated gradient sound playback

   Pure module: no host globals. One lazily created AudioContext, constructed
   and resumed inside the play button's click handler so the autoplay policy
   is satisfied (this works inside a VS Code webview too).

   The playhead is driven by `AudioContext.currentTime`, never by Date.now()
   or a frame counter — it is the only clock that stays aligned with what is
   actually coming out of the speakers.

   `setClock` lets tests inject a fake clock so CI needs no audio device.
   ═══════════════════════════════════════════════════════════════════════ */

var SeqEyesAudio = (function () {
  var ctx = null;
  var buffer = null;
  var source = null;
  var gainNode = null;
  var available = null;

  var state = 'idle';            // 'idle' | 'playing' | 'paused'
  var volume = 0.7;
  var muted = false;

  var bufferStartSeqSec = 0;     // sequence time of buffer sample 0
  var playOffsetSec = 0;         // offset into the buffer where playback began
  var startCtxTime = 0;          // ctx.currentTime at the last start()
  var pausedAtSec = 0;           // offset into the buffer when paused
  var loopUntilSec = 0;          // remaining playback length for this source
  var playbackTotalSec = 0;      // full audition length, including short-window repeats
  var playedBeforeSec = 0;       // audition time accumulated before the current source
  var loopStartSec = 0;          // stable loop boundary; pause/resume must not move it
  var onEndedCallback = null;

  var clock = null;              // injected test clock, seconds

  function now() {
    if (clock) return clock();
    return ctx ? ctx.currentTime : 0;
  }

  function contextClass() {
    if (typeof window === 'undefined') return null;
    return window.AudioContext || window.webkitAudioContext || null;
  }

  /** True when this host can play audio at all (R13 graceful degradation). */
  function isAvailable() {
    if (available === null) available = !!contextClass();
    return available;
  }

  /** Create the shared context without changing its autoplay-policy state. */
  function ensureContext() {
    if (ctx && ctx.state === 'closed') {
      ctx = null;
      gainNode = null;
      buffer = null;
    }
    if (ctx) return ctx;
    var Ctor = contextClass();
    if (!Ctor) { available = false; return null; }
    try {
      ctx = new Ctor();
      gainNode = ctx.createGain();
      gainNode.gain.value = muted ? 0 : volume;
      gainNode.connect(ctx.destination);
      available = true;
    } catch (err) {
      available = false;
      ctx = null;
    }
    return ctx;
  }

  function primeContext() {
    if (!ctx || !gainNode || !ctx.createBuffer || !ctx.createBufferSource) return;
    try {
      // Starting a silent source in the tap handler unlocks older mobile WebKit.
      var primer = ctx.createBufferSource();
      primer.buffer = ctx.createBuffer(1, 1, Math.max(8000, ctx.sampleRate || 44100));
      primer.connect(gainNode);
      primer.start(0);
    } catch (err) { /* resume() remains the authoritative activation result */ }
  }

  /**
   * Activate audio from a user gesture. Returns true synchronously when the
   * context already runs, otherwise a Promise that resolves to the final state.
   */
  function activate() {
    var active = ensureContext();
    if (!active) return false;
    if (!active.state || active.state === 'running') {
      primeContext();
      return true;
    }

    var resumeResult;
    try {
      resumeResult = active.resume ? active.resume() : null;
      primeContext();
    } catch (err) {
      return false;
    }
    if (!resumeResult || !resumeResult.then) {
      return !active.state || active.state === 'running';
    }
    return Promise.resolve(resumeResult).then(function () {
      return !!ctx && (!ctx.state || ctx.state === 'running');
    }, function () { return false; });
  }

  function contextState() { return ctx && ctx.state ? ctx.state : (ctx ? 'running' : 'uninitialized'); }

  /**
   * Install a stereo buffer.
   * `startSeqSec` is the sequence time of sample 0, so the playhead can be
   * reported in sequence time rather than buffer time.
   */
  function load(sampleRate, left, right, startSeqSec) {
    if (!ctx || (ctx.state && ctx.state !== 'running')) return false;
    var frames = Math.min(left.length, right.length);
    if (!frames) return false;
    try {
      buffer = ctx.createBuffer(2, frames, sampleRate);
      buffer.getChannelData(0).set(left.subarray ? left.subarray(0, frames) : left);
      buffer.getChannelData(1).set(right.subarray ? right.subarray(0, frames) : right);
    } catch (err) {
      buffer = null;
      return false;
    }
    bufferStartSeqSec = isFinite(startSeqSec) ? startSeqSec : 0;
    pausedAtSec = 0;
    playbackTotalSec = 0;
    playedBeforeSec = 0;
    loopStartSec = 0;
    return true;
  }

  function hasBuffer() { return !!buffer; }

  function bufferDurationSec() { return buffer ? buffer.duration : 0; }
  function auditionDurationSec() { return playbackTotalSec; }

  /**
   * Start (or restart) playback at `offsetSec` into the buffer.
   *
   * `totalSec` extends a short window by looping — per D4, a window under
   * 250 ms is looped until roughly a second has played, because a 40 ms blip
   * is not audible as anything.
   */
  function play(offsetSec, totalSec) {
    if (!buffer || !ctx || (ctx.state && ctx.state !== 'running')) return false;
    var resuming = state === 'paused';
    stopSource();
    var offset = Math.max(0, Math.min(buffer.duration, isFinite(offsetSec) ? offsetSec : 0));
    if (!resuming) {
      playedBeforeSec = 0;
      playbackTotalSec = Math.max(buffer.duration,
        isFinite(totalSec) && totalSec > 0 ? totalSec : buffer.duration);
      loopStartSec = 0;
    }
    loopUntilSec = Math.max(0, playbackTotalSec - playedBeforeSec);
    if (!(loopUntilSec > 0)) {
      state = 'idle';
      pausedAtSec = 0;
      return false;
    }
    var remaining = buffer.duration - offset;

    source = ctx.createBufferSource();
    source.buffer = buffer;
    if (loopUntilSec > remaining) {
      source.loop = true;
      source.loopStart = loopStartSec;
      source.loopEnd = buffer.duration;
    }
    source.connect(gainNode);
    source.onended = function () {
      if (state === 'playing') {
        state = 'idle';
        pausedAtSec = 0;
        playedBeforeSec = 0;
        playbackTotalSec = 0;
        source = null;
        if (onEndedCallback) onEndedCallback();
      }
    };
    startCtxTime = now();
    playOffsetSec = offset;
    state = 'playing';
    try {
      if (source.loop) source.start(0, offset, loopUntilSec);
      else source.start(0, offset);
    } catch (err) {
      state = 'idle';
      return false;
    }
    // A looping node never fires `ended` on its own, so cap it explicitly.
    if (source.loop && source.stop) {
      try { source.stop(ctx.currentTime + loopUntilSec); } catch (err) { /* best effort */ }
    }
    return true;
  }

  function stopSource() {
    if (!source) return;
    source.onended = null;
    try { source.stop(); } catch (err) { /* already stopped */ }
    try { source.disconnect(); } catch (err) { /* already detached */ }
    source = null;
  }

  function pause() {
    if (state !== 'playing') return;
    pausedAtSec = currentBufferOffsetSec();
    playedBeforeSec = Math.min(playbackTotalSec,
      playedBeforeSec + Math.max(0, now() - startCtxTime));
    stopSource();
    state = 'paused';
  }

  function stop() {
    stopSource();
    state = 'idle';
    pausedAtSec = 0;
    playedBeforeSec = 0;
    playbackTotalSec = 0;
    loopUntilSec = 0;
  }

  /** Offset into the buffer right now, wrapped when looping. */
  function currentBufferOffsetSec() {
    if (state === 'paused') return pausedAtSec;
    if (state !== 'playing' || !buffer) return pausedAtSec;
    var elapsed = Math.max(0, now() - startCtxTime);
    var offset = playOffsetSec + elapsed;
    if (source && source.loop && buffer.duration > loopStartSec) {
      var span = buffer.duration - loopStartSec;
      if (span > 0) offset = loopStartSec + ((playOffsetSec - loopStartSec + elapsed) % span);
    }
    return Math.min(buffer.duration, offset);
  }

  /** Playhead in *sequence* time — what the marker and the spectrum use. */
  function currentTimeSec() {
    return bufferStartSeqSec + currentBufferOffsetSec();
  }

  function isPlaying() { return state === 'playing'; }
  function getState() { return state; }

  function setVolume(value) {
    volume = Math.max(0, Math.min(1, value));
    if (gainNode) gainNode.gain.value = muted ? 0 : volume;
  }
  function getVolume() { return volume; }

  function setMuted(value) {
    muted = !!value;
    if (gainNode) gainNode.gain.value = muted ? 0 : volume;
  }
  function isMuted() { return muted; }

  function onEnded(callback) { onEndedCallback = callback; }

  /** Inject a clock for tests; pass null to return to the audio clock. */
  function setClock(fn) { clock = typeof fn === 'function' ? fn : null; }

  /** Release the audio device — VS Code should not leak one on dispose. */
  function dispose() {
    stopSource();
    buffer = null;
    state = 'idle';
    if (ctx && ctx.close) { try { ctx.close(); } catch (err) { /* best effort */ } }
    ctx = null;
    gainNode = null;
  }

  return {
    isAvailable: isAvailable,
    ensureContext: ensureContext,
    activate: activate,
    contextState: contextState,
    load: load,
    hasBuffer: hasBuffer,
    bufferDurationSec: bufferDurationSec,
    auditionDurationSec: auditionDurationSec,
    play: play,
    pause: pause,
    stop: stop,
    currentTimeSec: currentTimeSec,
    currentBufferOffsetSec: currentBufferOffsetSec,
    isPlaying: isPlaying,
    getState: getState,
    setVolume: setVolume,
    getVolume: getVolume,
    setMuted: setMuted,
    isMuted: isMuted,
    onEnded: onEnded,
    setClock: setClock,
    dispose: dispose
  };
})();


/* ══ panel.js ══ */
/* ═══════════════════════════════════════════════════════════════════════
   Analysis panel — mode state machine, layout, controls

   The one host-aware module of the spectrogram feature. It never touches host
   globals directly; each host registers an adapter on `window.SeqEyesPanelHost`
   and calls `SeqEyesPanel.install(host)`. That is what lets `web/index.html`
   drive the same code the VS Code webview does instead of growing another
   copy of it.

   Because the bundle also loads inside `web/index.html` (whose inline IIFE
   installs its own adapter afterwards), `install()` is idempotent: it swaps
   the active host and wires the DOM only once, and every handler reads the
   host at call time.
   ═══════════════════════════════════════════════════════════════════════ */

var panelMode = 'off';          // 'off' | 'kspace' | 'spectrogram' | 'simulation'
var panelOpen = false;          // read by applyLayoutMode() in state.js

var SeqEyesPanel = (function () {
  var host = null;
  var wired = false;

  /* ── Persistence ──────────────────────────────────────────────────────
     Delegated so the master switch in the settings popover governs the
     spectrogram parameters too; this module used to own a fourth copy of
     the same get/set pair. */
  var get = SeqEyesPrefs.get, set = SeqEyesPrefs.set;
  var getNum = SeqEyesPrefs.getNum, getBool = SeqEyesPrefs.getBool;

  /* ── Parameters and view state ────────────────────────────────────── */
  var params = {
    source: get('seqeyes.spectrogram.source') === 'dGdt' ? 'dGdt' : 'G',
    fMinHz: getNum('seqeyes.spectrogram.fmin', 0),
    fMaxHz: getNum('seqeyes.spectrogram.fmax', 3000),
    windowSamples: getNum('seqeyes.spectrogram.window', 0),
    overlap: getNum('seqeyes.spectrogram.overlap', 0.75),
    oversample: getNum('seqeyes.spectrogram.oversample', 3),
    targetColumns: 256,
    normalize: true,
    /* RF acoustic proxy (rfAcoustic.ts). Off by default and opt-in: these
       channels are uncalibrated research proxies with no unit, unlike every
       other channel in this panel. The two mechanism weights stay at the
       upstream 1:1 default — that ratio is a placeholder until it is fitted to
       measurements, so exposing it as a dial would suggest a meaning it has
       not earned. */
    includeRf: getBool('seqeyes.spectrogram.rf', false),
    rfScale: getNum('seqeyes.spectrogram.rfscale', 1),
    rfThermoWeight: 1,
    rfControlWeight: 1,
    rfEdgeMode: 'signed',
    /* Playback only: crossfade between the gradient sound and the RF proxy,
       each normalised to its own peak first. There is no correct default —
       the two have no common unit — so an even blend is the honest one. */
    rfMix: getNum('seqeyes.spectrogram.rfmix', 0.5)
  };
  /* Which matrix the image layer paints. The spectrum pane still draws every
     visible trace; this only picks the colourmapped one. */
  var imageChannel = get('seqeyes.spectrogram.imagechannel') || 'rss';
  var SG_RF_SLICE_KEYS = ['rfThermo', 'rfControl', 'rf'];
  var SG_IMAGE_CHANNEL_LABELS = {
    rss: 'Σ', gx: 'Gx', gy: 'Gy', gz: 'Gz',
    rf: 'RF proxy', rfThermo: 'RF thermo', rfControl: 'RF ctrl'
  };
  var colormapName = get('seqeyes.spectrogram.colormap') || 'viridis';
  if (SG_COLORMAP_NAMES.indexOf(colormapName) < 0) colormapName = 'viridis';

  var traces = [
    { key: 'gx', label: 'Gx', varName: '--gx', visible: getBool('seqeyes.spectrogram.trace.gx', true) },
    { key: 'gy', label: 'Gy', varName: '--gy', visible: getBool('seqeyes.spectrogram.trace.gy', true) },
    { key: 'gz', label: 'Gz', varName: '--gz', visible: getBool('seqeyes.spectrogram.trace.gz', true) },
    { key: 'rss', label: 'Σ', varName: '--fg', visible: getBool('seqeyes.spectrogram.trace.rss', true) },
    /* Drawn only while the matrix carries them, i.e. while RF is enabled. */
    { key: 'rfThermo', label: 'RF thermo', varName: '--rf', rf: true, visible: getBool('seqeyes.spectrogram.trace.rfThermo', true) },
    { key: 'rfControl', label: 'RF ctrl', varName: '--tr', rf: true, visible: getBool('seqeyes.spectrogram.trace.rfControl', true) }
  ];
  var freeY = getBool('seqeyes.spectrogram.freeY', false);
  var bandsVisible = getBool('seqeyes.spectrogram.bands', true);

  var currentSpec = null;
  var currentView = { startSec: 0, endSec: 0 };
  var frequencyRange = { fMin: params.fMinHz, fMax: params.fMaxHz };
  var windowLevel = { level: -40, width: 60 };
  var windowLevelAuto = true;
  var acousticBands = [];
  var hotBands = [];
  var markerTimeSec = NaN;
  var playheadTimeSec = NaN;
  var hover = null;
  var busy = false;
  var lastError = null;

  var requestId = 0;
  var pendingRequestId = 0;
  var debounceTimer = 0;
  var cache = [];
  var computeCount = 0;         // asserted by the perf tests
  var renderCount = 0;
  var requestStartedAt = 0;     // performance.now() when the request issued
  var lastRedrawMs = 0;         // issue -> painted, excluding the debounce
  var redrawSamples = [];

  var audioRequestId = 0;
  var pendingAudioId = 0;
  var audioActivationId = 0;
  var audioActivationPending = false;
  var audioWindow = null;       // buffered range plus the first-pass offset
  /* What the host actually put in the last audio buffer. The panel asks for
     RF, but only the reply says whether any arrived, and the two lanes reach
     the synthesiser by different routes — so this is reported rather than
     assumed from `params.includeRf`. */
  var audioRfIncluded = null;
  var playheadFrame = 0;

  var AUDIO_SAMPLE_RATE = 44100;
  var AUDIO_SAMPLE_VALUE_LIMIT = 5400000;
  var AUDIO_PREVIEW_MAX_SEC = 30;
  var AUDIO_FULL_RANGE_MAX_SEC = (AUDIO_SAMPLE_VALUE_LIMIT / 2 - 1) / AUDIO_SAMPLE_RATE;
  var AUDIO_LOOP_THRESHOLD_SEC = 0.25;
  var AUDIO_LOOP_TARGET_SEC = 1.0;

  var imageCache = null;
  var imageDirty = true;
  var offscreen = null;

  /* ── DOM ──────────────────────────────────────────────────────────── */
  function el(id) { return document.getElementById(id); }

  /* ── Host access ──────────────────────────────────────────────────── */
  function activeHost() { return host || window.SeqEyesPanelHost || null; }
  function layoutMode() {
    var h = activeHost();
    return h && h.getLayoutMode ? h.getLayoutMode() : 'horizontal';
  }
  function timeUnit() {
    var h = activeHost();
    return h && h.getTimeUnit ? h.getTimeUnit() : 'ms';
  }
  function hostView() {
    var h = activeHost();
    if (h && h.getView) return h.getView();
    return { startSec: 0, endSec: 0, totalDuration: 0 };
  }
  function notice(key, message) {
    var h = activeHost();
    if (h && h.setNotice) h.setNotice(key, message);
  }

  /* ── Mode state machine (R1) ──────────────────────────────────────── */

  /* The cycle button walks off → k-space → spectrogram → off. Simulation has
     its own toggle (#simBtn); from there the cycle button starts over at
     k-space, so it reads as it does when the panel is closed. */
  var MODE_LABELS = {
    off: { text: 'K-Space / Spectrum', title: 'Show the k-space trajectory' },
    kspace: { text: 'K-Space ▸ Spectrogram', title: 'Switch to the gradient spectrogram' },
    spectrogram: { text: 'Spectrogram ✕', title: 'Close the panel' },
    simulation: { text: 'K-Space / Spectrum', title: 'Show the k-space trajectory' }
  };

  function simulationAvailable() {
    return typeof SeqEyesSimulation !== 'undefined' && SeqEyesSimulation.isAvailable();
  }

  function updateButton() {
    var button = el('panelBtn');
    if (!button) return;
    var label = MODE_LABELS[panelMode] || MODE_LABELS.off;
    var cycling = panelMode === 'kspace' || panelMode === 'spectrogram';
    button.textContent = label.text;
    button.title = label.title;
    button.setAttribute('aria-pressed', cycling ? 'true' : 'false');
    button.setAttribute('aria-label', !cycling
      ? 'K-space and spectrogram closed. Show the k-space trajectory.'
      : (panelMode === 'kspace'
        ? 'K-space trajectory shown. Switch to the gradient spectrogram.'
        : 'Gradient spectrogram shown. Close the analysis panel.'));
    var simButton = el('simBtn');
    if (simButton) {
      var simulating = panelMode === 'simulation';
      simButton.textContent = simulating ? 'Simulation ✕' : 'Simulation';
      simButton.title = simulating ? 'Close the simulation panel' : 'Simulate this sequence on a phantom (Bloch, runs in your browser)';
      simButton.setAttribute('aria-pressed', simulating ? 'true' : 'false');
    }
  }

  function applyPanelGeometry() {
    var right = el('right');
    if (!right) return;
    var vertical = layoutMode() === 'vertical';
    if (panelOpen) {
      right.classList.add('open');
      if (vertical) {
        right.style.setProperty('height', panelSizeVertical() + 'px', 'important');
        right.style.setProperty('width', '100%', 'important');
      } else {
        right.style.width = panelSizeHorizontal() + 'px';
      }
    } else {
      right.classList.remove('open');
      if (vertical) right.style.setProperty('height', '0', 'important');
      else right.style.width = '';
    }
  }

  function panelSizeHorizontal() { return getNum('seqeyes.panelWidth', 500); }
  function panelSizeVertical() {
    var h = activeHost();
    return h && h.getPanelHeight ? h.getPanelHeight() : getNum('seqeyes.panelHeight', 300);
  }

  /**
   * Enter a mode.
   *
   * The k-space safety gate applies only to `off -> kspace`: the spectrogram
   * is view-windowed and cheap, so it must stay reachable on sequences where
   * k-space is refused.
   */
  function setMode(mode, options) {
    if (mode !== 'off' && mode !== 'kspace' && mode !== 'spectrogram' && mode !== 'simulation') mode = 'off';
    if (mode === 'simulation' && !simulationAvailable()) mode = 'off';
    var h = activeHost();

    if (mode === 'kspace') {
      var noData = !h || !h.hasKspaceData || !h.hasKspaceData();
      if (noData && h && h.showKspaceSafetyDialog && h.showKspaceSafetyDialog()) return panelMode;
    }
    if (panelMode === mode) return panelMode;

    if (panelMode === 'spectrogram' && mode !== 'spectrogram') stopPlayback();

    var previous = panelMode;
    panelMode = mode;
    panelOpen = mode !== 'off';
    kOpen = mode === 'kspace';

    if (h && h.refreshLayout) h.refreshLayout();

    var kpane = el('kpane');
    var spane = el('spane');
    var simpane = el('simpane');
    if (kpane) kpane.classList.toggle('on', mode === 'kspace');
    if (spane) spane.classList.toggle('on', mode === 'spectrogram');
    if (simpane) simpane.classList.toggle('on', mode === 'simulation');
    if (previous === 'simulation' && typeof SeqEyesSimulation !== 'undefined') SeqEyesSimulation.onHidden();

    applyPanelGeometry();
    updateButton();
    set('seqeyes.panelMode', mode);

    if (mode === 'kspace') {
      if (h && h.requestKspace) h.requestKspace();
      if (h && h.onKspaceShown) requestAnimationFrame(function () { h.onKspaceShown(); });
    } else if (previous === 'kspace') {
      if (h && h.onKspaceHidden) requestAnimationFrame(function () { h.onKspaceHidden(); });
    }

    if (mode === 'spectrogram') {
      applySplit();
      requestAnimationFrame(function () { resize(); requestSpectrogram(true); });
    }
    if (mode === 'simulation') SeqEyesSimulation.onShown();
    return panelMode;
  }

  function cycle() {
    if (panelMode === 'off' || panelMode === 'simulation') return setMode('kspace');
    if (panelMode === 'kspace') return setMode('spectrogram');
    return setMode('off');
  }

  /* ── Split (R5, R6) ───────────────────────────────────────────────── */

  function splitStorageKey() { return 'seqeyes.spectrogramSplit.' + layoutMode(); }

  function splitRatio() {
    var value = getNum(splitStorageKey(), 0.75);   // 3:1 default
    return Math.max(0.15, Math.min(0.85, value));
  }

  function applySplit() {
    var sgPane = el('sgPane');
    var spPane = el('spPane');
    if (!sgPane || !spPane) return;
    var ratio = splitRatio();
    sgPane.style.flex = ratio + ' 1 0%';
    spPane.style.flex = (1 - ratio) + ' 1 0%';
  }

  function setSplitRatio(ratio) {
    set(splitStorageKey(), String(Math.max(0.15, Math.min(0.85, ratio))));
    applySplit();
    resize();
  }

  /* ── Canvas sizing ────────────────────────────────────────────────── */

  function sizeCanvas(canvas, rect, dpr) {
    if (!canvas) return false;
    var width = Math.max(1, Math.round(rect.width * dpr));
    var height = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width === width && canvas.height === height) return false;
    canvas.width = width;
    canvas.height = height;
    canvas.style.width = rect.width + 'px';
    canvas.style.height = rect.height + 'px';
    return true;
  }

  function resize() {
    if (panelMode !== 'spectrogram') return;
    var dpr = window.devicePixelRatio || 1;
    var sgPane = el('sgPane');
    var spPane = el('spPane');
    if (!sgPane || !spPane) return;
    var sgRect = sgPane.getBoundingClientRect();
    var spRect = spPane.getBoundingClientRect();
    // The narrow portrait layout shows one pane at a time. A hidden pane keeps
    // its last canvas size; shrinking it to nothing would leave it blank when
    // it is switched back in.
    var sgShown = sgRect.width > 0 && sgRect.height > 0;
    var spShown = spRect.width > 0 && spRect.height > 0;
    if (!sgShown && !spShown) return;

    var changed = false;
    if (sgShown) {
      changed = sizeCanvas(el('sgImg'), sgRect, dpr) || changed;
      changed = sizeCanvas(el('sgOvl'), sgRect, dpr) || changed;
    }
    if (spShown) changed = sizeCanvas(el('spCanvas'), spRect, dpr) || changed;
    if (changed) imageDirty = true;

    // Column budget follows the pane width in device pixels (§5.4), quantised
    // to 32: it is part of the cache key, so tracking every pixel of the
    // open/resize animation would invalidate a perfectly good matrix. Both
    // one-pane views span the panel, so the spectrum's width stands in for the
    // hidden spectrogram's and the toggle keeps the cached matrix.
    var basis = sgShown ? sgRect : spRect;
    var target = Math.max(64, Math.min(512, Math.round(basis.width * dpr / 64) * 32));
    if (target !== params.targetColumns) {
      params.targetColumns = target;
    }
    render();
  }

  /* ── Spectrogram requests (R4) ────────────────────────────────────── */

  function paramsSignature() {
    return [params.source, params.fMaxHz, params.windowSamples, params.overlap,
      params.oversample, params.targetColumns, params.normalize ? 1 : 0,
      params.includeRf ? 1 : 0, params.rfScale, params.rfThermoWeight,
      params.rfControlWeight, params.rfEdgeMode].join('|');
  }

  function cacheKey(startSec, endSec) {
    return [Math.round(startSec * 1e9), Math.round(endSec * 1e9), paramsSignature()].join('#');
  }

  function cacheGet(key) {
    for (var i = 0; i < cache.length; i++) if (cache[i].key === key) return cache[i].spec;
    return null;
  }

  function cachePut(key, spec) {
    for (var i = 0; i < cache.length; i++) {
      if (cache[i].key === key) { cache[i].spec = spec; return; }
    }
    cache.push({ key: key, spec: spec });
    while (cache.length > 8) cache.shift();
  }

  function clearCache() { cache = []; }

  /** Debounced request; an unchanged view served from cache never recomputes. */
  function requestSpectrogram(immediate) {
    if (panelMode !== 'spectrogram') return;
    clearTimeout(debounceTimer);
    if (immediate) { issueRequest(); return; }
    debounceTimer = setTimeout(issueRequest, 120);
  }

  function issueRequest() {
    if (panelMode !== 'spectrogram') return;
    var h = activeHost();
    if (!h || !h.requestSpectrogram) return;
    var view = hostView();
    if (!(view.endSec > view.startSec)) return;
    currentView = { startSec: view.startSec, endSec: view.endSec };

    var key = cacheKey(view.startSec, view.endSec);
    var cached = cacheGet(key);
    if (cached) {
      pendingRequestId = 0;
      setBusy(false);
      applySpectrogram(cached);
      return;
    }

    pendingRequestId = ++requestId;
    setBusy(true);
    computeCount++;
    // Measured from here rather than from the view change: the 120 ms
    // debounce is a deliberate wait, not redraw cost.
    requestStartedAt = now();
    h.requestSpectrogram(pendingRequestId, view.startSec, view.endSec, {
      source: params.source,
      fMinHz: 0,                       // always compute from DC; fMin only crops
      fMaxHz: params.fMaxHz,
      windowSamples: params.windowSamples,
      overlap: params.overlap,
      oversample: params.oversample,
      targetColumns: params.targetColumns,
      normalize: params.normalize,
      includeRf: params.includeRf,
      rfScale: params.rfScale,
      rfThermoWeight: params.rfThermoWeight,
      rfControlWeight: params.rfControlWeight,
      rfEdgeMode: params.rfEdgeMode,
      trTimeSec: h.getTrTimeSec ? h.getTrTimeSec() : 0
    });
  }

  function setBusy(value) {
    busy = !!value;
    var pane = el('sgPane');
    if (pane) pane.classList.toggle('busy', busy);
  }

  function deliverSpectrogram(id, spec) {
    if (id !== pendingRequestId) return;   // stale or explicitly invalidated
    pendingRequestId = 0;
    setBusy(false);
    lastError = null;
    if (!spec) return;
    cachePut(cacheKey(spec.requestedStartSec, spec.requestedEndSec), spec);
    applySpectrogram(spec);
  }

  function deliverSpectrogramError(id, message) {
    if (id !== pendingRequestId) return;
    pendingRequestId = 0;
    setBusy(false);
    currentSpec = null;
    averageCache = null;
    imageCache = null;
    imageDirty = true;
    hotBands = [];
    playheadTimeSec = NaN;
    hover = null;
    lastError = message || 'The spectrogram could not be calculated.';
    notice('spectrogram', lastError);
    render();
  }

  /**
   * Image channel that is actually present in the current matrix.
   *
   * A remembered `rf` preference outlives the RF toggle and survives a reload
   * into a matrix that has no RF channels, so the fallback is not defensive
   * padding — it is the normal path the first time the panel opens with RF off.
   */
  function activeImageChannel() {
    if (currentSpec && currentSpec.data && currentSpec.data[imageChannel]) return imageChannel;
    return 'rss';
  }

  function applySpectrogram(spec) {
    currentSpec = spec;
    currentView = { startSec: spec.requestedStartSec, endSec: spec.requestedEndSec };
    if (windowLevelAuto) windowLevel = sgAutoWindowLevel(spec, activeImageChannel(), windowLevel);
    clampFrequencyRange();
    imageDirty = true;
    hotBands = sgDetectHotBands(spec, acousticBands, windowLevel, activeImageChannel());
    // The RF chips and the image-channel options both depend on whether this
    // matrix carries RF, which is only known once it arrives.
    buildLegend();
    syncControls();
    publishNotices();
    render();
    if (requestStartedAt) {
      lastRedrawMs = now() - requestStartedAt;
      requestStartedAt = 0;
      redrawSamples.push(lastRedrawMs);
      if (redrawSamples.length > 64) redrawSamples.shift();
    }
  }

  function now() {
    return (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
  }

  function clampFrequencyRange() {
    var specMax = currentSpec && currentSpec.nFreq
      ? currentSpec.fStartHz + (currentSpec.nFreq - 1) * currentSpec.fStepHz
      : params.fMaxHz;
    var fMin = Math.max(0, Math.min(params.fMinHz, specMax - 1));
    var fMax = Math.min(params.fMaxHz, specMax);
    if (!(fMax > fMin)) fMax = fMin + 1;
    frequencyRange = { fMin: fMin, fMax: fMax };
  }

  /* ── Notices ──────────────────────────────────────────────────────── */

  function publishNotices() {
    var messages = [];
    if (currentSpec && currentSpec.warnings) {
      for (var i = 0; i < currentSpec.warnings.length; i++) messages.push(currentSpec.warnings[i]);
    }
    var outside = 0;
    for (var b = 0; b < acousticBands.length; b++) {
      if (acousticBands[b].freqHz < frequencyRange.fMin || acousticBands[b].freqHz > frequencyRange.fMax) outside++;
    }
    if (outside) {
      messages.push(outside + ' resonance band' + (outside === 1 ? ' is' : 's are')
        + ' outside the displayed frequency range.');
    }
    var anyHot = false;
    for (var k = 0; k < hotBands.length; k++) if (hotBands[k]) anyHot = true;
    if (anyHot) {
      // The detection runs on whichever channel the image shows, so the wording
      // has to name that channel rather than always claiming "gradient".
      messages.push((sgIsRfChannel(activeImageChannel()) ? 'RF proxy energy' : 'Gradient energy')
        + ' falls inside a forbidden acoustic band (advisory: '
        + 'this compares against the current display window, and is not a compliance check).');
    }
    if (currentSpec && currentSpec.rfIncluded) {
      messages.push('RF acoustic channels are a reduced-order research proxy '
        + '(thermoacoustic d|B1|²/dt plus a hypothesised TX-switching term), with no calibrated '
        + 'level and no scanner resonance model. They are shown on their own relative scale and '
        + 'must not be compared with, or added to, the gradient channels.');
    }
    notice('spectrogram', messages.length ? messages : null);
  }

  /* ── Rendering ────────────────────────────────────────────────────── */

  function render() {
    if (panelMode !== 'spectrogram') return;
    renderCount++;
    var css = getComputedStyle(document.body);
    var dpr = window.devicePixelRatio || 1;
    var img = el('sgImg');
    var ovl = el('sgOvl');
    if (!img || !ovl) return;

    var width = ovl.width / dpr;
    var height = ovl.height / dpr;
    var leftMargin = leftMarginForLayout();
    var rect = sgPlotRect(width, height, leftMargin);
    var lut = sgColormapLut(colormapName, css);

    // Image layer: rebuilt only when the data, colormap or window/level move.
    var imgCtx = img.getContext('2d');
    imgCtx.setTransform(1, 0, 0, 1, 0, 0);
    imgCtx.clearRect(0, 0, img.width, img.height);
    if (currentSpec && currentSpec.nTime) {
      var pixelW = Math.max(1, Math.round(rect.w * dpr));
      var pixelH = Math.max(1, Math.round(rect.h * dpr));
      if (imageDirty || !imageCache || imageCache.width !== pixelW || imageCache.height !== pixelH) {
        imageCache = sgBuildImageData({
          spectrogram: currentSpec,
          channel: activeImageChannel(),
          lut: lut,
          windowLevel: windowLevel,
          view: currentView,
          frequencyRange: frequencyRange,
          pixelWidth: pixelW,
          pixelHeight: pixelH,
          reuse: imageCache
        });
        imageDirty = false;
      }
      if (!offscreen) offscreen = document.createElement('canvas');
      if (offscreen.width !== pixelW || offscreen.height !== pixelH) {
        offscreen.width = pixelW;
        offscreen.height = pixelH;
      }
      offscreen.getContext('2d').putImageData(imageCache, 0, 0);
      imgCtx.drawImage(offscreen, Math.round(rect.x * dpr), Math.round(rect.y * dpr));
    }

    renderOverlay(css, dpr, leftMargin);
    renderSpectrum(css, dpr, leftMargin);
    renderReadout();
  }

  /**
   * In vertical layout the panel sits directly under the waveform panel, so
   * it borrows the waveform's left margin and the time columns line up
   * pixel-for-pixel (§6.3). In horizontal layout only the range matches.
   */
  function leftMarginForLayout() {
    var h = activeHost();
    if (layoutMode() !== 'vertical' || !h || !h.getWaveformLeftMargin) return SG_MARGIN.l;
    var margin = h.getWaveformLeftMargin();
    return isFinite(margin) && margin > 0 ? margin : SG_MARGIN.l;
  }

  function renderOverlay(css, dpr, leftMargin) {
    var ovl = el('sgOvl');
    if (!ovl) return;
    var ctx = ovl.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    sgDrawOverlay({
      ctx: ctx,
      css: css || getComputedStyle(document.body),
      width: ovl.width / dpr,
      height: ovl.height / dpr,
      dpr: dpr,
      leftMargin: leftMargin,
      spectrogram: currentSpec,
      view: currentView,
      frequencyRange: frequencyRange,
      windowLevel: windowLevel,
      lut: sgColormapLut(colormapName, css || getComputedStyle(document.body)),
      bands: acousticBands,
      showBands: bandsVisible,
      hotBands: hotBands,
      markerTimeSec: markerTimeSec,
      playheadTimeSec: playheadTimeSec,
      hover: hover,
      timeUnit: timeUnit(),
      emptyMessage: lastError || (busy ? 'Calculating…' : 'No spectrogram for this view.')
    });
  }

  function currentSlice() {
    if (!currentSpec || !currentSpec.nTime) return null;
    if (isFinite(playheadTimeSec)) return computeGradientSpectrumSliceLocal(playheadTimeSec);
    if (isFinite(markerTimeSec)) return computeGradientSpectrumSliceLocal(markerTimeSec);
    return sliceAverage();
  }

  /* The slice helpers are re-implemented here rather than imported from the
     TypeScript module: the webview bundle has no module loader, and a row
     copy is cheap enough to duplicate honestly. */
  function computeGradientSpectrumSliceLocal(timeSec) {
    var spec = currentSpec;
    var col = spec.tStepSec > 0
      ? Math.max(0, Math.min(spec.nTime - 1, Math.round((timeSec - spec.tStartSec) / spec.tStepSec)))
      : 0;
    var out = {
      columnIndex: col,
      timeSec: spec.tStartSec + col * spec.tStepSec,
      gx: new Float32Array(spec.nFreq),
      gy: new Float32Array(spec.nFreq),
      gz: new Float32Array(spec.nFreq),
      rss: new Float32Array(spec.nFreq)
    };
    for (var row = 0; row < spec.nFreq; row++) {
      var index = row * spec.nTime + col;
      out.gx[row] = spec.data.gx[index];
      out.gy[row] = spec.data.gy[index];
      out.gz[row] = spec.data.gz[index];
      out.rss[row] = spec.data.rss[index];
    }
    addRfSliceColumns(out, spec, col);
    return out;
  }

  /** Copy the RF rows of one column into a slice, when the matrix has them. */
  function addRfSliceColumns(out, spec, col) {
    for (var i = 0; i < SG_RF_SLICE_KEYS.length; i++) {
      var key = SG_RF_SLICE_KEYS[i];
      var source = spec.data[key];
      if (!source) continue;
      var target = new Float32Array(spec.nFreq);
      for (var row = 0; row < spec.nFreq; row++) target[row] = source[row * spec.nTime + col];
      out[key] = target;
    }
  }

  var averageCache = null;
  function sliceAverage() {
    var spec = currentSpec;
    if (!spec || !spec.nTime) return null;
    if (averageCache && averageCache.spec === spec) return averageCache.slice;
    var out = {
      columnIndex: -1,
      timeSec: NaN,
      gx: new Float32Array(spec.nFreq),
      gy: new Float32Array(spec.nFreq),
      gz: new Float32Array(spec.nFreq),
      rss: new Float32Array(spec.nFreq)
    };
    for (var row = 0; row < spec.nFreq; row++) {
      var base = row * spec.nTime, ax = 0, ay = 0, az = 0;
      for (var col = 0; col < spec.nTime; col++) {
        var vx = spec.data.gx[base + col], vy = spec.data.gy[base + col], vz = spec.data.gz[base + col];
        ax += vx * vx; ay += vy * vy; az += vz * vz;
      }
      var rx = Math.sqrt(ax / spec.nTime), ry = Math.sqrt(ay / spec.nTime), rz = Math.sqrt(az / spec.nTime);
      out.gx[row] = rx; out.gy[row] = ry; out.gz[row] = rz;
      out.rss[row] = Math.sqrt(rx * rx + ry * ry + rz * rz);
    }
    // The RF channels average on their own. `rss` is rebuilt from the per-axis
    // means above because it is a combination of three signals; `rf` is already
    // the transform of one combined signal, so it is simply averaged.
    for (var i = 0; i < SG_RF_SLICE_KEYS.length; i++) {
      var key = SG_RF_SLICE_KEYS[i];
      var source = spec.data[key];
      if (!source) continue;
      var target = new Float32Array(spec.nFreq);
      for (var r = 0; r < spec.nFreq; r++) {
        var b = r * spec.nTime, acc = 0;
        for (var c = 0; c < spec.nTime; c++) { var v = source[b + c]; acc += v * v; }
        target[r] = Math.sqrt(acc / spec.nTime);
      }
      out[key] = target;
    }
    averageCache = { spec: spec, slice: out };
    return out;
  }

  function renderSpectrum(css, dpr, leftMargin) {
    var canvas = el('spCanvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var slice = currentSlice();
    var style = css || getComputedStyle(document.body);
    var resolved = [];
    for (var i = 0; i < traces.length; i++) {
      resolved.push({
        key: traces[i].key,
        // An RF trace the matrix does not carry is not drawn, whatever the
        // remembered legend state says.
        visible: traces[i].visible && (!traces[i].rf || !!(slice && slice[traces[i].key])),
        color: (style.getPropertyValue(traces[i].varName) || '#888').trim()
      });
    }
    sgDrawSpectrum({
      ctx: ctx,
      css: style,
      width: canvas.width / dpr,
      height: canvas.height / dpr,
      orientation: layoutMode(),
      leftMargin: leftMargin,
      spectrogram: currentSpec,
      slice: slice,
      frequencyRange: frequencyRange,
      magnitudeScale: sgSpectrumScale(currentSpec, slice, windowLevel, freeY, resolved),
      traces: resolved,
      bands: acousticBands,
      showBands: bandsVisible,
      hotBands: hotBands
    });
  }

  function renderReadout() {
    var out = el('sgReadout');
    if (!out) return;
    var parts = [];
    if (currentSpec && currentSpec.nTime) {
      parts.push('dt ' + sgFmtResolution(currentSpec.dtResolutionSec));
      parts.push('df ' + sgFmtHz(currentSpec.dfResolutionHz) + ' Hz');
      var channel = activeImageChannel();
      parts.push('img ' + (SG_IMAGE_CHANNEL_LABELS[channel] || channel));
      // The unit belongs to the channel on screen, so an RF image must not be
      // labelled mT/m.
      parts.push('unit ' + (sgIsRfChannel(channel) ? 'relative (0 dB = RF peak in view)' : currentSpec.unit));
      parts.push('D ' + currentSpec.decimationFactor + '×');
      parts.push(currentSpec.nTime + '×' + currentSpec.nFreq);
      parts.push('W ' + windowLevel.width.toFixed(1) + ' dB  L ' + sgFmtDb(windowLevel.level) + ' dB');
    } else if (busy) {
      parts.push('Calculating…');
    }
    if (params.includeRf && audioRfIncluded !== null) {
      // Says whether the buffer being played actually contains RF, which is not
      // the same question as whether the RF channels were requested — and at
      // what share, since a low mix is the other way RF goes unnoticed.
      parts.push(audioRfIncluded
        ? 'audio RF ✓ ' + Math.round(params.rfMix * 100) + '%'
        : 'audio RF ✗ (none reached the buffer)');
    }
    if (isFinite(playheadTimeSec)) parts.push('▶ ' + sgFmtTime(playheadTimeSec, timeUnit()));
    else if (isFinite(markerTimeSec)) parts.push('marker ' + sgFmtTime(markerTimeSec, timeUnit()));
    else if (currentSpec && currentSpec.nTime) {
      parts.push('view average (right-click the spectrogram for a single time point)');
    }
    if (hoverReadout) parts.push(hoverReadout);
    out.textContent = parts.join('   ');
    out.title = currentSpec && currentSpec.rfIncluded
      ? 'Simulated gradient spectral content — not calibrated sound pressure level. '
        + 'The RF channels are an uncalibrated research proxy on a separate relative scale; '
        + 'they cannot be compared with the gradient channels or summed with them.'
      : 'Simulated gradient spectral content — not calibrated sound pressure level.';
  }

  var hoverReadout = '';

  /* ── Marker (R9) ──────────────────────────────────────────────────── */

  function setMarkerTime(timeSec, options) {
    if (!(options && options.preservePlayback)) stopPlayback();
    if (!isFinite(timeSec)) {
      markerTimeSec = NaN;
    } else if (!(options && options.exact) && currentSpec && currentSpec.nTime && currentSpec.tStepSec > 0) {
      var col = Math.max(0, Math.min(currentSpec.nTime - 1,
        Math.round((timeSec - currentSpec.tStartSec) / currentSpec.tStepSec)));
      markerTimeSec = currentSpec.tStartSec + col * currentSpec.tStepSec;
    } else {
      // Keep transport updates exact. Manual analysis markers still snap above,
      // while spectrum lookup independently snaps every exact transport time.
      markerTimeSec = timeSec;
    }
    var h = activeHost();
    if (h && h.setWaveformMarker) h.setWaveformMarker(isFinite(markerTimeSec) ? markerTimeSec : null);
    syncControls();
    render();
  }

  /* ── Window / level (R8) ──────────────────────────────────────────── */

  function setWindowLevel(width, level) {
    windowLevel = {
      width: Math.max(3, Math.min(200, width)),
      level: level
    };
    windowLevelAuto = false;
    imageDirty = true;
    if (currentSpec) hotBands = sgDetectHotBands(currentSpec, acousticBands, windowLevel, activeImageChannel());
    render();
  }

  function resetWindowLevel() {
    windowLevelAuto = true;
    if (currentSpec) windowLevel = sgAutoWindowLevel(currentSpec, activeImageChannel(), windowLevel);
    imageDirty = true;
    if (currentSpec) hotBands = sgDetectHotBands(currentSpec, acousticBands, windowLevel, activeImageChannel());
    render();
  }

  /* ── Frequency range (R3, R4) ─────────────────────────────────────── */

  function setFrequencyRange(fMin, fMax, options) {
    var opts = options || {};
    var lo = Math.max(0, fMin);
    var hi = Math.max(lo + 1, fMax);
    var needsRecompute = hi > params.fMaxHz + 1e-6 || (opts.forceRecompute && hi !== params.fMaxHz);
    params.fMinHz = lo;
    params.fMaxHz = hi;
    set('seqeyes.spectrogram.fmin', String(lo));
    set('seqeyes.spectrogram.fmax', String(hi));
    syncControls();
    clampFrequencyRange();
    imageDirty = true;
    if (needsRecompute) {
      // fMax sets the decimation factor, so raising it needs new data;
      // lowering fMin only re-crops the matrix already in hand.
      clearCache();
      requestSpectrogram(true);
    } else {
      publishNotices();
      render();
    }
  }

  /* ── Audio (R13, R14) ─────────────────────────────────────────────── */

  function audioRange() {
    var view = hostView();
    var tolerance = Math.max(1e-9, Math.abs(view.endSec - view.startSec) * 1e-9);
    var viewSpan = view.endSec - view.startSec;
    var markerInside = isFinite(markerTimeSec)
      && markerTimeSec >= view.startSec - tolerance
      && markerTimeSec < view.endSec - tolerance;
    // Replaying at this view's endpoint wraps to its start. A retained position
    // still resumes normally when a moved viewport contains it in the interior.
    var resumeStart = markerInside ? Math.max(view.startSec, markerTimeSec) : view.startSec;
    // A short audition needs the complete visible buffer so only its first pass
    // starts at the retained position; later repeats return to the window start.
    var loops = viewSpan < AUDIO_LOOP_THRESHOLD_SEC;
    var start = loops ? view.startSec : resumeStart;
    var requestedEnd = view.endSec;
    var boundedPreview = requestedEnd - start > AUDIO_FULL_RANGE_MAX_SEC;
    return {
      startSec: start,
      endSec: boundedPreview ? Math.min(requestedEnd, start + AUDIO_PREVIEW_MAX_SEC) : requestedEnd,
      boundedPreview: boundedPreview,
      initialOffsetSec: loops ? Math.max(0, resumeStart - start) : 0,
      repeatFullWindow: loops
    };
  }

  function audioActivationFailure() {
    notice('gradientSound', 'Audio could not start. Return to this tab and tap Play again; also check that browser audio is allowed.');
    syncTransport();
  }

  function beginPlayback() {
    if (SeqEyesAudio.getState() === 'paused' && audioWindow) {
      if (!SeqEyesAudio.play(SeqEyesAudio.currentBufferOffsetSec(), playbackLengthSec(audioWindow))) {
        audioActivationFailure();
        return;
      }
      startPlayheadLoop();
      syncTransport();
      return;
    }

    var range = audioRange();
    if (!(range.endSec > range.startSec)) {
      notice('gradientSound', 'There is no time range to play. Zoom out or clear the marker.');
      return;
    }
    var h = activeHost();
    if (!h || !h.requestAudio) return;
    pendingAudioId = ++audioRequestId;
    audioWindow = range;
    notice('gradientSound', null);
    h.requestAudio(pendingAudioId, range.startSec, range.endSec, {
      sampleRate: 44100,
      source: params.source,
      channelWeights: [1, 1, 1],
      includeRf: params.includeRf,
      rfScale: params.rfScale,
      rfThermoWeight: params.rfThermoWeight,
      rfControlWeight: params.rfControlWeight,
      rfEdgeMode: params.rfEdgeMode,
      rfMix: params.rfMix
    });
    syncTransport();
  }

  function togglePlayback() {
    if (!SeqEyesAudio.isAvailable() || audioActivationPending) return;
    if (SeqEyesAudio.isPlaying()) { pausePlayback(); return; }

    // Calling activate() here, before any asynchronous host work, preserves
    // the Play button's user activation on iOS.
    var activationId = ++audioActivationId;
    var activation = SeqEyesAudio.activate();
    if (activation === true) {
      beginPlayback();
      return;
    }
    if (!activation || !activation.then) {
      audioActivationFailure();
      return;
    }

    audioActivationPending = true;
    syncTransport();
    activation.then(function (activated) {
      if (activationId !== audioActivationId) return;
      audioActivationPending = false;
      if (!activated) {
        audioActivationFailure();
        return;
      }
      beginPlayback();
      syncTransport();
    }, function () {
      if (activationId !== audioActivationId) return;
      audioActivationPending = false;
      audioActivationFailure();
    });
  }

  /** D4: complete short-window repeats extend the audition to at least one second. */
  function playbackLengthSec(range) {
    var span = range.endSec - range.startSec;
    var offset = Math.max(0, Math.min(span, range.initialOffsetSec || 0));
    var firstPass = span - offset;
    if (!range.repeatFullWindow) return firstPass;
    var repeats = Math.max(0, Math.ceil((AUDIO_LOOP_TARGET_SEC - firstPass) / span - 1e-9));
    return firstPass + repeats * span;
  }

  function deliverAudio(id, payload) {
    if (id !== pendingAudioId) return;
    pendingAudioId = 0;
    // The host knows which sources were enabled, so it words the refusal; the
    // panel used to say "no gradient activity" even when RF was the source the
    // user was listening for.
    var emptyMessage = params.includeRf
      ? 'Nothing to play in this window — no gradient activity and no RF events.'
      : 'No gradient activity in this window — nothing to play.';
    if (!payload || !payload.left || !payload.left.length) {
      notice('gradientSound', (payload && payload.warnings && payload.warnings.length)
        ? payload.warnings : emptyMessage);
      syncTransport();
      return;
    }
    if (payload.silent) {
      notice('gradientSound', (payload.warnings && payload.warnings.length)
        ? payload.warnings : emptyMessage);
      syncTransport();
      return;
    }
    // Partial-source notes ("hearing the RF proxy only") are advisory, not a
    // refusal, so they are published without stopping playback.
    notice('gradientSound', (payload.warnings && payload.warnings.length) ? payload.warnings : null);
    audioRfIncluded = !!payload.rfIncluded;
    if (!SeqEyesAudio.load(payload.sampleRate, payload.left, payload.right, payload.startSec)) {
      if (SeqEyesAudio.contextState() !== 'running') audioActivationFailure();
      else notice('gradientSound', 'This host could not create an audio buffer.');
      syncTransport();
      return;
    }
    var range = audioWindow || audioRange();
    var span = range.endSec - range.startSec;
    if (range.boundedPreview) {
      notice('gradientSound', 'Playing a ' + AUDIO_PREVIEW_MAX_SEC + ' s preview because the visible window exceeds the '
        + AUDIO_FULL_RANGE_MAX_SEC.toFixed(1) + ' s interactive audio limit. '
        + 'Simulated gradient sound — not calibrated.');
    } else if (range.repeatFullWindow) {
      notice('gradientSound', 'Window is ' + Math.round(span * 1000) + ' ms; looping. '
        + 'Simulated gradient sound — not calibrated.');
    } else {
      notice('gradientSound', 'Simulated gradient sound — not calibrated sound pressure level.');
    }
    SeqEyesAudio.onEnded(function () {
      stopPlayheadLoop();
      playheadTimeSec = range.endSec;
      setMarkerTime(range.endSec, { preservePlayback: true, exact: true });
      playheadTimeSec = NaN;
      syncTransport();
      render();
    });
    if (!SeqEyesAudio.play(range.initialOffsetSec || 0, playbackLengthSec(range))) {
      audioActivationFailure();
      return;
    }
    startPlayheadLoop();
    syncTransport();
  }

  function deliverAudioError(id, message) {
    if (id !== pendingAudioId) return;
    pendingAudioId = 0;
    notice('gradientSound', message || 'The gradient sound could not be synthesised.');
    syncTransport();
  }

  function pausePlayback() {
    SeqEyesAudio.pause();
    stopPlayheadLoop();
    playheadTimeSec = NaN;
    setMarkerTime(SeqEyesAudio.currentTimeSec(), { preservePlayback: true, exact: true });
    syncTransport();
    render();
  }

  function stopPlayback() {
    audioRequestId++;
    audioActivationId++;
    audioActivationPending = false;
    SeqEyesAudio.stop();
    stopPlayheadLoop();
    playheadTimeSec = NaN;
    pendingAudioId = 0;
    audioWindow = null;
    audioRfIncluded = null;
    syncTransport();
    render();
  }

  /**
   * Playhead loop (R14).
   *
   * Redraws only the overlay and the spectrum pane — the image layer is never
   * touched, and the spectrum is a row copy out of the cached matrix, so this
   * runs at 60 fps without recomputing anything.
   */
  function startPlayheadLoop() {
    if (playheadFrame) return;
    var step = function () {
      if (!SeqEyesAudio.isPlaying()) { playheadFrame = 0; return; }
      playheadTimeSec = SeqEyesAudio.currentTimeSec();
      var css = getComputedStyle(document.body);
      var dpr = window.devicePixelRatio || 1;
      var leftMargin = leftMarginForLayout();
      renderOverlay(css, dpr, leftMargin);
      renderSpectrum(css, dpr, leftMargin);
      renderReadout();
      playheadFrame = requestAnimationFrame(step);
    };
    playheadFrame = requestAnimationFrame(step);
  }

  function stopPlayheadLoop() {
    if (playheadFrame) cancelAnimationFrame(playheadFrame);
    playheadFrame = 0;
  }

  function syncTransport() {
    var play = el('sgPlay');
    var stopBtn = el('sgStop');
    var mute = el('sgMute');
    var available = SeqEyesAudio.isAvailable();
    if (play) {
      play.disabled = !available || pendingAudioId !== 0 || audioActivationPending;
      play.textContent = SeqEyesAudio.isPlaying() ? '‖' : '▶';
      play.setAttribute('aria-label', SeqEyesAudio.isPlaying() ? 'Pause' : 'Play simulated gradient sound');
      if (!available) play.title = 'Audio playback is unavailable in this host.';
    }
    if (stopBtn) stopBtn.disabled = !available || SeqEyesAudio.getState() === 'idle';
    if (mute) {
      mute.disabled = !available;
      mute.textContent = SeqEyesAudio.isMuted() ? '🔇' : '🔊';
      mute.setAttribute('aria-pressed', SeqEyesAudio.isMuted() ? 'true' : 'false');
    }
  }

  /* ── Acoustic bands (R12) ─────────────────────────────────────────── */

  function setAcousticBands(bands) {
    acousticBands = Array.isArray(bands) ? bands.slice() : [];
    hotBands = currentSpec ? sgDetectHotBands(currentSpec, acousticBands, windowLevel, activeImageChannel()) : [];
    buildLegend();
    publishNotices();
    render();
  }

  /* ── Legend chips ─────────────────────────────────────────────────── */

  function buildLegend() {
    var legend = el('sgLegend');
    if (!legend) return;
    legend.innerHTML = '';
    var style = getComputedStyle(document.body);

    for (var i = 0; i < traces.length; i++) {
      // RF chips appear only once the matrix carries RF, so the legend never
      // offers a toggle that would do nothing.
      if (traces[i].rf && !(currentSpec && currentSpec.data && currentSpec.data[traces[i].key])) continue;
      (function (trace) {
        var chip = document.createElement('div');
        chip.className = 'li' + (trace.visible ? '' : ' off');
        chip.title = trace.rf
          ? 'Toggle the ' + trace.label + ' trace (uncalibrated proxy, dB relative to its own peak in this view)'
          : 'Toggle the ' + trace.label + ' spectrum trace';
        var swatch = document.createElement('div');
        swatch.className = 'ld';
        swatch.style.background = (style.getPropertyValue(trace.varName) || '#888').trim();
        chip.appendChild(swatch);
        chip.appendChild(document.createTextNode(trace.key === 'rss' ? 'Σ combined' : trace.label));
        chip.onclick = function () {
          trace.visible = !trace.visible;
          set('seqeyes.spectrogram.trace.' + trace.key, trace.visible ? '1' : '0');
          buildLegend();
          render();
        };
        legend.appendChild(chip);
      })(traces[i]);
    }

    var yChip = document.createElement('div');
    yChip.className = 'li' + (freeY ? '' : ' off');
    yChip.title = 'Autoscale the spectrum pane instead of sharing the spectrogram window/level';
    yChip.textContent = 'Free Y';
    yChip.onclick = function () {
      freeY = !freeY;
      set('seqeyes.spectrogram.freeY', freeY ? '1' : '0');
      buildLegend();
      render();
    };
    legend.appendChild(yChip);

    if (acousticBands.length) {
      var bandChip = document.createElement('div');
      bandChip.className = 'li' + (bandsVisible ? '' : ' off');
      bandChip.title = 'Toggle the acoustic resonance bands read from the ASC profile';
      var bandSwatch = document.createElement('div');
      bandSwatch.className = 'ld';
      bandSwatch.style.background = SG_BAND_COLOR;
      bandChip.appendChild(bandSwatch);
      bandChip.appendChild(document.createTextNode('Acoustic bands (' + acousticBands.length + ')'));
      bandChip.onclick = function () {
        bandsVisible = !bandsVisible;
        set('seqeyes.spectrogram.bands', bandsVisible ? '1' : '0');
        buildLegend();
        render();
      };
      legend.appendChild(bandChip);
    }
  }

  /* ── Control strip ────────────────────────────────────────────────── */

  function syncControls() {
    var cmap = el('sgCmap');
    if (cmap && !cmap.options.length) {
      for (var i = 0; i < SG_COLORMAP_NAMES.length; i++) {
        var name = SG_COLORMAP_NAMES[i];
        var option = document.createElement('option');
        option.value = name;
        option.textContent = SG_COLORMAP_LABELS[name];
        option.title = SG_COLORMAP_TOOLTIPS[name];
        cmap.appendChild(option);
      }
    }
    if (cmap) {
      cmap.value = colormapName;
      cmap.title = SG_COLORMAP_TOOLTIPS[colormapName] || 'Colormap';
    }
    setValue('sgSource', params.source);
    setValue('sgFMin', String(params.fMinHz));
    setValue('sgFMax', String(params.fMaxHz));
    setValue('sgWin', String(params.windowSamples));
    setValue('sgOverlap', String(params.overlap));
    setValue('sgOversample', String(params.oversample));

    var rfToggle = el('sgRf');
    if (rfToggle) {
      rfToggle.setAttribute('aria-pressed', params.includeRf ? 'true' : 'false');
      rfToggle.classList.toggle('on', params.includeRf);
    }
    var rfScale = el('sgRfScale');
    if (rfScale) {
      setValue('sgRfScale', String(params.rfScale));
      rfScale.disabled = !params.includeRf;
    }
    var rfMix = el('sgRfMix');
    if (rfMix) {
      setValue('sgRfMix', String(Math.round(params.rfMix * 100)));
      rfMix.disabled = !params.includeRf;
    }
    var image = el('sgImageChannel');
    if (image) {
      // RF options are removed rather than disabled: a disabled option that the
      // select is currently showing is a state the user cannot get out of.
      for (var o = image.options.length - 1; o >= 0; o--) {
        if (sgIsRfChannel(image.options[o].value)) image.options[o].hidden = !params.includeRf;
      }
      image.value = activeImageChannel();
    }

    var clear = el('sgMarkerClear');
    if (clear) clear.disabled = !isFinite(markerTimeSec);
  }

  function setValue(id, value) {
    var node = el(id);
    if (node && node.value !== value) node.value = value;
  }

  function onParamChanged(recompute) {
    set('seqeyes.spectrogram.source', params.source);
    set('seqeyes.spectrogram.window', String(params.windowSamples));
    set('seqeyes.spectrogram.overlap', String(params.overlap));
    set('seqeyes.spectrogram.oversample', String(params.oversample));
    syncControls();
    if (recompute) {
      clearCache();
      windowLevelAuto = true;
      requestSpectrogram(true);
    } else {
      imageDirty = true;
      render();
    }
  }

  /* ── Event wiring ─────────────────────────────────────────────────── */

  function wire() {
    if (wired) return;
    wired = true;

    var button = el('panelBtn');
    if (button) button.onclick = function () { cycle(); };
    var simButton = el('simBtn');
    if (simButton) simButton.onclick = function () { setMode(panelMode === 'simulation' ? 'off' : 'simulation'); };

    var safetySpectrogram = el('kspaceSafetySpectrogram');
    if (safetySpectrogram) {
      safetySpectrogram.onclick = function () {
        var overlay = el('kspaceSafetyOverlay');
        if (overlay) { overlay.style.display = 'none'; overlay.setAttribute('aria-hidden', 'true'); }
        setMode('spectrogram');
      };
    }

    wireControls();
    wireSpectrogramCanvas();
    wireSpectrumCanvas();
    wireSplit();

    document.addEventListener('keydown', function (e) {
      if (panelMode !== 'spectrogram') return;
      if (e.key === 'Escape' && isFinite(markerTimeSec)) { setMarkerTime(NaN); syncControls(); }
    });
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        // Web Audio can keep rendering in a background tab, but animation frames
        // cannot. Preserve the audition and suspend only its visual updates.
        stopPlayheadLoop();
        return;
      }
      if (panelMode !== 'spectrogram') return;
      if (SeqEyesAudio.isPlaying()) startPlayheadLoop();
      syncTransport();
      render();
    });
    window.addEventListener('pagehide', function () { SeqEyesAudio.dispose(); });
    window.addEventListener('resize', function () { if (panelMode === 'spectrogram') resize(); });

    var pane = el('sgPane');
    var spectrumPane = el('spPane');
    if (pane && typeof ResizeObserver !== 'undefined') {
      var observer = new ResizeObserver(function () { if (panelMode === 'spectrogram') resize(); });
      observer.observe(pane);
      // The spectrogram pane is hidden while the narrow layout shows the
      // spectrum, so it cannot report the panel's open animation or resizes.
      if (spectrumPane) observer.observe(spectrumPane);
    }

    syncControls();
    buildLegend();
    syncTransport();
    applySplit();
    updateButton();
  }

  function wireControls() {
    var settingsToggle = el('sgSettingsToggle');
    var settings = el('sgSettings');
    if (settingsToggle && settings) settingsToggle.onclick = function () {
      var open = settings.classList.toggle('open');
      settingsToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      requestAnimationFrame(resize);
    };

    var mobileView = el('sgMobileView');
    var spectrogramPane = el('spane');
    if (mobileView && spectrogramPane) mobileView.onclick = function () {
      var spectrum = spectrogramPane.classList.toggle('mobile-spectrum');
      mobileView.textContent = spectrum ? 'Spectrogram' : 'Spectrum';
      mobileView.setAttribute('aria-pressed', spectrum ? 'true' : 'false');
      requestAnimationFrame(resize);
    };

    var cmap = el('sgCmap');
    if (cmap) cmap.onchange = function () {
      colormapName = this.value;
      set('seqeyes.spectrogram.colormap', colormapName);
      this.title = SG_COLORMAP_TOOLTIPS[colormapName] || 'Colormap';
      imageDirty = true;
      render();
    };

    var source = el('sgSource');
    if (source) source.onchange = function () {
      stopPlayback();
      params.source = this.value === 'dGdt' ? 'dGdt' : 'G';
      onParamChanged(true);
    };

    var image = el('sgImageChannel');
    if (image) image.onchange = function () {
      imageChannel = this.value;
      set('seqeyes.spectrogram.imagechannel', imageChannel);
      // Channels live on different scales, so a channel change invalidates the
      // contrast as thoroughly as new data would.
      windowLevelAuto = true;
      if (currentSpec) windowLevel = sgAutoWindowLevel(currentSpec, activeImageChannel(), windowLevel);
      if (currentSpec) hotBands = sgDetectHotBands(currentSpec, acousticBands, windowLevel, activeImageChannel());
      imageDirty = true;
      publishNotices();
      render();
    };

    // Each RF control changes what is being synthesised, so a buffer already
    // playing is stale the moment one moves.
    var rfToggle = el('sgRf');
    if (rfToggle) rfToggle.onclick = function () {
      stopPlayback();
      params.includeRf = !params.includeRf;
      set('seqeyes.spectrogram.rf', params.includeRf ? '1' : '0');
      if (!params.includeRf && sgIsRfChannel(imageChannel)) {
        imageChannel = 'rss';
        set('seqeyes.spectrogram.imagechannel', imageChannel);
      }
      onParamChanged(true);
      buildLegend();
    };

    var rfScale = el('sgRfScale');
    if (rfScale) rfScale.onchange = function () {
      stopPlayback();
      var value = parseFloat(this.value);
      params.rfScale = isFinite(value) && value >= 0 ? value : 1;
      set('seqeyes.spectrogram.rfscale', String(params.rfScale));
      onParamChanged(true);
    };

    var rfMix = el('sgRfMix');
    if (rfMix) rfMix.oninput = function () {
      stopPlayback();
      var value = parseFloat(this.value);
      params.rfMix = isFinite(value) ? Math.max(0, Math.min(1, value / 100)) : 0.5;
      set('seqeyes.spectrogram.rfmix', String(params.rfMix));
      // Playback only: the spectrogram keeps the mechanisms on separate
      // channels, so this must not trigger a recompute.
      syncControls();
      syncTransport();
    };

    var win = el('sgWin');
    if (win) win.onchange = function () { params.windowSamples = parseFloat(this.value) || 0; onParamChanged(true); };
    var overlap = el('sgOverlap');
    if (overlap) overlap.onchange = function () { params.overlap = parseFloat(this.value) || 0; onParamChanged(true); };
    var oversample = el('sgOversample');
    if (oversample) oversample.onchange = function () { params.oversample = parseFloat(this.value) || 3; onParamChanged(true); };

    var fMin = el('sgFMin');
    if (fMin) fMin.onchange = function () {
      setFrequencyRange(parseFloat(this.value) || 0, params.fMaxHz);
    };
    var fMax = el('sgFMax');
    if (fMax) fMax.onchange = function () {
      setFrequencyRange(params.fMinHz, parseFloat(this.value) || 3000, { forceRecompute: true });
    };
    var fit = el('sgFit');
    if (fit) fit.onclick = function () { setFrequencyRange(0, 3000, { forceRecompute: true }); };

    var reset = el('sgWlReset');
    if (reset) reset.onclick = resetWindowLevel;
    bindWl('sgWlWider', function () { setWindowLevel(windowLevel.width * 1.25, windowLevel.level); });
    bindWl('sgWlNarrower', function () { setWindowLevel(windowLevel.width / 1.25, windowLevel.level); });
    bindWl('sgWlUp', function () { setWindowLevel(windowLevel.width, windowLevel.level + windowLevel.width * 0.1); });
    bindWl('sgWlDown', function () { setWindowLevel(windowLevel.width, windowLevel.level - windowLevel.width * 0.1); });

    var clear = el('sgMarkerClear');
    if (clear) clear.onclick = function () { setMarkerTime(NaN); syncControls(); };

    var play = el('sgPlay');
    if (play) play.onclick = togglePlayback;
    var stopBtn = el('sgStop');
    if (stopBtn) stopBtn.onclick = stopPlayback;
    var mute = el('sgMute');
    if (mute) mute.onclick = function () {
      SeqEyesAudio.setMuted(!SeqEyesAudio.isMuted());
      set('seqeyes.spectrogram.muted', SeqEyesAudio.isMuted() ? '1' : '0');
      syncTransport();
    };
    var volume = el('sgVol');
    if (volume) {
      var stored = getNum('seqeyes.spectrogram.volume', 70);
      volume.value = String(stored);
      SeqEyesAudio.setVolume(stored / 100);
      SeqEyesAudio.setMuted(getBool('seqeyes.spectrogram.muted', false));
      volume.oninput = function () {
        SeqEyesAudio.setVolume(parseFloat(this.value) / 100);
        set('seqeyes.spectrogram.volume', this.value);
      };
    }
  }

  function bindWl(id, action) {
    var node = el(id);
    if (node) node.onclick = action;
  }

  /* ── Spectrogram canvas interaction ───────────────────────────────── */

  var wlDrag = null;
  var freqDrag = null;

  function canvasPoint(canvas, e) {
    var rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  function currentPlotRect() {
    var ovl = el('sgOvl');
    if (!ovl) return null;
    var dpr = window.devicePixelRatio || 1;
    return sgPlotRect(ovl.width / dpr, ovl.height / dpr, leftMarginForLayout());
  }

  function wireSpectrogramCanvas() {
    var canvas = el('sgOvl');
    if (!canvas) return;

    canvas.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    // Middle-click autoscroll has to be suppressed in both places or Chromium
    // (and the VS Code webview) starts scrolling instead of adjusting W/L.
    canvas.addEventListener('auxclick', function (e) { if (e.button === 1) e.preventDefault(); });

    canvas.addEventListener('mousedown', function (e) {
      var rect = currentPlotRect();
      if (!rect) return;
      var point = canvasPoint(canvas, e);
      if (e.button === 1) {
        e.preventDefault();
        wlDrag = { x: e.clientX, y: e.clientY, width: windowLevel.width, level: windowLevel.level, height: rect.h };
        document.body.classList.add('sg-wl-drag');
      } else if (e.button === 2) {
        e.preventDefault();
        if (point.x < rect.x) return;
        var time = sgXToTime(rect, currentView, point.x);
        // Right-clicking the same column again clears the marker.
        if (isFinite(markerTimeSec) && currentSpec && currentSpec.tStepSec > 0
          && Math.abs(time - markerTimeSec) < currentSpec.tStepSec / 2) {
          setMarkerTime(NaN);
        } else {
          setMarkerTime(time);
        }
        syncControls();
      } else if (e.button === 0 && point.x < rect.x) {
        e.preventDefault();
        freqDrag = { y: e.clientY, fMin: frequencyRange.fMin, fMax: frequencyRange.fMax, height: rect.h };
      }
    });

    canvas.addEventListener('dblclick', function (e) {
      if (e.button === 1) { e.preventDefault(); resetWindowLevel(); }
    });
    // Chromium reports a middle double-click as two auxclicks, not dblclick.
    var lastAux = 0;
    canvas.addEventListener('auxclick', function (e) {
      if (e.button !== 1) return;
      var now = Date.now();
      if (now - lastAux < 400) resetWindowLevel();
      lastAux = now;
    });

    canvas.addEventListener('mousemove', function (e) {
      var rect = currentPlotRect();
      if (!rect) return;
      var point = canvasPoint(canvas, e);
      var inside = point.x >= rect.x && point.x <= rect.x + rect.w
        && point.y >= rect.y && point.y <= rect.y + rect.h;
      hover = { x: point.x, y: point.y, inside: inside };
      updateHoverReadout(rect, point, inside);
      if (!wlDrag && !freqDrag) {
        renderOverlay(getComputedStyle(document.body), window.devicePixelRatio || 1, leftMarginForLayout());
        renderReadout();
      }
    });

    canvas.addEventListener('mouseleave', function () {
      hover = null;
      hoverReadout = '';
      if (panelMode === 'spectrogram') {
        renderOverlay(getComputedStyle(document.body), window.devicePixelRatio || 1, leftMarginForLayout());
        renderReadout();
      }
    });

    // Frequency axis: wheel zooms around the pointer, drag pans (§7.4).
    canvas.addEventListener('wheel', function (e) {
      var rect = currentPlotRect();
      if (!rect) return;
      var point = canvasPoint(canvas, e);
      if (point.x >= rect.x) return;
      e.preventDefault();
      var anchor = sgYToFreq(rect, frequencyRange, point.y);
      var factor = e.deltaY < 0 ? 1 / 1.2 : 1.2;
      var lo = anchor + (frequencyRange.fMin - anchor) * factor;
      var hi = anchor + (frequencyRange.fMax - anchor) * factor;
      setFrequencyRange(Math.max(0, lo), Math.max(lo + 1, hi), { forceRecompute: true });
    }, { passive: false });

    window.addEventListener('mousemove', function (e) {
      if (wlDrag) {
        var dx = e.clientX - wlDrag.x;
        var dy = e.clientY - wlDrag.y;
        var width = wlDrag.width * Math.exp(dx / 200);
        var level = wlDrag.level + dy * (wlDrag.width / Math.max(1, wlDrag.height));
        setWindowLevel(width, level);
      } else if (freqDrag) {
        var span = freqDrag.fMax - freqDrag.fMin;
        var shift = (e.clientY - freqDrag.y) / Math.max(1, freqDrag.height) * span;
        var lo = Math.max(0, freqDrag.fMin + shift);
        setFrequencyRange(lo, lo + span);
      }
    });

    window.addEventListener('mouseup', endDrags);
    window.addEventListener('blur', endDrags);

    wireTouch(canvas);
  }

  function endDrags() {
    if (wlDrag) { wlDrag = null; document.body.classList.remove('sg-wl-drag'); }
    freqDrag = null;
  }

  /**
   * Touch fallbacks (§7.3): two-finger drag adjusts window/level, long-press
   * sets the marker, double-tap resets. Every one of these also exists as a
   * button in #sgTools, so nothing is gesture-only.
   */
  function wireTouch(canvas) {
    var pinch = null;
    var longPressTimer = 0;
    var lastTap = 0;

    canvas.addEventListener('touchstart', function (e) {
      var rect = currentPlotRect();
      if (!rect) return;
      if (e.touches.length === 2) {
        clearTimeout(longPressTimer);
        pinch = {
          x: (e.touches[0].clientX + e.touches[1].clientX) / 2,
          y: (e.touches[0].clientY + e.touches[1].clientY) / 2,
          width: windowLevel.width,
          level: windowLevel.level,
          height: rect.h
        };
        e.preventDefault();
      } else if (e.touches.length === 1) {
        var now = Date.now();
        if (now - lastTap < 350) { resetWindowLevel(); lastTap = 0; e.preventDefault(); return; }
        lastTap = now;
        var canvasRect = canvas.getBoundingClientRect();
        var x = e.touches[0].clientX - canvasRect.left;
        longPressTimer = setTimeout(function () {
          if (x < rect.x) return;
          setMarkerTime(sgXToTime(rect, currentView, x));
          syncControls();
        }, 500);
      }
    }, { passive: false });

    canvas.addEventListener('touchmove', function (e) {
      clearTimeout(longPressTimer);
      if (!pinch || e.touches.length !== 2) return;
      var midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
      var midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
      setWindowLevel(
        pinch.width * Math.exp((midX - pinch.x) / 200),
        pinch.level + (midY - pinch.y) * (pinch.width / Math.max(1, pinch.height)),
      );
      e.preventDefault();
    }, { passive: false });

    canvas.addEventListener('touchend', function () { clearTimeout(longPressTimer); pinch = null; });
    canvas.addEventListener('touchcancel', function () { clearTimeout(longPressTimer); pinch = null; });
  }

  function updateHoverReadout(rect, point, inside) {
    if (!inside || !currentSpec || !currentSpec.nTime) { hoverReadout = ''; return; }
    var time = sgXToTime(rect, currentView, point.x);
    var freq = sgYToFreq(rect, frequencyRange, point.y);
    var cell = sgSampleCell(currentSpec, 'rss', time, freq);
    if (!cell) { hoverReadout = ''; return; }
    var floorValue = sgValueFloor(currentSpec);
    var text = 'f ' + sgFmtHz(cell.freqHz) + ' Hz  '
      + 'Gx ' + sgFmtDb(sgToDb(cell.gx, floorValue))
      + '  Gy ' + sgFmtDb(sgToDb(cell.gy, floorValue))
      + '  Gz ' + sgFmtDb(sgToDb(cell.gz, floorValue))
      + '  Σ ' + sgFmtDb(sgToDb(cell.rss, floorValue)) + ' dB';
    if (cell.rf !== null) {
      // Reported against the RF peak, matching the axis the RF traces are drawn
      // on, and flagged `rel` so it is never read as dB re 1 mT/m.
      var rfFloor = sgValueFloorFor(currentSpec, 'rf');
      var rfRef = sgChannelRefDb(currentSpec, 'rf');
      text += '   RF ' + sgFmtDb(sgToDb(cell.rf, rfFloor) - rfRef)
        + ' (th ' + sgFmtDb(sgToDb(cell.rfThermo, rfFloor) - rfRef)
        + ', ct ' + sgFmtDb(sgToDb(cell.rfControl, rfFloor) - rfRef) + ') dB rel';
    }
    var bandIndex = sgBandAtFrequency(acousticBands, cell.freqHz);
    if (bandIndex >= 0) {
      var band = acousticBands[bandIndex];
      text += '   [band f0 ' + sgFmtHz(band.freqHz) + ' Hz, BW ' + sgFmtHz(band.bwHz) + ' Hz]';
    }
    hoverReadout = text;
  }

  /* ── Spectrum canvas hover ────────────────────────────────────────── */

  function wireSpectrumCanvas() {
    var canvas = el('spCanvas');
    if (!canvas) return;
    canvas.addEventListener('mousemove', function (e) {
      if (!currentSpec || !currentSpec.nFreq) return;
      var dpr = window.devicePixelRatio || 1;
      var rect = sgSpectrumRect(canvas.width / dpr, canvas.height / dpr, leftMarginForLayout());
      var point = canvasPoint(canvas, e);
      var rotated = layoutMode() === 'vertical';
      var freq = rotated
        ? sgYToFreq(rect, frequencyRange, point.y)
        : frequencyRange.fMin + (point.x - rect.x) / Math.max(1, rect.w) * (frequencyRange.fMax - frequencyRange.fMin);
      if (freq < frequencyRange.fMin || freq > frequencyRange.fMax) { hoverReadout = ''; renderReadout(); return; }
      var slice = currentSlice();
      if (!slice) return;
      var row = Math.max(0, Math.min(currentSpec.nFreq - 1,
        Math.round((freq - currentSpec.fStartHz) / currentSpec.fStepHz)));
      var floorValue = sgValueFloor(currentSpec);
      hoverReadout = 'f ' + sgFmtHz(currentSpec.fStartHz + row * currentSpec.fStepHz) + ' Hz  '
        + 'Gx ' + sgFmtDb(sgToDb(slice.gx[row], floorValue))
        + '  Gy ' + sgFmtDb(sgToDb(slice.gy[row], floorValue))
        + '  Gz ' + sgFmtDb(sgToDb(slice.gz[row], floorValue))
        + '  Σ ' + sgFmtDb(sgToDb(slice.rss[row], floorValue)) + ' dB';
      renderReadout();
    });
    canvas.addEventListener('mouseleave', function () { hoverReadout = ''; renderReadout(); });
  }

  /* ── Split drag ───────────────────────────────────────────────────── */

  function wireSplit() {
    var handle = el('sgSplit');
    if (!handle) return;
    var drag = null;

    function begin(clientX, clientY) {
      var body = el('sgBody');
      if (!body) return;
      var rect = body.getBoundingClientRect();
      drag = { rect: rect, vertical: layoutMode() === 'vertical' };
      document.body.classList.add('sg-split-drag');
      move(clientX, clientY);
    }
    function move(clientX, clientY) {
      if (!drag) return;
      var ratio = drag.vertical
        ? (clientX - drag.rect.left) / Math.max(1, drag.rect.width)
        : (clientY - drag.rect.top) / Math.max(1, drag.rect.height);
      setSplitRatio(ratio);
    }
    function end() {
      if (!drag) return;
      drag = null;
      document.body.classList.remove('sg-split-drag');
    }

    handle.addEventListener('mousedown', function (e) { e.preventDefault(); begin(e.clientX, e.clientY); });
    handle.addEventListener('touchstart', function (e) {
      e.preventDefault();
      begin(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: false });
    window.addEventListener('mousemove', function (e) { if (drag) move(e.clientX, e.clientY); });
    window.addEventListener('touchmove', function (e) {
      if (drag && e.touches.length === 1) { move(e.touches[0].clientX, e.touches[0].clientY); e.preventDefault(); }
    }, { passive: false });
    window.addEventListener('mouseup', end);
    window.addEventListener('touchend', end);
  }

  /* ── Lifecycle hooks called by the hosts ──────────────────────────── */

  function onViewChanged() {
    if (panelMode !== 'spectrogram') return;
    var view = hostView();
    var tolerance = Math.max(1, Math.abs(view.endSec - view.startSec)) * 1e-9;
    if (Math.abs(view.startSec - currentView.startSec) > tolerance
      || Math.abs(view.endSec - currentView.endSec) > tolerance) {
      if (SeqEyesAudio.getState() !== 'idle') {
        setMarkerTime(SeqEyesAudio.currentTimeSec(), { preservePlayback: true, exact: true });
      }
      stopPlayback();
    }
    requestSpectrogram(false);
  }

  function onSequenceLoaded() {
    clearCache();
    currentSpec = null;
    averageCache = null;
    imageCache = null;
    imageDirty = true;
    markerTimeSec = NaN;
    windowLevelAuto = true;
    stopPlayback();
    notice('spectrogram', null);
    notice('gradientSound', null);
    if (panelMode === 'kspace') {
      var h = activeHost();
      var refused = h && h.showKspaceSafetyDialog && h.showKspaceSafetyDialog();
      if (!refused && h && h.requestKspace) h.requestKspace();
    }
    if (panelMode === 'spectrogram') requestSpectrogram(true);
    if (typeof SeqEyesSimulation !== 'undefined') SeqEyesSimulation.onSequenceLoaded();
  }

  function onThemeChanged() {
    imageDirty = true;
    buildLegend();
    render();
    if (typeof SeqEyesSimulation !== 'undefined') SeqEyesSimulation.onThemeChanged();
  }

  function onLayoutChanged() {
    var pane = el('spane');
    var mobileView = el('sgMobileView');
    if (layoutMode() !== 'vertical' && pane) pane.classList.remove('mobile-spectrum');
    if (layoutMode() !== 'vertical' && mobileView) {
      mobileView.textContent = 'Spectrum';
      mobileView.setAttribute('aria-pressed', 'false');
    }
    if (panelMode === 'simulation') {
      applyPanelGeometry();
      requestAnimationFrame(SeqEyesSimulation.resize);
      return;
    }
    if (panelMode !== 'spectrogram') return;
    applySplit();
    applyPanelGeometry();
    requestAnimationFrame(resize);
  }

  function onPanelResized() {
    if (panelMode === 'spectrogram') resize();
    else if (panelMode === 'simulation') SeqEyesSimulation.resize();
  }

  /** Restore the persisted mode once the host is ready to serve data. */
  function restoreMode() {
    var stored = get('seqeyes.panelMode');
    if (stored === 'spectrogram') setMode('spectrogram', { force: true });
    else if (stored === 'kspace') setMode('kspace', { force: true });
    else if (stored === 'simulation' && simulationAvailable()) setMode('simulation', { force: true });
  }

  /**
   * `state.js` used to force-click the toggle when k-space data arrived. That
   * must not yank a user out of the spectrogram, so this is a no-op unless the
   * panel is closed.
   */
  function showKspaceIfClosed() {
    if (panelMode === 'off') setMode('kspace', { force: true });
  }

  /** Re-run geometry after deferred k-space work releases the UI thread. */
  function refreshKspace() {
    if (panelMode !== 'kspace') return;
    var h = activeHost();
    applyPanelGeometry();
    if (h && h.refreshLayout) h.refreshLayout();
    if (h && h.onKspaceShown) requestAnimationFrame(function () { h.onKspaceShown(); });
  }

  function install(newHost) {
    host = newHost || window.SeqEyesPanelHost || null;
    wire();
    syncControls();
    buildLegend();
    if (typeof SeqEyesSimulation !== 'undefined') SeqEyesSimulation.install();
    updateButton();
    return api;
  }

  var api = {
    install: install,
    getHost: activeHost,
    setMode: setMode,
    getMode: function () { return panelMode; },
    cycle: cycle,
    restoreMode: restoreMode,
    showKspaceIfClosed: showKspaceIfClosed,
    refreshKspace: refreshKspace,
    onViewChanged: onViewChanged,
    onSequenceLoaded: onSequenceLoaded,
    onThemeChanged: onThemeChanged,
    onLayoutChanged: onLayoutChanged,
    onPanelResized: onPanelResized,
    deliverSpectrogram: deliverSpectrogram,
    deliverSpectrogramError: deliverSpectrogramError,
    deliverAudio: deliverAudio,
    deliverAudioError: deliverAudioError,
    setAcousticBands: setAcousticBands,
    getAcousticBands: function () { return acousticBands.slice(); },
    setMarkerTime: function (t) { setMarkerTime(t); syncControls(); },
    getMarkerTime: function () { return markerTimeSec; },
    setSplitRatio: setSplitRatio,
    getSplitRatio: splitRatio,
    setWindowLevel: setWindowLevel,
    resetWindowLevel: resetWindowLevel,
    setFrequencyRange: setFrequencyRange,
    togglePlayback: togglePlayback,
    stopPlayback: stopPlayback,
    resize: resize,
    render: render,
    currentSlice: currentSlice,
    state: function () {
      return {
        mode: panelMode,
        open: panelOpen,
        busy: busy,
        computeCount: computeCount,
        renderCount: renderCount,
        lastRedrawMs: lastRedrawMs,
        redrawSamples: redrawSamples.slice(),
        splitRatio: splitRatio(),
        colormap: colormapName,
        source: params.source,
        fMin: frequencyRange.fMin,
        fMax: frequencyRange.fMax,
        windowLevel: { width: windowLevel.width, level: windowLevel.level },
        windowLevelAuto: windowLevelAuto,
        markerTimeSec: markerTimeSec,
        playheadTimeSec: playheadTimeSec,
        bands: acousticBands.length,
        hotBands: hotBands.filter(Boolean).length,
        audioState: SeqEyesAudio.getState(),
        audioContextState: SeqEyesAudio.contextState(),
        audioAvailable: SeqEyesAudio.isAvailable(),
        audioActivationPending: audioActivationPending,
        pendingAudioId: pendingAudioId,
        audioWindowStartSec: audioWindow ? audioWindow.startSec : null,
        audioWindowEndSec: audioWindow ? audioWindow.endSec : null,
        audioBoundedPreview: !!(audioWindow && audioWindow.boundedPreview),
        tStartSec: currentSpec ? currentSpec.tStartSec : null,
        tEndSec: currentSpec ? currentSpec.tStartSec + (currentSpec.nTime - 1) * currentSpec.tStepSec : null,
        viewStartSec: currentView.startSec,
        viewEndSec: currentView.endSec,
        nTime: currentSpec ? currentSpec.nTime : 0,
        nFreq: currentSpec ? currentSpec.nFreq : 0,
        dtResolutionSec: currentSpec ? currentSpec.dtResolutionSec : null,
        dfResolutionHz: currentSpec ? currentSpec.dfResolutionHz : null,
        decimationFactor: currentSpec ? currentSpec.decimationFactor : null,
        includeRf: params.includeRf,
        rfScale: params.rfScale,
        rfMix: params.rfMix,
        audioRfIncluded: audioRfIncluded,
        imageChannel: activeImageChannel(),
        rfIncluded: !!(currentSpec && currentSpec.rfIncluded),
        rfMaxValue: currentSpec ? (currentSpec.rfMaxValue || 0) : 0,
        warnings: currentSpec ? currentSpec.warnings.slice() : [],
        error: lastError
      };
    }
  };
  return api;
})();

/** Called from kspace.js's outer resize handle, whichever pane is showing. */
function panelHandleResize() {
  if (panelMode === 'spectrogram' || panelMode === 'simulation') SeqEyesPanel.onPanelResized();
  else if (typeof resizeKc === 'function') { resizeKc(); if (typeof drawKs === 'function') drawKs(); }
}

/* Test hooks (§10.3). */
window.SeqEyesDev = window.SeqEyesDev || {};
window.SeqEyesDev.panelMode = function () { return panelMode; };
window.SeqEyesDev.setPanelMode = function (mode) { return SeqEyesPanel.setMode(mode, { force: true }); };
window.SeqEyesDev.spectrogramState = function () { return SeqEyesPanel.state(); };
window.SeqEyesDev.spectrumAtMarker = function () {
  var slice = SeqEyesPanel.currentSlice();
  if (!slice) return null;
  return {
    columnIndex: slice.columnIndex,
    timeSec: slice.timeSec,
    gx: Array.prototype.slice.call(slice.gx),
    gy: Array.prototype.slice.call(slice.gy),
    gz: Array.prototype.slice.call(slice.gz),
    rss: Array.prototype.slice.call(slice.rss)
  };
};
window.SeqEyesDev.setMarkerTime = function (t) { SeqEyesPanel.setMarkerTime(t); };
window.SeqEyesDev.acousticBands = function () { return SeqEyesPanel.getAcousticBands(); };
window.SeqEyesDev.setAcousticBands = function (bands) { SeqEyesPanel.setAcousticBands(bands); };
window.SeqEyesDev.audioState = function () {
  return {
    state: SeqEyesAudio.getState(),
    contextState: SeqEyesAudio.contextState(),
    available: SeqEyesAudio.isAvailable(),
    playing: SeqEyesAudio.isPlaying(),
    currentTimeSec: SeqEyesAudio.currentTimeSec(),
    hasBuffer: SeqEyesAudio.hasBuffer(),
    durationSec: SeqEyesAudio.bufferDurationSec(),
    auditionDurationSec: SeqEyesAudio.auditionDurationSec()
  };
};
window.SeqEyesDev.setAudioClock = function (fn) { SeqEyesAudio.setClock(fn); };
window.SeqEyesDev.setSplitRatio = function (r) { SeqEyesPanel.setSplitRatio(r); };
window.SeqEyesDev.simulationState = function () {
  return typeof SeqEyesSimulation !== 'undefined' ? SeqEyesSimulation.state() : null;
};
window.SeqEyesDev.simulationMatrix = function () {
  return typeof SeqEyesSimulation !== 'undefined' ? SeqEyesSimulation.matrixSummary() : null;
};
window.SeqEyesDev.getSplitRatio = function () { return SeqEyesPanel.getSplitRatio(); };


/* ══ ndview.js ══ */
/* ═══════════════════════════════════════════════════════════════════════
   N-D data viewer — any two dimensions as an image, a waveform along one

   The simulation panel shows phantom maps, raw ADC data, gridded k-space
   and images through this one component. A dataset is a real or complex
   array with named dimensions, the first dimension fastest in memory:

     { id, title, dims: [{ name, size, fft?, labels?, units?, scale? }],
       re: Float32Array, im: Float32Array | null,
       defaultX, defaultY, valueUnit?, timeOf?(indices) }

   `fft` marks a dimension transformable: 'k' (k-space → position, inverse
   centred DFT) or 'x' (position → k-space, forward). `labels` name the
   entries of a categorical dimension (coils, maps); `units` gives each
   entry's value unit. `scale` = { start, step, unit } maps an index to a
   physical coordinate for axis captions. `timeOf` returns the sequence time
   [s] of an element, which the host marks on the waveform timeline.

   The viewer shows the plane of the chosen X and Y dimensions (the others
   fixed by sliders), and below it the line along X through the selected Y:
   the waveform itself, real, imaginary and magnitude (a real dataset: its
   signed values). Parts: magnitude, phase, real, imaginary; magnitude
   optionally in dB. Pure UI.
   ═══════════════════════════════════════════════════════════════════════ */

var SeqEyesNdView = (function () {
  var PARTS = { abs: '|·|', phase: '∠', re: 'Re', im: 'Im' };
  var LOG_RANGE_DB = 60;
  /** Rows above which the image shows every k-th row (canvas size limits). */
  var MAX_IMAGE_ROWS = 4096;

  /* ── Complex FFT (radix-2, Bluestein for other lengths) ─────────────── */

  function fftRadix2(re, im, inverse) {
    var n = re.length;
    for (var i = 1, j = 0; i < n; i++) {
      var bit = n >> 1;
      for (; j & bit; bit >>= 1) j ^= bit;
      j ^= bit;
      if (i < j) {
        var tr = re[i]; re[i] = re[j]; re[j] = tr;
        var ti = im[i]; im[i] = im[j]; im[j] = ti;
      }
    }
    var sign = inverse ? 1 : -1;
    for (var len = 2; len <= n; len <<= 1) {
      var angle = sign * 2 * Math.PI / len;
      var wr = Math.cos(angle), wi = Math.sin(angle);
      for (var start = 0; start < n; start += len) {
        var cr = 1, ci = 0;
        for (var k = 0; k < len / 2; k++) {
          var a = start + k, b = a + len / 2;
          var xr = re[b] * cr - im[b] * ci;
          var xi = re[b] * ci + im[b] * cr;
          re[b] = re[a] - xr; im[b] = im[a] - xi;
          re[a] += xr; im[a] += xi;
          var nr = cr * wr - ci * wi;
          ci = cr * wi + ci * wr;
          cr = nr;
        }
      }
    }
  }

  /** In-place DFT of any length (unnormalised; +i exponent when inverse). */
  function fft(re, im, inverse) {
    var n = re.length;
    if (n <= 1) return;
    if ((n & (n - 1)) === 0) { fftRadix2(re, im, inverse); return; }
    // Bluestein: a length-n DFT as a convolution of length m ≥ 2n − 1.
    var m = 1;
    while (m < 2 * n - 1) m <<= 1;
    var sign = inverse ? 1 : -1;
    var wr = new Float64Array(n), wi = new Float64Array(n);
    for (var k = 0; k < n; k++) {
      var angle = sign * Math.PI * ((k * k) % (2 * n)) / n;
      wr[k] = Math.cos(angle); wi[k] = Math.sin(angle);
    }
    var ar = new Float64Array(m), ai = new Float64Array(m);
    var br = new Float64Array(m), bi = new Float64Array(m);
    for (k = 0; k < n; k++) {
      ar[k] = re[k] * wr[k] - im[k] * wi[k];
      ai[k] = re[k] * wi[k] + im[k] * wr[k];
    }
    br[0] = wr[0]; bi[0] = -wi[0];
    for (k = 1; k < n; k++) {
      br[k] = br[m - k] = wr[k];
      bi[k] = bi[m - k] = -wi[k];
    }
    fftRadix2(ar, ai, false);
    fftRadix2(br, bi, false);
    for (k = 0; k < m; k++) {
      var pr = ar[k] * br[k] - ai[k] * bi[k];
      ai[k] = ar[k] * bi[k] + ai[k] * br[k];
      ar[k] = pr;
    }
    fftRadix2(ar, ai, true);
    for (k = 0; k < n; k++) {
      var cr = ar[k] / m, ci = ai[k] / m;
      re[k] = cr * wr[k] - ci * wi[k];
      im[k] = cr * wi[k] + ci * wr[k];
    }
  }

  /**
   * Centred DFT along one dimension of the whole array: index n stands for
   * n − N/2 on both sides, as k-space and images are stored. A `reversed`
   * dimension is stored top-down (largest coordinate first, as image rows
   * are) and is transformed in its natural order.
   */
  function transformDim(dims, re, im, d, inverse) {
    var size = dims[d].size;
    var reversed = !!dims[d].reversed;
    var stride = 1;
    for (var i = 0; i < d; i++) stride *= dims[i].size;
    var total = re.length;
    var outer = total / (stride * size);
    var lr = new Float64Array(size), li = new Float64Array(size);
    var half = Math.floor(size / 2);
    for (var o = 0; o < outer; o++) {
      for (var s = 0; s < stride; s++) {
        var base = o * stride * size + s;
        // ifftshift on the way in, fftshift on the way out.
        for (var n = 0; n < size; n++) {
          var logical = (n + half) % size;
          var src = base + (reversed ? size - 1 - logical : logical) * stride;
          lr[n] = re[src]; li[n] = im[src];
        }
        fft(lr, li, inverse);
        for (n = 0; n < size; n++) {
          var target = (n + half) % size;
          var dst = base + (reversed ? size - 1 - target : target) * stride;
          re[dst] = lr[n]; im[dst] = li[n];
        }
      }
    }
  }

  /* ── Formatting helpers ─────────────────────────────────────────────── */

  function niceNumber(value) {
    if (!isFinite(value)) return '–';
    var a = Math.abs(value);
    if (a === 0) return '0';
    if (a >= 1e4 || a < 1e-3) return value.toExponential(2);
    // Trim zeros after a decimal point only: 2500 stays 2500.
    var text = value.toPrecision(4);
    if (text.indexOf('.') >= 0) text = text.replace(/0+$/, '').replace(/\.$/, '');
    return text;
  }

  function niceStep(span, count) {
    var raw = span / Math.max(1, count);
    var power = Math.pow(10, Math.floor(Math.log10(raw)));
    var fraction = raw / power;
    var step = fraction < 1.5 ? 1 : fraction < 3 ? 2 : fraction < 7 ? 5 : 10;
    return step * power;
  }

  function cssVar(style, name, fallback) {
    var value = style.getPropertyValue(name);
    return value && value.trim() ? value.trim() : fallback;
  }

  /* ── The viewer ─────────────────────────────────────────────────────── */

  function create(options) {
    var imageCanvas = options.imageCanvas;
    var plotCanvas = options.plotCanvas;
    var controls = options.controls || {};
    var onHover = options.onHover || function () {};
    var onChange = options.onChange || function () {};

    var dataset = null;
    var viewStates = {};        // per dataset id: what the user chose last
    var state = null;
    var transformed = null;     // { key, re, im } for the active FFT mask
    var offscreen = null, offscreenKey = '';
    var sliceCache = null;      // { key, values, width, height, min, max, rowStep }
    var rangeCache = null;      // { key, min, max } over every plane the sliders reach
    var hover = null;           // { kind: 'image'|'plot', x, y, label }
    var drag = null;

    function defaultState(ds) {
      var x = ds.defaultX || 0;
      var y = ds.defaultY === undefined ? (ds.dims.length > 1 ? 1 : -1) : ds.defaultY;
      return {
        x: x,
        y: y,
        indices: ds.dims.map(function (dim, d) {
          if (dim.defaultIndex !== undefined) return dim.defaultIndex;
          return d === x || d === y ? 0 : 0;
        }),
        selected: { x: -1, y: -1 },
        fft: {},
        part: ds.defaultPart || 'abs',
        log: !!ds.defaultLog,
        colormap: ds.defaultColormap || options.colormap || 'grey',
        zoom: null
      };
    }

    function setDataset(ds) {
      if (dataset && state) viewStates[dataset.id] = state;
      dataset = ds;
      transformed = null;
      sliceCache = null;
      rangeCache = null;
      offscreenKey = '';
      hover = null;
      if (!ds) { state = null; syncControls(); render(); return; }
      var previous = viewStates[ds.id];
      state = previous && sameShape(previous, ds) ? previous : defaultState(ds);
      if (!ds.im) state.part = state.part === 'phase' || state.part === 'im' ? 'abs' : state.part;
      if (state.selected.y < 0 && state.y >= 0) state.selected.y = Math.floor(ds.dims[state.y].size / 2);
      if (state.selected.x < 0) state.selected.x = Math.floor(ds.dims[state.x].size / 2);
      syncControls();
      render();
    }

    function sameShape(saved, ds) {
      return saved.indices.length === ds.dims.length
        && saved.indices.every(function (index, d) { return index < ds.dims[d].size; })
        && saved.x < ds.dims.length && saved.y < ds.dims.length;
    }

    function strides() {
      var out = [], stride = 1;
      for (var d = 0; d < dataset.dims.length; d++) { out.push(stride); stride *= dataset.dims[d].size; }
      return out;
    }

    function fftKey() {
      return dataset.dims.map(function (dim, d) { return state.fft[d] ? 1 : 0; }).join('');
    }

    /** The data after the requested transforms (cached per transform set). */
    function source() {
      var key = fftKey();
      if (key.indexOf('1') < 0) return { re: dataset.re, im: dataset.im };
      if (transformed && transformed.key === key) return transformed;
      var re = Float32Array.from(dataset.re);
      var im = dataset.im ? Float32Array.from(dataset.im) : new Float32Array(re.length);
      for (var d = 0; d < dataset.dims.length; d++) {
        if (state.fft[d]) transformDim(dataset.dims, re, im, d, dataset.dims[d].fft === 'k');
      }
      transformed = { key: key, re: re, im: im };
      return transformed;
    }

    function partValue(re, im, i) {
      var r = re[i], m = im ? im[i] : 0;
      switch (state.part) {
        case 'phase': return Math.atan2(m, r);
        case 're': return r;
        case 'im': return m;
        default: return Math.sqrt(r * r + m * m);
      }
    }

    function dimName(d) {
      var dim = dataset.dims[d];
      if (state.fft[d]) return dim.fft === 'k' ? (dim.transformedName || dim.name + ' → x') : (dim.transformedName || dim.name + ' → k');
      return dim.name;
    }

    function valueUnit() {
      if (state.part === 'phase') return 'rad';
      if (state.log && state.part === 'abs') return 'dB';
      for (var d = 0; d < dataset.dims.length; d++) {
        var units = dataset.dims[d].units;
        if (units && d !== state.x && d !== state.y) return units[state.indices[d]] || '';
      }
      return dataset.valueUnit || '';
    }

    /**
     * The display range shared by every plane the sliders reach, so planes,
     * frames, echoes and coils compare at a glance: an empty plane of a
     * volume shows dark, not its own faint ringing stretched to white. A
     * dimension whose entries carry their own units (phantom maps, RF
     * quantities) stays at its current entry; with one on X or Y the image
     * mixes units, and each plane keeps its own range (null).
     */
    function sharedRange() {
      var own = [];
      for (var d = 0; d < dataset.dims.length; d++) {
        if (!dataset.dims[d].units) continue;
        if (d === state.x || d === state.y) return null;
        own.push(d);
      }
      var key = [fftKey(), state.part, own.map(function (o) { return state.indices[o]; }).join(',')].join('|');
      if (rangeCache && rangeCache.key === key) return rangeCache;
      var src = source();
      var st = strides();
      var min = Infinity, max = -Infinity;
      for (var i = 0; i < src.re.length; i++) {
        var keep = true;
        for (var k = 0; k < own.length && keep; k++) {
          if (Math.floor(i / st[own[k]]) % dataset.dims[own[k]].size !== state.indices[own[k]]) keep = false;
        }
        if (!keep) continue;
        var v = partValue(src.re, src.im, i);
        if (v < min) min = v;
        if (v > max) max = v;
      }
      rangeCache = { key: key, min: min, max: max };
      return rangeCache;
    }

    /** The displayed plane, cached until anything that changes it does. */
    function slice() {
      var key = [fftKey(), state.x, state.y, state.indices.join(','), state.part, state.log ? 1 : 0].join('|');
      if (sliceCache && sliceCache.key === key) return sliceCache;
      var src = source();
      var st = strides();
      var base = 0;
      for (var d = 0; d < dataset.dims.length; d++) {
        if (d !== state.x && d !== state.y) base += state.indices[d] * st[d];
      }
      var width = dataset.dims[state.x].size;
      var rows = state.y >= 0 ? dataset.dims[state.y].size : 1;
      var rowStep = rows > MAX_IMAGE_ROWS ? Math.ceil(rows / MAX_IMAGE_ROWS) : 1;
      var height = Math.ceil(rows / rowStep);
      var values = new Float32Array(width * height);
      var min = Infinity, max = -Infinity, peak = 0;
      for (var row = 0; row < height; row++) {
        var y = row * rowStep;
        for (var x = 0; x < width; x++) {
          var i = base + x * st[state.x] + (state.y >= 0 ? y * st[state.y] : 0);
          var v = partValue(src.re, src.im, i);
          values[row * width + x] = v;
          if (v < min) min = v;
          if (v > max) max = v;
          if (state.part === 'abs' && v > peak) peak = v;
        }
      }
      var shared = state.part === 'phase' ? null : sharedRange();
      if (state.part === 'abs' && state.log) {
        var top = shared && shared.max > 0 ? shared.max : peak;
        for (var p = 0; p < values.length; p++) {
          values[p] = top > 0 && values[p] > 0 ? Math.max(-LOG_RANGE_DB, 20 * Math.log10(values[p] / top)) : -LOG_RANGE_DB;
        }
        min = -LOG_RANGE_DB; max = 0;
      } else if (state.part === 'phase') {
        min = -Math.PI; max = Math.PI;
      } else {
        if (shared && Number.isFinite(shared.min) && Number.isFinite(shared.max)) { min = shared.min; max = shared.max; }
        if (!(max > min)) max = min + 1;
      }
      if (state.part === 'abs' && !state.log) min = 0;
      sliceCache = { key: key, values: values, width: width, height: height, min: min, max: max, rowStep: rowStep };
      return sliceCache;
    }

    /** The line along X at the selected Y: complex parts for the plot. */
    function line() {
      var src = source();
      var st = strides();
      var base = 0;
      for (var d = 0; d < dataset.dims.length; d++) {
        if (d === state.x) continue;
        var index = d === state.y ? clampIndex(d, state.selected.y) : state.indices[d];
        base += index * st[d];
      }
      var n = dataset.dims[state.x].size;
      var re = new Float32Array(n), im = new Float32Array(n);
      for (var x = 0; x < n; x++) {
        var i = base + x * st[state.x];
        re[x] = src.re[i];
        im[x] = src.im ? src.im[i] : 0;
      }
      return { re: re, im: im };
    }

    function clampIndex(d, index) {
      return Math.max(0, Math.min(dataset.dims[d].size - 1, index | 0));
    }

    /** Full index vector of a displayed element. */
    function indicesAt(x, y) {
      var indices = state.indices.slice();
      indices[state.x] = x;
      if (state.y >= 0) indices[state.y] = y;
      return indices;
    }

    function coordinateText(d, index) {
      var dim = dataset.dims[d];
      if (dim.labels && !state.fft[d]) return dim.labels[index];
      if (dim.scale && !state.fft[d]) return niceNumber(dim.scale.start + index * dim.scale.step) + (dim.scale.unit ? ' ' + dim.scale.unit : '');
      return String(index);
    }

    /* ── Drawing ─────────────────────────────────────────────────────── */

    function sizeCanvas(canvas) {
      if (!canvas) return null;
      var rect = canvas.parentNode.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      var dpr = window.devicePixelRatio || 1;
      var w = Math.max(1, Math.round(rect.width * dpr)), h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w; canvas.height = h;
        canvas.style.width = rect.width + 'px';
        canvas.style.height = rect.height + 'px';
      }
      return { w: rect.width, h: rect.height, dpr: dpr };
    }

    /** Image area inside the canvas (room for the colorbar and captions). */
    function imageFrame(size) {
      return { x: 6, y: 6, w: Math.max(10, size.w - 70), h: Math.max(10, size.h - 26) };
    }

    function placement(frame, sl) {
      var square = dataset.square && state.y >= 0;
      var fit;
      if (square) {
        // Square elements, or the physical aspect of a pixel when given.
        var aspect = dataset.pixelAspect > 0 ? dataset.pixelAspect : 1;
        var rows = sl.height * sl.rowStep;
        var scale = Math.min(frame.w / sl.width, frame.h / (rows * aspect));
        var dw = sl.width * scale, dh = rows * aspect * scale;
        fit = { x: frame.x + (frame.w - dw) / 2, y: frame.y + (frame.h - dh) / 2, w: dw, h: dh };
      } else {
        fit = { x: frame.x, y: frame.y, w: frame.w, h: frame.h };
      }
      var z = state.zoom;
      if (!z) return fit;
      return { x: fit.x * z.scale + z.ox, y: fit.y * z.scale + z.oy, w: fit.w * z.scale, h: fit.h * z.scale };
    }

    function imageBitmap(sl) {
      var key = sl.key + '|' + state.colormap + '|' + document.body.className;
      if (offscreen && offscreenKey === key) return offscreen;
      var lut = sgColormapLut(state.colormap, getComputedStyle(document.body));
      var canvas = offscreen || document.createElement('canvas');
      canvas.width = sl.width; canvas.height = sl.height;
      var context = canvas.getContext('2d');
      var image = context.createImageData(sl.width, sl.height);
      var data = image.data, span = sl.max - sl.min;
      for (var p = 0; p < sl.values.length; p++) {
        var t = span > 0 ? (sl.values[p] - sl.min) / span : 0;
        var index = Math.max(0, Math.min(255, Math.round(t * 255))) * 3;
        data[4 * p] = lut[index]; data[4 * p + 1] = lut[index + 1]; data[4 * p + 2] = lut[index + 2]; data[4 * p + 3] = 255;
      }
      context.putImageData(image, 0, 0);
      offscreen = canvas; offscreenKey = key;
      return canvas;
    }

    function renderImage() {
      var size = sizeCanvas(imageCanvas);
      if (!size) return;
      var context = imageCanvas.getContext('2d');
      context.setTransform(size.dpr, 0, 0, size.dpr, 0, 0);
      var style = getComputedStyle(document.body);
      context.fillStyle = cssVar(style, '--bg', '#fff');
      context.fillRect(0, 0, size.w, size.h);
      if (!dataset || state.y < 0) return;
      var sl = slice();
      var frame = imageFrame(size);
      var place = placement(frame, sl);
      context.save();
      context.beginPath(); context.rect(frame.x, frame.y, frame.w, frame.h); context.clip();
      context.imageSmoothingEnabled = false;
      context.drawImage(imageBitmap(sl), place.x, place.y, place.w, place.h);
      // Crosshair at the selected line.
      var fg = cssVar(style, '--adc', '#42d4f4');
      context.strokeStyle = fg; context.globalAlpha = 0.8; context.lineWidth = 1; context.setLineDash([3, 3]);
      var sy = place.y + (clampIndex(state.y, state.selected.y) + 0.5) / dataset.dims[state.y].size * place.h;
      context.beginPath(); context.moveTo(place.x, sy); context.lineTo(place.x + place.w, sy); context.stroke();
      context.restore();

      // Colorbar with its range and unit.
      var lut = sgColormapLut(state.colormap, style);
      var barX = size.w - 56, barY = frame.y, barH = frame.h;
      for (var j = 0; j < barH; j++) {
        context.fillStyle = sgLutCss(lut, 1 - j / Math.max(1, barH - 1));
        context.fillRect(barX, barY + j, 10, 1);
      }
      context.fillStyle = cssVar(style, '--lb', '#888');
      context.font = '10px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
      context.fillText(niceNumber(sl.max), barX + 13, barY + 9);
      context.fillText(niceNumber(sl.min), barX + 13, barY + barH);
      var unit = valueUnit();
      if (unit) context.fillText(unit, barX + 13, barY + barH / 2 + 3);

      // Axis captions: X across, Y down, with their first and last coordinates.
      var xDim = state.x, yDim = state.y;
      var caption = dimName(xDim) + ' → (' + coordinateText(xDim, 0) + ' … ' + coordinateText(xDim, dataset.dims[xDim].size - 1) + ')   '
        + dimName(yDim) + ' ↓ (' + coordinateText(yDim, 0) + ' … ' + coordinateText(yDim, dataset.dims[yDim].size - 1) + ')';
      if (sl.rowStep > 1) caption += '  every ' + sl.rowStep + 'th row';
      context.fillText(caption, 6, size.h - 6);
      if (hover && hover.kind === 'image') drawTooltip(context, style, size, hover.label);
    }

    function renderPlot() {
      var size = sizeCanvas(plotCanvas);
      if (!size) return;
      var context = plotCanvas.getContext('2d');
      context.setTransform(size.dpr, 0, 0, size.dpr, 0, 0);
      var style = getComputedStyle(document.body);
      context.fillStyle = cssVar(style, '--bg', '#fff');
      context.fillRect(0, 0, size.w, size.h);
      if (!dataset) return;
      var data = line();
      var n = data.re.length;
      var traces = [];
      var colors = { re: cssVar(style, '--gx', '#3cb44b'), im: cssVar(style, '--gy', '#4363d8'), abs: cssVar(style, '--fg', '#222'), phase: cssVar(style, '--rf', '#e6194b') };
      if (state.part === 'phase') {
        traces.push({ key: 'phase', label: '∠', values: data.re.map(function (r, i) { return Math.atan2(data.im[i], r); }) });
      } else if (!dataset.im && !state.fft[state.x]) {
        // Real data keeps its sign (an inverted Mz is −1, not 1).
        traces.push({ key: 'abs', label: 'value', values: data.re });
      } else {
        traces.push({ key: 'abs', label: '|·|', values: data.re.map(function (r, i) { return Math.hypot(r, data.im[i]); }) });
        if (dataset.im || state.fft[state.x]) {
          traces.push({ key: 're', label: 'Re', values: data.re });
          traces.push({ key: 'im', label: 'Im', values: data.im });
        }
      }
      var lo = Infinity, hi = -Infinity;
      traces.forEach(function (trace) {
        for (var i = 0; i < n; i++) { var v = trace.values[i]; if (v < lo) lo = v; if (v > hi) hi = v; }
      });
      if (!(hi > lo)) { hi = lo + 1; lo -= 1; }
      var pad = 0.06 * (hi - lo); lo -= pad; hi += pad;
      var left = 52, right = 8, top = 16, bottom = 22;
      var w = size.w - left - right, h = size.h - top - bottom;
      if (w <= 10 || h <= 10) return;
      var xOf = function (i) { return left + (n > 1 ? i / (n - 1) : 0.5) * w; };
      var yOf = function (v) { return top + (hi - v) / (hi - lo) * h; };
      // Grid and ticks.
      context.strokeStyle = cssVar(style, '--gr', '#ddd'); context.lineWidth = 1;
      context.fillStyle = cssVar(style, '--lb', '#888');
      context.font = '10px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
      var step = niceStep(hi - lo, Math.max(2, Math.floor(h / 28)));
      for (var t = Math.ceil(lo / step) * step; t <= hi; t += step) {
        var ty = yOf(t);
        context.beginPath(); context.moveTo(left, ty); context.lineTo(left + w, ty); context.stroke();
        context.fillText(niceNumber(t), 4, ty + 3);
      }
      var xStep = Math.max(1, niceStep(Math.max(1, n - 1), Math.max(2, Math.floor(w / 70))));
      for (var xi = 0; xi < n; xi += xStep) {
        var tx = xOf(xi);
        context.beginPath(); context.moveTo(tx, top); context.lineTo(tx, top + h); context.stroke();
        context.fillText(coordinateText(state.x, Math.round(xi)), tx + 2, size.h - 8);
      }
      // Traces; past two points per pixel, each pixel column draws its first,
      // lowest, highest and last value, joined to the next column.
      var perPixel = n / Math.max(1, w);
      traces.forEach(function (trace) {
        context.strokeStyle = colors[trace.key]; context.lineWidth = trace.key === 'abs' ? 1.4 : 1;
        context.beginPath();
        if (perPixel <= 2) {
          for (var i = 0; i < n; i++) {
            var px = xOf(i), py = yOf(trace.values[i]);
            if (i === 0) context.moveTo(px, py); else context.lineTo(px, py);
          }
        } else {
          var started = false;
          for (var column = 0; column < w; column++) {
            var from = Math.floor(column * perPixel), to = Math.min(n, Math.floor((column + 1) * perPixel));
            if (to <= from) continue;
            var low = Infinity, high = -Infinity;
            for (var k = from; k < to; k++) { var v = trace.values[k]; if (v < low) low = v; if (v > high) high = v; }
            var cx = left + column + 0.5;
            if (started) context.lineTo(cx, yOf(trace.values[from])); else context.moveTo(cx, yOf(trace.values[from]));
            started = true;
            context.lineTo(cx, yOf(low));
            context.lineTo(cx, yOf(high));
            context.lineTo(cx, yOf(trace.values[to - 1]));
          }
        }
        context.stroke();
      });
      // Legend and what the line is.
      var legendX = left + 4;
      traces.forEach(function (trace) {
        context.fillStyle = colors[trace.key];
        context.fillRect(legendX, 4, 10, 3);
        context.fillStyle = cssVar(style, '--fg', '#222');
        context.fillText(trace.label, legendX + 13, 10);
        legendX += 13 + context.measureText(trace.label).width + 10;
      });
      context.fillStyle = cssVar(style, '--lb', '#888');
      var where = state.y >= 0 ? dimName(state.y) + ' = ' + coordinateText(state.y, clampIndex(state.y, state.selected.y)) : '';
      context.fillText('along ' + dimName(state.x) + (where ? ', ' + where : ''), legendX + 6, 10);
      if (hover && hover.kind === 'plot') {
        var hx = xOf(hover.x);
        context.strokeStyle = cssVar(style, '--cr', '#e00'); context.setLineDash([2, 3]);
        context.beginPath(); context.moveTo(hx, top); context.lineTo(hx, top + h); context.stroke();
        context.setLineDash([]);
        drawTooltip(context, style, size, hover.label);
      }
    }

    function drawTooltip(context, style, size, text) {
      context.font = '10px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
      var tw = context.measureText(text).width + 8;
      context.fillStyle = cssVar(style, '--trbg', '#f8f8f8');
      context.fillRect(size.w - tw - 4, size.h - 40, tw, 16);
      context.fillStyle = cssVar(style, '--fg', '#222');
      context.fillText(text, size.w - tw, size.h - 29);
    }

    function render() {
      syncControls();
      renderImage();
      renderPlot();
    }

    /* ── Controls ─────────────────────────────────────────────────────── */

    function fillSelect(select, entries, value) {
      if (!select) return;
      var signature = entries.map(function (e) { return e[0] + ':' + e[1]; }).join('|');
      if (select.getAttribute('data-signature') !== signature) {
        select.innerHTML = '';
        entries.forEach(function (entry) {
          var option = document.createElement('option');
          option.value = entry[0]; option.textContent = entry[1];
          select.appendChild(option);
        });
        select.setAttribute('data-signature', signature);
      }
      select.value = value;
    }

    function syncControls() {
      var has = !!dataset;
      var dims = has ? dataset.dims : [];
      var dimEntries = dims.map(function (dim, d) { return [String(d), dim.name + ' (' + dim.size + ')']; });
      fillSelect(controls.x, dimEntries, has ? String(state.x) : '');
      fillSelect(controls.y, [['-1', 'none (line only)']].concat(dimEntries), has ? String(state.y) : '');
      if (controls.x) controls.x.disabled = !has;
      if (controls.y) controls.y.disabled = !has;
      if (controls.parts) {
        Array.prototype.forEach.call(controls.parts.querySelectorAll('button[data-part]'), function (button) {
          var part = button.getAttribute('data-part');
          var enabled = has && (part === 'abs' || part === 're' || !!dataset.im || anyFft());
          button.disabled = !enabled;
          button.classList.toggle('on', has && state.part === part);
          button.setAttribute('aria-pressed', has && state.part === part ? 'true' : 'false');
        });
      }
      if (controls.log) {
        controls.log.disabled = !has || state.part !== 'abs';
        controls.log.classList.toggle('on', has && state.log && state.part === 'abs');
        controls.log.setAttribute('aria-pressed', has && state.log ? 'true' : 'false');
      }
      if (controls.colormap) {
        fillSelect(controls.colormap, SG_COLORMAP_NAMES.map(function (name) { return [name, SG_COLORMAP_LABELS[name] || name]; }),
          has ? state.colormap : 'grey');
      }
      if (controls.dims) buildDims();
      if (controls.plotPane) controls.plotPane.classList.toggle('full', has && state.y < 0);
    }

    function anyFft() {
      for (var key in state.fft) if (state.fft[key]) return true;
      return false;
    }

    /** One chip per dimension: its role, a slider when fixed, an FFT toggle. */
    function buildDims() {
      var container = controls.dims;
      var signature = dataset ? dataset.id + ':' + dataset.dims.map(function (d) { return d.name + d.size; }).join(',') + ':' + state.x + ',' + state.y : '';
      if (container.getAttribute('data-signature') !== signature) {
        container.innerHTML = '';
        container.setAttribute('data-signature', signature);
        if (!dataset) return;
        dataset.dims.forEach(function (dim, d) {
          var chip = document.createElement('span');
          chip.className = 'nd-dim';
          chip.setAttribute('data-dim', String(d));
          var name = document.createElement('span');
          name.className = 'nd-name';
          chip.appendChild(name);
          if (d !== state.x && d !== state.y && dim.size > 1) {
            var slider = document.createElement('input');
            slider.type = 'range'; slider.min = '0'; slider.max = String(dim.size - 1); slider.step = '1';
            slider.setAttribute('aria-label', dim.name + ' index');
            slider.oninput = function () { setIndex(d, +this.value); };
            chip.appendChild(slider);
            var value = document.createElement('span');
            value.className = 'nd-value';
            chip.appendChild(value);
          }
          if (dim.fft) {
            var toggle = document.createElement('button');
            toggle.type = 'button';
            toggle.className = 'nd-fft';
            toggle.textContent = 'FFT';
            toggle.title = dim.fft === 'k' ? 'Centred inverse DFT along ' + dim.name + ' (k-space → position)' : 'Centred DFT along ' + dim.name + ' (position → k-space)';
            toggle.onclick = function () { setFft(d, !state.fft[d]); };
            chip.appendChild(toggle);
          }
          container.appendChild(chip);
        });
      }
      if (!dataset) return;
      Array.prototype.forEach.call(container.querySelectorAll('.nd-dim'), function (chip) {
        var d = +chip.getAttribute('data-dim');
        var role = d === state.x ? 'X' : d === state.y ? 'Y' : '';
        chip.classList.toggle('axis', !!role);
        chip.querySelector('.nd-name').textContent = (role ? role + ': ' : '') + dimName(d) + (role ? ' ' + dataset.dims[d].size : '');
        var slider = chip.querySelector('input');
        if (slider) slider.value = String(state.indices[d]);
        var value = chip.querySelector('.nd-value');
        if (value) value.textContent = coordinateText(d, state.indices[d]) + '/' + (dataset.dims[d].size - 1);
        var toggle = chip.querySelector('.nd-fft');
        if (toggle) {
          toggle.classList.toggle('on', !!state.fft[d]);
          toggle.setAttribute('aria-pressed', state.fft[d] ? 'true' : 'false');
        }
      });
    }

    function setIndex(d, index) {
      state.indices[d] = clampIndex(d, index);
      changed();
    }

    function setFft(d, on) {
      if (!dataset.dims[d].fft) return;
      state.fft[d] = !!on;
      transformed = null;
      changed();
    }

    function setAxes(x, y) {
      if (!dataset) return;
      x = +x; y = +y;
      if (!(x >= 0 && x < dataset.dims.length)) return;
      if (y === x || y >= dataset.dims.length) y = -1;
      state.x = x; state.y = y;
      state.selected = { x: Math.floor(dataset.dims[x].size / 2), y: y >= 0 ? Math.floor(dataset.dims[y].size / 2) : -1 };
      state.zoom = null;
      if (controls.dims) controls.dims.setAttribute('data-signature', '');
      changed();
    }

    function changed() {
      sliceCache = null;
      hover = null;
      render();
      onChange(snapshot());
    }

    // Picking the other axis's dimension swaps the two.
    if (controls.x) controls.x.onchange = function () {
      var x = +this.value;
      setAxes(x, x === state.y ? state.x : state.y);
    };
    if (controls.y) controls.y.onchange = function () {
      var y = +this.value;
      if (y === state.x) setAxes(state.y >= 0 ? state.y : otherDim(y), y);
      else setAxes(state.x, y);
    };

    function otherDim(d) {
      for (var i = 0; i < dataset.dims.length; i++) if (i !== d && dataset.dims[i].size > 1) return i;
      return d === 0 ? 1 : 0;
    }
    if (controls.parts) {
      Array.prototype.forEach.call(controls.parts.querySelectorAll('button[data-part]'), function (button) {
        button.onclick = function () {
          if (!dataset) return;
          state.part = button.getAttribute('data-part');
          changed();
        };
      });
    }
    if (controls.log) controls.log.onclick = function () { if (dataset) { state.log = !state.log; changed(); } };
    if (controls.colormap) controls.colormap.onchange = function () { if (dataset) { state.colormap = this.value; render(); onChange(snapshot()); } };

    /* ── Pointer interaction ─────────────────────────────────────────── */

    function localPoint(canvas, event) {
      var rect = canvas.getBoundingClientRect();
      return { x: event.clientX - rect.left, y: event.clientY - rect.top, w: rect.width, h: rect.height };
    }

    function imageElementAt(event) {
      if (!dataset || state.y < 0) return null;
      var p = localPoint(imageCanvas, event);
      var sl = slice();
      var place = placement(imageFrame({ w: p.w, h: p.h }), sl);
      var x = Math.floor((p.x - place.x) / place.w * dataset.dims[state.x].size);
      var y = Math.floor((p.y - place.y) / place.h * dataset.dims[state.y].size);
      if (x < 0 || y < 0 || x >= dataset.dims[state.x].size || y >= dataset.dims[state.y].size) return null;
      return { x: x, y: y };
    }

    function describe(x, y) {
      var src = source();
      var st = strides();
      var indices = indicesAt(x, y);
      var i = 0;
      for (var d = 0; d < indices.length; d++) i += indices[d] * st[d];
      var r = src.re[i], m = src.im ? src.im[i] : 0;
      var where = dimName(state.x) + ' ' + coordinateText(state.x, x) + (state.y >= 0 ? ', ' + dimName(state.y) + ' ' + coordinateText(state.y, y) : '');
      var value = src.im || anyFft() ? niceNumber(r) + (m < 0 ? ' − ' : ' + ') + niceNumber(Math.abs(m)) + 'i  |' + niceNumber(Math.hypot(r, m)) + '|' : niceNumber(r);
      var unit = valueUnit();
      return where + ': ' + value + (unit && state.part !== 'phase' && !(state.log && state.part === 'abs') ? ' ' + unit : '');
    }

    function timeAt(x, y) {
      if (!dataset.timeOf || anyFft()) return NaN;
      return dataset.timeOf(indicesAt(x, y));
    }

    imageCanvas.addEventListener('wheel', function (event) {
      if (!dataset || state.y < 0) return;
      event.preventDefault();
      var p = localPoint(imageCanvas, event);
      var z = state.zoom || { scale: 1, ox: 0, oy: 0 };
      var scale = Math.max(1, Math.min(64, z.scale * Math.exp(-event.deltaY * 0.0015)));
      var applied = scale / z.scale;
      state.zoom = scale === 1 ? null : { scale: scale, ox: p.x - (p.x - z.ox) * applied, oy: p.y - (p.y - z.oy) * applied };
      renderImage();
    }, { passive: false });
    imageCanvas.addEventListener('mousedown', function (event) {
      if (event.button !== 0) return;
      drag = { x: event.clientX, y: event.clientY, moved: false };
    });
    window.addEventListener('mousemove', function (event) {
      if (!drag || !state || !state.zoom) return;
      var dx = event.clientX - drag.x, dy = event.clientY - drag.y;
      if (Math.abs(dx) + Math.abs(dy) > 2) drag.moved = true;
      state.zoom.ox += dx; state.zoom.oy += dy;
      drag.x = event.clientX; drag.y = event.clientY;
      renderImage();
    });
    window.addEventListener('mouseup', function (event) {
      if (!drag) return;
      var wasDrag = drag.moved;
      drag = null;
      if (wasDrag || !dataset) return;
      var at = imageElementAt(event);
      if (!at) return;
      // A click picks the line the plot shows.
      state.selected = { x: at.x, y: at.y };
      render();
      onChange(snapshot());
    });
    imageCanvas.addEventListener('dblclick', function () { if (state) { state.zoom = null; renderImage(); } });
    imageCanvas.addEventListener('mousemove', function (event) {
      var at = imageElementAt(event);
      hover = at ? { kind: 'image', x: at.x, y: at.y, label: describe(at.x, at.y) } : null;
      renderImage();
      onHover(at ? { time: timeAt(at.x, at.y), indices: indicesAt(at.x, at.y) } : null);
    });
    imageCanvas.addEventListener('mouseleave', function () { hover = null; renderImage(); onHover(null); });
    plotCanvas.addEventListener('mousemove', function (event) {
      if (!dataset) return;
      var p = localPoint(plotCanvas, event);
      var n = dataset.dims[state.x].size;
      var x = Math.round((p.x - 52) / Math.max(1, p.w - 60) * (n - 1));
      if (x < 0 || x >= n) { hover = null; renderPlot(); onHover(null); return; }
      var y = state.y >= 0 ? clampIndex(state.y, state.selected.y) : 0;
      hover = { kind: 'plot', x: x, y: y, label: describe(x, y) };
      renderPlot();
      onHover({ time: timeAt(x, y), indices: indicesAt(x, y) });
    });
    plotCanvas.addEventListener('mouseleave', function () { hover = null; renderPlot(); onHover(null); });

    function snapshot() {
      if (!dataset) return null;
      return {
        dataset: dataset.id,
        x: state.x, y: state.y,
        xName: dataset.dims[state.x].name,
        yName: state.y >= 0 ? dataset.dims[state.y].name : null,
        indices: state.indices.slice(),
        selected: { x: state.selected.x, y: state.selected.y },
        part: state.part, log: state.log, colormap: state.colormap,
        fft: dataset.dims.map(function (dim, d) { return !!state.fft[d]; }),
        dims: dataset.dims.map(function (dim) { return { name: dim.name, size: dim.size }; })
      };
    }

    /** Statistics of the displayed plane, for tests and the readout. */
    function summary() {
      if (!dataset) return null;
      var sl = slice();
      var sum = 0, max = -Infinity;
      for (var i = 0; i < sl.values.length; i++) { sum += sl.values[i]; if (sl.values[i] > max) max = sl.values[i]; }
      var data = line();
      var lineMax = 0;
      for (i = 0; i < data.re.length; i++) lineMax = Math.max(lineMax, Math.hypot(data.re[i], data.im[i]));
      return {
        width: sl.width, height: sl.height, mean: sum / sl.values.length, max: max,
        windowMin: sl.min, windowMax: sl.max, lineLength: data.re.length, lineMax: lineMax
      };
    }

    return {
      setDataset: setDataset,
      dataset: function () { return dataset; },
      render: render,
      setAxes: setAxes,
      setIndex: function (name, index) {
        if (!dataset) return;
        for (var d = 0; d < dataset.dims.length; d++) if (dataset.dims[d].name === name) setIndex(d, index);
      },
      setFft: function (name, on) {
        if (!dataset) return;
        for (var d = 0; d < dataset.dims.length; d++) if (dataset.dims[d].name === name) setFft(d, on);
      },
      setPart: function (part) { if (dataset && PARTS[part]) { state.part = part; changed(); } },
      selectLine: function (y) { if (dataset && state.y >= 0) { state.selected.y = clampIndex(state.y, y); render(); } },
      state: snapshot,
      summary: summary,
      exportPng: function (callback) {
        if (!imageCanvas.toBlob) { callback(null); return; }
        (state && state.y < 0 ? plotCanvas : imageCanvas).toBlob(function (blob) { callback(blob); }, 'image/png');
      }
    };
  }

  return { create: create, fft: fft, transformDim: transformDim, PARTS: PARTS };
})();


/* ══ simulation-panel.js ══ */
/* ═══════════════════════════════════════════════════════════════════════
   Simulation panel — Bloch simulation of the open sequence on a phantom

   Pure UI and scheduling. The simulator is a separate worker script
   (web/sim-worker.js, built from src/sim/worker/entry.ts) that the host
   creates through `createSimulationWorker()`; this file never touches the
   parser or the engine, which the VS Code webview does not even load. A host
   without that hook keeps the Simulation button hidden.

   Phantoms: the built-in Shepp–Logan, MRzero's example phantoms fetched
   from its GitHub repository on request (pinned commit, SHA-256 checked;
   nothing is bundled), or the user's own files. A long-lived phantom worker
   parses files and keeps the volume, so a new slice or plane is cheap.

   A run:
     1. the first worker opens the job and returns its plan: spins per voxel
        (probed for spoiled axes), folding, and how many chunks;
     2. more workers open the same job with the plan's spins per voxel, so
        they split it into the same chunks without probing again;
     3. chunks go one at a time to whichever worker is idle, and their
        signals are added in chunk order, so the result does not depend on
        the worker count;
     4. the first worker reconstructs and keeps the job for exports.
   While it runs, a progress card shows the phase, overall progress and each
   worker's chunk. Chunks are strips of phantom columns simulated through the
   whole sequence, so the partial signal is the signal of the strips done so
   far: the raw views show it as it builds up, and the (otherwise idle)
   phantom worker reconstructs it about twice a second, so the image fills in
   strip by strip.

   Spins along z: the plan places sub-slices wherever the sequence's pulses
   act along z (src/sim/plan/slices.ts), so slice profiles, refocusing and
   inversion slabs and multiband pulses act on a 2-D phantom as on a slab.
   The RF pulses tab shows every pulse's measured response (across z, or
   against off-resonance), before any run; the phantom worker measures it
   when a sequence opens. A 3-D phantom brings the neighbouring planes the
   slabs reach.

   Results are shown with SeqEyesNdView (ndview.js): any two dimensions of
   the raw data, k-space, images or phantom maps as an image, the waveform
   along one of them as a line plot, hover marking the sample's time on the
   sequence timeline.
   ═══════════════════════════════════════════════════════════════════════ */

var SeqEyesSimulation = (function () {
  var get = SeqEyesPrefs.get, set = SeqEyesPrefs.set;

  /* MRzero-Core's example phantoms, fetched from GitHub only when chosen.
     Pinned to a commit and checked against SHA-256 so a preset is always the
     same data. MRzero-Core is AGPL-3.0; the brains derive from BrainWeb. */
  var MRZERO_COMMIT = '5bca8551d1af6dd8eed4ae1ed32eadd9a456310f';
  var MRZERO_BASE = 'https://raw.githubusercontent.com/MRsources/MRzero-Core/' + MRZERO_COMMIT + '/documentation/playground_mr0/';
  var PRESETS = {
    'shepp-logan': { label: 'Shepp–Logan (built-in)' },
    'shepp-logan-3d': { label: 'Shepp–Logan 3-D (built-in)' },
    'mrzero-brain': {
      label: 'MRzero brain 2D (178 kB)', file: 'numerical_brain_cropped.mat', bytes: 178137,
      sha256: 'f32dcc37838e973caae1fc75deb0a803f4bee2bff29fb12589ae0ef5ec63f381'
    },
    'brainweb-05': {
      label: 'BrainWeb subject 05, 3 T (19 MB)', file: 'subject05.npz', bytes: 19405412,
      sha256: '0d59932b8d0cb20fcf603c38402e8afa98bdd95872c88d287e01fa48ac9c62d7'
    },
    'brainweb-04-7t': {
      label: 'BrainWeb subject 04, 7 T (19 MB)', file: 'subject04_7T-noise.npz', bytes: 19003594,
      sha256: '7f2690be27bd049ec68fead6e6f457c21867871f52c09293ec8947e84d6c0e7a'
    },
    'file': { label: 'Your file…' }
  };
  var PRESET_ORDER = ['shepp-logan', 'shepp-logan-3d', 'mrzero-brain', 'brainweb-05', 'brainweb-04-7t', 'file'];
  var SHEPP_SIZES = [32, 64, 128, 256];
  var FILE_MATRICES = [0, 64, 96, 128, 192, 256];
  var SPIN_CHOICES = ['auto', '1x1', '8x1', '32x1', '128x1', '384x1', '768x1'];
  var COIL_CHOICES = [1, 2, 4, 8, 16];
  /* What Auto aims for: the signal error it accepts from the spin discretisation (per tissue, relative L2). */
  var ACCURACY_CHOICES = [['0.02', 'Accurate (2 %)'], ['0.05', 'Fast (5 %)'], ['0.1', 'Draft (10 %)'], ['0.25', 'Sketch (25 %)'], ['0.5', 'Instant (50 %)']];
  var FIELD_CHOICES = [
    ['file', 'B0/B1: file, else ideal'],
    ['mrzero', 'B0/B1: file, else MRzero-style'],
    ['none', 'B0/B1: ideal']
  ];
  var SLICE_CHOICES = [['auto', 'Slices: auto'], ['off', 'Slices: z = 0']];
  var ENGINE_CHOICES = [['isochromat', 'Engine: isochromats'], ['phase-graph', 'Engine: phase graph']];
  var DATA_TABS = [['phantom', 'Phantom'], ['rf', 'RF pulses'], ['raw', 'Raw'], ['kspace', 'k-space'], ['image', 'Image']];
  var RF_AXES = [['z', 'across z'], ['frequency', 'against Δf']];
  /** Points of the RF views, and what they show of each pulse (from equilibrium, no relaxation). */
  var RF_POINTS = 1024;
  var RF_QUANTITIES = ['tip', '|Mxy|', 'Mz', 'Mx', 'My'];
  var RF_UNITS = ['°', '', '', '', ''];
  /** Pulse-measurement requests to the phantom worker use their own id range. */
  var PULSE_ID_BASE = 1e9;
  var EXPORTS = [
    ['ismrmrd-h5', 'ISMRMRD raw data (.h5)'],
    ['ismrmrd-stream', 'ISMRMRD stream (.bin)'],
    ['npz', 'NumPy raw + labels (.npz)'],
    ['png', 'Current view (.png)']
  ];

  function choice(value, allowed, fallback) { return allowed.indexOf(value) >= 0 ? value : fallback; }

  var phantomChoice = choice(get('seqeyes.simulation.phantom'), PRESET_ORDER, 'shepp-logan');
  if (phantomChoice === 'file') phantomChoice = 'shepp-logan';    // files are not remembered
  var sheppSize = choice(+get('seqeyes.simulation.size'), SHEPP_SIZES, 128);
  var fileMatrix = choice(+get('seqeyes.simulation.matrix'), FILE_MATRICES, 0);
  var fields = choice(get('seqeyes.simulation.fields'), FIELD_CHOICES.map(function (f) { return f[0]; }), 'file');
  var coils = choice(+get('seqeyes.simulation.coils'), COIL_CHOICES, 1);
  var spins = choice(get('seqeyes.simulation.spins'), SPIN_CHOICES, 'auto');
  var accuracy = choice(get('seqeyes.simulation.accuracy'), ACCURACY_CHOICES.map(function (a) { return a[0]; }), '0.02');
  var sliceMode = choice(get('seqeyes.simulation.slices'), SLICE_CHOICES.map(function (c) { return c[0]; }), 'auto');
  var engine = choice(get('seqeyes.simulation.engine'), ENGINE_CHOICES.map(function (c) { return c[0]; }), 'isochromat');
  var rfAxis = choice(get('seqeyes.simulation.rfAxis'), RF_AXES.map(function (a) { return a[0]; }), 'z');
  var dataTab = choice(get('seqeyes.simulation.data'), DATA_TABS.map(function (t) { return t[0]; }), 'image');
  /* The progress card can sit minimized in the corner (remembered). */
  var cardMinimized = get('seqeyes.simulation.cardMinimized') === '1';
  var rawOrder = choice(get('seqeyes.simulation.rawOrder'), ['labels', 'acquisition', 'time'], 'labels');
  var slicePlane = choice(get('seqeyes.simulation.plane'), ['xy', 'xz', 'yz'], 'xy');
  var sliceIndex = null;          // null: the middle of the volume

  var shown = false;
  var wired = false;
  var viewer = null;

  /* Phantom state. */
  var phantomWorker = null;
  var phantomRequest = 0;         // the newest phantom request's id
  var phantomSent = 0;            // the request the phantom worker is on (0: none)
  var phantomWanted = null;       // { id, cut } waiting for the worker (only the newest waits)
  var phantomPosts = 0;           // requests sent to the worker (for tests)
  var phantom = { status: 'idle', id: 0, data: null, volume: null, label: '', error: null };
  var uploaded = null;            // { label, files } of the user's last upload
  var presetBytes = {};           // preset id → ArrayBuffer (fetched once per session)
  var presetDownloads = {};       // preset id → Promise while it downloads

  /* The open sequence's RF pulses, measured by the phantom worker. */
  var pulseRequest = PULSE_ID_BASE;
  var pulses = { status: 'idle', id: 0, list: null, error: null };

  /* Run state. */
  var runCounter = 0;
  var run = null;
  var result = null;              // the last finished run
  var datasets = {};
  var exportCounter = 0;
  /** Live previews of a running simulation are rebuilt at most this often [ms]. */
  var PREVIEW_SPACING_MS = 500;

  function el(id) { return document.getElementById(id); }
  function now() { return (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now(); }
  function host() {
    if (typeof SeqEyesPanel !== 'undefined' && SeqEyesPanel.getHost) return SeqEyesPanel.getHost();
    return window.SeqEyesPanelHost || null;
  }
  function isAvailable() {
    var h = host();
    return !!(h && typeof h.createSimulationWorker === 'function' && typeof h.getSequenceSource === 'function'
      && typeof Worker !== 'undefined');
  }

  /* ── Formatting ───────────────────────────────────────────────────── */

  function formatCount(n) {
    if (n >= 1e6) return (n / 1e6).toFixed(n >= 1e7 ? 0 : 1) + ' M';
    if (n >= 1e4) return Math.round(n / 1e3) + ' k';
    return String(n);
  }
  function formatSeconds(ms) { return (ms / 1000).toFixed(ms < 10000 ? 1 : 0) + ' s'; }
  function formatBytes(n) { return n >= 1e6 ? (n / 1e6).toFixed(1) + ' MB' : Math.round(n / 1e3) + ' kB'; }
  function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function describeBands(bands) {
    return bands.map(function (band) {
      var upper = isFinite(band.t2Max) ? '≤' + (band.t2Max >= 1 ? band.t2Max + ' s' : Math.round(band.t2Max * 1000) + ' ms') : '>' + band.t2Min + ' s';
      return upper + ': ' + band.count;
    }).join(', ');
  }

  function describePlan(plan) {
    if (plan.engine === 'phase-graph' && plan.phaseGraph) {
      var pg = plan.phaseGraph;
      return plan.phantom.source + ' · ' + plan.phantom.nx + '×' + plan.phantom.ny
        + ' · phase graph: ' + pg.classes + (pg.classes === 1 ? ' tissue class' : ' tissue classes')
        + (plan.slices ? ' × ' + plan.slices.count + ' sub-slices' : ' at z = 0')
        + ', ≤ ' + pg.maxStates + ' states · ' + formatCount(pg.sources) + ' voxels'
        + (plan.coils > 1 ? ' · ' + plan.coils + ' coils' : '')
        + ' · ' + plan.rfEvents + ' RF, ' + plan.adcEvents + ' ADC';
    }
    var axes = plan.axes.map(function (axis, i) {
      var name = 'xy'.charAt(i);
      if (i === 0 && plan.bands && plan.bands.length) return 'x by T2 (' + describeBands(plan.bands) + ')';
      if (axis.reason === 'manual') return name + ' ' + axis.count;
      var text = name + ' ' + axis.count;
      if (axis.reason === 'spoiling' || axis.reason === 'resolution') text += ' (' + axis.reason;
      if (axis.probe) text += ', ' + (100 * axis.probe.error).toFixed(1) + ' % probe error';
      if (axis.reason === 'spoiling' || axis.reason === 'resolution') text += ')';
      if (axis.folded) text += ' folded';
      return text;
    });
    return plan.phantom.source + ' · ' + plan.phantom.nx + '×' + plan.phantom.ny
      + ' · spins/voxel ' + axes.join(', ')
      + (plan.slices ? ' · ' + plan.slices.count + ' sub-slices' + (plan.slices.planes > 1 ? ' over ' + plan.slices.planes + ' planes' : '') : ' · z = 0')
      + ' · ' + formatCount(plan.spins) + ' spins, ' + formatCount(plan.simulated) + ' simulated'
      + (plan.coils > 1 ? ' · ' + plan.coils + ' coils' : '')
      + ' · ' + plan.rfEvents + ' RF, ' + plan.adcEvents + ' ADC';
  }

  /* ── Status line and progress ─────────────────────────────────────── */

  var statusLines = [], statusWarnings = [];
  function setStatus(lines, warnings) {
    statusLines = lines || [];
    statusWarnings = warnings || [];
    var node = el('simReadout');
    if (!node) return;
    node.innerHTML = statusLines.map(function (line) { return '<div>' + escapeHtml(line) + '</div>'; }).join('')
      + statusWarnings.map(function (line) { return '<div class="sg-warn">' + escapeHtml(line) + '</div>'; }).join('');
  }

  function setProgress(fraction) {
    var bar = el('simProgress'), fill = el('simProgressFill');
    if (!bar || !fill) return;
    var active = fraction !== null && fraction !== undefined;
    bar.classList.toggle('on', active);
    fill.style.width = active ? Math.round(100 * Math.max(0, Math.min(1, fraction))) + '%' : '0%';
  }

  /* ── Phantom ──────────────────────────────────────────────────────── */

  function ensurePhantomWorker() {
    if (phantomWorker) return phantomWorker;
    var worker = host().createSimulationWorker();
    worker.onmessage = function (event) { if (worker === phantomWorker) onPhantomMessage(event.data); };
    worker.onmessageerror = function () {
      if (worker === phantomWorker) phantomWorkerFailed('A reply from the phantom worker could not be read.');
    };
    worker.onerror = function (event) {
      if (event && event.preventDefault) event.preventDefault();
      if (worker === phantomWorker) phantomWorkerFailed('The phantom worker failed: ' + (event && event.message || 'unknown error'));
    };
    phantomWorker = worker;
    return worker;
  }

  /** The phantom worker broke: drop it (its volume goes with it), so the next request starts a fresh one. */
  function phantomWorkerFailed(text) {
    var broken = phantomWorker;
    phantomWorker = null;
    if (broken) broken.terminate();
    phantomSent = 0;
    phantom.volume = null;
    if (pulses.status === 'loading') { pulses.status = 'error'; pulses.error = text; }
    if (run) run.previewPending = false;
    if (phantomWanted) pumpPhantom();
    else if (phantom.status === 'loading') phantomFailed(phantom.id, text);
  }

  /* Each sequence's bytes get a key, so the phantom worker keeps what it reads of them (see sim/worker/entry.ts). */
  var sequenceKeys = typeof WeakMap === 'function' ? new WeakMap() : null;
  var lastSequenceKey = 0;
  function sequenceKey(bytes) {
    if (!sequenceKeys || !bytes || typeof bytes !== 'object') return undefined;
    var key = sequenceKeys.get(bytes);
    if (key === undefined) {
      key = ++lastSequenceKey;
      sequenceKeys.set(bytes, key);
    }
    return key;
  }

  function sliceOptions() {
    var options = { plane: slicePlane };
    if (sliceIndex !== null) options.index = sliceIndex;
    if (fileMatrix > 0 && !isBuiltIn()) options.matrix = fileMatrix;
    return options;
  }

  /** A built-in phantom: its matrix is chosen, not resampled, and it follows the sequence's FOV. */
  function isBuiltIn() { return phantomChoice === 'shepp-logan' || phantomChoice === 'shepp-logan-3d'; }

  /**
   * Load the chosen phantom (or a new plane of it). The phantom worker takes
   * one request at a time and only the newest waits for it, built from the
   * panel's state when it is sent: switching phantoms quickly costs at most
   * the request in progress, never every choice made in between.
   */
  function loadPhantom(reason) {
    if (!isAvailable()) return;
    var id = ++phantomRequest;
    phantom.status = 'loading';
    phantom.id = id;
    phantom.error = null;
    // A plane is cut from the worker's volume only while that volume is this phantom's; anything else loads afresh.
    var cut = !!(reason === 'slice' && phantom.volume && !(phantomWanted && !phantomWanted.cut));
    if (!cut) phantom.volume = null;
    phantomWanted = { id: id, cut: cut };
    syncControls();
    pumpPhantom();
  }

  /** Send the waiting request once the worker is free. */
  function pumpPhantom() {
    if (phantomSent || !phantomWanted) return;
    var wanted = phantomWanted;
    phantomWanted = null;
    sendPhantom(wanted.id, wanted.cut);
  }

  function sendPhantom(id, cut) {
    if (!(run && !run.finished)) setProgress(null);    // a download given up on leaves its bar
    if (phantomChoice === 'shepp-logan') {
      var request = { kind: 'shepp-logan', size: sheppSize };
      attachSequence(request);
      phantom.label = 'Shepp–Logan';
      postPhantom(id, request, request.sequence ? [request.sequence] : []);
      return;
    }
    if (cut) {
      var sliceRequest = { kind: 'slice', fields: fields, slice: sliceOptions() };
      postPhantom(id, sliceRequest, withSequence(sliceRequest));
      return;
    }
    if (phantomChoice === 'shepp-logan-3d') {
      var volumeRequest = { kind: 'shepp-logan-3d', size: sheppSize, fields: fields, slice: sliceOptions() };
      withSequence(volumeRequest);
      // The FOV comes from the sequence even with through-slice sampling off.
      if (!volumeRequest.sequence) attachSequence(volumeRequest);
      phantom.label = PRESETS['shepp-logan-3d'].label;
      postPhantom(id, volumeRequest, volumeRequest.sequence ? [volumeRequest.sequence] : []);
      return;
    }
    if (phantomChoice === 'file') {
      if (!uploaded) { phantom.status = 'idle'; syncControls(); return; }
      phantom.label = uploaded.label;
      postFiles(id, uploaded.files);
      return;
    }
    var preset = PRESETS[phantomChoice];
    phantom.label = preset.label;
    if (presetBytes[phantomChoice]) {
      postFiles(id, [{ name: preset.file, bytes: presetBytes[phantomChoice] }]);
      return;
    }
    fetchPreset(phantomChoice, id);
  }

  function postFiles(id, files) {
    var copies = files.map(function (file) { return { name: file.name, bytes: file.bytes.slice(0) }; });
    var request = { kind: 'files', files: copies, fields: fields, slice: sliceOptions() };
    postPhantom(id, request, copies.map(function (file) { return file.bytes; }).concat(withSequence(request)));
  }

  /**
   * Attach a copy of the open sequence and its key to a request (the
   * built-in phantoms take its FOV). Returns the sequence's bytes, or null
   * without one.
   */
  function attachSequence(request) {
    var source = host() && host().getSequenceSource();
    if (!source || !source.bytes || !source.bytes.length) return null;
    request.sequence = source.bytes.slice().buffer;
    request.name = source.name || '';
    request.key = sequenceKey(source.bytes);
    return source.bytes;
  }

  /**
   * With through-slice sampling on, attach the open sequence so that a 3-D
   * phantom comes with the neighbouring planes its slabs reach. Returns the
   * buffers to transfer.
   */
  function withSequence(request) {
    if (sliceMode !== 'auto') return [];
    var bytes = attachSequence(request);
    if (!bytes) return [];
    request.neighbours = true;
    phantom.sequenceBytes = bytes;
    return [request.sequence];
  }

  /** Measure the open sequence's RF pulses (for the RF pulses tab). */
  function requestPulses() {
    if (!isAvailable()) return;
    datasets.rf = null;
    datasets.rfSpectral = null;
    var source = host().getSequenceSource();
    if (!source || !source.bytes || !source.bytes.length) { pulses = { status: 'idle', id: 0, list: null, error: null }; return; }
    var id = ++pulseRequest;
    pulses = { status: 'loading', id: id, list: null, error: null };
    var copy = source.bytes.slice();
    try {
      ensurePhantomWorker().postMessage({ type: 'pulses', id: id, bytes: copy.buffer, name: source.name || '', key: sequenceKey(source.bytes) }, [copy.buffer]);
    } catch (error) {
      pulses.status = 'error';
      pulses.error = String(error && error.message || error);
    }
  }

  function onPulses(message) {
    if (message.id !== pulses.id) return;
    pulses.status = 'ready';
    pulses.list = message.pulses;
    datasets.rf = rfDataset(message.pulses, 'z');
    datasets.rfSpectral = rfDataset(message.pulses, 'frequency');
    if (!datasets.rf && rfAxis === 'z') rfAxis = 'frequency';
    syncControls();
    if (dataTab === 'rf') refreshView();
  }

  function postPhantom(id, request, transfer) {
    try {
      ensurePhantomWorker().postMessage({ type: 'phantom', id: id, request: request }, transfer);
      phantomSent = id;
      phantomPosts++;
    } catch (error) {
      phantomFailed(id, 'Could not start the phantom worker: ' + (error && error.message || error));
    }
  }

  /** Download a preset (once; a choice made again while it downloads waits for the same download), then load it. */
  function fetchPreset(presetId, id) {
    var preset = PRESETS[presetId];
    setStatus(['Downloading ' + preset.file + ' (' + formatBytes(preset.bytes) + ') from MRsources/MRzero-Core on GitHub…']);
    setProgress(0);
    presetDownloads[presetId] = presetDownloads[presetId] || download(presetId);
    presetDownloads[presetId].then(function () {
      if (id !== phantomRequest) return;
      setProgress(null);
      setStatus(['Parsing ' + preset.file + '…']);
      // The worker may have taken another request meanwhile: this one waits its turn.
      phantomWanted = { id: id, cut: false };
      pumpPhantom();
    }, function (error) {
      if (id !== phantomRequest) return;
      setProgress(null);
      phantomFailed(id, 'Could not download ' + preset.file + ': ' + (error && error.message || error)
        + '. You can download it from github.com/MRsources/MRzero-Core and load it as your file.');
    });
  }

  /** A preset's bytes from GitHub, SHA-256 checked, into presetBytes. */
  function download(presetId) {
    var preset = PRESETS[presetId];
    return fetch(MRZERO_BASE + preset.file).then(function (response) {
      if (!response.ok) throw new Error('HTTP ' + response.status);
      var total = +response.headers.get('content-length') || preset.bytes;
      if (!response.body || !response.body.getReader) return response.arrayBuffer();
      var reader = response.body.getReader(), chunks = [], received = 0;
      function pump() {
        return reader.read().then(function (part) {
          if (part.done) {
            var all = new Uint8Array(received), offset = 0;
            chunks.forEach(function (chunk) { all.set(chunk, offset); offset += chunk.length; });
            return all.buffer;
          }
          chunks.push(part.value);
          received += part.value.length;
          if (phantomChoice === presetId && phantom.status === 'loading') setProgress(received / total);
          return pump();
        });
      }
      return pump();
    }).then(function (buffer) {
      return verifyDigest(buffer, preset.sha256).then(function () { return buffer; });
    }).then(function (buffer) {
      presetBytes[presetId] = buffer;
      delete presetDownloads[presetId];
    }, function (error) {
      delete presetDownloads[presetId];
      throw error;
    });
  }

  /** SHA-256 check where WebCrypto exists (secure contexts); skipped elsewhere. */
  function verifyDigest(buffer, expected) {
    var subtle = typeof crypto !== 'undefined' && crypto.subtle;
    if (!subtle || !expected) return Promise.resolve();
    return subtle.digest('SHA-256', buffer).then(function (digest) {
      var hex = Array.prototype.map.call(new Uint8Array(digest), function (b) { return ('0' + b.toString(16)).slice(-2); }).join('');
      if (hex !== expected) throw new Error('the download does not match the pinned SHA-256');
    });
  }

  function onPhantomMessage(message) {
    if (!message) return;
    if (message.type === 'preview') { onPreview(message); return; }
    if (message.type === 'pulses') { onPulses(message); return; }
    if (message.type === 'error') { onPhantomWorkerError(message); return; }
    if (message.type !== 'phantom') return;
    if (message.id === phantomSent) phantomSent = 0;
    if (message.id === phantomRequest) acceptPhantom(message);
    pumpPhantom();
  }

  /** Errors name the request that failed: phantom, pulse and preview ids are separate counters. */
  function onPhantomWorkerError(message) {
    var failed = message.request || (message.id > PULSE_ID_BASE ? 'pulses' : 'phantom');
    if (failed === 'pulses') {
      if (message.id === pulses.id) { pulses.status = 'error'; pulses.error = message.message; syncControls(); }
      return;
    }
    if (failed === 'preview' || failed === 'previewOpen') {
      // A failed preview is not worth stopping the run for.
      if (run && message.id === run.id) run.previewPending = false;
      return;
    }
    if (failed !== 'phantom') return;
    if (message.id === phantomSent) phantomSent = 0;
    phantomFailed(message.id, message.message);
    pumpPhantom();
  }

  function acceptPhantom(message) {
    phantom.status = 'ready';
    phantom.data = message.phantom;
    phantom.volume = message.volume;
    if (phantom.runWhenReady) {
      phantom.runWhenReady = false;
      setTimeout(startRun, 0);
    }
    if (message.volume && sliceIndex === null) sliceIndex = Math.floor(sliceAxisSize() / 2);
    datasets.phantom = phantomDataset(message.phantom);
    syncControls();
    describePhantom();
    if (dataTab === 'phantom' || !result) showData(result ? dataTab : 'phantom');
  }

  function phantomFailed(id, text) {
    if (id !== phantomRequest && id !== -1) return;
    phantom.status = 'error';
    phantom.error = text;
    phantom.runWhenReady = false;
    syncControls();
    setStatus([], ['Phantom: ' + text]);
  }

  function describePhantom() {
    if (!phantom.data || (run && !run.finished)) return;
    var p = phantom.data;
    var lines = [p.source + ' · ' + p.nx + '×' + p.ny + ' at ' + (p.voxel[0] * 1000).toFixed(2) + '×' + (p.voxel[1] * 1000).toFixed(2) + ' mm'
      + (phantom.volume ? ' · volume ' + phantom.volume.shape.join('×') : '')];
    if (!result) {
      lines.push('Press Run to simulate the open sequence on this phantom'
        + (engine === 'phase-graph' ? ' with the phase-graph engine' : ' with isochromats')
        + (sliceMode === 'auto' ? ', through the slab wherever the pulses act along z.' : ' (2-D, at z = 0).'));
    }
    setStatus(lines.concat(result ? statusForResultLines() : []), (p.notes || []).concat(result ? resultWarnings() : []));
  }

  function sliceAxisSize() {
    if (!phantom.volume) return 1;
    var axis = slicePlane === 'xy' ? 2 : slicePlane === 'xz' ? 1 : 0;
    return phantom.volume.shape[axis];
  }

  function readUploadedFiles(fileList) {
    var files = Array.prototype.slice.call(fileList || []);
    if (!files.length) return;
    // Loading from now on: the old phantom is on its way out while the files are read.
    var id = ++phantomRequest;
    phantom.status = 'loading';
    phantom.id = id;
    phantom.error = null;
    phantomWanted = null;
    syncControls();
    var reads = files.map(function (file) {
      return file.arrayBuffer().then(function (bytes) { return { name: file.name, bytes: bytes }; });
    });
    Promise.all(reads).then(function (loaded) {
      uploaded = { label: loaded.map(function (f) { return f.name; }).join(', '), files: loaded };
      // Another phantom chosen while the files were read wins; the files stay on the list.
      if (id !== phantomRequest) { syncControls(); return; }
      phantomChoice = 'file';
      sliceIndex = null;
      phantom.volume = null;
      loadPhantom('choice');
    }).catch(function (error) {
      phantomFailed(id, 'Could not read the file: ' + (error && error.message || error));
    });
  }

  /* ── Running ──────────────────────────────────────────────────────── */

  function workerBudget(bytes) {
    var cores = (typeof navigator !== 'undefined' && navigator.hardwareConcurrency) || 4;
    var count = Math.max(1, Math.min(8, cores - 1));
    if (bytes > 32 * 1024 * 1024) count = Math.min(count, 2);   // every worker parses its own copy
    return count;
  }

  function jobSettings() {
    var settings = { phantom: { kind: 'phantom', phantom: phantom.data }, coils: coils, subSpins: 'auto', tolerance: +accuracy, throughSlice: sliceMode, engine: engine };
    if (spins !== 'auto') settings.subSpins = spins.split('x').map(Number);
    return settings;
  }

  /** Why there is no sequence to run: VS Code reads the file on first use. */
  function missingSequenceText() {
    var h = host();
    var status = h && h.getSequenceSourceStatus ? h.getSequenceSourceStatus() : '';
    if (status.indexOf('error: ') === 0) return 'The sequence file could not be read: ' + status.slice(7);
    if (status === 'loading') return 'Still reading the sequence file; run again in a moment.';
    return 'Open a Pulseq sequence first.';
  }

  function startRun() {
    if (!isAvailable()) return;
    var source = host().getSequenceSource();
    if (!source || !source.bytes || !source.bytes.length) { setStatus([missingSequenceText()]); return; }
    if (phantom.status !== 'ready' || !phantom.data) { setStatus(['The phantom is not ready yet.']); return; }
    if (phantom.volume && sliceMode === 'auto' && phantom.sequenceBytes !== source.bytes) {
      // The neighbouring planes depend on the sequence's slabs: cut them first.
      phantom.runWhenReady = true;
      loadPhantom('slice');
      return;
    }
    stopRun(run);
    var settings = jobSettings();
    run = {
      id: ++runCounter, source: source, settings: settings, started: now(), planMs: 0, plan: null,
      workers: [], budget: workerBudget(source.bytes.length), nextChunk: 0, added: 0, pending: {},
      signal: null, progress: {}, finished: false, exports: {}
    };
    var leader = spawnWorker(run);
    if (!leader) return;
    openJob(run, leader, settings, true);
    run.phase = 'planning';
    run.planMessage = 'Parsing the sequence';
    run.planFraction = 0;
    setStatus(['Planning: parsing the sequence and choosing spins per voxel…']);
    setProgress(0);
    renderRunCard(run);
    syncControls();
  }

  function spawnWorker(r) {
    var worker;
    try {
      worker = host().createSimulationWorker();
    } catch (error) {
      fail(r, 'Could not start the simulation worker: ' + (error && error.message || error));
      return null;
    }
    var slot = { worker: worker, chunk: -1, ready: false };
    worker.onmessage = function (event) { onWorkerMessage(r, slot, event.data); };
    worker.onerror = function (event) {
      if (event && event.preventDefault) event.preventDefault();
      fail(r, 'The simulation worker failed: ' + (event && event.message || 'unknown error'));
    };
    r.workers.push(slot);
    return slot;
  }

  function openJob(r, slot, settings, withLayout) {
    var copy = r.source.bytes.slice();
    slot.worker.postMessage({
      type: 'open', job: r.id, bytes: copy.buffer, name: r.source.name || 'sequence.seq', settings: settings,
      layout: !!withLayout
    }, [copy.buffer]);
  }

  function onWorkerMessage(r, slot, message) {
    if (!message || message.job !== r.id) return;
    if (message.type === 'export') { finishExport(r, message); return; }
    if (message.type === 'error' && message.id >= 0 && r.exports[message.id]) { exportFailed(r, message.id, message.message); return; }
    if (r !== run || r.finished) return;
    switch (message.type) {
      case 'planProgress':
        if (r.plan) break;
        r.planMessage = message.message;
        r.planFraction = message.fraction;
        renderRunCard(r);
        break;
      case 'plan':
        slot.ready = true;
        if (!r.plan) {
          r.plan = message.plan;
          r.layout = message.layout || null;
          r.planMs = now() - r.started;
          r.simulateStarted = now();
          r.phase = 'simulating';
          openPreview(r);
          // Followers take the leader's spins per voxel and sub-slices: same chunks, no probe.
          var followers = Math.min(r.budget, r.plan.chunks) - 1;
          var settings = {
            phantom: r.settings.phantom, coils: r.settings.coils, tolerance: r.settings.tolerance, engine: r.settings.engine,
            subSpins: r.plan.resolved, throughSlice: r.plan.resolvedSlices
          };
          for (var i = 0; i < followers; i++) {
            var follower = spawnWorker(r);
            if (!follower) return;
            openJob(r, follower, settings);
          }
        } else if (message.plan.chunks !== r.plan.chunks || message.plan.spins !== r.plan.spins
          || message.plan.simulated !== r.plan.simulated) {
          fail(r, 'Internal error: workers disagree on the job plan.');
          return;
        }
        dispatch(r, slot);
        reportProgress(r);
        break;
      case 'progress':
        r.progress[message.chunk] = message.fraction;
        reportProgress(r);
        break;
      case 'chunk':
        delete r.progress[message.chunk];
        slot.chunk = -1;
        addChunk(r, message.chunk, message.signal);
        if (r.added === r.plan.chunks) reconstruct(r);
        else {
          dispatch(r, slot);
          schedulePreview(r);
        }
        reportProgress(r);
        break;
      case 'recon':
        finish(r, message);
        break;
      case 'error':
        fail(r, message.message);
        break;
    }
  }

  function dispatch(r, slot) {
    if (!slot.ready || slot.chunk >= 0 || r.nextChunk >= r.plan.chunks) return;
    slot.chunk = r.nextChunk++;
    slot.worker.postMessage({ type: 'chunk', job: r.id, chunk: slot.chunk });
  }

  /* Chunk signals are added strictly in chunk order (see src/sim/job.ts). */
  function addChunk(r, index, signal) {
    r.pending[index] = signal;
    while (r.pending[r.added]) {
      var chunk = r.pending[r.added];
      delete r.pending[r.added];
      if (!r.signal) r.signal = new Float64Array(chunk.length);
      var total = r.signal;
      for (var i = 0; i < total.length; i++) total[i] += chunk[i];
      r.added++;
    }
  }

  function reconstruct(r) {
    r.simulateMs = now() - r.simulateStarted;
    r.phase = 'reconstructing';
    renderRunCard(r);
    // Every chunk is in: free the followers; the leader keeps the job for exports.
    for (var i = 1; i < r.workers.length; i++) r.workers[i].worker.terminate();
    r.workers.length = Math.min(1, r.workers.length);
    setStatus([describePlan(r.plan), 'Reconstructing…']);
    r.workers[0].worker.postMessage({ type: 'recon', job: r.id, signal: r.signal.slice() });
  }

  function reportProgress(r) {
    if (!r.plan) return;
    var partial = 0;
    for (var key in r.progress) if (Object.prototype.hasOwnProperty.call(r.progress, key)) partial += r.progress[key];
    var fraction = (r.added + partial) / r.plan.chunks;
    setProgress(fraction);
    var elapsed = now() - r.simulateStarted;
    var line = 'Simulating: ' + r.added + '/' + r.plan.chunks + ' chunks on ' + r.workers.length
      + (r.workers.length === 1 ? ' worker' : ' workers') + ' · ' + formatSeconds(elapsed);
    if (fraction > 0.05) line += ' · about ' + formatSeconds(elapsed * (1 - fraction) / fraction) + ' left';
    setStatus([describePlan(r.plan), line], r.plan.notes);
    renderRunCard(r);
  }

  /* ── Progress card and live previews ──────────────────────────────── */

  function chunkProgress(r) {
    var partial = 0;
    for (var key in r.progress) if (Object.prototype.hasOwnProperty.call(r.progress, key)) partial += r.progress[key];
    var pending = 0;
    for (key in r.pending) if (Object.prototype.hasOwnProperty.call(r.pending, key)) pending++;
    return { done: r.added + pending, partial: partial };
  }

  /** The phase, overall progress, throughput and one bar per worker (or, minimized, phase and percent). */
  function renderRunCard(r) {
    var card = el('simRunCard');
    if (!card) return;
    var active = !!(r && r === run && !r.finished);
    card.hidden = !active;
    if (!active) return;
    card.classList.toggle('mini', cardMinimized);
    var toggle = el('simRunMin');
    if (toggle) {
      toggle.textContent = cardMinimized ? '▢' : '–';
      toggle.title = cardMinimized ? 'Restore the progress card' : 'Minimize the progress card to the corner';
      toggle.setAttribute('aria-pressed', cardMinimized ? 'true' : 'false');
    }
    var phase, fraction, stats = '';
    if (r.phase === 'planning' || !r.plan) {
      phase = 'Planning · ' + (r.planMessage || '…');
      fraction = r.planFraction || 0;
      stats = 'elapsed ' + formatSeconds(now() - r.started);
    } else if (r.phase === 'reconstructing') {
      phase = 'Reconstructing';
      fraction = 1;
      stats = r.plan.chunks + ' chunks simulated in ' + formatSeconds(r.simulateMs || 0);
    } else {
      var progress = chunkProgress(r);
      fraction = Math.min(1, (progress.done + progress.partial) / r.plan.chunks);
      var elapsed = now() - r.simulateStarted;
      phase = r.plan.engine === 'phase-graph' ? 'Simulating (phase graph)' : 'Simulating';
      stats = r.plan.engine === 'phase-graph'
        ? progress.done + '/' + r.plan.chunks + ' chunks · ' + r.plan.phaseGraph.classes + ' tissue classes · '
          + formatSeconds(elapsed) + (fraction > 0.03 ? ' · ~' + formatSeconds(elapsed * (1 - fraction) / fraction) + ' left' : '')
        : progress.done + '/' + r.plan.chunks + ' chunks · '
        + formatCount(Math.round(fraction * r.plan.simulated)) + ' of ' + formatCount(r.plan.simulated) + ' spins · '
        + formatSeconds(elapsed) + (fraction > 0.03 ? ' · ~' + formatSeconds(elapsed * (1 - fraction) / fraction) + ' left' : '')
        + (elapsed > 500 ? ' · ' + formatCount(Math.round(fraction * r.plan.simulated / (elapsed / 1000))) + ' spins/s' : '');
    }
    el('simRunPhase').textContent = phase;
    el('simRunPercent').textContent = Math.round(100 * fraction) + '%';
    el('simRunFill').style.width = (100 * fraction).toFixed(1) + '%';
    el('simRunStats').textContent = stats;
    var workers = el('simRunWorkers');
    var count = r.phase === 'simulating' ? r.workers.length : 0;
    while (workers.children.length > count) workers.removeChild(workers.lastChild);
    while (workers.children.length < count) {
      var bar = document.createElement('div');
      bar.className = 'sim-run-worker';
      bar.appendChild(document.createElement('div'));
      workers.appendChild(bar);
    }
    for (var i = 0; i < count; i++) {
      var slot = r.workers[i];
      var own = slot.chunk >= 0 ? (r.progress[slot.chunk] || 0) : 0;
      workers.children[i].firstChild.style.width = (100 * own).toFixed(0) + '%';
      workers.children[i].title = 'Worker ' + (i + 1) + (slot.chunk >= 0 ? ': chunk ' + (slot.chunk + 1) : ': idle');
    }
  }

  /** The phantom worker reconstructs partial signals while the run's workers simulate. */
  function openPreview(r) {
    if (!phantomWorker || !r.layout) return;
    var copy = r.source.bytes.slice();
    phantomWorker.postMessage({ type: 'previewOpen', id: r.id, bytes: copy.buffer, name: r.source.name || 'sequence.seq' }, [copy.buffer]);
  }

  function schedulePreview(r) {
    if (r.previewTimer || !r.layout) return;
    var wait = Math.max(0, PREVIEW_SPACING_MS - (now() - (r.lastPreview || 0)));
    r.previewTimer = setTimeout(function () { r.previewTimer = 0; livePreview(r); }, wait);
  }

  /** Every chunk that has arrived, summed (in order, then the ones still waiting their turn). */
  function partialSignal(r) {
    var length = r.signal ? r.signal.length : 0;
    var key;
    for (key in r.pending) if (Object.prototype.hasOwnProperty.call(r.pending, key)) { length = r.pending[key].length; break; }
    if (!length) return null;
    var out = r.signal ? r.signal.slice() : new Float64Array(length);
    for (key in r.pending) {
      if (!Object.prototype.hasOwnProperty.call(r.pending, key)) continue;
      var chunk = r.pending[key];
      for (var i = 0; i < out.length; i++) out[i] += chunk[i];
    }
    return out;
  }

  function livePreview(r) {
    if (r !== run || r.finished || !r.layout) return;
    r.lastPreview = now();
    var partial = partialSignal(r);
    if (!partial) return;
    var coilCount = r.layout.coils;
    r.liveChunks = chunkProgress(r).done;
    datasets.rawAcquisition = rawAcquisitionDataset(r.layout, partial, coilCount);
    datasets.rawLabels = rawLabelDataset(r.layout, partial, coilCount);
    datasets.rawTime = rawTimeDataset(r.layout, partial, coilCount);
    if (dataTab === 'raw') refreshView();
    if (phantomWorker && !r.previewPending) {
      r.previewPending = true;
      phantomWorker.postMessage({ type: 'preview', id: r.id, signal: partial, coils: coilCount }, [partial.buffer]);
    }
    syncControls();
  }

  /** A reconstructed partial signal: magnitude images and k-space for the live views. */
  function onPreview(message) {
    var r = run;
    if (!r || r.id !== message.id || r.finished) return;
    r.previewPending = false;
    var recon = message.recon;
    datasets.image = previewDataset('image', recon, recon.images, true);
    datasets.kspace = previewDataset('kspace', recon, recon.kspace, false);
    r.livePreviews = (r.livePreviews || 0) + 1;
    if (dataTab === 'image' || dataTab === 'kspace' || dataTab === 'phantom' && r.livePreviews === 1) {
      if (dataTab === 'phantom') dataTab = 'image';
      refreshView();
    }
    syncControls();
    if (chunkProgress(r).done > (r.liveChunks || 0)) schedulePreview(r);
  }

  /** The planes of a 3-D recon as a dimension (none in 2-D). */
  function planeDim(recon, isImage, withFft) {
    if (!(recon.nw > 1)) return null;
    var name = 'xyz'.charAt(recon.wAxis);
    var pitch = recon.deltaW ? 1000 / (recon.nw * recon.deltaW) : 0;
    var dim = isImage
      ? { name: name, size: recon.nw, scale: pitch ? { start: -recon.nw / 2 * pitch, step: pitch, unit: 'mm' } : undefined }
      : { name: 'k' + name, size: recon.nw };
    if (withFft) {
      dim.fft = isImage ? 'x' : 'k';
      dim.transformedName = isImage ? 'k' + name : name;
    }
    return dim;
  }

  function previewDataset(id, recon, values, isImage) {
    var nu = recon.nu, nv = recon.nv, axes = 'xyz';
    var pixel = recon.delta ? [1000 / (nu * recon.delta[0]), 1000 / (nv * recon.delta[1])] : null;
    var ux = axes.charAt(recon.axes[0]), uy = axes.charAt(recon.axes[1]);
    var dims = isImage
      ? [
        { name: ux, size: nu, scale: pixel ? { start: -nu / 2 * pixel[0], step: pixel[0], unit: 'mm' } : undefined },
        { name: uy, size: nv, reversed: true, scale: pixel ? { start: (nv / 2 - 1) * pixel[1], step: -pixel[1], unit: 'mm' } : undefined }
      ]
      : [{ name: 'k' + ux, size: nu }, { name: 'k' + uy, size: nv, reversed: true }];
    var planes = planeDim(recon, isImage, false);
    if (planes) dims.push(planes);
    if (recon.frames > 1) dims.push({ name: 'frame', size: recon.frames });
    return {
      id: id, title: (isImage ? 'Image' : 'k-space') + ' (live preview)', live: true, square: true,
      pixelAspect: pixel ? pixel[1] / pixel[0] : 1, dims: dims, re: values, im: null,
      defaultX: 0, defaultY: 1, defaultLog: !isImage, defaultColormap: 'grey'
    };
  }

  /** Show the current tab's dataset again (after it was rebuilt), keeping the view choices. */
  function refreshView() {
    if (!viewer) return;
    var dataset = currentDataset(dataTab);
    viewer.setDataset(dataset);
    var empty = el('simEmpty');
    if (empty) empty.style.display = dataset ? 'none' : 'flex';
  }

  function finish(r, message) {
    r.finished = true;
    renderRunCard(r);
    var leader = r.workers[0];
    r.workers.length = 0;
    if (result && result.leader && result.leader !== leader) result.leader.worker.terminate();
    result = {
      run: r, leader: leader, plan: r.plan, signal: r.signal, recon: message.recon, layout: message.layout,
      phantom: message.phantom, name: r.source.name || '',
      timings: { totalMs: now() - r.started, planMs: r.planMs, simulateMs: r.simulateMs }
    };
    buildResultDatasets();
    setProgress(null);
    statusForResult();
    syncControls();
    showData(dataTab === 'phantom' ? 'image' : dataTab);
  }

  function statusForResultLines() {
    var t = result.timings;
    return [describePlan(result.plan), 'Done in ' + formatSeconds(t.totalMs) + ' (plan ' + formatSeconds(t.planMs)
      + ', simulate ' + formatSeconds(t.simulateMs) + ') · image ' + result.recon.nu + '×' + result.recon.nv
      + (result.recon.nw > 1 ? '×' + result.recon.nw : '')
      + (result.recon.frames > 1 ? ' × ' + result.recon.frames + ' frames' : '')
      + ' · raw ' + result.layout.acquisitions + ' acquisitions'];
  }

  function resultWarnings() {
    return result.plan.notes.concat(result.recon.warnings || []).concat(datasets.rawLabels && datasets.rawLabels.notes || []);
  }

  function statusForResult() {
    if (!result) return;
    setStatus(statusForResultLines(), resultWarnings());
  }

  function fail(r, text) {
    if (!r || r !== run || r.finished) return;
    r.finished = true;
    renderRunCard(r);
    stopWorkers(r);
    setProgress(null);
    setStatus([], ['Simulation failed: ' + text]);
    syncControls();
  }

  function stopWorkers(r) {
    if (!r) return;
    for (var i = 0; i < r.workers.length; i++) r.workers[i].worker.terminate();
    r.workers.length = 0;
  }

  function stopRun(r) {
    if (r && !r.finished) { r.finished = true; stopWorkers(r); }
  }

  function cancelRun() {
    if (!run || run.finished) return;
    stopRun(run);
    renderRunCard(run);
    // Live previews belonged to the cancelled run; the last finished result is shown again.
    if (result) buildResultDatasets();
    else datasets = { phantom: datasets.phantom, rf: datasets.rf, rfSpectral: datasets.rfSpectral };
    refreshView();
    setProgress(null);
    setStatus(['Cancelled.'].concat(result ? ['Showing the previous result.'] : []));
    syncControls();
  }

  /* ── Datasets for the viewer ──────────────────────────────────────── */

  function coilLabels(count) {
    var labels = [];
    for (var c = 0; c < count; c++) labels.push('coil ' + (c + 1));
    return labels;
  }

  function phantomDataset(p) {
    var names = [['pd', 'PD', ''], ['t1', 'T1', 's'], ['t2', 'T2', 's'], ['t2prime', 'T2′', 's'],
      ['adc', 'ADC', 'm²/s'], ['b0', 'B0', 'Hz'], ['b1', 'B1+', '']];
    var present = names.filter(function (entry) { return p.maps[entry[0]]; });
    var cells = p.nx * p.ny;
    var coilCount = p.coils ? p.coils.count : 0;
    var count = present.length + (coilCount > 1 ? coilCount : 0);
    var re = new Float32Array(cells * count), im = coilCount > 1 ? new Float32Array(cells * count) : null;
    present.forEach(function (entry, m) { re.set(p.maps[entry[0]], m * cells); });
    var labels = present.map(function (entry) { return entry[1]; });
    var units = present.map(function (entry) { return entry[2]; });
    if (coilCount > 1) {
      for (var c = 0; c < coilCount; c++) {
        var slot = (present.length + c) * cells;
        re.set(p.coils.re.subarray(c * cells, (c + 1) * cells), slot);
        im.set(p.coils.im.subarray(c * cells, (c + 1) * cells), slot);
        labels.push('coil ' + (c + 1));
        units.push('');
      }
    }
    var dx = p.voxel[0] * 1000, dy = p.voxel[1] * 1000;
    return {
      id: 'phantom', title: 'Phantom maps', square: true, pixelAspect: dy / dx,
      dims: [
        { name: 'x', size: p.nx, fft: 'x', scale: { start: -p.nx / 2 * dx, step: dx, unit: 'mm' } },
        { name: 'y', size: p.ny, fft: 'x', reversed: true, scale: { start: (p.ny / 2 - 1) * dy, step: -dy, unit: 'mm' } },
        { name: 'map', size: count, labels: labels, units: units }
      ],
      re: re, im: im, defaultX: 0, defaultY: 1, defaultColormap: 'viridis'
    };
  }

  /** Label of one measured pulse: what it is, how long, how far it tips, where it acts. */
  function pulseLabel(p) {
    var parts = [p.role, (p.duration * 1000).toFixed(2) + ' ms', Math.round(p.peakFlipDeg) + '°'];
    if (p.freq) parts.push((p.freq > 0 ? '+' : '') + Math.round(p.freq) + ' Hz');
    if (p.bands && p.bands.length) {
      parts.push(p.bands.map(function (b) {
        return (b.thickness * 1000).toFixed(2) + ' mm @ ' + (b.centre * 1000).toFixed(1);
      }).join(', ') + ' mm');
    }
    parts.push('×' + p.events);
    return parts.join(' · ');
  }

  /** The response at u: linear between scan points, equilibrium outside the scanned regions. */
  function sampleResponse(p, u) {
    var inside = p.regions.some(function (r) { return u >= r[0] && u <= r[1]; });
    var offsets = p.offsets, n = offsets.length;
    if (!inside || !n || u < offsets[0] || u > offsets[n - 1]) return [0, 0, 1];
    var lo = 0, hi = n - 1;
    while (hi - lo > 1) {
      var mid = (lo + hi) >> 1;
      if (offsets[mid] <= u) lo = mid; else hi = mid;
    }
    var span = offsets[hi] - offsets[lo], t = span > 0 ? (u - offsets[lo]) / span : 0;
    return [p.mx[lo] + t * (p.mx[hi] - p.mx[lo]), p.my[lo] + t * (p.my[hi] - p.my[lo]), p.mz[lo] + t * (p.mz[hi] - p.mz[lo])];
  }

  /**
   * Every pulse that acts along z, across a common z window (or every other
   * pulse against off-resonance): the tip angle, |Mxy|, Mz, Mx and My after
   * the pulse from equilibrium, × pulse. The z window spans each band ±3
   * FWHM. Null when there is no such pulse.
   */
  function rfDataset(list, axis) {
    var chosen = (list || []).filter(function (p) { return p.axis === axis && p.offsets.length; });
    if (!chosen.length) return null;
    var lo = Infinity, hi = -Infinity;
    chosen.forEach(function (p) {
      if (axis === 'z' && p.bands.length) {
        p.bands.forEach(function (b) {
          var reach = 3 * Math.max(b.thickness, 1 / p.extentZ);
          lo = Math.min(lo, b.centre - reach);
          hi = Math.max(hi, b.centre + reach);
        });
      } else {
        p.regions.forEach(function (r) { lo = Math.min(lo, r[0]); hi = Math.max(hi, r[1]); });
      }
    });
    if (!(hi > lo)) return null;
    var n = RF_POINTS, step = (hi - lo) / (n - 1), q = RF_QUANTITIES.length;
    var re = new Float32Array(n * q * chosen.length);
    chosen.forEach(function (p, k) {
      var base = n * q * k;
      for (var i = 0; i < n; i++) {
        var m = sampleResponse(p, lo + i * step);
        re[base + i] = Math.acos(Math.max(-1, Math.min(1, m[2]))) * 180 / Math.PI;
        re[base + n + i] = Math.sqrt(m[0] * m[0] + m[1] * m[1]);
        re[base + 2 * n + i] = m[2];
        re[base + 3 * n + i] = m[0];
        re[base + 4 * n + i] = m[1];
      }
    });
    var alongZ = axis === 'z';
    return {
      id: 'rf-' + axis,
      title: alongZ ? 'RF pulses across z (from equilibrium, no relaxation)' : 'RF pulses against off-resonance at the isocentre',
      square: false,
      dims: [
        { name: alongZ ? 'z' : 'Δf', size: n, scale: alongZ ? { start: lo * 1000, step: step * 1000, unit: 'mm' } : { start: lo, step: step, unit: 'Hz' } },
        { name: 'quantity', size: q, labels: RF_QUANTITIES, units: RF_UNITS },
        { name: 'pulse', size: chosen.length, labels: chosen.map(pulseLabel) }
      ],
      re: re, im: null, defaultX: 0, defaultY: chosen.length > 1 ? 2 : -1, defaultPart: 're', defaultColormap: 'viridis'
    };
  }

  function buildResultDatasets() {
    var layout = result.layout, signal = result.signal, recon = result.recon;
    var coilCount = layout.coils;
    datasets.rawAcquisition = rawAcquisitionDataset(layout, signal, coilCount);
    datasets.rawLabels = rawLabelDataset(layout, signal, coilCount);
    datasets.rawTime = rawTimeDataset(layout, signal, coilCount);
    datasets.kspace = gridDataset('kspace', recon, recon.coilKspace, coilCount, false);
    datasets.image = gridDataset('image', recon, recon.coilImages, coilCount, true);
    if (result.phantom) datasets.phantom = phantomDataset(result.phantom);
  }

  function sampleTime(layout, acquisition, sample) {
    if (acquisition < 0 || sample >= layout.samples[acquisition]) return NaN;
    return layout.t0[acquisition] + (sample + 0.5) * layout.dwell[acquisition];
  }

  function sampleDim(layout, maxSamples) {
    var dwell = layout.dwell[0];
    var uniform = true;
    for (var a = 1; a < layout.acquisitions; a++) if (Math.abs(layout.dwell[a] - dwell) > 1e-12) { uniform = false; break; }
    var dim = { name: 'sample', size: maxSamples, fft: 'k', transformedName: 'readout position' };
    if (uniform) dim.scale = { start: 0.5 * dwell * 1e6, step: dwell * 1e6, unit: 'µs' };
    return dim;
  }

  /** Readout samples × acquisitions × coils, in acquisition order. */
  function rawAcquisitionDataset(layout, signal, coilCount) {
    var maxSamples = 0;
    for (var a = 0; a < layout.acquisitions; a++) maxSamples = Math.max(maxSamples, layout.samples[a]);
    var size = maxSamples * layout.acquisitions * coilCount;
    var re = new Float32Array(size), im = new Float32Array(size);
    for (a = 0; a < layout.acquisitions; a++) {
      for (var s = 0; s < layout.samples[a]; s++) {
        for (var c = 0; c < coilCount; c++) {
          var src = ((layout.offsets[a] + s) * coilCount + c) * 2;
          var dst = s + maxSamples * (a + layout.acquisitions * c);
          re[dst] = signal[src];
          im[dst] = signal[src + 1];
        }
      }
    }
    var dims = [sampleDim(layout, maxSamples), { name: 'acquisition', size: layout.acquisitions }];
    if (coilCount > 1) dims.push({ name: 'coil', size: coilCount, labels: coilLabels(coilCount) });
    return {
      id: 'raw-acquisition', title: 'Raw data (acquisition order)', square: false, dims: dims, re: re, im: im,
      defaultX: 0, defaultY: 1, defaultLog: true, defaultColormap: 'grey',
      timeOf: function (indices) { return sampleTime(layout, indices[1], indices[0]); },
      acquisitionOf: function (indices) { return indices[1]; }
    };
  }

  /**
   * Every ADC sample of the scan in time order (× coils): the received signal
   * as one waveform, shown as a line by default. Gaps between readouts are not
   * drawn; hovering gives each sample's time.
   */
  function rawTimeDataset(layout, signal, coilCount) {
    var total = signal.length / (2 * coilCount);
    var re = new Float32Array(total * coilCount), im = new Float32Array(total * coilCount);
    for (var i = 0; i < total; i++) {
      for (var c = 0; c < coilCount; c++) {
        re[i + total * c] = signal[(i * coilCount + c) * 2];
        im[i + total * c] = signal[(i * coilCount + c) * 2 + 1];
      }
    }
    var acquisitionOfSample = function (i) {
      var lo = 0, hi = layout.acquisitions - 1;
      while (lo < hi) {
        var mid = (lo + hi + 1) >> 1;
        if (layout.offsets[mid] <= i) lo = mid; else hi = mid - 1;
      }
      return lo;
    };
    var dims = [{ name: 'ADC sample', size: total }];
    if (coilCount > 1) dims.push({ name: 'coil', size: coilCount, labels: coilLabels(coilCount) });
    return {
      id: 'raw-time', title: 'Received signal over the scan', square: false, dims: dims, re: re, im: im,
      defaultX: 0, defaultY: -1, defaultColormap: 'grey',
      timeOf: function (indices) {
        var a = acquisitionOfSample(indices[0]);
        return sampleTime(layout, a, indices[0] - layout.offsets[a]);
      },
      acquisitionOf: function (indices) { return acquisitionOfSample(indices[0]); }
    };
  }

  var LABEL_DIM_ORDER = ['LIN', 'PAR', 'SLC', 'ECO', 'PHS', 'REP', 'SET', 'SEG', 'AVG'];
  var LABEL_DIM_SKIP = ['ACQ', 'TRID', 'ONCE'];
  var MAX_LABEL_CELLS = 64e6;

  /**
   * Readout samples × the sequence's counters (LIN, PAR, SLC, ECO, …) ×
   * coils: the raw data as the labels index it. Null when the sequence has
   * no varying counter, or the grid would be too large.
   */
  function rawLabelDataset(layout, signal, coilCount) {
    var names = layout.labels.names, kinds = layout.labels.kinds, width = names.length;
    var used = [];
    for (var l = 0; l < width; l++) {
      if (kinds[l] !== 'counter' || LABEL_DIM_SKIP.indexOf(names[l]) >= 0) continue;
      var lo = Infinity, hi = -Infinity;
      for (var a = 0; a < layout.acquisitions; a++) {
        var v = layout.labels.values[a * width + l];
        if (v < lo) lo = v;
        if (v > hi) hi = v;
      }
      if (hi > lo) used.push({ column: l, name: names[l], min: lo, size: hi - lo + 1 });
    }
    if (!used.length) return null;
    used.sort(function (p, q) {
      var rp = LABEL_DIM_ORDER.indexOf(p.name), rq = LABEL_DIM_ORDER.indexOf(q.name);
      return (rp < 0 ? 99 : rp) - (rq < 0 ? 99 : rq) || (p.name < q.name ? -1 : 1);
    });
    var maxSamples = 0;
    for (a = 0; a < layout.acquisitions; a++) maxSamples = Math.max(maxSamples, layout.samples[a]);
    var cellsPerSample = 1;
    used.forEach(function (dim) { cellsPerSample *= dim.size; });
    if (maxSamples * cellsPerSample * coilCount > MAX_LABEL_CELLS) return null;
    var acquisitionAt = new Int32Array(cellsPerSample).fill(-1);
    var collisions = 0;
    for (a = 0; a < layout.acquisitions; a++) {
      var cell = 0, stride = 1;
      for (var d = 0; d < used.length; d++) {
        cell += (layout.labels.values[a * width + used[d].column] - used[d].min) * stride;
        stride *= used[d].size;
      }
      if (acquisitionAt[cell] >= 0) collisions++;
      acquisitionAt[cell] = a;
    }
    var size = maxSamples * cellsPerSample * coilCount;
    var re = new Float32Array(size), im = new Float32Array(size);
    for (cell = 0; cell < cellsPerSample; cell++) {
      a = acquisitionAt[cell];
      if (a < 0) continue;
      for (var s = 0; s < layout.samples[a]; s++) {
        for (var c = 0; c < coilCount; c++) {
          var src = ((layout.offsets[a] + s) * coilCount + c) * 2;
          var dst = s + maxSamples * (cell + cellsPerSample * c);
          re[dst] = signal[src];
          im[dst] = signal[src + 1];
        }
      }
    }
    var dims = [sampleDim(layout, maxSamples)];
    used.forEach(function (dim) {
      var labels = [];
      for (var i = 0; i < dim.size; i++) labels.push(String(dim.min + i));
      dims.push({ name: dim.name, size: dim.size, labels: labels, fft: dim.name === 'LIN' || dim.name === 'PAR' ? 'k' : null });
    });
    if (coilCount > 1) dims.push({ name: 'coil', size: coilCount, labels: coilLabels(coilCount) });
    var notes = collisions ? [collisions + ' acquisitions share their label coordinates with another (navigators, references, averages); the label view shows the last of each.'] : [];
    var cellOf = function (indices) {
      var cellIndex = 0, cellStride = 1;
      for (var k = 0; k < used.length; k++) { cellIndex += indices[1 + k] * cellStride; cellStride *= used[k].size; }
      return cellIndex;
    };
    return {
      id: 'raw-labels', title: 'Raw data by labels', square: false, dims: dims, re: re, im: im, notes: notes,
      defaultX: 0, defaultY: 1, defaultLog: true, defaultColormap: 'grey',
      timeOf: function (indices) { return sampleTime(layout, acquisitionAt[cellOf(indices)], indices[0]); },
      acquisitionOf: function (indices) { return acquisitionAt[cellOf(indices)]; }
    };
  }

  /**
   * Gridded k-space or images, frames × coils × rows × columns from the
   * recon, rows top-down. Images get a root-sum-of-squares entry first when
   * there are several coils.
   */
  function gridDataset(id, recon, stack, coilCount, isImage) {
    if (!stack) return null;
    var nu = recon.nu, nv = recon.nv, frames = recon.frames, cells = nu * nv * (recon.nw || 1);
    var withRss = isImage && coilCount > 1;
    var slots = coilCount + (withRss ? 1 : 0);
    var re = new Float32Array(cells * slots * frames), im = new Float32Array(cells * slots * frames);
    for (var f = 0; f < frames; f++) {
      var outBase = f * slots * cells;
      if (withRss) re.set(recon.images.subarray(f * cells, (f + 1) * cells), outBase);
      var inBase = f * coilCount * cells;
      var offset = outBase + (withRss ? cells : 0);
      re.set(stack.re.subarray(inBase, inBase + coilCount * cells), offset);
      im.set(stack.im.subarray(inBase, inBase + coilCount * cells), offset);
    }
    var axes = 'xyz';
    var pixel = recon.delta ? [1000 / (nu * recon.delta[0]), 1000 / (nv * recon.delta[1])] : null;
    var ux = axes.charAt(recon.axes[0]), uy = axes.charAt(recon.axes[1]);
    var dims = isImage
      ? [
        { name: ux, size: nu, fft: 'x', transformedName: 'k' + ux, scale: pixel ? { start: -nu / 2 * pixel[0], step: pixel[0], unit: 'mm' } : undefined },
        { name: uy, size: nv, fft: 'x', reversed: true, transformedName: 'k' + uy, scale: pixel ? { start: (nv / 2 - 1) * pixel[1], step: -pixel[1], unit: 'mm' } : undefined }
      ]
      : [
        { name: 'k' + ux, size: nu, fft: 'k', transformedName: ux },
        { name: 'k' + uy, size: nv, fft: 'k', reversed: true, transformedName: uy }
      ];
    var planes = planeDim(recon, isImage, true);
    if (planes) dims.push(planes);
    if (slots > 1) {
      var labels = (withRss ? ['RSS'] : []).concat(coilLabels(coilCount));
      dims.push({ name: 'coil', size: slots, labels: labels });
    }
    if (frames > 1) dims.push({ name: 'frame', size: frames });
    return {
      id: id, title: isImage ? 'Reconstructed image' : 'Gridded k-space', square: true,
      pixelAspect: pixel ? pixel[1] / pixel[0] : 1,
      dims: dims, re: re, im: im, defaultX: 0, defaultY: 1,
      defaultLog: !isImage, defaultColormap: 'grey'
    };
  }

  function currentDataset(tab) {
    if (tab === 'rf') return (rfAxis === 'z' ? datasets.rf : datasets.rfSpectral) || datasets.rf || datasets.rfSpectral || null;
    if (tab === 'raw') {
      if (rawOrder === 'time' && datasets.rawTime) return datasets.rawTime;
      if (rawOrder === 'labels' && datasets.rawLabels) return datasets.rawLabels;
      return datasets.rawAcquisition || null;
    }
    return datasets[tab] || null;
  }

  function showData(tab) {
    dataTab = tab;
    set('seqeyes.simulation.data', tab);
    syncControls();
    if (!viewer) return;
    var dataset = currentDataset(tab);
    viewer.setDataset(dataset);
    var empty = el('simEmpty');
    if (empty) {
      empty.style.display = dataset ? 'none' : 'flex';
      empty.textContent = tab === 'phantom'
        ? (phantom.status === 'loading' ? 'Loading phantom…' : phantom.status === 'error' ? 'The phantom could not be loaded.' : 'No phantom loaded.')
        : tab === 'rf'
          ? (pulses.status === 'loading' ? 'Measuring the RF pulses…' : pulses.status === 'error' ? 'The pulses could not be measured: ' + pulses.error : 'Open a sequence to see its RF pulses.')
          : (run && !run.finished ? 'Simulating…' : 'No simulation yet. Press Run.');
    }
  }

  /* ── Timeline link ────────────────────────────────────────────────── */

  var lastMarker = NaN;
  function onViewerHover(info) {
    var h = host();
    if (!h || !h.setWaveformMarker) return;
    var time = info && isFinite(info.time) ? info.time : NaN;
    if (time === lastMarker || (isNaN(time) && isNaN(lastMarker))) return;
    lastMarker = time;
    h.setWaveformMarker(isFinite(time) ? time : null);
  }

  /** Bring the selected readout into the waveform view. */
  function revealSelected() {
    var h = host();
    var dataset = viewer && viewer.dataset();
    if (!h || !h.revealTimeRange || !dataset || !dataset.acquisitionOf || !result) return;
    var snap = viewer.state();
    var indices = snap.indices.slice();
    if (snap.y >= 0) indices[snap.y] = snap.selected.y;
    var a = dataset.acquisitionOf(indices);
    if (!(a >= 0)) return;
    var layout = result.layout;
    var start = layout.t0[a], end = start + layout.samples[a] * layout.dwell[a];
    var pad = Math.max(end - start, 1e-4);
    h.revealTimeRange(Math.max(0, start - pad), end + pad);
    h.setWaveformMarker(start + 0.5 * (end - start));
  }

  /* ── Export ───────────────────────────────────────────────────────── */

  function exportAs(format) {
    if (format === 'png') {
      if (!viewer) return;
      viewer.exportPng(function (blob) {
        if (blob) blob.arrayBuffer().then(function (bytes) { saveBytes(fileStem() + '_' + dataTab + '.png', new Uint8Array(bytes), 'image/png'); });
      });
      return;
    }
    if (!result || !result.leader) { setStatus(['Run a simulation first.']); return; }
    var id = ++exportCounter;
    result.run.exports[id] = format;
    setStatus(statusForResultLines().concat(['Preparing ' + format + ' export…']), resultWarnings());
    result.leader.worker.postMessage({ type: 'export', job: result.run.id, id: id, format: format, signal: result.signal.slice() });
  }

  function finishExport(r, message) {
    if (!r.exports[message.id]) return;
    delete r.exports[message.id];
    saveBytes(fileStem() + message.name, message.bytes, message.mime);
    statusForResult();
  }

  function exportFailed(r, id, text) {
    delete r.exports[id];
    setStatus(statusForResultLines(), resultWarnings().concat(['Export failed: ' + text]));
  }

  function fileStem() {
    var name = (result && result.name) || (host() && host().getSequenceSource() && host().getSequenceSource().name) || 'sequence';
    return name.replace(/\.(seq|bseq)$/i, '').replace(/[^A-Za-z0-9._-]+/g, '_') + '_sim';
  }

  function saveBytes(name, bytes, mime) {
    var h = host();
    if (h && typeof h.saveBytes === 'function') { h.saveBytes(name, bytes, mime); return; }
    var url = URL.createObjectURL(new Blob([bytes], { type: mime || 'application/octet-stream' }));
    var link = document.createElement('a');
    link.href = url;
    link.download = name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
  }

  /* ── Controls ─────────────────────────────────────────────────────── */

  function fillSelect(select, entries, value) {
    if (!select) return;
    var signature = entries.map(function (e) { return e[0] + ':' + e[1] + (e[2] ? ':off' : ''); }).join('|');
    if (select.getAttribute('data-signature') !== signature) {
      select.innerHTML = '';
      entries.forEach(function (entry) {
        var option = document.createElement('option');
        option.value = entry[0];
        option.textContent = entry[1];
        if (entry[2]) option.disabled = true;
        select.appendChild(option);
      });
      select.setAttribute('data-signature', signature);
    }
    select.value = String(value);
  }

  function syncControls() {
    var running = !!(run && !run.finished);
    fillSelect(el('simPhantom'), PRESET_ORDER.map(function (id) {
      return [id, id === 'file' && uploaded ? 'File: ' + uploaded.label : PRESETS[id].label];
    }), phantomChoice);
    var isShepp = phantomChoice === 'shepp-logan';
    fillSelect(el('simMatrix'), isBuiltIn()
      ? SHEPP_SIZES.map(function (n) { return [String(n), n + (isShepp ? '²' : '² × planes')]; })
      : FILE_MATRICES.map(function (n) { return [String(n), n ? 'resample ' + n : 'native']; }),
      isBuiltIn() ? sheppSize : fileMatrix);
    var fieldsSelect = el('simFields');
    fillSelect(fieldsSelect, FIELD_CHOICES, fields);
    if (fieldsSelect) fieldsSelect.hidden = isShepp;
    fillSelect(el('simCoils'), COIL_CHOICES.map(function (n) { return [String(n), n === 1 ? '1 coil' : n + ' coils']; }), coils);
    fillSelect(el('simEngine'), ENGINE_CHOICES, engine);
    var spinsSelect = el('simSpins'), spinsLabel = el('simSpinsLabel');
    fillSelect(spinsSelect, SPIN_CHOICES.map(function (c) { return [c, c === 'auto' ? 'Auto' : c.replace('x', ' × ')]; }), spins);
    // The phase graph has no spins per voxel; its accuracy sets pruning, sub-slices and binning.
    if (spinsSelect) spinsSelect.hidden = engine === 'phase-graph';
    if (spinsLabel) spinsLabel.hidden = engine === 'phase-graph';
    var accuracySelect = el('simAccuracy');
    fillSelect(accuracySelect, ACCURACY_CHOICES, accuracy);
    if (accuracySelect) accuracySelect.hidden = engine !== 'phase-graph' && spins !== 'auto';
    fillSelect(el('simSlices'), SLICE_CHOICES, sliceMode);

    var volume3d = !isShepp && phantom.volume && Math.max(phantom.volume.shape[0], phantom.volume.shape[1], phantom.volume.shape[2]) > 1
      && Math.min(phantom.volume.shape[0], phantom.volume.shape[1], phantom.volume.shape[2]) > 1;
    var group = el('simSliceGroup');
    if (group) group.hidden = !volume3d;
    if (volume3d) {
      fillSelect(el('simPlane'), [['xy', 'xy plane'], ['xz', 'xz plane'], ['yz', 'yz plane']], slicePlane);
      var slider = el('simSlice');
      var max = sliceAxisSize() - 1;
      if (slider) {
        slider.max = String(max);
        slider.value = String(sliceIndex === null ? Math.floor(max / 2) : sliceIndex);
      }
      var value = el('simSliceValue');
      if (value) value.textContent = (sliceIndex === null ? Math.floor(max / 2) : sliceIndex) + '/' + max;
    }

    var runButton = el('simRun');
    if (runButton) {
      runButton.disabled = running || phantom.status !== 'ready';
      runButton.textContent = result ? '▶ Run again' : '▶ Run';
    }
    var cancel = el('simCancel');
    if (cancel) cancel.disabled = !running;
    fillSelect(el('simExport'), [['', 'Export…']].concat(EXPORTS.map(function (entry) {
      return [entry[0], entry[1], entry[0] !== 'png' && !result];
    })), '');

    var tabs = el('simData');
    if (tabs) {
      Array.prototype.forEach.call(tabs.querySelectorAll('button[data-tab]'), function (button) {
        var tab = button.getAttribute('data-tab');
        button.classList.toggle('on', tab === dataTab);
        button.setAttribute('aria-selected', tab === dataTab ? 'true' : 'false');
        button.disabled = tab !== 'phantom' && tab !== 'rf' && !currentDataset(tab);
      });
    }
    var order = el('simRawOrder');
    if (order) {
      order.hidden = !(dataTab === 'raw' && datasets.rawAcquisition);
      var orders = [['acquisition', 'samples × acquisitions'], ['time', 'all samples in time order']];
      if (datasets.rawLabels) orders.unshift(['labels', 'samples × labels']);
      fillSelect(order, orders, rawOrder === 'labels' && !datasets.rawLabels ? 'acquisition' : rawOrder);
    }
    var axisSelect = el('simRfAxis');
    if (axisSelect) {
      var axes = RF_AXES.filter(function (entry) { return entry[0] === 'z' ? datasets.rf : datasets.rfSpectral; });
      axisSelect.hidden = !(dataTab === 'rf' && axes.length > 1);
      if (axes.length) fillSelect(axisSelect, axes, axes.some(function (entry) { return entry[0] === rfAxis; }) ? rfAxis : axes[0][0]);
    }
    var reveal = el('simReveal');
    if (reveal) reveal.disabled = !(dataTab === 'raw' && result && host() && host().revealTimeRange);
  }

  function wire() {
    if (wired) return;
    wired = true;
    viewer = SeqEyesNdView.create({
      imageCanvas: el('simCanvas'),
      plotCanvas: el('simPlot'),
      controls: {
        x: el('simAxisX'), y: el('simAxisY'), parts: el('simParts'), log: el('simLog'),
        colormap: el('simCmap'), dims: el('simDims'), plotPane: el('simBody')
      },
      onHover: onViewerHover,
      onChange: function () { syncControls(); }
    });

    var phantomSelect = el('simPhantom');
    if (phantomSelect) phantomSelect.onchange = function () {
      if (this.value === 'file' && !uploaded) {
        this.value = phantomChoice;
        var input = el('simPhantomInput');
        if (input) input.click();
        return;
      }
      phantomChoice = this.value;
      if (phantomChoice !== 'file') set('seqeyes.simulation.phantom', phantomChoice);
      sliceIndex = null;
      phantom.volume = null;
      loadPhantom('choice');
    };
    var fileButton = el('simPhantomFile');
    var fileInput = el('simPhantomInput');
    if (fileButton && fileInput) fileButton.onclick = function () { fileInput.value = ''; fileInput.click(); };
    if (fileInput) fileInput.onchange = function () { readUploadedFiles(this.files); };
    var matrix = el('simMatrix');
    if (matrix) matrix.onchange = function () {
      if (isBuiltIn()) { sheppSize = +this.value; set('seqeyes.simulation.size', String(sheppSize)); phantom.volume = null; loadPhantom('choice'); }
      else { fileMatrix = +this.value; set('seqeyes.simulation.matrix', String(fileMatrix)); loadPhantom('slice'); }
    };
    var fieldsSelect = el('simFields');
    if (fieldsSelect) fieldsSelect.onchange = function () { fields = this.value; set('seqeyes.simulation.fields', fields); loadPhantom('slice'); };
    var plane = el('simPlane');
    if (plane) plane.onchange = function () {
      slicePlane = this.value;
      set('seqeyes.simulation.plane', slicePlane);
      sliceIndex = Math.floor(sliceAxisSize() / 2);     // the middle of the new normal axis
      loadPhantom('slice');
    };
    var slider = el('simSlice');
    var sliceTimer = 0;
    if (slider) slider.oninput = function () {
      sliceIndex = +this.value;
      var value = el('simSliceValue');
      if (value) value.textContent = sliceIndex + '/' + this.max;
      clearTimeout(sliceTimer);
      sliceTimer = setTimeout(function () { loadPhantom('slice'); }, 120);
    };
    var coilSelect = el('simCoils');
    if (coilSelect) coilSelect.onchange = function () { coils = +this.value; set('seqeyes.simulation.coils', String(coils)); };
    var spinSelect = el('simSpins');
    if (spinSelect) spinSelect.onchange = function () { spins = this.value; set('seqeyes.simulation.spins', spins); syncControls(); };
    var accuracySelect = el('simAccuracy');
    if (accuracySelect) accuracySelect.onchange = function () { accuracy = this.value; set('seqeyes.simulation.accuracy', accuracy); };
    var engineSelect = el('simEngine');
    if (engineSelect) engineSelect.onchange = function () { engine = this.value; set('seqeyes.simulation.engine', engine); syncControls(); describePhantom(); };
    var sliceSelect = el('simSlices');
    if (sliceSelect) sliceSelect.onchange = function () {
      sliceMode = this.value;
      set('seqeyes.simulation.slices', sliceMode);
      if (phantom.volume) loadPhantom('slice');      // neighbouring planes come and go with it
    };
    var axisSelect = el('simRfAxis');
    if (axisSelect) axisSelect.onchange = function () { rfAxis = this.value; set('seqeyes.simulation.rfAxis', rfAxis); showData('rf'); };
    var runButton = el('simRun');
    if (runButton) runButton.onclick = startRun;
    var cancel = el('simCancel');
    if (cancel) cancel.onclick = cancelRun;
    var exportSelect = el('simExport');
    if (exportSelect) exportSelect.onchange = function () { var format = this.value; this.value = ''; if (format) exportAs(format); };
    var tabs = el('simData');
    if (tabs) {
      tabs.innerHTML = '';
      DATA_TABS.forEach(function (entry) {
        var button = document.createElement('button');
        button.type = 'button';
        button.setAttribute('role', 'tab');
        button.setAttribute('data-tab', entry[0]);
        button.textContent = entry[1];
        button.onclick = function () { showData(entry[0]); };
        tabs.appendChild(button);
      });
    }
    var order = el('simRawOrder');
    if (order) order.onchange = function () { rawOrder = this.value; set('seqeyes.simulation.rawOrder', rawOrder); showData('raw'); };
    var reveal = el('simReveal');
    if (reveal) reveal.onclick = revealSelected;
    var card = el('simRunCard'), minimize = el('simRunMin');
    var setMinimized = function (value) {
      cardMinimized = value;
      set('seqeyes.simulation.cardMinimized', value ? '1' : '0');
      renderRunCard(run);
    };
    if (minimize) minimize.onclick = function (event) { event.stopPropagation(); setMinimized(!cardMinimized); };
    if (card) card.onclick = function () { if (cardMinimized) setMinimized(false); };

    var body = el('simBody');
    if (body && typeof ResizeObserver !== 'undefined') new ResizeObserver(function () { if (shown && viewer) viewer.render(); }).observe(body);
    wireSplit();
    syncControls();
  }

  /** Drag the bar between the image and the plot. */
  function wireSplit() {
    var split = el('simSplit'), imagePane = el('simImagePane'), plotPane = el('simPlotPane'), body = el('simBody');
    if (!split || !imagePane || !plotPane || !body) return;
    var ratio = +get('seqeyes.simulation.split') || 0.68;
    function apply() {
      imagePane.style.flex = ratio + ' 1 0%';
      plotPane.style.flex = (1 - ratio) + ' 1 0%';
    }
    apply();
    var dragging = false;
    split.addEventListener('mousedown', function (event) { dragging = true; event.preventDefault(); });
    window.addEventListener('mousemove', function (event) {
      if (!dragging) return;
      var rect = body.getBoundingClientRect();
      ratio = Math.max(0.15, Math.min(0.9, (event.clientY - rect.top) / Math.max(1, rect.height)));
      apply();
      if (viewer) viewer.render();
    });
    window.addEventListener('mouseup', function () {
      if (!dragging) return;
      dragging = false;
      set('seqeyes.simulation.split', ratio.toFixed(3));
    });
  }

  /* ── Lifecycle hooks (called by panel.js) ─────────────────────────── */

  function install() {
    var button = el('simBtn');
    if (button) button.hidden = !isAvailable();
  }

  function onShown() {
    shown = true;
    install();
    wire();
    if (phantom.status === 'idle' || (phantom.status === 'error' && isBuiltIn())) loadPhantom('choice');
    if (pulses.status === 'idle') requestPulses();
    showData(result || dataTab === 'phantom' || dataTab === 'rf' ? dataTab : 'phantom');
    describePhantom();
  }

  function onHidden() {
    shown = false;
    onViewerHover(null);
  }

  function onSequenceLoaded() {
    stopRun(run);
    run = null;
    if (result && result.leader) result.leader.worker.terminate();
    result = null;
    datasets = { phantom: datasets.phantom };
    setProgress(null);
    // The built-in phantom follows the sequence's FOV; a volume's neighbouring planes follow its slabs.
    if (isBuiltIn() && phantom.status !== 'idle') { phantom.volume = null; loadPhantom('choice'); }
    else if (phantom.volume && sliceMode === 'auto') loadPhantom('slice');
    pulses = { status: 'idle', id: 0, list: null, error: null };
    datasets.rf = null;
    datasets.rfSpectral = null;
    if (shown) requestPulses();
    if (shown) {
      showData(dataTab === 'phantom' ? 'phantom' : dataTab);
      describePhantom();
    }
    syncControls();
  }

  function state() {
    var snap = viewer ? viewer.state() : null;
    return {
      available: isAvailable(),
      shown: shown,
      running: !!(run && !run.finished),
      runs: runCounter,
      workers: run ? run.workers.length : 0,
      phantom: { choice: phantomChoice, status: phantom.status, error: phantom.error,
        nx: phantom.data ? phantom.data.nx : 0, ny: phantom.data ? phantom.data.ny : 0,
        volume: phantom.volume ? phantom.volume.shape.slice() : null, plane: slicePlane, index: sliceIndex,
        source: phantom.data ? phantom.data.source : '', requests: phantomPosts },
      coils: coils,
      spins: spins,
      engine: engine,
      slices: sliceMode,
      pulses: { status: pulses.status, count: pulses.list ? pulses.list.length : 0,
        alongZ: datasets.rf ? datasets.rf.dims[2].size : 0, spectral: datasets.rfSpectral ? datasets.rfSpectral.dims[2].size : 0 },
      tab: dataTab,
      view: snap,
      plan: result ? result.plan : (run ? run.plan : null),
      done: !!result,
      nu: result ? result.recon.nu : 0,
      nv: result ? result.recon.nv : 0,
      nw: result ? result.recon.nw || 1 : 0,
      frames: result ? result.recon.frames : 0,
      acquisitions: result ? result.layout.acquisitions : 0,
      labelView: !!datasets.rawLabels,
      live: run && !run.finished ? { phase: run.phase || 'planning', chunks: run.liveChunks || 0, previews: run.livePreviews || 0,
        cardVisible: !!(el('simRunCard') && !el('simRunCard').hidden), cardMinimized: cardMinimized } : null,
      timings: result ? result.timings : null,
      status: el('simReadout') ? el('simReadout').textContent : ''
    };
  }

  return {
    install: install,
    isAvailable: isAvailable,
    onShown: onShown,
    onHidden: onHidden,
    onSequenceLoaded: onSequenceLoaded,
    onThemeChanged: function () { if (viewer) viewer.render(); },
    resize: function () { if (shown && viewer) viewer.render(); },
    run: startRun,
    cancel: cancelRun,
    exportAs: exportAs,
    showData: showData,
    viewer: function () { return viewer; },
    loadFiles: function (files) { readUploadedFiles(files); },
    setSettings: function (options) {
      if (!options) return;
      if (SHEPP_SIZES.indexOf(options.size) >= 0) sheppSize = options.size;
      if (SPIN_CHOICES.indexOf(options.spins) >= 0) spins = options.spins;
      if (COIL_CHOICES.indexOf(options.coils) >= 0) coils = options.coils;
      if (options.engine === 'isochromat' || options.engine === 'phase-graph') engine = options.engine;
      syncControls();
    },
    state: state,
    matrixSummary: function () { return viewer ? viewer.summary() : null; }
  };
})();


/* ══ prefs-ui.js ══ */
/* ═══════════════════════════════════════════════════════════════════════
   Settings popover — the consent surface for SeqEyesPrefs

   One ⚙ chip in the toolbar overflow, opening a small dialog that says what
   the viewer keeps, lets the user turn that off, and throws away what is
   already stored.  Persistence is useless to someone who cannot see it or
   revoke it, and the ASC cache in particular puts the contents of a scanner
   hardware file into browser storage — that deserves a visible switch rather
   than a line in the README.

   It borrows the `.lblc` popover styles from the label marker controls
   instead of growing a second popup look.
   ═══════════════════════════════════════════════════════════════════════ */

var SeqEyesPrefsUi = (function () {
  var popover = null, anchor = null, rememberBox = null, summaryEl = null;

  function element(tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined && text !== null) el.textContent = text;
    return el;
  }

  function inVsCode() { return typeof vscApi !== 'undefined' && !!vscApi; }

  function whereText() {
    return inVsCode()
      ? 'this copy of VS Code'
      : 'this browser';
  }

  /* Plain counts rather than a key dump: enough to tell whether "Forget" will
     do anything, without turning the dialog into a storage inspector. */
  function summarise() {
    if (!SeqEyesPrefs.enabled()) return 'Nothing is being stored.';
    var stored = SeqEyesPrefs.storedKeys();
    if (!stored.length) return 'Nothing stored yet.';
    var asc = SeqEyesPrefs.getAsc();
    var line = stored.length + ' setting' + (stored.length === 1 ? '' : 's') + ' stored';
    return asc ? line + ', including the ASC profile ' + asc.name + '.' : line + '.';
  }

  function refresh() {
    if (rememberBox) rememberBox.checked = SeqEyesPrefs.enabled();
    if (summaryEl) summaryEl.textContent = summarise();
  }

  function render() {
    popover.textContent = '';

    var head = element('div', 'lblc-head');
    head.appendChild(element('span', null, 'SeqEyes settings'));
    var close = element('button', 'lblc-close', '✕');
    close.type = 'button';
    close.setAttribute('aria-label', 'Close');
    close.onclick = function () { closeControls(true); };
    head.appendChild(close);

    var list = element('div', 'lblc-list');

    var row = element('div', 'lblc-row');
    rememberBox = document.createElement('input');
    rememberBox.type = 'checkbox';
    rememberBox.id = 'prefsRemember';
    rememberBox.checked = SeqEyesPrefs.enabled();
    var label = element('label', 'prefs-label', 'Remember my settings on ' + whereText());
    label.setAttribute('for', 'prefsRemember');
    rememberBox.onchange = function () {
      SeqEyesPrefs.setEnabled(this.checked);
      refresh();
    };
    row.appendChild(rememberBox);
    row.appendChild(label);
    list.appendChild(row);

    var note = element('div', 'prefs-note');
    note.appendChild(element('div', null,
      'Theme, time and gradient units, the Blocks toggle, the channel row '
      + 'order, k-space and spectrogram options, marker snapping, and panel '
      + 'sizes are kept between sessions.'));
    note.appendChild(element('div', null, inVsCode()
      /* Different sentences because the two hosts really do keep different
         things: a path the extension re-reads, versus the file's text. */
      ? 'A loaded ASC profile is remembered by its file path and re-read when '
        + 'you open a sequence. If the file moves, it is quietly forgotten.'
      : 'A loaded ASC profile is stored as text in this browser so it can be '
        + 'restored without picking the file again.'));
    list.appendChild(note);

    summaryEl = element('div', 'prefs-note prefs-summary', summarise());
    list.appendChild(summaryEl);

    var foot = element('div', 'lblc-foot');
    var forget = element('button', null, 'Forget stored settings');
    forget.type = 'button';
    forget.title = 'Delete everything SeqEyes has stored. The current view is left as it is.';
    forget.onclick = function () {
      SeqEyesPrefs.forget();
      refresh();
    };
    foot.appendChild(forget);

    popover.appendChild(head);
    popover.appendChild(list);
    popover.appendChild(foot);
  }

  /* Same placement rules as the label popover: below the chip when it fits,
     flipped above when it does not, and a bottom sheet on narrow screens. */
  function positionPopover() {
    if (!popover) return;
    var compact = !!(window.matchMedia && window.matchMedia('(max-width: 768px), (pointer: coarse)').matches);
    popover.classList.toggle('sheet', compact);
    if (compact) { popover.style.left = ''; popover.style.top = ''; return; }
    var rect = anchor && anchor.isConnected ? anchor.getBoundingClientRect() : { left: 8, top: 8, bottom: 8 };
    var width = popover.offsetWidth, height = popover.offsetHeight;
    var vw = window.innerWidth, vh = window.innerHeight;
    var top = rect.bottom + 4;
    if (top + height > vh - 8) top = Math.max(8, rect.top - height - 4);
    if (top + height > vh - 8) top = Math.max(8, vh - height - 8);
    popover.style.left = Math.max(8, Math.min(rect.left, vw - width - 8)) + 'px';
    popover.style.top = top + 'px';
  }

  function onKeyDown(event) {
    if (event.key !== 'Escape') return;
    event.preventDefault(); event.stopPropagation();
    closeControls(true);
  }

  function onPointerDown(event) {
    var target = event.target;
    if (popover.contains(target)) return;
    // The chip toggles on its own click; closing here first would reopen it.
    if (target && target.closest && target.closest('#prefsBtn')) return;
    closeControls(false);
  }

  function openControls(chip) {
    closeControls(false);
    popover = element('div', 'lblc prefs-pop');
    popover.id = 'prefsControls';
    popover.setAttribute('role', 'dialog');
    popover.setAttribute('aria-label', 'SeqEyes settings');
    anchor = chip;
    render();
    document.body.appendChild(popover);
    if (anchor) anchor.setAttribute('aria-expanded', 'true');
    positionPopover();
    document.addEventListener('keydown', onKeyDown, true);
    document.addEventListener('pointerdown', onPointerDown, true);
    window.addEventListener('resize', positionPopover);
    if (rememberBox) rememberBox.focus();
  }

  function closeControls(restoreFocus) {
    if (!popover) return;
    document.removeEventListener('keydown', onKeyDown, true);
    document.removeEventListener('pointerdown', onPointerDown, true);
    window.removeEventListener('resize', positionPopover);
    if (popover.parentNode) popover.parentNode.removeChild(popover);
    var chip = anchor;
    popover = null; anchor = null; rememberBox = null; summaryEl = null;
    if (chip) {
      chip.setAttribute('aria-expanded', 'false');
      if (restoreFocus && chip.isConnected) chip.focus();
    }
  }

  /* Idempotent, because web/index.html installs its own handlers over the
     bundle's and may call this again. */
  var wired = false;
  function install() {
    if (wired) return;
    var chip = document.getElementById('prefsBtn');
    if (!chip) return;
    wired = true;
    chip.onclick = function () { if (popover) closeControls(false); else openControls(chip); };
  }

  return {
    install: install,
    open: openControls,
    close: closeControls,
    isOpen: function () { return !!popover; }
  };
})();


/* ══ markers.js ══ */
/* ═══════════════════════════════════════════════════════════════════════
   Measurement markers
   ═══════════════════════════════════════════════════════════════════════

   Right-click the waveform viewer to drop a vertical marker. Each marker
   reads out its time, its block and every channel's value where it crosses,
   and Δt to its neighbour. Placement snaps to gradient corners, RF and ADC
   edges and centres, and block boundaries.

   Two renderers draw this viewer: the bundle (VS Code) and web/index.html's
   own copy inside its IIFE (web app, preview, MATLAB). Both install this
   module with accessors to their own state. The last install wins and the
   DOM is wired once, which is the pattern prefs-ui.js and panel.js use.

   The core takes everything it reads as arguments, so it runs in node:vm for
   the unit tests; only install() touches the DOM. */

var SeqEyesMarkers = (function () {
  /* Pointer distances in CSS pixels: how close a corner must be to pull a
     marker onto it, how close a press must be to grab a marker, and how close
     a right-click must be to offer removing one. */
  var SNAP_PX = 8;
  var HIT_PX = 4;
  var REMOVE_PX = 6;
  /* Fingers are wider and the press hides what is under it. */
  var SNAP_PX_TOUCH = 16;
  var HIT_PX_TOUCH = 12;
  var LONG_PRESS_MS = 500;
  var TOUCH_SLOP_PX = 8;
  /* More blocks than this inside the snap distance means the view is too
     zoomed out for a corner to be a meaningful target. */
  var MAX_SNAP_BLOCKS = 32;
  /* Interior corners of an arbitrary waveform are only searched in a slice
     this small, so a hover never walks a whole readout. */
  var MAX_CORNER_SAMPLES = 512;
  /* Candidates closer than this are one point with several names. */
  var MERGE_SEC = 1e-9;

  var AXES = ['gx', 'gy', 'gz'];
  var AXIS_NAMES = { gx: 'Gx', gy: 'Gy', gz: 'Gz' };
  var AXIS_ROW = { gx: 2, gy: 3, gz: 4 };
  var ROW_COLOURS = { 0: '--rf', 1: '--rf', 2: '--gx', 3: '--gy', 4: '--gz', 5: '--adc', 6: '--tr' };
  var KIND_RANK = { corner: 0, event: 1, block: 2 };
  var TRAP_NAMES = ['ramp-up start', 'flat-top start', 'flat-top end', 'ramp-down end'];

  /* ── Core: lookups ─────────────────────────────────────────────────── */

  /** First block whose end (s + d) is at or after `t`. */
  function firstBlockEndingAfter(blocks, t) {
    var lo = 0, hi = blocks.length;
    while (lo < hi) {
      var mid = (lo + hi) >> 1;
      if (blocks[mid].s + blocks[mid].d < t) lo = mid + 1; else hi = mid;
    }
    return lo;
  }

  /**
   * Index of the block that holds `t`, or -1 outside the sequence. A time on
   * a boundary belongs to the block that starts there, except that a
   * zero-duration block (labels, soft delays) hands it back to the block that
   * ends there, which is the one with waveforms.
   */
  function blockIndexAt(blocks, t) {
    if (!blocks || !blocks.length || !(t >= blocks[0].s)) return -1;
    var lo = 0, hi = blocks.length;
    while (lo < hi) {
      var mid = (lo + hi) >> 1;
      if (blocks[mid].s <= t) lo = mid + 1; else hi = mid;
    }
    var i = lo - 1;
    while (i > 0 && !(blocks[i].d > 0) && blocks[i - 1].s + blocks[i - 1].d >= t) i--;
    var block = blocks[i];
    return t <= block.s + block.d + 1e-12 ? i : -1;
  }

  /** Linear interpolation, 0 outside the waveform (the tooltip's convention). */
  function sampleAt(times, values, t) {
    var n = Math.min(times.length, values.length);
    if (!n || t < times[0] || t > times[n - 1]) return 0;
    var lo = 0, hi = n - 1;
    while (hi - lo > 1) {
      var mid = (lo + hi) >> 1;
      if (times[mid] <= t) lo = mid; else hi = mid;
    }
    var dt = times[hi] - times[lo];
    if (!(dt > 0)) return values[hi];
    return values[lo] + (values[hi] - values[lo]) * (t - times[lo]) / dt;
  }

  /** The sample nearest `t`; for wrapped phase, where interpolating is wrong. */
  function nearestAt(times, values, t) {
    var n = Math.min(times.length, values.length);
    if (!n) return NaN;
    var lo = 0, hi = n - 1;
    while (hi - lo > 1) {
      var mid = (lo + hi) >> 1;
      if (times[mid] <= t) lo = mid; else hi = mid;
    }
    return Math.abs(times[hi] - t) < Math.abs(t - times[lo]) ? values[hi] : values[lo];
  }

  function lowerIndex(times, n, t) {
    var lo = 0, hi = n;
    while (lo < hi) {
      var mid = (lo + hi) >> 1;
      if (times[mid] < t) lo = mid + 1; else hi = mid;
    }
    return lo;
  }

  /**
   * The detail block for `bi`, when the held detail covers [lo, hi].
   *
   * Not blockAt(): that answers for the view being drawn, and its arrays are
   * clipped to that view, so a marker scrolled off screen would read zero.
   */
  function detailBlock(detail, bi, lo, hi) {
    if (!detail || !detail.blocks || bi < detail.startBlock || bi >= detail.endBlock) return null;
    if (detail.startSec > lo || detail.endSec < hi) return null;
    return detail.blocks[bi - detail.startBlock] || null;
  }

  /** Detail the renderer currently holds for this sequence, or null. */
  function liveDetail() {
    if (typeof waveformDetail === 'undefined' || !waveformDetail) return null;
    if (typeof waveformDetailGeneration !== 'undefined' && waveformDetail.generation !== waveformDetailGeneration) return null;
    return waveformDetail;
  }

  /* ── Core: corners ─────────────────────────────────────────────────── */

  /** Coincident corners are one point; name it for what it is. */
  function mergeCoincident(corners) {
    var out = [];
    for (var i = 0; i < corners.length; i++) {
      var c = corners[i], last = out[out.length - 1];
      if (last && Math.abs(c.t - last.t) <= MERGE_SEC) {
        if (last.name === 'flat-top start' && c.name === 'flat-top end') last.name = 'peak';
        else if (last.name === 'ramp-up start' && c.name === 'flat-top start') last.name = 'flat-top start';
        else if (last.name === 'flat-top end' && c.name === 'ramp-down end') last.name = 'flat-top end';
        else if (last.name !== c.name) last.name += ' / ' + c.name;
        continue;
      }
      out.push({ t: c.t, w: c.w, name: c.name });
    }
    return out;
  }

  /**
   * A trapezoid's four corners. The decoder writes exactly these points, plus
   * a leading zero at the block start when the gradient is delayed, and the
   * overview never reduces a waveform this short, so they are exact.
   */
  function trapezoidCorners(g) {
    var n = Math.min(g.t.length, g.w.length), first = n === 5 ? 1 : 0;
    if (n - first !== 4) return endpointCorners(g);
    var corners = [];
    for (var k = 0; k < 4; k++) corners.push({ t: g.t[first + k], w: g.w[first + k], name: TRAP_NAMES[k] });
    return mergeCoincident(corners);
  }

  /** First and last sample: exact even after reduction, which keeps both. */
  function endpointCorners(g) {
    var n = Math.min(g.t.length, g.w.length);
    if (!n) return [];
    return n === 1
      ? [{ t: g.t[0], w: g.w[0], name: 'start' }]
      : [{ t: g.t[0], w: g.w[0], name: 'start' }, { t: g.t[n - 1], w: g.w[n - 1], name: 'end' }];
  }

  /**
   * Douglas–Peucker on samples i0..i1: the indices a polyline within `eps`
   * (vertically) of every sample needs. Iterative, so a long slice cannot
   * overflow the stack.
   */
  function simplify(t, w, i0, i1, eps) {
    var keep = [i0, i1], stack = [i0, i1];
    while (stack.length) {
      var b = stack.pop(), a = stack.pop();
      if (b - a < 2) continue;
      var ta = t[a], wa = w[a], span = t[b] - ta, slope = span > 0 ? (w[b] - wa) / span : 0;
      var worst = -1, at = -1;
      for (var k = a + 1; k < b; k++) {
        var deviation = Math.abs(w[k] - (wa + slope * (t[k] - ta)));
        if (deviation > worst) { worst = deviation; at = k; }
      }
      if (worst > eps) { keep.push(at); stack.push(a, at, at, b); }
    }
    keep.sort(function (x, y) { return x - y; });
    return keep;
  }

  /**
   * Corners inside an arbitrary or extended-trapezoid waveform near [lo, hi].
   *
   * Both arrive as 'arb', so breakpoints cannot be told from raster samples.
   * The shape is simplified to a polyline within 0.5 % of the waveform's
   * scale, and a vertex is a corner where the line goes flat↔ramp, reverses
   * (a peak), steps, or changes slope by at least half. That finds every
   * breakpoint of an extended trapezoid and the trapezoid-like corners of a
   * raster-sampled one, while a smooth spiral keeps little more than its
   * peaks.
   */
  function interiorCorners(g, lo, hi, amplitude) {
    var n = Math.min(g.t.length, g.w.length);
    if (n < 3) return [];
    var i0 = Math.max(0, lowerIndex(g.t, n, lo) - 1);
    var i1 = Math.min(n - 1, lowerIndex(g.t, n, hi));
    if (i1 - i0 < 2 || i1 - i0 + 1 > MAX_CORNER_SAMPLES) return [];
    var scale = Math.abs(amplitude) || 0;
    for (var i = i0; i <= i1; i++) scale = Math.max(scale, Math.abs(g.w[i]));
    if (!(scale > 0)) return [];
    var eps = 0.005 * scale, keep = simplify(g.t, g.w, i0, i1, eps), out = [];
    for (var j = 1; j < keep.length - 1; j++) {
      var p = keep[j - 1], k = keep[j], q = keep[j + 1];
      var d1 = g.w[k] - g.w[p], d2 = g.w[q] - g.w[k], dt1 = g.t[k] - g.t[p], dt2 = g.t[q] - g.t[k];
      var name = null;
      if (!(dt1 > 0) || !(dt2 > 0)) {
        if (Math.abs(!(dt1 > 0) ? d1 : d2) > 0.02 * scale) name = 'step';
      } else {
        var flat1 = Math.abs(d1) <= eps, flat2 = Math.abs(d2) <= eps;
        if (flat1 && flat2) continue;
        if (flat1) name = Math.abs(g.w[q]) > Math.abs(g.w[k]) ? 'ramp-up start' : 'ramp-down start';
        else if (flat2) name = Math.abs(g.w[k]) > Math.abs(g.w[p]) ? 'ramp-up end' : 'ramp-down end';
        else {
          var s1 = d1 / dt1, s2 = d2 / dt2;
          if (s1 * s2 < 0) name = 'peak';
          else if (Math.abs(s2 - s1) >= 0.5 * Math.max(Math.abs(s1), Math.abs(s2))) name = 'slope change';
        }
      }
      if (name) out.push({ t: g.t[k], w: g.w[k], name: name });
    }
    return out;
  }

  /**
   * Corners of one gradient near [lo, hi]. Trapezoids come from the overview,
   * which always has them whole. An arbitrary waveform's interior corners
   * come from exact detail when it covers the window, otherwise from the
   * overview unless the overview was reduced; a reduced waveform only offers
   * its ends.
   */
  function gradientCorners(overview, detail, lo, hi) {
    if (overview.ty === 'trap') return trapezoidCorners(overview);
    var corners = endpointCorners(overview);
    var source = detail && detail.t && !detail.r ? detail : (!overview.r ? overview : null);
    if (source) corners = corners.concat(interiorCorners(source, lo, hi, overview.a));
    corners.sort(function (a, b) { return a.t - b.t; });
    return mergeCoincident(corners);
  }

  /* ── Core: snapping ────────────────────────────────────────────────── */

  function blockLabel(blocks, bi) {
    return bi > 0 ? 'block #' + blocks[bi - 1].i + '/#' + blocks[bi].i : 'block #' + blocks[bi].i + ' start';
  }

  /**
   * Every snap target within `tol` seconds of `t`.
   *
   * opts.rows: visible channel indices; a channel whose row is hidden offers
   * no corners. Block boundaries are always offered. opts.detail: the held
   * waveform detail, or null.
   */
  function snapCandidates(blocks, t, tol, opts) {
    var out = [];
    if (!blocks || !blocks.length || !(tol > 0)) return out;
    opts = opts || {};
    var rows = opts.rows || [0, 1, 2, 3, 4, 5, 6], shown = {};
    for (var r = 0; r < rows.length; r++) shown[rows[r]] = true;
    var lo = t - tol, hi = t + tol, count = 0;
    for (var bi = firstBlockEndingAfter(blocks, lo); bi < blocks.length && blocks[bi].s <= hi; bi++) {
      if (++count > MAX_SNAP_BLOCKS) return [];
      var b = blocks[bi];
      out.push({ t: b.s, kind: 'block', ci: -1, value: 0, label: blockLabel(blocks, bi) });
      if (bi === blocks.length - 1) out.push({ t: b.s + b.d, kind: 'block', ci: -1, value: 0, label: 'block #' + b.i + ' end' });
      for (var a = 0; a < AXES.length; a++) {
        var axis = AXES[a], g = b[axis];
        if (!shown[AXIS_ROW[axis]] || !g || g.ty === 'none' || !g.t || !g.t.length) continue;
        if (g.t[g.t.length - 1] < lo || g.t[0] > hi) continue;
        var detail = detailBlock(opts.detail, bi, lo, hi);
        var corners = gradientCorners(g, detail && detail[axis], lo, hi);
        for (var c = 0; c < corners.length; c++) {
          out.push({ t: corners[c].t, kind: 'corner', ci: AXIS_ROW[axis], value: corners[c].w, label: AXIS_NAMES[axis] + ' ' + corners[c].name });
        }
      }
      var rf = b.rf;
      if (rf && (shown[0] || shown[1])) {
        var rfValue = function (time) { return rf.t && rf.m ? sampleAt(rf.t, rf.m, time) : 0; };
        out.push({ t: rf.s, kind: 'event', ci: 0, value: 0, label: 'RF start' });
        if (isFinite(rf.c)) out.push({ t: rf.c, kind: 'event', ci: 0, value: rfValue(rf.c), label: 'RF centre' });
        out.push({ t: rf.s + rf.d, kind: 'event', ci: 0, value: 0, label: 'RF end' });
      }
      var adc = b.adc;
      if (adc && shown[5] && adc.n > 0) {
        var start = adc.s + (adc.d || 0), span = adc.n * adc.dw;
        out.push({ t: start, kind: 'event', ci: 5, value: 0, label: 'ADC start' });
        out.push({ t: start + span / 2, kind: 'event', ci: 5, value: 0, label: 'ADC centre' });
        out.push({ t: start + span, kind: 'event', ci: 5, value: 0, label: 'ADC end' });
      }
      if (b.trg && shown[6]) {
        for (var g2 = 0; g2 < b.trg.length; g2++) {
          var tg = b.trg[g2];
          out.push({ t: tg.s + (tg.d || 0), kind: 'event', ci: 6, value: 0, label: 'trigger start' });
        }
      }
    }
    return out.filter(function (candidate) { return candidate.t >= lo && candidate.t <= hi; });
  }

  function rank(candidate, pointerCi) {
    var own = candidate.kind === 'corner' && candidate.ci === pointerCi ? 0 : 1;
    return own * 10 + KIND_RANK[candidate.kind];
  }

  /**
   * The candidate to snap to: the nearest, except that within `onePx` seconds
   * a corner on the pointer's own row beats other corners, which beat event
   * edges, which beat block boundaries. Everything at the same instant is
   * folded into its label, e.g. "Gx ramp-down end · block #12/#13".
   */
  function chooseSnap(candidates, t, onePx, pointerCi) {
    var best = null, bestDistance = Infinity;
    for (var i = 0; i < candidates.length; i++) {
      var c = candidates[i], distance = Math.abs(c.t - t);
      if (!best || distance < bestDistance - onePx) { best = c; bestDistance = distance; continue; }
      if (distance > bestDistance + onePx) continue;
      var difference = rank(c, pointerCi) - rank(best, pointerCi);
      if (difference < 0 || (difference === 0 && distance < bestDistance)) { best = c; bestDistance = distance; }
    }
    if (!best) return null;
    var same = candidates.filter(function (c) { return Math.abs(c.t - best.t) <= MERGE_SEC; });
    same.sort(function (a, b) { return rank(a, pointerCi) - rank(b, pointerCi); });
    var labels = [best.label];
    for (var j = 0; j < same.length; j++) if (labels.indexOf(same[j].label) < 0) labels.push(same[j].label);
    var text = labels.length > 3 ? labels.slice(0, 3).join(' · ') + ' +' + (labels.length - 3) : labels.join(' · ');
    return { t: best.t, kind: best.kind, ci: best.ci, value: best.value, label: best.label, labels: labels, text: text };
  }

  function snapAt(blocks, t, tol, opts) {
    opts = opts || {};
    return chooseSnap(snapCandidates(blocks, t, tol, opts), t, opts.onePx || tol / SNAP_PX, opts.pointerCi);
  }

  /* ── Core: readout ─────────────────────────────────────────────────── */

  /**
   * Every channel's value at `t`. Gradients are in Hz/m; `approx` names the
   * channels read from a reduced overview, where the samples either side of
   * `t` may not be adjacent.
   */
  function readoutAt(blocks, t, detail) {
    var out = { t: t, index: -1, block: -1, offset: NaN, gx: 0, gy: 0, gz: 0, approx: {}, rf: null, adc: null, trigger: false };
    var bi = blockIndexAt(blocks, t);
    if (bi < 0) return out;
    var b = blocks[bi], d = detailBlock(detail, bi, t, t);
    out.index = bi; out.block = b.i; out.offset = t - b.s;
    for (var a = 0; a < AXES.length; a++) {
      var axis = AXES[a], g = b[axis];
      if (!g || g.ty === 'none' || !g.t || !g.w) continue;
      var exact = d && d[axis] && g.ty !== 'trap' ? d[axis] : null;
      var source = exact && exact.t && exact.t.length && exact.t[0] <= t && exact.t[exact.t.length - 1] >= t ? exact : g;
      out[axis] = sampleAt(source.t, source.w, t);
      if (source.r && t >= g.t[0] && t <= g.t[g.t.length - 1]) out.approx[axis] = true;
    }
    var rf = b.rf;
    if (rf && t >= rf.s && t <= rf.s + rf.d && rf.t && rf.m) {
      var rfSource = d && d.rf && d.rf.t && d.rf.t.length && d.rf.t[0] <= t && d.rf.t[d.rf.t.length - 1] >= t ? d.rf : rf;
      out.rf = {
        amplitude: sampleAt(rfSource.t, rfSource.m, t),
        phase: rfSource.pt && rfSource.p ? nearestAt(rfSource.pt, rfSource.p, t) : NaN,
        approx: !!rfSource.r
      };
    }
    var adc = b.adc;
    if (adc && adc.n > 0) {
      var start = adc.s + (adc.d || 0), end = start + adc.n * adc.dw;
      if (t >= start && t <= end) {
        // The tolerance keeps a time exactly on a sample edge (as snapping
        // places it) from rounding down into the previous sample.
        var sample = Math.floor((t - start) / adc.dw + 1e-6);
        out.adc = { sample: Math.max(0, Math.min(adc.n - 1, sample)), count: adc.n };
      }
    }
    if (b.trg) {
      for (var i = 0; i < b.trg.length; i++) {
        var tg = b.trg[i], from = tg.s + (tg.d || 0);
        if (t >= from && t <= from + (tg.dr || 0)) out.trigger = true;
      }
    }
    return out;
  }

  /* ── Core: formatting ──────────────────────────────────────────────── */

  /* Digits that resolve 0.1 µs, the finest raster Pulseq uses (ADC dwell). */
  var TIME_DIGITS = { s: 7, ms: 4, us: 1 };
  var GRAD_DIGITS = { 'Hz/m': 0, 'mT/m': 2, 'G/cm': 3 };

  function unitName(unit) { return unit === 'us' ? 'µs' : unit; }

  function formatTime(seconds, units) {
    var digits = TIME_DIGITS[units.timeUnit];
    return units.timeConv(seconds).toFixed(digits === undefined ? 4 : digits);
  }

  function formatGradient(hzPerM, units) {
    var digits = GRAD_DIGITS[units.gradUnit];
    var text = units.gradConv(hzPerM).toFixed(digits === undefined ? 2 : digits);
    return /^-0(\.0*)?$/.test(text) ? text.slice(1) : text;
  }

  /**
   * One row per marker, in time order, with everything formatted in the
   * viewer's current units. `list` is [{id, t, snap}]. `derived`, when
   * given, returns the M1/PNS text for a time (the rows shown, as the hover
   * readout words them).
   */
  function tableRows(list, blocks, detail, units, derived) {
    var rows = [];
    for (var i = 0; i < list.length; i++) {
      var m = list[i], r = readoutAt(blocks, m.t, detail), previous = i > 0 ? list[i - 1] : null;
      rows.push({
        id: m.id,
        name: 'M' + m.id,
        time: formatTime(m.t, units),
        delta: previous ? formatTime(m.t - previous.t, units) : '',
        block: r.block >= 0 ? '#' + r.block : '',
        offset: r.block >= 0 ? formatTime(r.offset, units) : '',
        gx: (r.approx.gx ? '≈' : '') + formatGradient(r.gx, units),
        gy: (r.approx.gy ? '≈' : '') + formatGradient(r.gy, units),
        gz: (r.approx.gz ? '≈' : '') + formatGradient(r.gz, units),
        rf: r.rf ? (r.rf.approx ? '≈' : '') + r.rf.amplitude.toFixed(1) : '',
        phase: r.rf && isFinite(r.rf.phase) ? (r.rf.phase * 180 / Math.PI).toFixed(1) : '',
        adc: r.adc ? (r.adc.sample + 1) + '/' + r.adc.count : '',
        trigger: r.trigger ? 'on' : '',
        derived: derived ? derived(m.t) : '',
        snap: m.snap || '',
        approx: !!(r.approx.gx || r.approx.gy || r.approx.gz || (r.rf && r.rf.approx))
      });
    }
    return rows;
  }

  function columns(units, withDerived) {
    var t = unitName(units.timeUnit), g = units.gradUnit;
    var cols = [
      ['name', 'Marker'], ['time', 'Time (' + t + ')'], ['delta', 'Δt (' + t + ')'],
      ['block', 'Block'], ['offset', 'In block (' + t + ')'],
      ['gx', 'Gx (' + g + ')'], ['gy', 'Gy (' + g + ')'], ['gz', 'Gz (' + g + ')'],
      ['rf', 'RF (Hz)'], ['phase', 'RF phase (°)'], ['adc', 'ADC sample'], ['trigger', 'Trigger'],
      ['snap', 'Snapped to']
    ];
    if (withDerived) cols.splice(cols.length - 1, 0, ['derived', 'M1 / PNS']);
    return cols;
  }

  function hasDerived(rows) {
    for (var i = 0; i < rows.length; i++) if (rows[i].derived) return true;
    return false;
  }

  /** Tab-separated, with a header, for pasting into a spreadsheet. */
  function toTsv(rows, units) {
    var cols = columns(units, hasDerived(rows)), lines = [cols.map(function (c) { return c[1]; }).join('\t')];
    for (var i = 0; i < rows.length; i++) {
      lines.push(cols.map(function (c) { return String(rows[i][c[0]]).replace(/[\t\n]/g, ' '); }).join('\t'));
    }
    return lines.join('\n');
  }

  /* ── Marker list ───────────────────────────────────────────────────── */

  var markers = [];
  var version = 0;

  function sortMarkers() { markers.sort(function (a, b) { return a.t - b.t || a.id - b.id; }); }

  /** Ids keep growing while markers exist, so "M2" keeps meaning one marker. */
  function addMarker(t, snap) {
    var id = 1;
    for (var i = 0; i < markers.length; i++) id = Math.max(id, markers[i].id + 1);
    var marker = { id: id, t: t, snap: snap || '' };
    markers.push(marker); sortMarkers(); version++;
    return marker;
  }

  function findMarker(id) {
    for (var i = 0; i < markers.length; i++) if (markers[i].id === id) return markers[i];
    return null;
  }

  function moveMarker(id, t, snap) {
    var marker = findMarker(id);
    if (!marker) return null;
    marker.t = t; marker.snap = snap || ''; sortMarkers(); version++;
    return marker;
  }

  function removeMarker(id) {
    var before = markers.length;
    markers = markers.filter(function (m) { return m.id !== id; });
    if (markers.length !== before) version++;
  }

  function clearMarkers() {
    if (markers.length) version++;
    markers = [];
  }

  function listMarkers() { return markers.map(function (m) { return { id: m.id, t: m.t, snap: m.snap }; }); }

  /* ══ UI (only install() reaches here) ══════════════════════════════════ */

  var ctx = null;
  var wired = false;
  var snapEnabled = true;
  var tableOpen = true;
  /** Pointer over the plot, in canvas CSS pixels; null when elsewhere. */
  var hover = null;
  var hoverMarkerId = 0;
  /** {id, from, fromSnap, snap} while a marker is being dragged. */
  var drag = null;
  var menu = null;
  /** {x, y, snap} the open menu was opened for. */
  var menuTarget = null;
  var tableEl = null;
  var tableKey = '';
  var snapCache = null;

  function el(id) { return document.getElementById(id); }
  function prefs() { return typeof SeqEyesPrefs !== 'undefined' ? SeqEyesPrefs : null; }

  /** M1/PNS text at a time, when the renderer can give it and those rows are on. */
  function derivedText() {
    if (!ctx || typeof ctx.derivedLines !== 'function') return null;
    var rows = ctx.visChannels(), shown = false;
    for (var i = 0; i < rows.length; i++) if (rows[i] >= 7 && rows[i] <= 10) shown = true;
    if (!shown) return null;
    return function (t) { return ctx.derivedLines(t).join('  '); };
  }

  function units() {
    return { timeConv: ctx.timeConv, timeUnit: ctx.timeUnitStr(), gradConv: ctx.gradConv, gradUnit: ctx.gradUnitStr() };
  }

  function canvasPoint(event) {
    var mc = el('mc'), rect = mc.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top, width: rect.width, height: rect.height };
  }

  function insidePlot(p) {
    var M = ctx.margins();
    return p.x >= M.l && p.x <= p.width - M.r && p.y >= M.t && p.y <= p.height - M.b;
  }

  function rowAt(y) {
    var M = ctx.margins(), rows = ctx.visChannels(), vi = Math.floor((y - M.t) / ctx.cH());
    return vi >= 0 && vi < rows.length ? rows[vi] : -1;
  }

  function markerNear(x, px) {
    var best = null, bestDistance = px + 1e-9;
    for (var i = 0; i < markers.length; i++) {
      var distance = Math.abs(ctx.t2x(markers[i].t) - x);
      if (distance <= bestDistance) { best = markers[i]; bestDistance = distance; }
    }
    return best;
  }

  function clampTime(t) {
    var total = ctx.duration();
    return Math.max(0, total > 0 ? Math.min(total, t) : t);
  }

  /**
   * Snap target under the pointer, or null. Cached: in the web app the
   * overlay is drawn twice a frame (once by the bundle, once by the page).
   */
  function snapFor(x, y, px) {
    if (!ctx || !snapEnabled) return null;
    var blocks = ctx.blocks();
    if (!blocks || !blocks.length) return null;
    var reach = px || SNAP_PX;
    var t = ctx.x2t(x), tol = Math.abs(ctx.x2t(x + reach) - t), rows = ctx.visChannels();
    var pointerCi = y === null || y === undefined ? -1 : rowAt(y), detail = liveDetail(), rowKey = rows.join(',');
    var c = snapCache;
    if (c && c.blocks === blocks && c.detail === detail && c.t === t && c.tol === tol && c.ci === pointerCi && c.rows === rowKey) {
      return c.result;
    }
    var result = snapAt(blocks, t, tol, { rows: rows, pointerCi: pointerCi, detail: detail, onePx: tol / reach });
    snapCache = { blocks: blocks, detail: detail, t: t, tol: tol, ci: pointerCi, rows: rowKey, result: result };
    return result;
  }

  /** The suggestion shows once markers are in use, not while just browsing. */
  function currentSuggestion() {
    if (menuTarget) return menuTarget.snap;
    if (drag) return drag.snap;
    if (hover && markers.length) return snapFor(hover.x, hover.y);
    return null;
  }

  function redraw() {
    if (ctx && typeof ctx.requestOverlay === 'function') ctx.requestOverlay();
  }

  /* ── Drawing on the overlay canvas ─────────────────────────────────── */

  function valueToY(ci, vi, value) {
    var M = ctx.margins(), ch = ctx.cH(), y = ctx.cy(vi);
    if (ci === 0 || ci === 1) return y + ch * 0.45 - value * (ch * 0.9 / ctx.channelRange(ci));
    if (ci >= 2 && ci <= 4) return y - value * (ch * 0.4 / ctx.channelRange(ci));
    if (ci === 7) return M.t + (vi + 1) * ch - ch * 0.08 - value * (ch * 0.84 / ctx.channelRange(7));
    if (ci >= 8 && ci <= 10) return y - value * (ch * 0.4 / ctx.channelRange(ci));
    return y;
  }

  function clampToRow(vi, y) {
    var M = ctx.margins(), ch = ctx.cH(), top = M.t + vi * ch;
    return Math.max(top + 2, Math.min(top + ch - 2, y));
  }

  function colour(style, name, fallback) {
    var value = style.getPropertyValue(name).trim();
    return value || fallback;
  }

  function pill(g, text, x, y, left, right, fg, bg) {
    var width = g.measureText(text).width + 8, cx = Math.max(left + width / 2, Math.min(right - width / 2, x));
    g.fillStyle = fg; g.fillRect(cx - width / 2, y - 7, width, 13);
    g.fillStyle = bg; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, cx, y);
    return { left: cx - width / 2, right: cx + width / 2 };
  }

  function drawSuggestion(g, w, h, s, style, fg) {
    var M = ctx.margins(), x = ctx.t2x(s.t);
    if (x < M.l || x > w - M.r) return;
    g.save();
    g.globalAlpha = 0.75; g.strokeStyle = fg; g.lineWidth = 1; g.setLineDash([2, 3]);
    g.beginPath(); g.moveTo(x, M.t); g.lineTo(x, h - M.b); g.stroke(); g.setLineDash([]);
    g.globalAlpha = 1;
    var rows = ctx.visChannels(), vi = rows.indexOf(s.ci), y = M.t + 12;
    if (vi >= 0) {
      y = clampToRow(vi, valueToY(s.ci, vi, s.value));
      g.lineWidth = 1.5; g.strokeStyle = colour(style, ROW_COLOURS[s.ci] || '--fg', fg);
      g.beginPath(); g.arc(x, y, 5, 0, Math.PI * 2); g.stroke();
    }
    g.font = '10px monospace';
    var text = s.text, width = g.measureText(text).width, right = x + 8 + width <= w - M.r;
    g.fillStyle = colour(style, '--bg', '#fff'); g.globalAlpha = 0.85;
    g.fillRect(right ? x + 7 : x - 9 - width, y - 16, width + 2, 12);
    g.globalAlpha = 1; g.fillStyle = fg; g.textAlign = right ? 'left' : 'right'; g.textBaseline = 'middle';
    g.fillText(text, right ? x + 8 : x - 8, y - 10);
    g.restore();
  }

  /**
   * Called by both renderers' drawCursorOverlay, after the overlay is cleared:
   * marker lines with a dot where each crosses RF and the gradients, Δt
   * between neighbours, and the snap suggestion.
   */
  function drawOverlay(g, w, h) {
    if (!ctx || !g) return;
    syncTable();
    var suggestion = currentSuggestion();
    if (!markers.length && !suggestion) return;
    var style = getComputedStyle(document.body), fg = colour(style, '--fg', '#222'), bg = colour(style, '--bg', '#fff');
    var M = ctx.margins(), left = M.l, right = w - M.r, top = M.t, bottom = h - M.b;
    var rows = ctx.visChannels(), detail = liveDetail(), blocks = ctx.blocks(), u = units();
    g.save();
    g.beginPath(); g.rect(left, top, Math.max(0, right - left), Math.max(0, bottom - top)); g.clip();
    g.font = '10px monospace';

    // Δt between neighbours, just above the marker names.
    var bracketY = bottom - 22;
    for (var i = 1; i < markers.length; i++) {
      var xa = ctx.t2x(markers[i - 1].t), xb = ctx.t2x(markers[i].t);
      if (xb < left || xa > right || xb - xa < 2) continue;
      var a = Math.max(left, xa), b = Math.min(right, xb);
      g.strokeStyle = fg; g.lineWidth = 1; g.globalAlpha = 0.8;
      g.beginPath(); g.moveTo(a, bracketY); g.lineTo(b, bracketY);
      if (xa >= left) { g.moveTo(xa, bracketY - 4); g.lineTo(xa, bracketY + 4); }
      if (xb <= right) { g.moveTo(xb, bracketY - 4); g.lineTo(xb, bracketY + 4); }
      g.stroke(); g.globalAlpha = 1;
      var label = 'Δ ' + formatTime(markers[i].t - markers[i - 1].t, u) + ' ' + unitName(u.timeUnit);
      var width = g.measureText(label).width;
      if (b - a > width + 10) {
        g.fillStyle = bg; g.fillRect((a + b) / 2 - width / 2 - 3, bracketY - 15, width + 6, 12);
        g.fillStyle = fg; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(label, (a + b) / 2, bracketY - 9);
      }
    }

    for (var k = 0; k < markers.length; k++) {
      var m = markers[k], x = ctx.t2x(m.t);
      if (x < left - 1 || x > right + 1) continue;
      var active = m.id === hoverMarkerId || (drag && drag.id === m.id);
      g.strokeStyle = fg; g.lineWidth = active ? 2 : 1.2; g.setLineDash([]);
      g.beginPath(); g.moveTo(x, top); g.lineTo(x, bottom); g.stroke();

      var reading = readoutAt(blocks, m.t, detail);
      var next = k + 1 < markers.length ? ctx.t2x(markers[k + 1].t) : right;
      for (var vi = 0; vi < rows.length; vi++) {
        var ci = rows[vi], value = null;
        if (ci === 0) value = reading.rf ? reading.rf.amplitude : null;
        else if (ci >= 2 && ci <= 4) value = reading[AXES[ci - 2]];
        if (value === null) continue;
        var y = clampToRow(vi, valueToY(ci, vi, value));
        g.fillStyle = colour(style, ROW_COLOURS[ci], fg); g.strokeStyle = bg; g.lineWidth = 1;
        g.beginPath(); g.arc(x, y, 3, 0, Math.PI * 2); g.fill(); g.stroke();
        if (ci >= 2 && next - x > 70) {
          var text = (reading.approx[AXES[ci - 2]] ? '≈' : '') + formatGradient(value, u);
          g.fillStyle = fg; g.textAlign = 'left'; g.textBaseline = 'bottom'; g.fillText(text, x + 5, y - 2);
        }
      }
      var nameRoom = Math.min(next, right) - x;
      var name = 'M' + m.id, full = name + ' ' + formatTime(m.t, u) + ' ' + unitName(u.timeUnit);
      pill(g, nameRoom > g.measureText(full).width + 24 ? full : name, x, bottom - 8, left, right, fg, bg);
    }
    if (suggestion) drawSuggestion(g, w, h, suggestion, style, fg);
    g.restore();
  }

  /* ── Table strip ───────────────────────────────────────────────────── */

  function element(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function button(text, title, onClick) {
    var b = element('button', null, text);
    b.type = 'button'; if (title) b.title = title;
    b.addEventListener('click', onClick);
    return b;
  }

  /* Text columns read left to right; numbers line up on the right. */
  var LEFT_COLUMNS = { name: true, derived: true, snap: true };

  function cell(tag, key, text) {
    var node = element(tag, LEFT_COLUMNS[key] ? 'mk-left' : null, text);
    node.setAttribute('data-col', key);
    return node;
  }

  function buildTable() {
    var cc = el('cc');
    if (!cc || !cc.parentNode) return;
    tableEl = element('div', 'mk-table'); tableEl.id = 'mkTable'; tableEl.hidden = true;
    tableEl.setAttribute('role', 'region'); tableEl.setAttribute('aria-label', 'Measurement markers');
    cc.parentNode.insertBefore(tableEl, cc.nextSibling);
  }

  /** Re-render when the markers, units or underlying samples changed. */
  function syncTable() {
    if (!tableEl || !ctx) return;
    var u = units(), detail = liveDetail(), blocks = ctx.blocks();
    var derived = derivedText(), derivedKey = derived ? markers.map(function (m) { return derived(m.t); }).join('|') : '';
    var key = [version, markers.length, u.timeUnit, u.gradUnit, tableOpen, detail ? detail.startSec + ':' + detail.endSec : '-', blocks ? blocks.length : 0, derivedKey].join('|');
    if (key === tableKey && tableEl.__blocks === blocks && tableEl.__detail === detail) return;
    tableKey = key; tableEl.__blocks = blocks; tableEl.__detail = detail;
    renderTable(u, detail, blocks, derived);
  }

  function renderTable(u, detail, blocks, derived) {
    var wasHidden = tableEl.hidden;
    tableEl.textContent = '';
    tableEl.hidden = !markers.length;
    if (!markers.length) { if (!wasHidden) relayout(); return; }
    var rows = tableRows(markers, blocks, detail, u, derived);
    var head = element('div', 'mk-head');
    head.appendChild(element('span', 'mk-title', 'Markers'));
    var span = markers.length > 1 ? ' · span ' + formatTime(markers[markers.length - 1].t - markers[0].t, u) + ' ' + unitName(u.timeUnit) : '';
    head.appendChild(element('span', 'mk-summary', markers.length + (markers.length === 1 ? ' marker' : ' markers') + span));
    if (rows.some(function (r) { return r.approx; })) {
      head.appendChild(element('span', 'mk-note', '≈ from reduced samples; zoom in for exact values'));
    }
    var actions = element('span', 'mk-actions');
    actions.appendChild(button(tableOpen ? 'Hide' : 'Show', tableOpen ? 'Collapse the marker table' : 'Expand the marker table', function () { setTableOpen(!tableOpen); }));
    actions.appendChild(button('Copy', 'Copy the table as tab-separated text', function () { copyTable(this); }));
    actions.appendChild(button('Clear', 'Remove every marker', function () { clearMarkers(); afterChange(); }));
    head.appendChild(actions);
    tableEl.appendChild(head);
    if (tableOpen) {
      var scroll = element('div', 'mk-scroll'), table = element('table'), thead = element('thead'), tr = element('tr');
      var cols = columns(u, hasDerived(rows));
      // The remove button leads, so it stays in reach however wide the table.
      var corner = element('th', 'mk-del'); corner.setAttribute('aria-label', 'Remove');
      tr.appendChild(corner);
      cols.forEach(function (c) { tr.appendChild(cell('th', c[0], c[1])); });
      thead.appendChild(tr); table.appendChild(thead);
      var body = element('tbody');
      rows.forEach(function (row) {
        var line = element('tr');
        line.setAttribute('data-marker', String(row.id));
        var remove = element('td', 'mk-del');
        remove.appendChild(button('×', 'Remove ' + row.name, function () { removeMarker(row.id); afterChange(); }));
        line.appendChild(remove);
        cols.forEach(function (c) { line.appendChild(cell('td', c[0], row[c[0]])); });
        body.appendChild(line);
      });
      table.appendChild(body); scroll.appendChild(table); tableEl.appendChild(scroll);
    }
    relayout();
  }

  /* The strip takes height from the plot; the hosts' ResizeObserver on #cc
     redraws, but only once the size actually settles, so ask explicitly. */
  function relayout() {
    if (typeof requestAnimationFrame === 'function') requestAnimationFrame(redraw);
  }

  function setTableOpen(open) {
    tableOpen = !!open;
    var p = prefs(); if (p && p.KEYS.markerTable) p.setBool(p.KEYS.markerTable, tableOpen);
    tableKey = '';
    syncTable();
  }

  function copyTable(source) {
    var text = toTsv(tableRows(markers, ctx.blocks(), liveDetail(), units(), derivedText()), units());
    var done = function () { if (source) { var old = source.textContent; source.textContent = 'Copied'; setTimeout(function () { source.textContent = old; }, 1200); } };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
    } else { fallbackCopy(text); done(); }
  }

  function fallbackCopy(text) {
    var area = element('textarea'); area.value = text;
    area.style.position = 'fixed'; area.style.opacity = '0';
    document.body.appendChild(area); area.select();
    try { document.execCommand('copy'); } catch (e) { /* nothing more to try */ }
    document.body.removeChild(area);
  }

  function afterChange() {
    snapCache = null;
    syncTable();
    redraw();
  }

  /* ── Context menu ──────────────────────────────────────────────────── */

  function isCompactLayout() {
    return !!(window.matchMedia && window.matchMedia('(max-width: 768px), (pointer: coarse)').matches);
  }

  function menuItem(label, detail, onSelect) {
    var item = element('button', 'mk-item');
    item.type = 'button'; item.setAttribute('role', 'menuitem');
    item.appendChild(element('span', 'mk-item-label', label));
    if (detail) item.appendChild(element('span', 'mk-item-detail', detail));
    item.addEventListener('click', function () { closeMenu(); onSelect(); });
    return item;
  }

  function menuToggle(label, checked, onChange) {
    var row = element('label', 'mk-item mk-check');
    var box = element('input'); box.type = 'checkbox'; box.checked = checked;
    box.setAttribute('role', 'menuitemcheckbox');
    box.addEventListener('change', function () { onChange(box.checked); });
    row.appendChild(box); row.appendChild(element('span', 'mk-item-label', label));
    return row;
  }

  function openMenu(event, p, reach) {
    closeMenu();
    var u = units(), t = clampTime(ctx.x2t(p.x)), snap = snapFor(p.x, p.y, reach);
    var near = markerNear(p.x, reach ? HIT_PX_TOUCH : REMOVE_PX);
    var time = function (seconds) { return formatTime(seconds, u) + ' ' + unitName(u.timeUnit); };
    menuTarget = { x: p.x, y: p.y, snap: snap };
    menu = element('div', 'lblc mk-menu'); menu.id = 'markerMenu';
    menu.setAttribute('role', 'menu'); menu.setAttribute('aria-label', 'Measurement markers');
    if (snap) menu.appendChild(menuItem('Add marker at ' + snap.text, time(snap.t), function () { place(snap.t, snap.text); }));
    menu.appendChild(menuItem(snap ? 'Add marker at pointer (no snap)' : 'Add marker here', time(t), function () { place(t, ''); }));
    if (near) menu.appendChild(menuItem('Remove M' + near.id, time(near.t), function () { removeMarker(near.id); afterChange(); }));
    if (markers.length) menu.appendChild(menuItem('Clear all markers', String(markers.length), function () { clearMarkers(); afterChange(); }));
    menu.appendChild(element('div', 'mk-sep'));
    menu.appendChild(menuToggle('Snap to corners and block edges', snapEnabled, function (on) {
      snapEnabled = on;
      var pr = prefs(); if (pr && pr.KEYS.markerSnap) pr.setBool(pr.KEYS.markerSnap, on);
      menuTarget.snap = on ? snapFor(p.x, p.y, reach) : null;
      snapCache = null; redraw();
    }));
    if (markers.length) menu.appendChild(menuToggle('Show the marker table', tableOpen, function (on) { setTableOpen(on); }));
    document.body.appendChild(menu);
    positionMenu(event.clientX, event.clientY);
    el('cc').classList.add('mk-menu-open');
    document.addEventListener('pointerdown', onOutsidePointer, true);
    window.addEventListener('resize', closeMenu);
    var first = menu.querySelector('.mk-item');
    if (first && first.focus) first.focus();
    redraw();
  }

  function positionMenu(clientX, clientY) {
    var compact = isCompactLayout();
    menu.classList.toggle('sheet', compact);
    if (compact) { menu.style.left = ''; menu.style.top = ''; return; }
    var width = menu.offsetWidth, height = menu.offsetHeight, vw = window.innerWidth, vh = window.innerHeight;
    menu.style.left = Math.max(8, Math.min(clientX + 2, vw - width - 8)) + 'px';
    menu.style.top = Math.max(8, clientY + 2 + height > vh - 8 ? clientY - height - 2 : clientY + 2) + 'px';
  }

  function closeMenu() {
    if (!menu) return;
    document.removeEventListener('pointerdown', onOutsidePointer, true);
    window.removeEventListener('resize', closeMenu);
    if (menu.parentNode) menu.parentNode.removeChild(menu);
    menu = null; menuTarget = null;
    var cc = el('cc'); if (cc) cc.classList.remove('mk-menu-open');
    redraw();
  }

  function onOutsidePointer(event) {
    if (menu && !menu.contains(event.target)) closeMenu();
  }

  function moveMenuFocus(step) {
    var items = Array.prototype.slice.call(menu.querySelectorAll('.mk-item'));
    var at = items.indexOf(document.activeElement && document.activeElement.closest ? document.activeElement.closest('.mk-item') : null);
    var next = items[(at + step + items.length) % items.length];
    if (next) (next.querySelector('input') || next).focus();
  }

  function place(t, snap) {
    addMarker(clampTime(t), snap);
    afterChange();
  }

  /* ── Pointer handling ──────────────────────────────────────────────── */

  function onContextMenu(event) {
    if (!ctx || event.target !== el('mc')) return;
    // Keeps the browser's menu, and VS Code's webview menu, off the plot.
    event.preventDefault();
    var p = canvasPoint(event);
    if (insidePlot(p)) openMenu(event, p);
  }

  /* Capture phase on #cc runs before both renderers' mousedown on #mc, so
     grabbing a marker never starts a pan. Anything else passes through. */
  function onMouseDown(event) {
    if (!ctx || event.button !== 0 || event.ctrlKey || event.target !== el('mc') || !markers.length) return;
    var p = canvasPoint(event), marker = insidePlot(p) ? markerNear(p.x, HIT_PX) : null;
    if (!marker) return;
    event.stopPropagation(); event.preventDefault();
    drag = { id: marker.id, from: marker.t, fromSnap: marker.snap, snap: null };
    el('cc').classList.add('mk-drag');
    redraw();
  }

  function onWindowMove(event) {
    if (!drag || !ctx) return;
    var p = canvasPoint(event), bypass = event.shiftKey || event.altKey;
    var snap = bypass ? null : snapFor(p.x, p.y);
    drag.snap = snap;
    moveMarker(drag.id, clampTime(snap ? snap.t : ctx.x2t(p.x)), snap ? snap.text : '');
    afterChange();
  }

  function onWindowUp() {
    if (!drag) return;
    drag = null;
    var cc = el('cc'); if (cc) cc.classList.remove('mk-drag');
    afterChange();
  }

  function onHoverMove(event) {
    if (!ctx || drag) return;
    var p = canvasPoint(event), inside = insidePlot(p);
    hover = inside ? { x: p.x, y: p.y } : null;
    var near = inside && markers.length ? markerNear(p.x, HIT_PX) : null, id = near ? near.id : 0;
    if (id !== hoverMarkerId) { hoverMarkerId = id; redraw(); }
    el('cc').classList.toggle('mk-hover', !!near);
  }

  function onHoverLeave() {
    if (drag) return;
    hover = null; hoverMarkerId = 0;
    var cc = el('cc'); if (cc) cc.classList.remove('mk-hover');
    redraw();
  }

  /* ── Touch ──────────────────────────────────────────────────────────

     Capture phase on #cc again, ahead of both renderers' touch handlers on
     #mc. A finger on a marker drags it, and the renderer never starts its
     pan. A finger held still opens the menu, and its later moves and lift
     are swallowed so the view does not pan and the tap tooltip does not
     show. Any other touch passes through untouched. */

  /** {x0, y0, timer, fired} for a press that may become a long-press, or {dragging}. */
  var press = null;

  function endPress() {
    if (press && press.timer) clearTimeout(press.timer);
    press = null;
  }

  function onTouchStart(event) {
    endPress();
    if (!ctx || event.target !== el('mc') || event.touches.length !== 1) return;
    var finger = event.touches[0], p = canvasPoint(finger);
    if (!insidePlot(p)) return;
    var marker = markers.length ? markerNear(p.x, HIT_PX_TOUCH) : null;
    if (marker) {
      event.stopPropagation(); event.preventDefault();
      press = { dragging: true };
      drag = { id: marker.id, from: marker.t, fromSnap: marker.snap, snap: null };
      el('cc').classList.add('mk-drag');
      redraw();
      return;
    }
    var x0 = finger.clientX, y0 = finger.clientY;
    press = { x0: x0, y0: y0, fired: false, timer: setTimeout(function () {
      if (!press || press.dragging) return;
      press.fired = true; press.timer = 0;
      var cc = el('cc'); if (cc) cc.classList.remove('pan');
      var tip = el('tt'); if (tip) tip.style.display = 'none';
      var at = { clientX: x0, clientY: y0 };
      openMenu(at, canvasPoint(at), SNAP_PX_TOUCH);
    }, LONG_PRESS_MS) };
  }

  function onTouchMove(event) {
    if (!press) return;
    if (press.dragging) {
      event.stopPropagation(); event.preventDefault();
      var p = canvasPoint(event.touches[0]), snap = snapFor(p.x, p.y, SNAP_PX_TOUCH);
      drag.snap = snap;
      moveMarker(drag.id, clampTime(snap ? snap.t : ctx.x2t(p.x)), snap ? snap.text : '');
      afterChange();
      return;
    }
    if (press.fired) { event.stopPropagation(); event.preventDefault(); return; }
    var finger = event.touches[0];
    if (event.touches.length !== 1 || Math.abs(finger.clientX - press.x0) > TOUCH_SLOP_PX || Math.abs(finger.clientY - press.y0) > TOUCH_SLOP_PX) {
      endPress();
    }
  }

  function onTouchEnd(event) {
    if (!press) return;
    if (press.dragging || press.fired) {
      event.stopPropagation(); event.preventDefault();
      var cc = el('cc'); if (cc) cc.classList.remove('pan');
      if (press.dragging) onWindowUp();
    }
    endPress();
  }

  function onKeyDown(event) {
    if (event.key === 'Escape' && (menu || drag)) {
      event.preventDefault(); event.stopPropagation();
      if (menu) { closeMenu(); return; }
      moveMarker(drag.id, drag.from, drag.fromSnap);
      onWindowUp();
      return;
    }
    if (menu && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
      event.preventDefault(); moveMenuFocus(event.key === 'ArrowDown' ? 1 : -1);
    }
  }

  function wire() {
    var cc = el('cc');
    if (!cc || !el('mc')) return;
    wired = true;
    cc.addEventListener('mousedown', onMouseDown, true);
    cc.addEventListener('contextmenu', onContextMenu);
    cc.addEventListener('mousemove', onHoverMove);
    cc.addEventListener('mouseleave', onHoverLeave);
    window.addEventListener('mousemove', onWindowMove);
    window.addEventListener('mouseup', onWindowUp);
    window.addEventListener('blur', onWindowUp);
    document.addEventListener('keydown', onKeyDown, true);
    cc.addEventListener('touchstart', onTouchStart, { capture: true, passive: false });
    cc.addEventListener('touchmove', onTouchMove, { capture: true, passive: false });
    cc.addEventListener('touchend', onTouchEnd, { capture: true, passive: false });
    cc.addEventListener('touchcancel', onTouchEnd, { capture: true, passive: false });
    buildTable();
    var p = prefs();
    if (p && p.KEYS.markerSnap) snapEnabled = p.getBool(p.KEYS.markerSnap, true);
    if (p && p.KEYS.markerTable) tableOpen = p.getBool(p.KEYS.markerTable, true);
    if (typeof window !== 'undefined') {
      var dev = window.SeqEyesDev = window.SeqEyesDev || {};
      dev.markers = function () {
        var detail = liveDetail(), blocks = ctx ? ctx.blocks() : [];
        return markers.map(function (m) { return { id: m.id, t: m.t, snap: m.snap, readout: readoutAt(blocks, m.t, detail) }; });
      };
      dev.addMarker = function (t, snap) { var m = addMarker(clampTime(t), snap); afterChange(); return m.id; };
      dev.snapAt = function (t) { return ctx ? snapFor(ctx.t2x(t), null) : null; };
      dev.markerTable = function () { return ctx ? toTsv(tableRows(markers, ctx.blocks(), liveDetail(), units(), derivedText()), units()) : ''; };
      dev.markerState = function () {
        return { suggestion: currentSuggestion(), menuOpen: !!menu, dragging: !!drag, snapEnabled: snapEnabled, tableOpen: tableOpen };
      };
    }
  }

  /**
   * Hand the module a renderer's state. ctx: blocks(), duration(), margins(),
   * t2x, x2t, visChannels, cH, cy, channelRange, timeConv, timeUnitStr,
   * gradConv, gradUnitStr, requestOverlay, and optionally derivedLines(t)
   * (the hover readout's M1/PNS lines). A later install replaces an
   * earlier one; the DOM is wired once.
   */
  function install(context) {
    ctx = context;
    snapCache = null; tableKey = '';
    if (!wired && typeof document !== 'undefined') wire();
    syncTable();
  }

  /** A new sequence: its markers would point at nothing. */
  function reset() {
    clearMarkers();
    drag = null; hover = null; hoverMarkerId = 0; snapCache = null;
    endPress();
    closeMenu();
    var cc = typeof document !== 'undefined' ? el('cc') : null;
    if (cc) cc.classList.remove('mk-drag', 'mk-hover');
    syncTable();
  }

  return {
    install: install,
    reset: reset,
    drawOverlay: drawOverlay,
    // List operations, also used by tests and dev hooks.
    add: function (t, snap) { var m = addMarker(t, snap); if (ctx) afterChange(); return m; },
    remove: function (id) { removeMarker(id); if (ctx) afterChange(); },
    clear: function () { clearMarkers(); if (ctx) afterChange(); },
    move: moveMarker,
    list: listMarkers,
    // Pure core, exported for the unit tests.
    core: {
      blockIndexAt: blockIndexAt,
      sampleAt: sampleAt,
      trapezoidCorners: trapezoidCorners,
      gradientCorners: gradientCorners,
      interiorCorners: interiorCorners,
      snapCandidates: snapCandidates,
      chooseSnap: chooseSnap,
      snapAt: snapAt,
      readoutAt: readoutAt,
      tableRows: tableRows,
      toTsv: toTsv,
      formatTime: formatTime,
      formatGradient: formatGradient
    }
  };
})();


/* ══ interaction.js ══ */
/* ═══════════════════════════════════════════════════════════════════════
   Mouse interaction
   ═══════════════════════════════════════════════════════════════════════ */

var _touchTooltipTimer=null,_pointerFrame=0,_pendingPointer=null,mmDrag=false;

mc.addEventListener('wheel',function(e){e.preventDefault();
  var changed=false,zf=wheelZoomFactor(e,WHEEL_ZOOM_NOTCH,WHEEL_ZOOM_MAX_STEP);
  if(e.ctrlKey||e.metaKey){
    var ch=cH(),vc=visChannels(),my=e.clientY-mc.getBoundingClientRect().top;
    var vi2=Math.floor((my-M.t)/ch);
    if(vi2>=0&&vi2<vc.length){var ci=vc[vi2],oldZoom=ampZoom[ci];ampZoom[ci]*=zf;ampZoom[ci]=Math.max(0.1,Math.min(100,ampZoom[ci]));changed=ampZoom[ci]!==oldZoom;}
  }else{
    var r=mc.getBoundingClientRect(),mx2=e.clientX-r.left;
    changed=zoomAt(mx2,zf);
  }
  if(changed)scheduleViewerDraw(true);},{passive:false});
mc.addEventListener('mousedown',function(e){if(e.button===0){dr=true;dsx=e.clientX;dso=ox;cc.classList.add('pan')}});
window.addEventListener('mousemove',function(e){
  // Skip waveform pointer work while user is dragging/rotating k-space.
  if(typeof kDragging!=='undefined'&&kDragging)return;
  _pendingPointer={x:e.clientX,y:e.clientY,dragging:dr};
  if(_pointerFrame)return;
  _pointerFrame=requestAnimationFrame(flushPointerUpdate);
});
window.addEventListener('mouseup',function(){dr=false;cc.classList.remove('pan');drawMinimap();});
cc.addEventListener('mouseleave',function(){
  if(dr)return;
  _pendingPointer=null;if(_pointerFrame){cancelAnimationFrame(_pointerFrame);_pointerFrame=0;}
  clearViewerCursor();
});

function flushPointerUpdate(){
  _pointerFrame=0;var p=_pendingPointer;_pendingPointer=null;if(!p)return;
  var r=mc.getBoundingClientRect();
  var inside=p.x>=r.left&&p.x<=r.right&&p.y>=r.top&&p.y<=r.bottom;
  if(!p.dragging&&!inside){if(cursorActive)clearViewerCursor();return;}
  var mx=p.x-r.left,my=p.y-r.top;cursorT=x2t(mx);
  cursorActive=mx>=M.l&&mx<=r.width-M.r&&my>=M.t&&my<=r.height-M.b;
  var kInfo=(typeof formatKCursorReadout==='function')?formatKCursorReadout():'';
  curEl.textContent=fmtT(timeConv(cursorT))+' '+timeUnitStr()+(kInfo?' | '+kInfo:'');
  if(p.dragging){
    ox=dso-(p.x-dsx)/sc;clampView();tt.style.display='none';
    draw();if(typeof drawKs==='function')drawKs();drawMinimap();return;
  }
  drawCursorOverlay();
  if(typeof drawKsOverlayFast==='function')drawKsOverlayFast();
  showTooltipAt(p.x,p.y,cursorT);
}

function clearViewerCursor(){
  cursorT=0;cursorActive=false;curEl.textContent='\u2190 hover for time';tt.style.display='none';
  drawCursorOverlay();if(typeof drawKsOverlayFast==='function')drawKsOverlayFast();
}

/* ── Touch: waveform viewer ───────────────────────────────────────── */
var _tchDragging=false,_tchStartX=0,_tchStartO=0,_tchPinch0=0,_tchPinchMid=null,_tchMoved=false;
mc.addEventListener('touchstart',function(e){
  if(e.touches.length===1){
    _tchDragging=true;_tchMoved=false;
    _tchStartX=e.touches[0].clientX;_tchStartO=ox;
    cc.classList.add('pan');
    // Update cursor position
    var p=getTouchPos(e.touches[0],mc);
    cursorT=x2t(p.x);cursorActive=p.x>=M.l&&p.x<=mc.width/(window.devicePixelRatio||1)-M.r&&p.y>=M.t&&p.y<=mc.height/(window.devicePixelRatio||1)-M.b;
    curEl.textContent=fmtT(timeConv(cursorT))+' '+timeUnitStr();
  }else if(e.touches.length===2){
    _tchDragging=false;_tchPinch0=getTouchDist(e.touches);_tchPinchMid=getTouchMid(e.touches);
  }
  e.preventDefault();
},{passive:false});
mc.addEventListener('touchmove',function(e){
  if(e.touches.length===1&&_tchDragging){
    _tchMoved=true;
    ox=_tchStartO-(e.touches[0].clientX-_tchStartX)/sc;clampView();
    var p=getTouchPos(e.touches[0],mc);
    cursorT=x2t(p.x);cursorActive=p.x>=M.l&&p.x<=mc.width/(window.devicePixelRatio||1)-M.r&&p.y>=M.t&&p.y<=mc.height/(window.devicePixelRatio||1)-M.b;
    curEl.textContent=fmtT(timeConv(cursorT))+' '+timeUnitStr();
    scheduleViewerDraw(true);
  }else if(e.touches.length===2){
    _tchDragging=false;
    var d=getTouchDist(e.touches),zf=d/Math.max(_tchPinch0,1);
    var mid=getTouchMid(e.touches),mx2=mid.x-mc.getBoundingClientRect().left;
    if(zoomAt(mx2,zf)){_tchPinch0=d;scheduleViewerDraw(true);}
  }
  e.preventDefault();
},{passive:false});
mc.addEventListener('touchend',function(e){
  if(!_tchMoved&&cursorActive&&e.changedTouches.length===1){
    // Tap → show tooltip
    showTooltipAt(e.changedTouches[0].clientX,e.changedTouches[0].clientY,cursorT);
  }
  _tchDragging=false;cc.classList.remove('pan');drawMinimap();
  if(e.touches.length===0){_tchPinch0=0;_tchPinchMid=null;}
});
mc.addEventListener('touchcancel',function(){_tchDragging=false;cc.classList.remove('pan');_tchPinch0=0;_tchPinchMid=null;});

/* ── Tooltip helper (also used by touch tap) ──────────────────────── */
function sampleDerivedSeriesAtTime(series,t){
  if(series&&series.kind==='envelope'){
    var base=series.levels&&series.levels[0];if(!base||base.count<1||!isFinite(t))return null;
    var index=Math.max(0,lowerBoundSeries(base.t1,t));if(index>=base.count||t<base.t0[index]||t>base.t1[index])return null;
    var span=base.t1[index]-base.t0[index],alpha=span>0?(t-base.t0[index])/span:0;
    return(base.first[index]+(base.last[index]-base.first[index])*alpha)*series.scale;
  }
  if(!series||!series.t||!series.v||series.n<1||!isFinite(t))return null;
  var n=Math.min(series.n,series.t.length,series.v.length);
  if(n<1||t<series.t[0]||t>series.t[n-1])return null;
  if(n===1||t<=series.t[0])return series.v[0]*series.scale;
  if(t>=series.t[n-1])return series.v[n-1]*series.scale;
  var lo=0,hi=n-1;
  while(hi-lo>1){var m=(lo+hi)>>1;if(series.t[m]<=t)lo=m;else hi=m;}
  var dt=series.t[hi]-series.t[lo];
  if(dt<=0)return series.v[lo]*series.scale;
  return (series.v[lo]+(series.v[hi]-series.v[lo])*(t-series.t[lo])/dt)*series.scale;
}
function fmtSignedAmp(v){
  var av=Math.abs(v),s;if(av>=1e6)s=(av/1e6).toFixed(1)+'M';else if(av>=1e3)s=(av/1e3).toFixed(1)+'k';else if(av>=1)s=av.toFixed(1);else s=av.toFixed(2);
  return(v<0?'-':'')+s;
}
function fmtDerivedValue(v,unit){return unit==='%'?v.toFixed(1)+'%':fmtSignedAmp(v)+' '+unit;}
function pushDerivedPart(parts,label,series,t,unit){
  var v=sampleDerivedSeriesAtTime(series,t);if(v===null)return;
  parts.push(label+'='+fmtDerivedValue(v,unit));
}
function pushM1DerivedPart(parts,label,series,t){
  if(series&&series.kind==='envelope'){
    var range=sampleEnvelopeRangeAtTime(series,t);if(!range)return;
    if(range.min===range.max)parts.push(label+'='+fmtDerivedValue(range.min,'s/m'));
    else parts.push(label+'\u2208['+fmtSignedAmp(range.min)+', '+fmtSignedAmp(range.max)+'] s/m');
    return;
  }
  pushDerivedPart(parts,label,series,t,'s/m');
}
/* Coarse PNS buckets span many TRs, so there is no single value to report: the
   plot draws the band and the readout has to say the same thing. Interpolating
   first to last, as the point sampler does, lands near the baseline and
   disagrees with a band reaching several times higher. */
function pushPnsDerivedPart(parts,label,series,t){
  if(series&&series.kind==='envelope'){
    var range=sampleEnvelopeRangeAtTime(series,t);if(!range)return;
    if(range.min===range.max)parts.push(label+'='+fmtDerivedValue(range.min,'%'));
    else parts.push(label+'\u2208['+range.min.toFixed(1)+', '+range.max.toFixed(1)+']%');
    return;
  }
  pushDerivedPart(parts,label,series,t,'%');
}
/* Readout lines go out as [channel, text] so they can follow the row order. */
function appendDerivedTooltipRows(rows,ct){
  // The series the plot is showing, not the full-sequence one behind it.
  var activePns=pnsSeriesShown(ox,ox+visibleDuration());
  if(activePns&&chVis[7]){
    var p=[];pushPnsDerivedPart(p,'X',activePns.x,ct);pushPnsDerivedPart(p,'Y',activePns.y,ct);pushPnsDerivedPart(p,'Z',activePns.z,ct);pushPnsDerivedPart(p,'Norm',activePns.n,ct);
    if(p.length)rows.push([7,'PNS: '+p.join('  ')]);
  }
  var activeM1=m1SeriesForView(ox,ox+visibleDuration());
  if(activeM1&&(chVis[8]||chVis[9]||chVis[10])){
    var m=[];if(chVis[8])pushM1DerivedPart(m,'M1x',activeM1.x,ct);if(chVis[9])pushM1DerivedPart(m,'M1y',activeM1.y,ct);if(chVis[10])pushM1DerivedPart(m,'M1z',activeM1.z,ct);
    if(m.length)rows.push([[8,9,10].filter(function(c){return chVis[c];}),'M1: '+m.join('  ')]);
  }
}
function appendDerivedTooltipLines(lines,ct){
  var rows=[];appendDerivedTooltipRows(rows,ct);
  Array.prototype.push.apply(lines,SeqEyesChannelOrder.sortRows(rows,CH_ORDER));
}
function placeTooltip(cx,cy){
  var pad=8;tt.style.left='0px';tt.style.top='0px';
  var r=tt.getBoundingClientRect(),vw=window.innerWidth,vh=window.innerHeight;
  /* #tt is absolutely positioned inside #cc, which hides its overflow, so the
     usable area is the plot box and not the window: with the analysis panel
     open the window extends well past #cc, and a readout clamped to the window
     edge is cut off where the panel begins. Its style offsets are measured
     from #cc's box too, which is why they are written relative to it. */
  var host=tt.offsetParent?tt.offsetParent.getBoundingClientRect()
    :{left:0,top:0,right:vw,bottom:vh};
  var minX=Math.max(pad,host.left+pad),maxX=Math.min(vw,host.right)-pad-r.width;
  var minY=Math.max(pad,host.top+pad),maxY=Math.min(vh,host.bottom)-pad-r.height;
  var left=Math.min(Math.max(minX,cx+15),Math.max(minX,maxX));
  var top=cy+12;if(top>maxY)top=cy-r.height-12;if(top<minY)top=minY;
  tt.style.left=(left-host.left)+'px';tt.style.top=(top-host.top)+'px';
}
function fmtFlipAngle(value){
  if(!isFinite(value))return null;
  var absolute=Math.abs(value),digits=absolute<10?2:(absolute<100?1:0);
  return value.toFixed(digits)+'\u00b0';
}
function fmtRfFrequency(value){
  var absolute=Math.abs(value),sign=value<0?'\u2212':'+';
  if(absolute>=1000)return sign+(absolute/1000).toFixed(absolute<10000?2:1)+' kHz';
  return sign+absolute.toFixed(absolute<100?1:0)+' Hz';
}
function rfBandMetric(bands,index){
  if(!bands.length)return null;
  var min=Infinity,max=-Infinity,total=0;
  for(var i=0;i<bands.length;i++){var value=bands[i][index];if(!isFinite(value))return null;min=Math.min(min,value);max=Math.max(max,value);total+=value;}
  var mean=total/bands.length;
  if(max-min<=Math.max(.25,Math.abs(mean)*.01))return fmtFlipAngle(mean);
  return fmtFlipAngle(min)+'\u2013'+fmtFlipAngle(max);
}
function rfBandOffsets(bands){
  if(!bands.length)return '';
  if(bands.length===2){
    var left=bands[0][0],right=bands[1][0],scale=Math.max(1,Math.abs(left),Math.abs(right));
    if(Math.abs(left+right)<=.02*scale)return '\u00b1'+fmtRfFrequency(Math.abs(right)).slice(1);
  }
  if(bands.length<=3)return bands.map(function(v){return fmtRfFrequency(v[0]);}).join(',');
  return fmtRfFrequency(bands[0][0])+'\u2026'+fmtRfFrequency(bands[bands.length-1][0]);
}
// One decimal: the band centroid is good to a few hundredths of a millimetre.
function fmtRfPosition(value){
  var mm=value*1e3,text=Math.abs(mm).toFixed(1);
  return text==='0.0'?text:(mm<0?'\u2212':'+')+text;
}
/** Band positions [m] (each band's fifth entry) along `axis`, in mm. */
function rfBandPositions(bands,axis){
  var positions=bands.length<=3
    ?bands.map(function(v){return fmtRfPosition(v[4]);}).join(',')
    :fmtRfPosition(bands[0][4])+'\u2026'+fmtRfPosition(bands[bands.length-1][4]);
  return (axis||'s')+'='+positions+' mm';
}
function initialRfView(blocks,tr){
  var first=blocks.find(function(b){return b.rf||b.gx||b.gy||b.gz||b.adc||b.trg;});
  if(!first||first.s<tr*1.2)return {start:0,duration:tr*1.2};
  var span=Math.max(tr,first.d);
  return {start:Math.max(0,first.s-span*.1),duration:span*1.2};
}

var rfDetails={};
function resetRfDetails(generation,context){
  clearTimeout(rfDetails.timer);
  if(rfDetails.worker)rfDetails.worker.terminate();
  rfDetails={generation:generation,context:context,cache:new Map(),pending:new Set()};
}

function finishRfDetail(key,response){
  var state=rfDetails;
  if(!state.pending||!state.pending.delete(key))return;
  state.cache.set(key,response);
  if(state.cache.size>256)state.cache.delete(state.cache.keys().next().value);
  if(state.key===key&&state.tooltip.style.display==='block')state.refresh();
}

// Wait for the pointer to settle before starting a potentially expensive pulse.
function trackRfTooltip(block,tooltip,refresh){
  var state=rfDetails,rf=block&&block.rf;
  state.tooltip=tooltip;state.refresh=refresh;
  var key=rf&&rf.deferred?rf.key:null;
  if(state.key===key)return;
  clearTimeout(state.timer);
  state.key=key;
  if(!key||state.cache.has(key)||state.pending.has(key))return;
  state.timer=setTimeout(function(){
    if(state!==rfDetails)return;
    if(tooltip.style.display!=='block'){state.key=null;return;}
    state.pending.add(key);
    try{
      if(!state.context){
        vscApi.postMessage({command:'requestRfResponse',index:rf.index,key:key,sequenceGeneration:state.generation});
        return;
      }
      if(!state.worker){
        var url=URL.createObjectURL(new Blob([rfWorkerSource],{type:'text/javascript'}));
        try{state.worker=new Worker(url);}finally{URL.revokeObjectURL(url);}
        state.worker.onmessage=function(e){
          if(state===rfDetails)finishRfDetail(e.data.key,e.data.response);
        };
        state.worker.onerror=function(){
          if(state!==rfDetails)return;
          state.worker.terminate();state.worker=null;
          state.pending.forEach(function(k){finishRfDetail(k,null);});
        };
      }
      state.worker.postMessage({key:key,input:Pulseq.rfResponseInput(state.context,rf.index)});
    }catch(err){finishRfDetail(key,null);}
  },100);
}

/**
 * `rd` says how the bands were resolved: absent against a static frequency
 * offset, 'p' along the gradient played with the pulse (positions in `rx`),
 * 'u' under a gradient the analysis cannot represent, so areas only.
 */
function rfResponseSummary(rf){
  if(rf.deferred){
    var cache=rfDetails.cache,key=rf.key;
    if(!cache.has(key))return '  Analyzing RF…';
    rf=cache.get(key);
    cache.delete(key);cache.set(key,rf);
    if(!rf)return '  RF response unavailable';
  }
  var position=rf.rd==='p';
  var bands=(rf.rb||[]).filter(function(v){return v&&v.length>=4&&isFinite(v[0])&&isFinite(v[1])&&isFinite(v[2])&&isFinite(v[3])&&(!position||isFinite(v[4]));});
  var area0=fmtFlipAngle(rf.a0),use=(rf.u||'u').toLowerCase();
  if(!bands.length)return area0?'  area\u2080='+area0:'';
  var polar=rfBandMetric(bands,2),spectral=rfBandMetric(bands,1);
  if(use==='i'||use==='inversion'){
    var center=bands[0];for(var i=1;i<bands.length;i++)if(Math.abs(bands[i][0])<Math.abs(center[0]))center=bands[i];
    var efficiency=Math.max(0,Math.min(1,-center[3]))*100;
    return '  Inv\u2248'+efficiency.toFixed(1)+'%  \u03b8z\u2248'+fmtFlipAngle(center[2])+(area0?'  area\u2080='+area0:'');
  }
  if(rf.rd==='u'){
    var area='  area\u2248'+spectral;
    if(bands.length>1||Math.abs(bands[0][0])>1)area+=' @ \u0394f='+rfBandOffsets(bands);
    return area+' (gradient not modelled)';
  }
  var summary='  '+(bands.length>1?'MB'+bands.length+' ':'')+((use==='e'||use==='excitation')?'FA\u2248':'\u03b8z\u2248')+polar;
  var meanPolar=0,meanArea=0;for(var j=0;j<bands.length;j++){meanPolar+=bands[j][2];meanArea+=bands[j][1];}
  meanPolar/=bands.length;meanArea/=bands.length;
  if(bands.length>1&&Math.abs(meanArea-meanPolar)>.5)summary+=' (area\u2248'+spectral+')';
  // The carrier-frame area only where it says something the band does not:
  // a slice written as phase leaves almost nothing at the carrier.
  if(position)return summary+' @ '+rfBandPositions(bands,rf.rx)+(area0&&Math.abs(rf.a0-meanArea)>.5?'  area\u2080='+area0:'');
  if(bands.length>1)return summary+'  \u0394f='+rfBandOffsets(bands);
  if(Math.abs(bands[0][0])>1)summary+='  \u0394f='+fmtRfFrequency(bands[0][0]);
  return summary;
}
function showTooltipAt(cx,cy,ct){
  var ch=cH(),vc=visChannels(),vi2=Math.floor((cy-mc.getBoundingClientRect().top-M.t)/ch);
  if(vi2>=0&&vi2<vc.length){
    var found=findBlockAtTime(ct);
    trackRfTooltip(found,tt,function(){showTooltipAt(cx,cy,ct);});
    var lines=[],rows=[];
    if(found){
      var blockDt=Math.max(0,Math.min(found.d,ct-found.s));
      lines=['Block #'+found.i,'Time: '+fmtT(timeConv(ct))+' '+timeUnitStr()+' (\u0394 '+fmtT(timeConv(blockDt))+' / dur: '+fmtT(timeConv(found.d))+' '+timeUnitStr()+')'];
      if(found.rf){rows.push([0,'RF: '+(found.rf.a||0).toFixed(1)+' Hz'+rfResponseSummary(found.rf)+'  fo='+(found.rf.fo||0).toFixed(0)+' Hz  \u03c6\u2080='+((found.rf.po||0)%6.283).toFixed(2)+' rad']);}
      if(found.gx&&found.gx.ty!=='none')rows.push([2,'Gx: '+fmtG(found.gx,ct)]);
      if(found.gy&&found.gy.ty!=='none')rows.push([3,'Gy: '+fmtG(found.gy,ct)]);
      if(found.gz&&found.gz.ty!=='none')rows.push([4,'Gz: '+fmtG(found.gz,ct)]);
      if(found.adc){rows.push([5,'ADC: '+found.adc.n+'pts @'+(found.adc.dw*1e6).toFixed(1)+'\u00b5s  fo='+(found.adc.fo||0).toFixed(0)+' Hz  \u03c6\u2080='+((found.adc.po||0)%6.283).toFixed(2)+' rad']);}
      if(found.trg)rows.push([6,'Trig: ch'+found.trg.map(function(x){return x.c}).join(',')+' \u0394'+found.trg.map(function(x){return fmtT(timeConv(x.dr))+' '+timeUnitStr()}).join(',')]);
      if(chVis[11]&&labelTable){var labelLine=SeqEyesLabels.tooltipLine(labelTable,found);if(labelLine)rows.push([11,labelLine]);}
    }else{
      lines=['Time: '+fmtT(timeConv(ct))+' '+timeUnitStr()];
    }
    appendDerivedTooltipRows(rows,ct);
    Array.prototype.push.apply(lines,SeqEyesChannelOrder.sortRows(rows,CH_ORDER));
    if(lines.length>1||found){
      renderTooltipLines(tt,lines);tt.style.display='block';
      placeTooltip(cx,cy);
      // Auto-dismiss on touch devices
      if(_touchTooltipTimer)clearTimeout(_touchTooltipTimer);
      if(isTouchDevice())_touchTooltipTimer=setTimeout(function(){tt.style.display='none';},3000);
      return;
    }
  }
  tt.style.display='none';
}

function findBlockAtTime(t,blocks){
  blocks=blocks||BL;
  var lo=0,hi=blocks.length;
  while(lo<hi){var mid=(lo+hi)>>1;if(blocks[mid].s+blocks[mid].d<t)lo=mid+1;else hi=mid;}
  for(var i=lo;i<Math.min(blocks.length,lo+2);i++){
    if(t>=blocks[i].s&&t<=blocks[i].s+blocks[i].d)return blocks[i];
  }
  return null;
}

/* ── Toolbar buttons ──────────────────────────────────────────────────── */
document.getElementById('openBtn').onclick=function(){
  if(vscApi){vscApi.postMessage({command:'openFile'});}
  else{var fi=document.getElementById('fileInput');if(fi)fi.click();}
};
document.getElementById('exportKspaceBtn').onclick=function(){
  if(vscApi){vscApi.postMessage({command:'exportKspace'});}
};
/* The label values are evaluated on first use: most views never open the row,
   and a long acquisition has one table row per ADC. */
function requestLabels(){
  if(labelBusy||!labelInfo.names.length)return;
  if(labelTable){chVis[11]=!chVis[11];buildLegend();draw();return;}
  labelBusy=true;buildLegend();
  if(vscApi)vscApi.postMessage({command:'requestLabels',sequenceGeneration:labelGeneration});
}
function requestM1(channel){
  if(m1Busy)return;
  if(m1Data){chVis[channel]=!chVis[channel];buildLegend();draw();return;}
  m1RequestedChannel=channel;
  m1Busy=true;buildLegend();
  if(vscApi){vscApi.postMessage({command:'calculateM1',referenceMode:m1ReferenceMode});}
}
document.getElementById('pnsBtn').onclick=function(){
  if(pnsBusy)return;
  pnsBusy=true;if(pnsBtn)pnsBtn.disabled=true;
  if(vscApi){vscApi.postMessage({command:'openPnsAsc'});}
};
document.getElementById('zi').onclick=function(){if(zoomAtCenter(1.5))scheduleViewerDraw(true);};
document.getElementById('zo').onclick=function(){if(zoomAtCenter(1/1.5))scheduleViewerDraw(true);};
document.getElementById('zf').onclick=function(){fit();drawMinimap();};
document.getElementById('zr').onclick=function(){fit();drawMinimap();};
var bbCheck=document.getElementById('bbc');
bbCheck.checked=showBB;   // state.js read the remembered value; match the box to it
bbCheck.onchange=function(){showBB=this.checked;SeqEyesPrefs.setBool(SeqEyesPrefs.KEYS.showBlocks,showBB);draw();};

/* ── Mobile hamburger menu ─────────────────────────────────────────── */
var menuBtn=document.getElementById('menuBtn');
if(menuBtn){
  menuBtn.onclick=function(e){var m=document.getElementById('tbMore'),open=m.classList.toggle('open');menuBtn.setAttribute('aria-expanded',open?'true':'false');e.stopPropagation();};
  document.addEventListener('click',function(e){
    var m=document.getElementById('tbMore');
    if(m.classList.contains('open')&&!m.contains(e.target)&&e.target!==menuBtn){m.classList.remove('open');menuBtn.setAttribute('aria-expanded','false');}
  });
  // Close menu when any option inside it is used
  document.getElementById('tbMore').addEventListener('click',function(e){
    if(e.target.tagName==='BUTTON'||e.target.tagName==='SELECT'||e.target.tagName==='INPUT'){
      this.classList.remove('open');menuBtn.setAttribute('aria-expanded','false');
    }
  });
}

/* ── Minimap interaction ──────────────────────────────────────────────── */
mmCanvas.addEventListener('mousedown',function(e){
  mmDrag=true;scrollMinimapToMouse(e);e.preventDefault();
});
window.addEventListener('mousemove',function(e){
  if(!mmDrag)return;
  scrollMinimapToMouse(e);
});
window.addEventListener('mouseup',function(){mmDrag=false;});

/* ── Touch: minimap ──────────────────────────────────────────────── */
var _mmTouchDrag=false,_mmTouchPinch0=0;
mmCanvas.addEventListener('touchstart',function(e){
  if(e.touches.length===1){_mmTouchDrag=true;scrollMinimapToTouch(e.touches[0]);}
  else if(e.touches.length===2){_mmTouchPinch0=getTouchDist(e.touches);}
  e.preventDefault();
},{passive:false});
mmCanvas.addEventListener('touchmove',function(e){
  if(e.touches.length===1&&_mmTouchDrag){scrollMinimapToTouch(e.touches[0]);}
  else if(e.touches.length===2){
    var d=getTouchDist(e.touches),zf=d/Math.max(_mmTouchPinch0,1);
    if(zoomAtCenter(zf)){_mmTouchPinch0=d;scheduleViewerDraw(true);}
  }
  e.preventDefault();
},{passive:false});
mmCanvas.addEventListener('touchend',function(){_mmTouchDrag=false;_mmTouchPinch0=0;});
mmCanvas.addEventListener('touchcancel',function(){_mmTouchDrag=false;_mmTouchPinch0=0;});

function scrollMinimapToTouch(touch){scrollMinimapToMouse(touch);}

mmCanvas.addEventListener('wheel',function(e){
  e.preventDefault();
  var zf=wheelZoomFactor(e,WHEEL_ZOOM_NOTCH,WHEEL_ZOOM_MAX_STEP);
  if(zoomAtCenter(zf))scheduleViewerDraw(true);
},{passive:false});

function scrollMinimapToMouse(e){
  ox=SeqEyesMinimap.offsetAt(mmCanvas,e.clientX,TD,visibleDuration());
  clampView();
  draw();drawKs();drawMinimap();
}

/* ── Helpers ──────────────────────────────────────────────────────────── */
function fit(){var w=mc.width/(window.devicePixelRatio||1);sc=(w-M.l-M.r)/(TD||1e-3);ox=0;clampView();draw();if(typeof drawKs==='function')drawKs();drawMinimap();}
function nice(r){var ms=[1,2,5,10,20,50,100,200,500,1000,2000,5000,10000,20000,50000];
  for(var i=0;i<ms.length;i++){var b=Math.pow(10,Math.floor(Math.log10(r)));if(ms[i]*b>=r)return ms[i]*b}return 1000*Math.pow(10,Math.floor(Math.log10(r)))}
function fmtT(v){if(v===0)return'0';if(v>=0.001)return v.toFixed(3);return v.toExponential(2)}
function fmtAmp(v){if(v>=1e6)return(v/1e6).toFixed(1)+'M';if(v>=1e3)return(v/1e3).toFixed(1)+'k';if(v>=1)return v.toFixed(1);return v.toFixed(2)}
function sampleGradAtTime(g,t){
  if(!g||g.ty==='none'||!g.t||!g.w||g.t.length<2||g.w.length<2||!isFinite(t))return 0;
  var n=Math.min(g.t.length,g.w.length);
  if(t<g.t[0]||t>g.t[n-1])return 0;
  var lo=0,hi=n-1;
  while(hi-lo>1){var m=(lo+hi)>>1;if(g.t[m]<=t)lo=m;else hi=m;}
  var dt=g.t[hi]-g.t[lo];
  if(dt<=0)return g.w[lo]||0;
  return g.w[lo]+(g.w[hi]-g.w[lo])*(t-g.t[lo])/dt;
}
function fmtG(g,t){var a=gradConv(sampleGradAtTime(g,t));return a.toFixed(1)+' '+gradUnitStr()+' ('+g.ty+')';}
new MutationObserver(function(){mmCache=null;draw();drawKs();drawMinimap();}).observe(document.body,{attributes:true,attributeFilter:['class']});
rs();

/* The analysis panel is wired last: it needs the toolbar, both sub-panes and
   the host adapter to exist. web/index.html installs its own adapter over
   this one — install() swaps the host without re-binding the DOM. */
SeqEyesPanel.install(window.SeqEyesPanelHost);
SeqEyesPrefsUi.install();
/* Measurement markers read this renderer's state through these accessors.
   web/index.html installs its own over them, as it does the panel host. */
SeqEyesMarkers.install({
  blocks:function(){return BL;},duration:function(){return TD;},margins:function(){return M;},
  t2x:t2x,x2t:x2t,visChannels:visChannels,cH:cH,cy:cy,channelRange:channelRange,
  timeConv:timeConv,timeUnitStr:timeUnitStr,gradConv:gradConv,gradUnitStr:gradUnitStr,
  requestOverlay:drawCursorOverlay,
  derivedLines:function(t){var lines=[];appendDerivedTooltipLines(lines,t);return lines;}
});
/* Row reordering from the gutter; web/index.html installs its own over it. */
SeqEyesChannelOrder.install({
  names:CH,defaults:CH_DEFAULT_ORDER,margins:function(){return M;},visChannels:visChannels,cH:cH,
  getOrder:function(){return CH_ORDER;},
  setOrder:function(order){CH_ORDER=order;buildLegend();draw();}
});
/* Deferred by one macrotask so web/index.html, whose inline IIFE runs after
   this bundle, has installed its own adapter before the persisted mode is
   restored against it. */
setTimeout(function(){SeqEyesPanel.restoreMode();},0);

