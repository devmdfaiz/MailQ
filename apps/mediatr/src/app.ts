import { Hono } from 'hono'
import router from './routes/router.js'

const app = new Hono()

app.use("*", (_, next) => {
    // IF want to perform any authentication check
    return next()
})

app.route("/api/v1", router)

export default app