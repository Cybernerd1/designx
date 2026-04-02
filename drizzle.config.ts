import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';
// configuring drizzle-kit to use the schema and connect to the database using the DATABASE_URL environment variable
export default defineConfig({
  schema: './config/schema.tsx',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
