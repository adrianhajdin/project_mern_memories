
import test, { beforeEach, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';

import app from '../app.js';
import PostMessage from '../models/postMessage.js';

// Armazenamento temporário para simular o banco de dados
let memories = [];

const originalMethods = {
    find: PostMessage.find,
    findById: PostMessage.findById,
    findByIdAndUpdate: PostMessage.findByIdAndUpdate,
    findByIdAndRemove: PostMessage.findByIdAndRemove,
    save: PostMessage.prototype.save
};

const memoryId = '123456789012345678901234';

// Configura os métodos simulados antes de cada teste
beforeEach(() => {
    memories = [];

    PostMessage.find = async () => memories;

    PostMessage.findById = async (id) => {
        return memories.find(
            memory => String(memory._id) === String(id)
        ) || null;
    };

    PostMessage.prototype.save = async function () {
        this._id = memoryId;

        const memory = this.toObject();

        memory._id = memoryId;

        memories.push(memory);

        return this;
    };

    PostMessage.findByIdAndUpdate = async (id, data) => {
        const index = memories.findIndex(
            memory => String(memory._id) === String(id)
        );

        if (index === -1) return null;

        memories[index] = {
            ...memories[index],
            ...data
        };

        return memories[index];
    };

    PostMessage.findByIdAndRemove = async (id) => {
        const index = memories.findIndex(
            memory => String(memory._id) === String(id)
        );

        if (index === -1) return null;

        return memories.splice(index, 1)[0];
    };
});

// Restaura os métodos originais depois dos testes
afterEach(() => {
    PostMessage.find = originalMethods.find;
    PostMessage.findById = originalMethods.findById;
    PostMessage.findByIdAndUpdate = originalMethods.findByIdAndUpdate;
    PostMessage.findByIdAndRemove = originalMethods.findByIdAndRemove;
    PostMessage.prototype.save = originalMethods.save;
});

test('Sistema deve executar o fluxo completo de uma memória', {
    concurrency: false
}, async () => {

    // 1. Cadastrar uma memória
    const newMemory = {
        title: 'Minha primeira memória',
        message: 'Uma lembrança especial',
        creator: 'Evelyn',
        tags: ['viagem', 'pessoal'],
        selectedFile: ''
    };

    const createResponse = await request(app)
        .post('/posts')
        .send(newMemory);

    assert.equal(createResponse.status, 201);
    assert.equal(createResponse.body.title, newMemory.title);
    assert.equal(createResponse.body.creator, newMemory.creator);

    // 2. Listar as memórias cadastradas
    const listResponse = await request(app)
        .get('/posts');

    assert.equal(listResponse.status, 200);
    assert.equal(listResponse.body.length, 1);
    assert.equal(
        listResponse.body[0].title,
        newMemory.title
    );

    // 3. Consultar uma memória específica
    const getResponse = await request(app)
        .get(`/posts/${memoryId}`);

    assert.equal(getResponse.status, 200);
    assert.equal(getResponse.body.title, newMemory.title);

    // 4. Editar uma memória
    const updatedMemory = {
        title: 'Minha memória atualizada',
        message: 'Atualizei minha lembrança',
        creator: 'Evelyn',
        tags: ['viagem', 'atualizada'],
        selectedFile: ''
    };

    const updateResponse = await request(app)
        .patch(`/posts/${memoryId}`)
        .send(updatedMemory);

    assert.equal(updateResponse.status, 200);
    assert.equal(
        updateResponse.body.title,
        updatedMemory.title
    );

    // 5. Curtir uma memória
    const likeResponse = await request(app)
        .patch(`/posts/${memoryId}/likePost`);

    assert.equal(likeResponse.status, 200);
    assert.equal(likeResponse.body.likeCount, 1);

    // 6. Excluir uma memória
    const deleteResponse = await request(app)
        .delete(`/posts/${memoryId}`);

    assert.equal(deleteResponse.status, 200);
    assert.equal(
        deleteResponse.body.message,
        'Post deleted successfully.'
    );

    // 7. Verificar se a memória foi realmente removida
    const finalListResponse = await request(app)
        .get('/posts');

    assert.equal(finalListResponse.status, 200);
    assert.equal(finalListResponse.body.length, 0);
});

test('Sistema deve impedir o cadastro de memória sem título', {
    concurrency: false
}, async () => {

    const invalidMemory = {
        title: '',
        message: 'Uma lembrança especial',
        creator: 'Evelyn',
        tags: ['pessoal']
    };

    const response = await request(app)
        .post('/posts')
        .send(invalidMemory);

    assert.equal(response.status, 400);
    assert.equal(response.body.message, 'Dados inválidos.');

    assert.ok(
        response.body.errors.includes('O título é obrigatório.')
    );

    assert.equal(memories.length, 0);
});

test('Sistema deve rejeitar a exclusão com ID inválido', {
    concurrency: false
}, async () => {

    const response = await request(app)
        .delete('/posts/id-invalido');

    assert.equal(response.status, 404);
});
