
"use client";
import sermons from "../data/sermons.json";
import pastors from "../data/pastors.json";
type Sermon = typeof sermons[number];
type Pastor = typeof pastors[number];

export default function SermonList({onOpen}:{onOpen:(s:Sermon)=>void}){
  const items = (sermons as Sermon[]).sort((a,b)=>b.year-a.year);
  const pmap = Object.fromEntries((pastors as Pastor[]).map(p=>[p.id, p.name]));
  return (
    <div className="grid gap-2">
      {items.map(s=>(
        <button key={s.id} onClick={()=>onOpen(s)} className="text-left border rounded bg-white p-3 hover:bg-gray-50">
          <div className="text-sm text-gray-500">{s.year} · {pmap[s.pastorId]} · {s.ref}</div>
          <div className="font-semibold">{s.title}</div>
          <div className="text-sm text-gray-600">{s.summary}</div>
        </button>
      ))}
    </div>
  );
}
