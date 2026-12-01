
import test from 'node:test';
import assert from 'node:assert/strict';

import { validatePost } from '../utils/postValidation.js';

test('Deve aceitar uma memória válida', () => {
    const post = {
        title: 'Minha viagem',
        message: 'Uma lembrança especial',
        creator: 'Gab',
        tags: ['viagem', 'pessoal']
    };

    assert.deepEqual(validatePost(post), []);
});

test('Deve rejeitar título vazio', () => {
    const post = {
        title: ' ',
        message: 'Uma lembrança',
        creator: 'Gab'
    };

    assert.ok(
        validatePost(post).includes('O título é obrigatório.')
    );
});

test('Deve rejeitar mensagem ausente', () => {
    const post = {
        title: 'Minha viagem',
        creator: 'Gab'
    };

    assert.ok(
        validatePost(post).includes('A mensagem é obrigatória.')
    );
});

test('Deve rejeitar autor ausente', () => {
    const post = {
        title: 'Minha viagem',
        message: 'Uma lembrança'
    };

    assert.ok(
        validatePost(post).includes('O autor é obrigatório.')
    );
});

test('Deve rejeitar tags em formato inválido', () => {
    const post = {
        title: 'Minha viagem',
        message: 'Uma lembrança',
        creator: 'Gab',
        tags: 'viagem'
    };

    assert.ok(
        validatePost(post).includes(
            'As tags devem ser uma lista de textos.'
        )
    );
});
