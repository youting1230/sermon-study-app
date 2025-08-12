
import { NextResponse } from "next/server";
export async function POST(req: Request){
  const { question } = await req.json();
  const answer = `질문: ${question}\n\n예시 답변: 본 서비스의 AI는 성경 본문과 주석을 바탕으로 신학적 균형을 고려해 답변합니다.`;
  return NextResponse.json({ answer });
}
