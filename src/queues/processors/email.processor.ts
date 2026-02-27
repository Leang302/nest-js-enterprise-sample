import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Logger } from '@nestjs/common';
import { Job } from 'bullmq';
import { EmailProducer, EmailJobData } from '../producers/email.producer';

@Processor(EmailProducer.QUEUE_NAME)
export class EmailProcessor extends WorkerHost {
  private readonly logger = new Logger(EmailProcessor.name);

  async process(job: Job<EmailJobData>): Promise<void> {
    const { to, subject } = job.data;
    this.logger.log(`Processing email job ${job.id} to ${to}: ${subject}`);
    // Replace with actual email provider (SendGrid, SES, etc.)
    this.logger.log(`Email sent to ${to}`);
  }
}
