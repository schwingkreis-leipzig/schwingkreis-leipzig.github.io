import {events} from '../lib/data';
export function GET({site}){
  return Response.json(events.map(({Content,path,...e})=>({...e,url:new URL(path,site).href})));
}
