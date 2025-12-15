import app from './index'
import { env } from './configs/env'
import { connectDB } from './configs/db'

async function bootstrap() {
  await connectDB()

  app.listen(env.port, () => {
    console.log(`Server running on port ${env.port}`)
  })
}
bootstrap()

