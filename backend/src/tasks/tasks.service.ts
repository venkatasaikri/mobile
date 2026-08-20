import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Task, TaskDocument } from './schemas/task.schema';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { GetTasksFilterDto } from './dto/get-tasks-filter.dto';
import { EmailService } from '../email/email.service';

@Injectable()
export class TasksService {
  constructor(
    @InjectModel(Task.name) private taskModel: Model<TaskDocument>,
    private emailService: EmailService,
  ) {}

  async create(createTaskDto: CreateTaskDto, user: any, fileUrl?: string): Promise<Task> {
    const newTask = new this.taskModel({
      ...createTaskDto,
      fileUrl,
      user: user.userId, // JWT payload has userId
    });
    
    const savedTask = await newTask.save();
    await this.emailService.sendTaskCreatedEmail(user.email, savedTask.title);
    
    return savedTask;
  }

  async findAll(filterDto: GetTasksFilterDto, user: any) {
    const { status, priority, page = '1', limit = '10' } = filterDto;
    
    const query: any = { user: user.userId };
    if (status) query.status = status;
    if (priority) query.priority = priority;

    const pageNumber = parseInt(page, 10);
    const limitNumber = parseInt(limit, 10);
    const skip = (pageNumber - 1) * limitNumber;

    const [data, total] = await Promise.all([
      this.taskModel.find(query).sort({ createdAt: -1 }).skip(skip).limit(limitNumber).exec(),
      this.taskModel.countDocuments(query).exec(),
    ]);

    return {
      data,
      meta: {
        total,
        page: pageNumber,
        limit: limitNumber,
        totalPages: Math.ceil(total / limitNumber),
      },
    };
  }

  async findOne(id: string, user: any): Promise<TaskDocument> {
    const task = await this.taskModel.findOne({ _id: id, user: user.userId }).exec();
    if (!task) {
      throw new NotFoundException(`Task with ID "${id}" not found`);
    }
    return task;
  }

  async update(id: string, updateTaskDto: UpdateTaskDto, user: any): Promise<Task> {
    const task = await this.findOne(id, user);
    
    const wasNotDone = task.status !== 'DONE';
    Object.assign(task, updateTaskDto);
    
    const updatedTask = await task.save();

    if (wasNotDone && updatedTask.status === 'DONE') {
      await this.emailService.sendTaskCompletedEmail(user.email, updatedTask.title);
    }

    return updatedTask;
  }

  async remove(id: string, user: any): Promise<void> {
    const result = await this.taskModel.deleteOne({ _id: id, user: user.userId }).exec();
    if (result.deletedCount === 0) {
      throw new NotFoundException(`Task with ID "${id}" not found`);
    }
  }
}
