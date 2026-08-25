import { defineConfig } from '@prisma/config';

export default defineConfig({
  datasource: {
    url: process.env.DATABASE_URL || "postgresql://postgres:senai@localhost:5432/mediconnect?schema=public",
  },
});
