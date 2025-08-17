import { Redis } from "ioredis";

export const redisBullmqClient = new Redis(process.env.REDIS_URL!, {
    maxRetriesPerRequest: null,
    enableOfflineQueue: true,
    reconnectOnError: (err) => {
        const targetError = "READONLY";
        const isRecoverable = err.message.includes(targetError);
        if (isRecoverable) {
            console.warn("[Redis BullMQ] Reconnecting due to READONLY error.");
        }
        return isRecoverable;
    },
});

redisBullmqClient.on("connect", () => {
    console.info("[Redis BullMQ] Connection established");
});

redisBullmqClient.on("ready", () => {
    console.info("[Redis BullMQ] Client ready to use");
});

redisBullmqClient.on("error", (err) => {
    console.error("[Redis BullMQ] Redis error:", err);
});

redisBullmqClient.on("reconnecting", () => {
    console.info("[Redis BullMQ] Attempting to reconnect...");
});

redisBullmqClient.on("end", () => {
    console.info("[Redis BullMQ] Connection closed");
});