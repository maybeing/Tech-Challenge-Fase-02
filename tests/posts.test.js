const request = require('supertest');
const app = require('../src/app');
const mongoose = require('mongoose');

// Mock do Mongoose para evitar conexão real durante testes unitários
jest.mock('mongoose', () => {
    const originalModule = jest.requireActual('mongoose');
    return {
        ...originalModule,
        connect: jest.fn(),
        model: jest.fn().mockImplementation(() => ({
            find: jest.fn().mockReturnThis(),
            sort: jest.fn().mockResolvedValue([{ title: 'Teste' }]),
            create: jest.fn().mockResolvedValue({ title: 'Novo Post', _id: '123' }),
        })),
    };
});

// Mock específico para o Model Post
const Post = require('../src/models/Post');
Post.find = jest.fn().mockImplementation(() => ({
    sort: jest.fn().mockResolvedValue([{ titulo: 'Post Teste', conteudo: 'Conteúdo', autor: 'Autor' }])
}));
Post.create = jest.fn().mockResolvedValue({ 
    titulo: 'Novo Post', 
    conteudo: 'Conteúdo Novo', 
    autor: 'Autor Teste',
    _id: '12345'
});

describe('Testes de Rotas de Posts', () => {
    
    // Teste 1: Listagem (GET /posts)
    it('Deve listar todos os posts', async () => {
        const res = await request(app).get('/posts');
        expect(res.statusCode).toEqual(200);
        expect(Array.isArray(res.body)).toBeTruthy();
        // Cobre a linha do getAllPosts
    });

    // Teste 2: Criação (POST /posts)
    it('Deve criar um novo post', async () => {
        const res = await request(app)
            .post('/posts')
            .send({
                titulo: 'Novo Post',
                conteudo: 'Conteúdo Novo',
                autor: 'Autor Teste'
            });
        expect(res.statusCode).toEqual(201);
        expect(res.body).toHaveProperty('titulo', 'Novo Post');
        // Cobre a linha do createPost
    });

});