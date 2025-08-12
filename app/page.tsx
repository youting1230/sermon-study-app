
"use client";
import { useState } from "react";
import Tabs from "../components/Tabs";
import BibleViewer from "../components/BibleViewer";
import SermonList from "../components/SermonList";
import NotePanel from "../components/NotePanel";

type TabKey = "bible"|"sermons"|"commentary"|"qa"|"notes";

export default function Page(){
  const [tab, setTab] = useState<TabKey>("bible");
  const [openSermon, setOpenSermon] = useState<any>(null);
  const [qa, setQa] = useState({q:"", a:""});

  return (
    <div className="grid gap-4">
      <Tabs active={tab} onChange={setTab}/>
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-4">
        <section>
          {tab==="bible" && <BibleViewer onOpenSermon={setOpenSermon}/>}
          {tab==="sermons" && <SermonList onOpen={setOpenSermon}/>}
          {tab==="commentary" && (
            <div className="border rounded bg-white p-4">
              <h3 className="font-semibold mb-2">말씀해설 (데모)</h3>
              <p className="text-sm text-gray-600">주석 라이선스 연동 전까지는 요약 데모를 제공합니다.</p>
              <ul className="list-disc pl-6 mt-2 text-sm">
                <li>본문 배경: 요한복음 후반부, 고별담화</li>
                <li>핵심 주제: 예수의 신적 자기계시, 성령의 약속</li>
              </ul>
            </div>
          )}
          {tab==="qa" && (
            <div className="border rounded bg-white p-4">
              <h3 className="font-semibold mb-2">신앙 Q&A (데모)</h3>
              <div className="flex gap-2">
                <input className="border rounded px-3 py-2 flex-1" placeholder="질문을 입력하세요"
                  value={qa.q} onChange={(e)=>setQa({...qa, q:e.target.value})}/>
                <button className="border rounded px-4" onClick={async()=>{
                  const res = await fetch("/api/qa", {method:"POST", body: JSON.stringify({question: qa.q})});
                  const data = await res.json();
                  setQa({q: qa.q, a: data.answer});
                }}>질문</button>
              </div>
              {qa.a && <pre className="mt-3 bg-gray-50 p-3 rounded border text-sm whitespace-pre-wrap">{qa.a}</pre>}
            </div>
          )}
          {tab==="notes" && (
            <div className="border rounded bg-white p-4">
              <h3 className="font-semibold mb-2">말씀노트</h3>
              <p className="text-sm text-gray-600">스크랩한 설교와 저장된 노트가 여기에 표시됩니다.</p>
              <NotesList onOpen={(id)=>{
                // naive loader
                const title = "스크랩된 설교";
                setOpenSermon({id, title, ref:"", summary:""});
              }}/>
            </div>
          )}
        </section>

        <aside className="hidden lg:block">
          {openSermon ? (
            <div className="border rounded bg-white p-4 sticky top-24">
              <div className="text-sm text-gray-500">한 페이지 요약</div>
              <h3 className="text-lg font-semibold">{openSermon.title}</h3>
              <p className="text-sm mt-2">{openSermon.summary}</p>
              <button className="mt-3 border rounded px-3 py-2" onClick={()=>{}}>PDF 내보내기 (추가예정)</button>
            </div>
          ) : (
            <div className="border rounded bg-white p-4 sticky top-24 text-sm text-gray-600">설교를 선택하면 여기 요약이 표시됩니다.</div>
          )}
        </aside>
      </div>

      <NotePanel open={openSermon} onClose={()=>setOpenSermon(null)}/>
    </div>
  );
}

function NotesList({onOpen}:{onOpen:(id:string)=>void}){
  if(typeof window === "undefined") return null;
  const scraps = JSON.parse(localStorage.getItem("scraps")||"[]");
  if(scraps.length===0) return <div className="text-sm text-gray-500">스크랩이 없습니다.</div>;
  return (
    <ul className="grid gap-2">
      {scraps.map((id:string)=>(
        <li key={id} className="flex items-center justify-between border rounded p-2">
          <span className="text-sm">{id}</span>
          <button className="text-sm border rounded px-2" onClick={()=>onOpen(id)}>열기</button>
        </li>
      ))}
    </ul>
  );
}
