import express from 'express';
import mongoose from 'mongoose';
import { validatePost } from '../utils/postValidation.js';
import PostMessage from '../models/postMessage.js';

const router = express.Router();

export const getPosts = async (req, res) => { 
    try {
        const postMessages = await PostMessage.find();
                
        res.status(200).json(postMessages);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
}

export const getPost = async (req, res) => { 
    const { id } = req.params;

    try {
        const post = await PostMessage.findById(id);
        
        res.status(200).json(post);
    } catch (error) {
        res.status(404).json({ message: error.message });
    }
}


export const createPost = async (req, res) => {
    try {
        // Primeiro, valida os dados recebidos
        const errors = validatePost(req.body);

        // Se houver erros, responde imediatamente
        if (errors.length > 0) {
            return res.status(400).json({
                message: 'Dados inválidos.',
                errors
            });
        }

        // Somente dados válidos chegam ao banco
        const { title, message, selectedFile, creator, tags } = req.body;

        const newPostMessage = new PostMessage({
            title,
            message,
            selectedFile,
            creator,
            tags
        });

        await newPostMessage.save();

        return res.status(201).json(newPostMessage);

    } catch (error) {
        console.error('Erro ao criar memória:', error);

        return res.status(500).json({
            message: 'Erro ao cadastrar memória.',
            error: error.message
        });
    }
};


export const updatePost = async (req, res) => {
    const { id } = req.params;
    const { title, message, creator, selectedFile, tags } = req.body;
    
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(404).send(`No post with id: ${id}`);

    const updatedPost = { creator, title, message, tags, selectedFile, _id: id };

    await PostMessage.findByIdAndUpdate(id, updatedPost, { new: true });

    res.json(updatedPost);
}

export const deletePost = async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(404).send(`No post with id: ${id}`);

    await PostMessage.findByIdAndRemove(id);

    res.json({ message: "Post deleted successfully." });
}

export const likePost = async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(404).send(`No post with id: ${id}`);
    
    const post = await PostMessage.findById(id);

    const updatedPost = await PostMessage.findByIdAndUpdate(id, { likeCount: post.likeCount + 1 }, { new: true });
    
    res.json(updatedPost);
}


export default router;