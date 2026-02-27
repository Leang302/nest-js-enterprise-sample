import { Queue } from 'bullmq';
export interface EmailJobData {
    to: string;
    subject: string;
    body: string;
    template?: string;
}
export declare class EmailProducer {
    private readonly queue;
    static readonly QUEUE_NAME = "email";
    constructor(queue: Queue);
    send(data: EmailJobData): Promise<import("bullmq").Job<any, any, string>>;
}
