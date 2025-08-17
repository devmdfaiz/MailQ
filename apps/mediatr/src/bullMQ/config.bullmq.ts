import type { QueueOptions } from "bullmq";
import { redisBullmqClient } from "./connection/connection.bullmq.js";

export const bullMQQueueOption: QueueOptions = {
    connection: redisBullmqClient,
    prefix: "mailq",
    defaultJobOptions: {
        attempts: 10, // 10 retry
        backoff: {
            type: "exponential",
            delay: 5000, // retry after 5s, 10s, 20s
        },
        removeOnComplete: true,
        removeOnFail: false, // Keep failed jobs to be handled later
    },
};