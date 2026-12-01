import*as f from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,B=Date.UTC(1899,11,30);
const E=c=>({e:c}),isE=v=>v&&typeof v==='object'&&'e'in v;
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function parse(s){const t=[],N=[];let m,i=0;TK.lastIndex=0;while(TK.lastIndex<s.length&&(m=TK.exec(s)))t.push(m);
const op=v=>t[i]?.[5]===v;
const bin=(n,o)=>()=>{let a=n();while(o.includes(t[i]?.[5]))a=[7,t[i++][5],a,n()];return a};
const prim=()=>{const x=t[i++];
if(x[1]||x[2])return[0,x[1]?+x[1]:x[2].slice(1,-1).replaceAll('""','"')];
if(x[3]){const[a,b]=x[3].replaceAll('$','').split(':');const p=at(a);if(!b){const n=[1,p[0],p[1]];N.push(n);return n}const q=at(b);const n=[2,Math.min(p[0],q[0]),Math.min(p[1],q[1]),Math.max(p[0],q[0]),Math.max(p[1],q[1])];N.push(n);return n}
if(x[4]){const w=x[4].toUpperCase();if(op('(')){i++;const a=[];while(!op(')')){a.push(cmp());op(',')&&i++}i++;return[3,w,a]}return w==='TRUE'?[0,true]:w==='FALSE'?[0,false]:[4]}
const e=cmp();i++;return e};
const un=()=>(op('-')||op('+')?[5,t[i++][5],un()]:prim());
const pc=()=>{let a=un();while(op('%')){i++;a=[6,a]}return a};
const cmp=bin(bin(bin(bin(bin(pc,'^'),'*/'),'+-'),'&'),'=<> < ><= >=');
return[cmp(),N]}
function wb(t){const M=new Map(),o=[],Fs=[];
for(const l of t.split('\n')){if(!l)continue;const[f,s]=l.split('\t'),c=f.charCodeAt(0)-64,r=+f.slice(1),x={c,r};
if(s[0]==='='){[x.a,x.N]=parse(s.slice(1));o.push([f,c,r]);Fs.push(x)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
M.set(r*32+c,x)}
const V=E('#VALUE!'),D=E('#DIV/0!'),R2=E('#REF!'),N2=E('#N/A'),U=E('#NUM!'),M2=E('#NAME?'),CI=E('#CIRC!');
const fin=x=>isFinite(x)?x:U;
const tr=v=>isE(v)?v:Math.trunc(v);
const C=(a,l,h)=>a.length<l||a.length>h?V:0;
const G=(a,g)=>{const x=nums(a);return isE(x)?x:g(x)};
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v!=='string')return typeof v==='number'?v:v===null?0:isE(v)?v:+v;const m=NT.exec(v);return m===null?V:m[2]==='%'?+m[1]/100:+m[1]};
const T=v=>{if(typeof v==='string')return v;if(v===null)return'';if(isE(v))return v;return typeof v==='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15)};
const Bo=v=>{if(typeof v!=='string')return typeof v==='boolean'?v:isE(v)?v:v===null?false:v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:V};
const rk=v=>typeof v==='number'?0:typeof v==='string'?1:2;
const ord=(a,b)=>{if(a===null)a=typeof b==='number'?0:typeof b==='string'?'':false;if(b===null)b=typeof a==='number'?0:typeof a==='string'?'':false;const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;if(x===1){const u=a.toLowerCase(),w=b.toLowerCase();return u<w?-1:u>w?1:0}return a<b?-1:a>b?1:0};
const st=(a,b)=>a!==null&&b!==null&&!isE(a)&&!isE(b)&&rk(a)===rk(b);
const cv=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(circ.has(x))return CI;if(!('v'in x))x.v=ev(x.a)??0;return x.v};
const R=n=>n[0]===2?n.slice(1):n[0]===1?[n[1],n[2],n[1],n[2]]:null;
const cells=q=>{const a=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)a.push(cv(c,r));return a};
const nums=a=>{const r=[];for(const n of a){const q=R(n);if(q){for(const v of cells(q)){if(isE(v))return v;if(typeof v==='number')r.push(v)}}else{const v=N(ev(n));if(isE(v))return v;r.push(v)}}return r};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(!st(x,v))continue;const q=ord(x,v);if(t===0){if(q===0)return k}else if(t===1?q<=0:q>=0)f=k;else break}return f};
const sd=(a,l)=>{const z=C(a,1,2);if(z)return z;const t=T(ev(a[0]));if(isE(t))return t;const n=a.length===2?tr(N(ev(a[1]))):1;if(isE(n))return n;if(n<0)return V;return l?t.slice(0,n):n===0?'':t.slice(-n)};
const pt=(a,k)=>{const z=C(a,1,1);if(z)return z;let n=N(ev(a[0]));if(isE(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;const d=new Date(B+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const F={
SUM:a=>G(a,x=>fin(x.reduce((s,v)=>s+v,0))),
AVERAGE:a=>G(a,x=>x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):D),
MIN:a=>G(a,x=>x.length?x.reduce((m,v)=>v<m?v:m):0),
MAX:a=>G(a,x=>x.length?x.reduce((m,v)=>v>m?v:m):0),
COUNT:a=>{let n=0;for(const x of a){const q=R(x);if(q){for(const v of cells(q))if(typeof v==='number')n++}else{const v=ev(x);if(typeof v==='number')n++;else if(typeof v==='boolean')n++;else if(typeof v==='string'&&!isE(N(v)))n++}}return n},
IF:a=>{const z=C(a,2,3);if(z)return z;const c=Bo(ev(a[0]));if(isE(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{const z=C(a,3,4);if(z)return z;const v=ev(a[0]);if(isE(v))return v;if(v===null)return N2;const q=R(a[1]);if(!q)return V;const c=tr(N(ev(a[2])));if(isE(c))return c;const p=a.length===4?Bo(ev(a[3])):true;if(isE(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return R2;const k=lk(v,cells([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?N2:cv(q[0]+c-1,q[1]+k)},
INDEX:a=>{const z=C(a,2,3);if(z)return z;const q=R(a[0]);if(!q)return V;let r=tr(N(ev(a[1])));if(isE(r))return r;let c=1;if(a.length===3){c=tr(N(ev(a[2])));if(isE(c))return c}else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R2;return cv(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{const z=C(a,2,3);if(z)return z;const v=ev(a[0]);if(isE(v))return v;if(v===null)return N2;const q=R(a[1]);if(!q)return V;let t=a.length===3?tr(N(ev(a[2]))):1;if(isE(t))return t;t=Math.sign(t);if(q[1]!==q[3]&&q[0]!==q[2])return N2;const k=lk(v,cells(q),t);return k<0?N2:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=R(x);for(const v of q?cells(q):[ev(x)]){const t=T(v);if(isE(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{const z=C(a,1,1);if(z)return z;const t=T(ev(a[0]));return isE(t)?t:t.length},
DATE:a=>{const z=C(a,3,3);if(z)return z;const p=a.map(x=>tr(N(ev(x))));for(const v of p)if(isE(v))return v;if(p[0]<1900||p[0]>9999)return U;const s=(Date.UTC(p[0],p[1]-1,p[2])-B)/864e5;return s>=61&&s<=2958465?s:U},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
for(const f of Fs){const u=new Set();
for(const n of f.N)if(n[0]===1){const g=M.get(n[2]*32+n[1]);if(g&&g.a)u.add(g)}else for(const g of Fs)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])u.add(g);
f.d=u}
const circ=new Set();
for(const f of Fs){const v=new Set([f]),s=[f];let h=false;
while(s.length&&!h){const x=s.pop();for(const y of x.d){if(y===f){h=true;break}if(!v.has(y)){v.add(y);s.push(y)}}}
if(h)circ.add(f)}
const bn=(o,a,b)=>{if(o==='&'){const s=T(a);if(isE(s))return s;const t=T(b);return isE(t)?t:s+t}
if('=<>'.includes(o[0])){if(isE(a))return a;if(isE(b))return b;const c=ord(a,b);return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0}
const x=N(a);if(isE(x))return x;const y=N(b);if(isE(y))return y;
if(o==='/')return y===0?D:fin(x/y);
if(o==='^'){if(x===0&&y===0)return U;if(x===0&&y<0)return D;const p=x**y;return p!==p?U:fin(p)}
return fin(o==='+'?x+y:o==='-'?x-y:x*y)};
const ev=n=>{const k=n[0];
if(k===0)return n[1];
if(k===1)return cv(n[1],n[2]);
if(k===2)return V;
if(k===4)return M2;
if(k===5){const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return isE(x)?x:-x||0}
if(k===6){const x=N(ev(n[1]));return isE(x)?x:x/100}
if(k===3){const f=F[n[1]];return f?f(n[2]):M2}
return bn(n[1],ev(n[2]),ev(n[3]))};
const fmt=v=>isE(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):String(v);
return o.map(([f,c,r])=>f+'\t'+fmt(cv(c,r))+'\n').join('')}
for(const id of f.readdirSync(I).sort()){const d=O+'/'+id;f.mkdirSync(d,{recursive:true});f.writeFileSync(d+'/values.txt',wb(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
