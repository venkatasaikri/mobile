"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TasksService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const task_schema_1 = require("./schemas/task.schema");
const email_service_1 = require("../email/email.service");
let TasksService = class TasksService {
    taskModel;
    emailService;
    constructor(taskModel, emailService) {
        this.taskModel = taskModel;
        this.emailService = emailService;
    }
    async create(createTaskDto, user, fileUrl) {
        const newTask = new this.taskModel({
            ...createTaskDto,
            fileUrl,
            user: user.userId,
        });
        const savedTask = await newTask.save();
        await this.emailService.sendTaskCreatedEmail(user.email, savedTask.title);
        return savedTask;
    }
    async findAll(filterDto, user) {
        const { status, priority, page = '1', limit = '10' } = filterDto;
        const query = { user: user.userId };
        if (status)
            query.status = status;
        if (priority)
            query.priority = priority;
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
    async findOne(id, user) {
        const task = await this.taskModel.findOne({ _id: id, user: user.userId }).exec();
        if (!task) {
            throw new common_1.NotFoundException(`Task with ID "${id}" not found`);
        }
        return task;
    }
    async update(id, updateTaskDto, user) {
        const task = await this.findOne(id, user);
        const wasNotDone = task.status !== 'DONE';
        Object.assign(task, updateTaskDto);
        const updatedTask = await task.save();
        if (wasNotDone && updatedTask.status === 'DONE') {
            await this.emailService.sendTaskCompletedEmail(user.email, updatedTask.title);
        }
        return updatedTask;
    }
    async remove(id, user) {
        const result = await this.taskModel.deleteOne({ _id: id, user: user.userId }).exec();
        if (result.deletedCount === 0) {
            throw new common_1.NotFoundException(`Task with ID "${id}" not found`);
        }
    }
};
exports.TasksService = TasksService;
exports.TasksService = TasksService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(task_schema_1.Task.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        email_service_1.EmailService])
], TasksService);
//# sourceMappingURL=tasks.service.js.map