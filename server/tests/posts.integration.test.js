
import test, { afterEach } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import app from '../app.js';
import PostMessage from '../models/postMessage.js';

const originalFind = PostMessage.find;
const originalSave = PostMessage.prototype.save;

afterEach(() => {
    PostMessage.find = originalFind;
    PostMessage.prototype.save = originalSave;
});

test('GET /posts deve retornar a lista de memórias', { concurrency: false }, async () => {
    const memories = [
        {
            title: 'Minha viagem',
            message: 'Uma lembrança especial',
            creator: 'Gab'
        }
    ];

    PostMessage.find = async () => memories;

    const response = await request(app).get('/posts');

    assert.equal(response.status, 200);
    assert.deepEqual(response.body, memories);
});

test('POST /posts deve cadastrar uma memória válida', { concurrency: false }, async () => {
    PostMessage.prototype.save = async function () {
        this._id = '123456789012345678901234';
        return this;
    };

    const memory = {
        title: 'Minha viagem',
        message: 'Uma lembrança especial',
        creator: 'Gab',
        tags: ['viagem']
    };

    const response = await request(app)
        .post('/posts')
        .send(memory);

    assert.equal(response.status, 201);
    assert.equal(response.body.title, memory.title);
    assert.equal(response.body.creator, memory.creator);
});

test('POST /posts deve rejeitar uma memória sem título', { concurrency: false }, async () => {
    const memory = {
        title: '',
        message: 'Uma lembrança especial',
        creator: 'Gab'
    };

    const response = await request(app)
        .post('/posts')
        .send(memory)
        .timeout({
            response: 5000,
            deadline: 10000
        });

    assert.equal(response.status, 400);
    assert.equal(response.body.message, 'Dados inválidos.');
    assert.ok(response.body.errors.includes('O título é obrigatório.'));
});
