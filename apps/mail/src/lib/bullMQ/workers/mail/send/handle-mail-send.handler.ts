import { resend } from "@mail/lib/resend/config.resend.js";
import type { MailPayloadSchema } from "@mailq/utils/zod";
import type { CreateEmailResponseSuccess } from "resend";
import type z from "zod";

export class HandleMailSend {
    static send = async (job: Omit<z.infer<typeof MailPayloadSchema>, "priority">): Promise<CreateEmailResponseSuccess> => {
        const { data, error } = await resend.emails.send({
            from: process.env.SENDER_MAIL!,
            to: [job.to],
            subject: job.subject,
            html: job.html,
        });

        if (error) {
            throw error
        }

        return data
    }
}