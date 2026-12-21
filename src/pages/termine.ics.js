import {events} from '../lib/data';
const utc=d=>d.toISOString().replace(/[-:]/g,'').replace(/\.\d+Z$/,'Z');
const text=s=>s.replace(/\\/g,'\\\\').replace(/\r?\n/g,'\\n').replace(/[,;]/g,'\\$&');
function fold(s){
  const parts=[''];
  for(const c of s){
    if(Buffer.byteLength(parts.at(-1)+c)>75) parts.push(' ');
    parts[parts.length-1]+=c;
  }
  return parts.join('\r\n');
}
export function GET({site}){
  const data=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Schwingkreis Leipzig//Termine//DE','X-WR-CALNAME:Schwingkreis Leipzig'];
  for(const e of events) data.push('BEGIN:VEVENT','UID:'+e.id+'@schwingkreis.org','DTSTAMP:'+utc(new Date()),
    'DTSTART:'+utc(e.start),'DTEND:'+utc(e.end),'SUMMARY:'+text('Schwingkreis – '+e.title),
    'LOCATION:'+text(e.venue+', '+e.address),'URL:'+new URL(e.path,site).href,'END:VEVENT');
  return new Response([...data,'END:VCALENDAR',''].map(fold).join('\r\n'),{headers:{'Content-Type':'text/calendar; charset=utf-8'}});
}
