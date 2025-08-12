
  "use client";
  import { useEffect, useState } from "react";
  import { Bookmark, Save } from "lucide-react";

  export default function NotePanel({open, onClose}:{open:any, onClose:()=>void}){
    const [text, setText] = useState("");
    useEffect(()=>{
      if(open){
        setText(localStorage.getItem(`note-${open.id}`) || `# ${open.title}

> ${open.ref}

요약: ${open.summary}

---
메모를 작성하세요...`);
      }
    },[open?.id]);

    if(!open) return null;
    return (
      <aside className="fixed right-4 bottom-4 top-24 w-[420px] max-w-[90vw] border rounded-xl bg-white shadow-lg flex flex-col">
        <header className="flex items-center justify-between p-3 border-b">
          <div className="font-semibold truncate">{open.title}</div>
          <button onClick={onClose} className="text-sm text-gray-600">닫기</button>
        </header>
        <textarea
          className="flex-1 p-3 outline-none resize-none leading-6"
          value={text}
          onChange={(e)=>setText(e.target.value)}
        />
        <footer className="flex items-center justify-between p-3 border-t text-sm">
          <button className="flex items-center gap-2" onClick={()=>{
            const list = JSON.parse(localStorage.getItem("scraps")||"[]");
            if(!list.includes(open.id)){
              list.push(open.id);
              localStorage.setItem("scraps", JSON.stringify(list));
            }
          }}><Bookmark size={16}/> 스크랩</button>
          <button className="flex items-center gap-2" onClick={()=>{
            if(open){
              localStorage.setItem(`note-${open.id}`, text);
            }
          }}><Save size={16}/> 저장</button>
        </footer>
      </aside>
    );
  }
