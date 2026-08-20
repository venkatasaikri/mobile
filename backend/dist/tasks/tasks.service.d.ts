import { Model } from 'mongoose';
import { Task, TaskDocument } from './schemas/task.schema';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { GetTasksFilterDto } from './dto/get-tasks-filter.dto';
import { EmailService } from '../email/email.service';
export declare class TasksService {
    private taskModel;
    private emailService;
    constructor(taskModel: Model<TaskDocument>, emailService: EmailService);
    create(createTaskDto: CreateTaskDto, user: any, fileUrl?: string): Promise<Task>;
    findAll(filterDto: GetTasksFilterDto, user: any): Promise<{
        data: (import("mongoose").Document<unknown, {}, TaskDocument, {}, import("mongoose").DefaultSchemaOptions> & Task & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    findOne(id: string, user: any): Promise<TaskDocument>;
    update(id: string, updateTaskDto: UpdateTaskDto, user: any): Promise<Task>;
    remove(id: string, user: any): Promise<void>;
}
