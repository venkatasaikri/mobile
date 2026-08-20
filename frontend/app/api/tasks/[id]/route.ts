import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { Task } from '@/models/Task';
import { verifyToken } from '@/lib/auth';
import { sendEmail } from '@/lib/email';

function getUserFromReq(req: Request) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.split(' ')[1];
  return verifyToken(token);
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const user: any = getUserFromReq(req);
  if (!user) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  const body = await req.json();

  const task = await Task.findOneAndUpdate(
    { _id: id, user: user.sub },
    body,
    { new: true }
  );

  if (!task) return NextResponse.json({ message: 'Task not found' }, { status: 404 });

  if (body.status === 'DONE') {
    await sendEmail(
      user.email,
      'Task Completed',
      `Congratulations! You have completed the task: "${task.title}".`
    );
  }

  return NextResponse.json(task);
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  await connectDB();
  const user: any = getUserFromReq(req);
  if (!user) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

  const { id } = await params;
  const task = await Task.findOneAndDelete({ _id: id, user: user.sub });

  if (!task) return NextResponse.json({ message: 'Task not found' }, { status: 404 });

  return NextResponse.json({ message: 'Task deleted successfully' });
}
