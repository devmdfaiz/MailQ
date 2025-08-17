import "dotenv/config"; // It must be the first import
import "./lib/bullMQ/workers/workers.js";

import { serve } from '@hono/node-server'
import app from './app.js'


serve({
  fetch: app.fetch,
  port: Number(process.env.PORT || "4040")
}, (info) => {
  console.info(`Mail server is running on http://localhost:${info.port}`)
})
