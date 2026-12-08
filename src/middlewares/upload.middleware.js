import multer from 'multer';
import AppError from '../utils/AppError.util.js';
import { mkdir } from 'fs/promises';
import path from 'path';
const fileFilter = (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const allowed = ['.jpg', '.png', '.webp', '.jpeg'];
    if (!allowed.includes(ext)) {
        return cb(new AppError('only images allowed', 400), false)
    }
    cb(null, true);
}

const storage = (folder) => multer.diskStorage({
    destination: (req, file, cb) => {
        const basePath = process.env.UPLOAD_PATH;
        if (!basePath) {
            return cb(new AppError('UPLOAD_PATH environment variable is not defined', 500), null);
        }
        const destination = path.resolve(basePath, folder);

        mkdir(destination, { recursive: true })
            .then(() => cb(null, destination))
            .catch(() => {
                cb(new AppError("Failed to create upload directory", 500));
            });;
     
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '_' + file.originalname);
    }
})

const MB = 1024 * 1024;
export const upload = (folder) => multer({
    storage: storage(folder),
    fileFilter,
    limits: { fileSize: 2 * MB }
})


