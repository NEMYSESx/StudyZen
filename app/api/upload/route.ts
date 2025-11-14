import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { extractTextFromPDF } from '@/lib/pdf';
import { generateQuizFromText } from '@/lib/quiz';

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get('file');

  if (!file || typeof file === 'string') {
    return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
  }

  // @ts-ignore
  const buffer = Buffer.from(await file.arrayBuffer());
  const uploadDir = path.join(process.cwd(), 'public', 'uploads');
  if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
  const filePath = path.join(uploadDir, file.name);
  fs.writeFileSync(filePath, new Uint8Array(buffer));

  let extractedText = null;
  if (file.name.toLowerCase().endsWith('.pdf')) {
    try {
      extractedText = await extractTextFromPDF(buffer);
    } catch (e) {
      extractedText = null;
    }
  }

  let quiz = null;
  if (extractedText) {
    quiz = await generateQuizFromText(extractedText);
  }
  return NextResponse.json({ success: true, filePath: `/uploads/${file.name}`, extractedText, quiz });
}
