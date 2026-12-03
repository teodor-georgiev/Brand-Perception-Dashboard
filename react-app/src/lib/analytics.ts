export type Value=number|null;
export const valid=(v:unknown):v is number=>typeof v==='number'&&Number.isFinite(v);
export const fmt=(v:Value|undefined,d=2)=>valid(v)?v.toLocaleString('en-US',{maximumFractionDigits:d}):'—';
export function pearson(x:Value[],y:Value[]){const pairs:[number,number][]=[];x.forEach((v,i)=>{const w=y[i];if(valid(v)&&valid(w))pairs.push([v,w])});const n=pairs.length;if(n<2)return {r:null,n,pairs};const mx=pairs.reduce((s,p)=>s+p[0],0)/n,my=pairs.reduce((s,p)=>s+p[1],0)/n;let xx=0,yy=0,xy=0;for(const [a,b] of pairs){xx+=(a-mx)**2;yy+=(b-my)**2;xy+=(a-mx)*(b-my)}return {r:xx&&yy?Math.max(-1,Math.min(1,xy/Math.sqrt(xx*yy))):null,n,pairs}}
export function returns(x:Value[]){return x.map((v,i)=>{const p=x[i-1];return valid(v)&&valid(p)&&p!==0?(v/p-1)*100:null})}
export function change(x:Value[]){const xs=x.filter(valid);return xs.length>1&&xs[0]!==0?(xs.at(-1)!/xs[0]-1)*100:null}
export function csvText(rows:unknown[][]){return rows.map(r=>r.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(',')).join('\n')}
export function download(name:string,rows:unknown[][]){const url=URL.createObjectURL(new Blob([csvText(rows)],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)}
