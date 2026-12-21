export { default as home } from '../content/start.json';
const modules = import.meta.glob('../content/{termine,projekte}/*.md', {eager:true});
function items(folder) {
  return Object.entries(modules)
    .filter(([name,m])=>name.includes('/'+folder+'/') && m.frontmatter.published === true)
    .map(([name,m])=>{
      const id=name.split('/').pop().slice(0,-3);
      if(!/^[a-zA-Z0-9_-]+$/.test(id)) throw Error('Bitte einfachen Dateinamen wählen: '+name);
      return {...m.frontmatter, id, path:'/'+folder+'/'+id+'/', Content:m.Content};
    });
}
export const projects=items('projekte');
export const events=items('termine').map(e=>{
  const start=new Date(e.start), end=new Date(e.end);
  if (!(end>start) || !e.title || !e.venue || !e.address) throw Error('Termin unvollständig oder Ende vor Beginn: '+e.id);
  if (e.link && !/^https:\/\//.test(e.link)) throw Error('HTTPS-Link erwartet: '+e.id);
  return {...e,start,end};
}).sort((a,b)=>a.start-b.start);
export function format(date,opts){
  return new Intl.DateTimeFormat('de-DE',{timeZone:'Europe/Berlin',...opts}).format(date);
}
export const day=d=>format(d,{weekday:'short',day:'2-digit',month:'2-digit',year:'numeric'});
export const clock=d=>format(d,{hour:'2-digit',minute:'2-digit'});
export const hours=e=>clock(e.start)+'–'+(day(e.start)===day(e.end)?'':day(e.end)+' ')+clock(e.end)+' Uhr';
export const pages=Object.entries(import.meta.glob('../content/*.md',{eager:true}))
  .filter(([,m])=>m.rawContent().trim())
  .map(([path,m])=>{
    const id=path.split('/').pop().slice(0,-3);
    return {id,title:id[0].toUpperCase()+id.slice(1),Content:m.Content};
  });
