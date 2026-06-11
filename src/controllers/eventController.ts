import type { Request, Response } from "express";
import { prisma } from "../lib/db.js";

// menampilkan

export const getallevents = async ( req: Request, res: Response) => {
    try {
        const events = await prisma.event.findMany({
            orderBy: {
                createdAt: "desc",
            }
        });

        res.json(events);
    } catch (error) {
        res.status(500).json({
            message: "Gagal mengambil data",
            error,
        });
    }
};

// membuat event

export const createevents = ( req: Request, res: Response) => {
    const { nama, alamat} = req.body;
    res.send(`event ${nama} akan diadakan di ${alamat}`);
}

// mengupdate event

export const updateevents = ( req: Request, res: Response) => {

}

// menghapus event

export const deleteevents = ( req: Request, res: Response) => {

}

// menampilkan dengan id

export const listbyidevents = ( req: Request, res: Response) => {
    res.send("logika untuk mengambil semua event dari database berdasarkan id")
}