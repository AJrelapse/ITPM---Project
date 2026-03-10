import axios from 'axios';
import { Request, Response } from 'express';
import FormData from 'form-data';

export async function Potato(req: Request, res: Response): Promise<void> {
    const formData = new FormData();

    if (!req.file) {
        res.status(400).send('No file uploaded');
        return;
    }

    formData.append('file', req.file.buffer, {
        filename: req.file.originalname,
        contentType: req.file.mimetype
    });

    try {
        const response = await axios.post(
            'http://127.0.0.1:5000/predict',
            formData,
            {
                headers: {
                    ...formData.getHeaders()
                }
            }
        );

        res.json(response.data);

    } catch (error) {
        console.error("Potato ML API error:", error);
        res.status(500).send("Potato prediction failed");
    }
}


export async function Tomato(req: Request, res: Response): Promise<void> {
    const formData = new FormData();

    if (!req.file) {
        res.status(400).send('No file uploaded');
        return;
    }

    formData.append('file', req.file.buffer, {
        filename: req.file.originalname,
        contentType: req.file.mimetype
    });

    try {
        const response = await axios.post(
            'http://127.0.0.1:5003/predict',
            formData,
            {
                headers: {
                    ...formData.getHeaders()
                }
            }
        );

        res.json(response.data);

    } catch (error) {
        console.error("Tomato ML API error:", error);
        res.status(500).send("Tomato prediction failed");
    }
}


export async function Pepper(req: Request, res: Response): Promise<void> {
    const formData = new FormData();

    if (!req.file) {
        res.status(400).send('No file uploaded');
        return;
    }

    formData.append('file', req.file.buffer, {
        filename: req.file.originalname,
        contentType: req.file.mimetype
    });

    try {
        const response = await axios.post(
            'http://127.0.0.1:5001/predict',
            formData,
            {
                headers: {
                    ...formData.getHeaders()
                }
            }
        );

        res.json(response.data);

    } catch (error) {
        console.error("Pepper ML API error:", error);
        res.status(500).send("Pepper prediction failed");
    }
}
