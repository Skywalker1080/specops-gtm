import {redirect} from 'next/navigation';
export default async function Directory({searchParams}){
  const {city,id,tab}=await searchParams;
  const p=new URLSearchParams();
  if(city)p.set('city',city);
  if(id && (!tab || tab==='Businesses'))p.set('site',id);
  redirect('/?'+p);
}
