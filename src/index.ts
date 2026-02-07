import { createServer } from "unnbound-events";

// import { logger, startSpan, withTrace } from "unnbound-logger-sdk";
// import { createEnqueuer } from "unnbound-events";
// import { UnnboundSftpClient } from "unnbound-sftp-sdk";
// import { CronJob } from "cron";

const server = createServer();

/**
 * --- EXAMPLES ---
 *
 * 1. HTTP Webhook (Synchronous)
 * Use for real-time processing where immediate custom response is needed.
 * Endpoint: POST /webhook/order
 *
 * server.post("/webhook/order", async (c) => {
 *   const { orderId } = c.request.body;
 *   logger.info({ orderId }, "Received order");
 *   return { status: 200, body: { status: "received", orderId } };
 * });
 *
 * 2. Queue Webhook (Asynchronous)
 * Use for high-volume/long-running tasks. Returns generic 202 immediately.
 * Endpoint: POST /webhook/batch (Caller uses /async/... base URL)
 *
 * server.post("/webhook/batch", async (c) => {
 *   const { batchId } = c.request.body;
 *   await startSpan("Process Batch", async () => {
 *     // Long running logic...
 *   });
 *   return { status: 200, body: { status: "processed" } };
 * });
 *
 * 3. SFTP Polling (Cron + Queue)
 * Pattern: Cron job discovers files -> Enqueues them -> Handler processes them.
 *
 * const enqueue = createEnqueuer();
 *
 * // 3a. Queue Consumer (Process single file)
 * server.post("/jobs/process-file", async (c) => {
 *   const { fileName } = c.request.body;
 *   // Connect SFTP, download, transform, archive...
 *   return { status: 200, body: { status: "success" } };
 * });
 *
 * // 3b. Discovery (Cron Job)
 * const discoverFiles = async () => {
 *   await withTrace(async () => {
 *     // Connect SFTP, list files, enqueue each:
 *     // await enqueue({ method: "post", path: "/jobs/process-file", body: { fileName } });
 *   });
 * };
 *
 * const job = CronJob.from({ cronTime: "0/10 * * * *", onTick: discoverFiles, start: false });
 * // await discoverFiles(); // Run on startup
 * // job.start();
 */

await server.start();
