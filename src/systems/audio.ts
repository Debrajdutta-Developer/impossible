let ctx:AudioContext|null=null;let enabled=false;
const get=()=>ctx||(ctx=new AudioContext());
export const audioState=()=>enabled;export const setAudio=(v:boolean)=>{enabled=v;if(v)get().resume();};
export const tone=(kind:'click'|'hover'|'door'|'rumble'|'shimmer'='click')=>{if(!enabled)return;const c=get();const o=c.createOscillator();const g=c.createGain();const now=c.currentTime;const map={click:[220,.035,.05],hover:[660,.02,.015],door:[82,.35,.08],rumble:[44,.7,.12],shimmer:[1200,.25,.025]} as const;const [f,d,a]=map[kind];o.frequency.setValueAtTime(f,now);o.frequency.exponentialRampToValueAtTime(f*1.8,now+d);g.gain.setValueAtTime(a,now);g.gain.exponentialRampToValueAtTime(.0001,now+d);o.connect(g).connect(c.destination);o.start(now);o.stop(now+d);};
