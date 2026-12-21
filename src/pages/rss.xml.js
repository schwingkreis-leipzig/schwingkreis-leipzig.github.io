import {events,day,hours} from '../lib/data';
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
export function GET({site}){
 const items=events.map(e=>{
   const url=new URL(e.path,site).href;
   return '<item><title>'+escape(day(e.start)+' · '+e.title)+'</title><link>'+url+'</link><guid isPermaLink="false">'+e.id+'@schwingkreis.org</guid><description>'+escape(hours(e)+' · '+e.venue+', '+e.address)+'</description></item>';
 });
 return new Response('<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Schwingkreis Leipzig</title><link>'+site.href+'</link><description>Termine des Synthesizer-Treffens</description>'+items.join('')+'</channel></rss>',{headers:{'Content-Type':'application/rss+xml'}});
}
