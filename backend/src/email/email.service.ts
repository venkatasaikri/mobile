import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class EmailService {
  private transporter: nodemailer.Transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST || 'smtp.ethereal.email',
      port: parseInt(process.env.EMAIL_PORT || '587', 10),
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });
  }

  async sendTaskCreatedEmail(to: string, taskTitle: string) {
    if (!process.env.EMAIL_USER) {
      console.log(`[Email Mock] Task created: ${taskTitle} to ${to}`);
      return;
    }
    const info = await this.transporter.sendMail({
      from: '"Task Manager" <noreply@taskmanager.com>',
      to,
      subject: 'New Task Created',
      text: `You have successfully created the task: ${taskTitle}`,
    });
    console.log('Message sent: %s', info.messageId);
  }

  async sendTaskCompletedEmail(to: string, taskTitle: string) {
    if (!process.env.EMAIL_USER) {
      console.log(`[Email Mock] Task completed: ${taskTitle} to ${to}`);
      return;
    }
    const info = await this.transporter.sendMail({
      from: '"Task Manager" <noreply@taskmanager.com>',
      to,
      subject: 'Task Completed!',
      text: `Congratulations on completing the task: ${taskTitle}`,
    });
    console.log('Message sent: %s', info.messageId);
  }
}
