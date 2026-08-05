export type VisitorMemory={completedScenes:string[];choices:Record<string,string>;lastClue?:string;generatedEnvironment?:string;returned:boolean};
const KEY='impossible.website.memory.v1';
export const loadMemory=():VisitorMemory=>{try{const saved=localStorage.getItem(KEY);if(saved)return{...JSON.parse(saved),returned:true};}catch{}return{completedScenes:[],choices:{},returned:false};};
export const saveMemory=(patch:Partial<VisitorMemory>)=>{const current=loadMemory();const next={...current,...patch,returned:true};localStorage.setItem(KEY,JSON.stringify(next));return next;};
export const completeScene=(scene:string)=>{const m=loadMemory();saveMemory({completedScenes:[...new Set([...m.completedScenes,scene])]});};
