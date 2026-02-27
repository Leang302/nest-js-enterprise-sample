"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.QueuesModule = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const config_service_1 = require("../config/config.service");
const email_producer_1 = require("./producers/email.producer");
const email_processor_1 = require("./processors/email.processor");
let QueuesModule = class QueuesModule {
};
exports.QueuesModule = QueuesModule;
exports.QueuesModule = QueuesModule = __decorate([
    (0, common_1.Module)({
        imports: [
            bullmq_1.BullModule.forRootAsync({
                useFactory: (config) => ({
                    connection: {
                        host: config.get('REDIS_HOST'),
                        port: config.get('REDIS_PORT'),
                        password: config.get('REDIS_PASSWORD'),
                    },
                }),
                inject: [config_service_1.ConfigService],
            }),
            bullmq_1.BullModule.registerQueue({
                name: email_producer_1.EmailProducer.QUEUE_NAME,
            }),
        ],
        providers: [email_producer_1.EmailProducer, email_processor_1.EmailProcessor],
        exports: [email_producer_1.EmailProducer],
    })
], QueuesModule);
//# sourceMappingURL=queues.module.js.map