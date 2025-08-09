import sharp from 'sharp'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { buildConfig } from 'payload'
import { collections } from '@/app/(payload)/collections'
import globals from '@/app/(payload)/globals'

export default buildConfig({
    // If you'd like to use Rich Text, pass your editor here
    editor: lexicalEditor(),

    // Define and configure your collections in this array
    collections,
    globals,

    // Your Payload secret - should be a complex and secure string, unguessable
    secret: process.env.PAYLOAD_SECRET || '',
    // Whichever Database Adapter you're using should go here
    // Mongoose is shown as an example, but you can also use Postgres
    db: postgresAdapter({
        pool: {
            // If you want to use a connection pool, you can configure it here
            // For example, you can set the maximum number of connections
            max: parseInt(process.env.DB_POOL_MAX || '10', 10),
            // You can also set other pool options like idleTimeoutMillis, etc.

            // postgres url databse
            // If you want to use a connection string, you can set it here
            // For example, you can set the connection string to your database
            connectionString: process.env.DATABASE_URL || '',
        }
    }),
    // If you want to resize images, crop, set focal point, etc.
    // make sure to install it and pass it to the config.
    // This is optional - if you don't need to do these things,
    // you don't need it!
    sharp,
})