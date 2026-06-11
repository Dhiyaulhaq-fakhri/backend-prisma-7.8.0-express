import type { Request, Response } from "express";
import { prisma } from "../lib/db.js";

export const getalluser = async (req: Request, res: Response) => {
    try {
        const users = await prisma.user.findMany({
            orderBy: { id: "asc" }
        });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: "Gagal mengambil data user", error });
    }
}

export const createuser = async (req: Request, res: Response) => {
    try {
        // Mengambil data yang dikirim oleh frontend dari req.body
        const { nama, email, nomorkontak } = req.body;
        
        // Validasi simpel: Pastikan semua data wajib sudah diisi
        if (!nama || !email || !nomorkontak) {
            return res.status(400).json({ error: 'Semua field wajib diisi!' });
        }
    
        // 2. Simpan ke database menggunakan Prisma
        const newuser = await prisma.user.create({
            data: {
                name: nama,        // Di schema.prisma namanya 'name', kita isi dengan variabel 'nama'
                email: email,
                nomorkontak: nomorkontak
            }
        });

        // 3. Berikan respons sukses jika data berhasil disimpan
        return res.status(201).json({
            message: 'User berhasil dibuat!',
            data: newuser
        });
        
    } catch (error) {
        // Menampilkan error asli di terminal backend Anda untuk mempermudah debugging
        console.error(error); 
        
        // Memberikan respons error ke frontend agar aplikasi tidak loading selamanya
        return res.status(500).json({ 
            error: 'Gagal membuat user baru, terjadi kesalahan pada server.' 
        });
    }
};