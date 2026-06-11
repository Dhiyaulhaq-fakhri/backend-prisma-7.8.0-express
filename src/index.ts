import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
// Tetap import adapter resmi Prisma 7
import { PrismaMariaDb } from '@prisma/adapter-mariadb'; 

// Import kustom Prisma 7 client Anda
import { PrismaClient } from './generated/prisma/index.js';

import categoryRoute from './routes/categoryRoute.js';
import eventRoute from './routes/eventRoute.js';
import speakerRoute from './routes/speakerRoute.js';
import userRoute from './routes/userRoute.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// 🛠️ PERBAIKAN: Masukkan string DATABASE_URL langsung ke adapter Prisma
// Anda bahkan tidak perlu membuat variabel `pool` manual lewat driver mariadb lagi!
const adapter = new PrismaMariaDb(process.env.DATABASE_URL!);

// Inisialisasi Prisma Client dengan Adapter baru
const prisma = new PrismaClient({ adapter });

// Route testing
app.get('/users', async (req, res) => {
    try {
        const users = await prisma.user.findMany();
        res.json(users);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Gagal memuat data dari Laragon' });
    }
});

app.use(eventRoute);
app.use(categoryRoute);
app.use(speakerRoute);
app.use(userRoute);

app.listen(PORT, () => {
    console.log(`🚀 Server Prisma 7 + Laragon sukses berjalan di http://localhost:${PORT}`);
});