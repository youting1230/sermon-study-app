
"use client";
import { useEffect, useMemo, useState } from "react";
import john14 from "../data/john14.json";
import sermons from "../data/sermons.json";
import pastors from "../data/pastors.json";

type Sermon = typeof sermons[number];
type Pastor = typeof pastors[number];

export default function BibleViewer({onOpenSermon}:{onOpenSermon:(s:Sermon)=>void}){
  const [selectedPastors, setSelectedPastors] = useState<string[]>(["oh","lee"]);
  const pastorMap = useMemo(()=>Object.fromEntries((pastors as Pastor[]).map(p=>[p.id, p.name])),[]);
  const related = (sermons as Sermon[]).filter(s=>selectedPastors.includes(s.pastorId));

  return (
    <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-4">
      <aside className="border rounded bg-white p-3">
        <h3 className="font-semibold mb-2">설교자 선택</h3>
        <div className="flex flex-col gap-1 max-h-64 overflow-auto pr-1">
          {(pastors as Pastor[]).map(p=>(
            <label key={p.id} className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={selectedPastors.includes(p.id)} onChange={(e)=>{
                setSelectedPastors(v=> e.target.checked ? [...v,p.id] : v.filter(x=>x!==p.id));
              }}/>
              <span>{p.name}</span>
            </label>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-2">성경 본문 중 밑줄을 클릭하면 관련 설교가 열립니다.</p>
        <div className="mt-3 text-xs text-gray-600">연결 설교 수: {related.length}</div>
      </aside>
      <section className="border rounded bg-white p-4 leading-8">
        <h2 className="text-lg font-semibold mb-2">요한복음 14장</h2>
        {(john14.verses as any[]).map(v=>{
          const linked = related.filter(s=>s.ref.includes(`14:${v.v}`) || s.ref.includes("14"));
          return (
            <p key={v.v} className="mb-2">
              <span className="text-gray-500 mr-2">{v.v}</span>
              <span>{v.t}{" "}
                {linked.length>0 && (
                  <button className="underline decoration-dotted text-sm"
                          onClick={()=>onOpenSermon(linked[0])}>
                    관련 설교 보기 ({linked.length})
                  </button>
                )}
              </span>
            </p>
          );
        })}
      </section>
    </div>
  );
}
