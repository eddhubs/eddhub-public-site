export type AreaRate={name:string; pence:number};
export type PaySettings={rate:number;minimum:number;areas:AreaRate[]};
export const noRates:PaySettings={rate:0,minimum:0,areas:[]};
export const pounds=(n:number)=>"£"+(n/100).toFixed(2);
export const pence=(s:string)=>/^\d{1,3}(?:\.\d{1,2})?$/.test(s.trim())?Math.round(Number(s)*100):s.trim()===""?0:-1;
export const amount=(n:number)=>n>0?(n/100).toFixed(2):"";
export const compactPostcode=(s:string)=>s.toUpperCase().replace(/\s/g,"");
export const validPostcode=(s:string)=>/^(?!BT)[A-Z]{1,2}\d[A-Z\d]?\d[A-Z]{2}$/.test(compactPostcode(s));
export const normalise=(s:string)=>s.toLowerCase().replace(/[‘’]/g,"'").replace(/\s+/g," ").trim();
export function matchArea(street:string,areas:AreaRate[],localities:string[]=[]) {
  // A road named after a village (e.g. Scone Road) is not that village.
  // Only whole locality components or a locality after a street suffix count.
  const text=normalise(street.replace(/\b[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}\b/gi,",").replace(/[\n;]+/g,","));
  const parts=text.split(",").map(p=>normalise(p).replace(/\s+(?:perthshire|scotland|united kingdom)$/,"").replace(/[.]+$/,""));
  const specific=areas.filter(a=>normalise(a.name)!=="perth");
  const matches=specific.filter(a=>parts.some(raw=>{
    // Scans may omit the comma between the village and the Perth post town.
    const part=raw.replace(/\s+perth(?:\s+ph[1-9]\d*)?$/i,"");
    const name=normalise(a.name);
    if(!name)return false;
    if(raw===name||part===name)return true;
    if(!part.endsWith(" "+name))return false;
    return /\b(?:st|street|road|rd|lane|ln|avenue|ave|av|drive|dr|court|ct|crescent|cres|place|pl|grove|gr|terrace|ter|square|sq|way|gardens|gdns|park|pk|wynd|close|cl|view|brae|row|hill|walk|green|gate|loan|loans|mews|rise|gait|bank|villas|circle|haugh|end)\.?$/.test(part.slice(0,-name.length).trim());
  }));
  if(matches.length)return matches.length===1?matches[0]:null;
  // A post town can cover many villages. Only use exact locality names from
  // the full postcode lookup. Never infer a rate from PH2 or a ward substring.
  const places=new Set(localities.map(normalise));
  const post=specific.filter(a=>places.has(normalise(a.name)));
  if(post.length)return post.length===1?post[0]:null;
  if(text==="perth"||places.has("perth"))
    return areas.find(a=>normalise(a.name)==="perth")??null;
  return null;
}
export function areaPrice(streets:string[],areas:AreaRate[],places:string[][]=[]){
  const items=streets.map((s,i)=>matchArea(s,areas,places[i]));
  if(!items.length||items.some(i=>!i))return null;
  return {pence:items.reduce((sum,item)=>sum+item!.pence,0),label:items.map(i=>i!.name+" "+pounds(i!.pence)).join(" + ")};
}
export function byDistance(metres:number,settings:PaySettings){
  if(!Number.isSafeInteger(metres)||metres<=0||settings.rate<=0)return null;
  return Math.max(settings.minimum,Math.ceil((metres*settings.rate*1000)/1609344));
}
