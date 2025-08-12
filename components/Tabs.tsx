
"use client";
import { useState } from "react";

type TabKey = "bible"|"sermons"|"commentary"|"qa"|"notes";
const labels: Record<TabKey,string> = {
  bible:"말씀읽기", sermons:"설교모음", commentary:"말씀해설", qa:"신앙Q&A", notes:"말씀노트"
};

export default function Tabs({active, onChange}:{active:TabKey, onChange:(k:TabKey)=>void}){
  const keys: TabKey[] = ["bible","sermons","commentary","qa","notes"];
  return (
    <div className="flex gap-2 border-b bg-white sticky top-[53px] z-10">
      {keys.map(k=> (
        <button key={k}
          className={`px-4 py-2 text-sm ${active===k ? "border-b-2 border-gray-900 font-semibold" : "text-gray-600"}`}
          onClick={()=>onChange(k)}>{labels[k]}</button>
      ))}
    </div>
  );
}
