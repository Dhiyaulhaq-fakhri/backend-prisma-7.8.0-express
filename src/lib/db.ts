import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import { PrismaClient } from '../generated/prisma/index.js';
import dotenv from 'dotenv';

dotenv.config();

// Setup Adapter Prisma 7
const adapter = new PrismaMariaDb(process.env.DATABASE_URL!);

// Buat satu instance global untuk dipakai bareng-bareng
export const prisma = new PrismaClient({ adapter });