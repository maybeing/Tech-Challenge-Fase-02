const Post = require('../models/Post');

exports.createPost = async (req, res) => {
    try {
        const { titulo, conteudo, autor } = req.body;
        const novoPost = await Post.create({ titulo, conteudo, autor });
        res.status(201).json(novoPost);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao criar postagem' });
    }
};

exports.getAllPosts = async (req, res) => {
    try {
        const posts = await Post.find({}); 
        res.json(posts);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar postagens', detalhes: error.message });
    }
};

exports.getPostById = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);
        if (!post) return res.status(404).json({ error: 'Post não encontrado' });
        res.json(post);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao buscar postagem' });
    }
};

exports.updatePost = async (req, res) => {
    try {
        const { titulo, conteudo, autor } = req.body;
        const postAtualizado = await Post.findByIdAndUpdate(
            req.params.id,
            { titulo, conteudo, autor },
            { new: true }
        );
        if (!postAtualizado) return res.status(404).json({ error: 'Post não encontrado' });
        res.json(postAtualizado);
    } catch (error) {
        res.status(500).json({ error: 'Erro ao atualizar postagem' });
    }
};

exports.deletePost = async (req, res) => {
    try {
        const postDeletado = await Post.findByIdAndDelete(req.params.id);
        if (!postDeletado) return res.status(404).json({ error: 'Post não encontrado' });
        res.json({ message: 'Postagem excluída com sucesso' });
    } catch (error) {
        res.status(500).json({ error: 'Erro ao excluir postagem' });
    }
};

exports.searchPosts = async (req, res) => {
    try {
        const { q } = req.query;
        if (!q) return res.status(400).json({ error: 'Forneça um termo de busca (?q=termo)' });
        
        const posts = await Post.find({
            $or: [
                { titulo: { $regex: q, $options: 'i' } },
                { conteudo: { $regex: q, $options: 'i' } }
            ]
        });
        
        res.json(posts);
    } catch (error) {
        res.status(500).json({ error: 'Erro na busca' });
    }
};