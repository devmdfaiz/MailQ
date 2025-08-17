import { zValidator } from "@hono/zod-validator";
import { MailPayloadSchema } from "@mailq/utils/zod";
import {
  sendMailHighPriorityQueue,
  sendMailMediumPriorityQueue,
  sendMailLowPriorityQueue,
} from "@mediatr/bullMQ/queues/queues.bullmq.js";
import { Hono } from "hono";

const mailRouter = new Hono();

mailRouter.get("/send", zValidator("json", MailPayloadSchema), async (c) => {
  const body = c.req.valid("json");

  const { priority, ...bodyWithoutPriority } = body;

  if (priority === "high") {
    await sendMailHighPriorityQueue.add(
      "high-priority-mail",
      bodyWithoutPriority
    );
  }

  if (priority === "medium") {
    await sendMailMediumPriorityQueue.add(
      "medium-priority-mail",
      bodyWithoutPriority
    );
  }

  if (priority === "low") {
    await sendMailLowPriorityQueue.add(
      "low-priority-mail",
      bodyWithoutPriority
    );
  }

  return c.json({ message: "Mail Queued" });
});

export default mailRouter;
