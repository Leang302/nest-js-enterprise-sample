import { WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { EmailJobData } from '../producers/email.producer';
export declare class EmailProcessor extends WorkerHost {
    private readonly logger;
    process(job: Job<EmailJobData>): Promise<void>;
}
