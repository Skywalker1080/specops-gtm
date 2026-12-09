'use client';
import {useState,useTransition} from 'react';
import {useRouter} from 'next/navigation';
import {stages} from '../../lib/stages';
import {updateStageInline} from './save';

function StagePicker({lead,announce}) {
  const router=useRouter();
  const [draft,setDraft]=useState(lead.stage);
  const [pending,startTransition]=useTransition();
  function select(stage) {
    setDraft(stage);
    announce('Saving '+lead.name+'…');
    startTransition(async()=>{
      const form=new FormData();
      for(const key of ['city','id','revision'])form.set(key,lead[key]);
      form.set('stage',stage);
      try {
        const result=await updateStageInline(form);
        if(result==='saved')announce(lead.name+' updated to '+stage+'.');
        else {
          setDraft(lead.stage);
          announce('Another update arrived for '+lead.name+'. Review its latest stage.');
        }
      } catch {
        setDraft(lead.stage);
        announce('Could not confirm the update for '+lead.name+'. Check its current stage and try again.');
      }
      router.refresh();
    });
  }
  return <select aria-label={'Stage for '+lead.name} disabled={pending} value={draft} onChange={e=>select(e.target.value)}>
    {stages.map(stage=><option key={stage}>{stage}</option>)}
  </select>;
}

export default function LeadRows({rows}) {
  const [message,announce]=useState('');
  return <><p className="save-status" role="status">{message}</p><ul className="lead-rows">{rows.map(row=>
    <li key={JSON.stringify([row.city,row.id])}>
      <span><strong>{row.name}</strong><small>{row.description}</small></span>
      <StagePicker key={row.revision} lead={row} announce={announce}/>
      <a href={'/progress?'+new URLSearchParams({city:row.city,id:row.id})} aria-label={'Change history for '+row.name}>History ↗</a>
    </li>
  )}</ul></>;
}
