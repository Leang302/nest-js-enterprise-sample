import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';

export interface EmailJobData {
  to: string;
  subject: string;
  body: string;
  template?: string;
}

@Injectable()
export class EmailProducer {
  static readonly QUEUE_NAME = 'email';

  constructor(@InjectQueue(EmailProducer.QUEUE_NAME) private readonly queue: Queue) {}

  async send(data: EmailJobData) {
    return this.queue.add('send-email', data, {
      attempts: 3,
      backoff: { type: 'exponential', delay: 1000 },
      removeOnComplete: 100,
    });
  }
}
