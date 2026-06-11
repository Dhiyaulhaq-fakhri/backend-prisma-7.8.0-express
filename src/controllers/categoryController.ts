import type { Request, Response } from "express";
import { prisma } from "../lib/db.js";

// menampilkan

export const getallcategory = async( req: Request, res: Response) => {
    try {
        const categories = await prisma.category.findMany({
            orderBy: { id: "asc" }
        });
        res.json(categories);
    } catch (error) {
        res.status(500).json({ message: "Gagal mengambil data kategori", error });
    }
};

// membuat event

export const createcategory = async ( req: Request, res: Response) => {
    try {
        const { nama } = req.body;

        if (!nama) {
            return res.status(400).json({ message: "Nama kategori wajib diisi" });
        }

        const newCategory = await prisma.category.create({
            data: { nama },
        });

        res.status(201).json({
            message: "Kategori berhasil dibuat",
            data: newCategory,
        });
    } catch (error) {
        res.status(500).json({ message: "Gagal membuat kategori", error });
    }
}

// mengupdate event

export const updatecategory = ( req: Request, res: Response) => {

}

// menghapus event

export const deletecategory = ( req: Request, res: Response) => {

}

// menampilkan dengan id

export const listbyidcategory = ( req: Request, res: Response) => {
    res.send("logika untuk mengambil semua event dari database berdasarkan id")
}