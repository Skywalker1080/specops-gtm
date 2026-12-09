'use server';
import {notFound,redirect} from 'next/navigation';
import {db} from '../../lib/database';
import {currentManager} from '../../lib/session';
import {stages} from '../../lib/stages';
async function update(form){
  const manager=await currentManager();
  if(!manager)redirect('/login');
  const city=form.get('city'),id=form.get('id'),stage=form.get('stage');
  const expected=Number(form.get('revision'));
  if(!stages.includes(stage)||!form.has('revision')||!Number.isSafeInteger(expected)||expected<0||expected>2147483646||![city,id,stage].every(v=>typeof v==='string'&&v.length>0&&v.length<256))notFound();
  const [r]=await db()`select field_hubs.update_stage(${manager.tokenDigest},${city},${id},${expected},${stage}) as result`;
  if(r.result==='denied')notFound();
  return r.result;
}
export async function updateStageInline(form){
  return update(form);
}
export async function saveStage(form){
  const result=await update(form);
  const city=form.get('city'),id=form.get('id');
  redirect('/progress?'+new URLSearchParams({city,id,result}));
}
