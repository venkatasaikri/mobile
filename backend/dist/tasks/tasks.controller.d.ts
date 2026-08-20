import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { GetTasksFilterDto } from './dto/get-tasks-filter.dto';
import { UploadService } from '../upload/upload.service';
export declare class TasksController {
    private readonly tasksService;
    private readonly uploadService;
    constructor(tasksService: TasksService, uploadService: UploadService);
    create(createTaskDto: CreateTaskDto, req: any, file?: Express.Multer.File): Promise<import("./schemas/task.schema").Task>;
    findAll(filterDto: GetTasksFilterDto, req: any): Promise<{
        data: (import("mongoose").Document<unknown, {}, import("./schemas/task.schema").TaskDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/task.schema").Task & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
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
    findOne(id: string, req: any): Promise<import("./schemas/task.schema").TaskDocument>;
    update(id: string, updateTaskDto: UpdateTaskDto, req: any): Promise<import("./schemas/task.schema").Task>;
    remove(id: string, req: any): Promise<void>;
}
