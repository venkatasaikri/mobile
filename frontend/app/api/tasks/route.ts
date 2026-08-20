import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Task } from '@/models/Task';
import { verifyToken } from '@/lib/auth';
import { sendEmail } from '@/lib/email';
import { uploadFileBuffer } from '@/lib/cloudinary';

function getUserFromReq(req: Request) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.split(' ')[1];
  return verifyToken(token);
}

export async function GET(req: Request) {
  await connectDB();
  const user: any = getUserFromReq(req);
  if (!user) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const status = searchParams.get('status');
  const priority = searchParams.get('priority');

  const filter: any = { user: user.sub };
  if (status) filter.status = status;
  if (priority) filter.priority = priority;

  const tasks = await Task.find(filter).sort({ createdAt: -1 });
  return NextResponse.json(tasks);
}

export async function POST(req: Request) {
  await connectDB();
  const user: any = getUserFromReq(req);
  if (!user) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  const formData = await req.formData();
  const title = formData.get('title') as string;
  const description = formData.get('description') as string;
  const status = formData.get('status') as string || 'TODO';
  const priority = formData.get('priority') as string || 'MEDIUM';
  const dueDate = formData.get('dueDate') as string;
  const location = formData.get('location') as string;
  const file = formData.get('file') as File;

  let fileUrl: string | undefined = undefined;
  if (file && file.size > 0) {
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    fileUrl = await uploadFileBuffer(buffer);
  }

  const newTask = await Task.create({
    title,
    description,
    status,
    priority,
    dueDate: dueDate ? new Date(dueDate) : undefined,
    location,
    fileUrl,
    user: user.sub,
  });

  await sendEmail(
    user.email,
    'New Task Created',
    `You have successfully created a new task: "${title}".`
  );

  return NextResponse.json(newTask, { status: 201 });
}
