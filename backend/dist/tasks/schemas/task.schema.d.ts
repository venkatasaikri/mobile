import mongoose, { Document } from 'mongoose';
import { User } from '../../users/schemas/user.schema';
export type TaskDocument = Task & Document;
export declare class Task {
    title: string;
    description: string;
    status: string;
    priority: string;
    dueDate: Date;
    location: string;
    fileUrl: string;
    user: User;
}
export declare const TaskSchema: mongoose.Schema<Task, mongoose.Model<Task, any, any, any, any, any, Task>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, Task, mongoose.Document<unknown, {}, Task, {
    id: string;
}, mongoose.DefaultSchemaOptions> & Omit<Task & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & mongoose.HydratedDocumentOverrides<{
    id: string;
}>, {
    title?: mongoose.SchemaDefinitionProperty<string, Task, mongoose.Document<unknown, {}, Task, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Task & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    description?: mongoose.SchemaDefinitionProperty<string, Task, mongoose.Document<unknown, {}, Task, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Task & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    status?: mongoose.SchemaDefinitionProperty<string, Task, mongoose.Document<unknown, {}, Task, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Task & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    priority?: mongoose.SchemaDefinitionProperty<string, Task, mongoose.Document<unknown, {}, Task, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Task & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    dueDate?: mongoose.SchemaDefinitionProperty<Date, Task, mongoose.Document<unknown, {}, Task, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Task & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    location?: mongoose.SchemaDefinitionProperty<string, Task, mongoose.Document<unknown, {}, Task, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Task & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    fileUrl?: mongoose.SchemaDefinitionProperty<string, Task, mongoose.Document<unknown, {}, Task, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Task & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
    user?: mongoose.SchemaDefinitionProperty<User, Task, mongoose.Document<unknown, {}, Task, {
        id: string;
    }, mongoose.DefaultSchemaOptions> & Omit<Task & {
        _id: mongoose.Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & mongoose.HydratedDocumentOverrides<{
        id: string;
    }>> | undefined;
}, Task>;
