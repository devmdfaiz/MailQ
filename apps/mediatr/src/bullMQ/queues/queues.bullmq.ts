import { Queue } from "bullmq";
import { sendMailHighPriorityQueueName, sendMailLowPriorityQueueName, sendMailMediumPriorityQueueName } from "../constants/constants.bullmq.js";
import { bullMQQueueOption } from "../config.bullmq.js";
import { z } from "zod"
import type { MailPayloadSchema } from "@mailq/utils/zod";

type MailSendPayload = Omit<z.infer<typeof MailPayloadSchema>, "priority">

export const sendMailHighPriorityQueue = new Queue<MailSendPayload>(sendMailHighPriorityQueueName, {
    ...bullMQQueueOption,
    defaultJobOptions: {
        ...bullMQQueueOption.defaultJobOptions,
        attempts: 3,
    },
});

export const sendMailMediumPriorityQueue = new Queue<MailSendPayload>(sendMailMediumPriorityQueueName, {
    ...bullMQQueueOption,
    defaultJobOptions: {
        ...bullMQQueueOption.defaultJobOptions,
        attempts: 3,
    },
});

export const sendMailLowPriorityQueue = new Queue<MailSendPayload>(sendMailLowPriorityQueueName, {
    ...bullMQQueueOption,
    defaultJobOptions: {
        ...bullMQQueueOption.defaultJobOptions,
        attempts: 3,
    },
});