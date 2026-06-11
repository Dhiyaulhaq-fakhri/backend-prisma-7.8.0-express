import type { Request, Response } from "express";
import { prisma } from '../lib/db.js';

// menampilkan

export const getallspeakers =  async ( req: Request, res: Response) => {
    try {
        const speakers = await prisma.speaker.findMany({
            orderBy: { id: "asc" }
        });
        res.json(speakers);
    } catch (error) {
        res.status(500).json({ message: "Gagal mengambil data speaker", error });
    }
}

// membuat event

export const createspeakers = ( req: Request, res: Response) => {
    const { nama, role, gambar} = req.body;
    res.send(`narasumber ${nama} berpengalaman di ${role} dan fotonya ${gambar}`);
}

// mengupdate event

export const updatespeakers = ( req: Request, res: Response) => {

}

// menghapus event

export const deletespeakers = ( req: Request, res: Response) => {

}

// menampilkan dengan id

export const listbyidevents = ( req: Request, res: Response) => {
    res.send("logika untuk mengambil semua event dari database berdasarkan id")
}