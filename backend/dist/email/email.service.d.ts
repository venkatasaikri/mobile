export declare class EmailService {
    private transporter;
    constructor();
    sendTaskCreatedEmail(to: string, taskTitle: string): Promise<void>;
    sendTaskCompletedEmail(to: string, taskTitle: string): Promise<void>;
}
