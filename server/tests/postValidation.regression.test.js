import test from 'node:test';
import assert from 'node:assert/strict';
import { validatePost } from '../utils/postValidation.js';

test('Deve rejeitar mensagem contendo apenas espaços', () => {
    // Criei uma memória com a mensagem vazia, usando apenas espaços
    const post = {
        title: 'Minha viagem',
        message: '   ',
        creator: 'Gab',
        tags: ['viagem']
    };

    // Verifico se o sistema retorna o erro de mensagem obrigatória
    assert.ok(
        validatePost(post).includes('A mensagem é obrigatória.')
    );
});

test('Deve rejeitar autor contendo apenas espaços', () => {
    // Criei uma memória com o autor preenchido apenas com espaços
    const post = {
        title: 'Minha viagem',
        message: 'Uma lembrança especial',
        creator: '   ',
        tags: ['viagem']
    };

    // Verifico se o sistema informa que o autor é obrigatório
    assert.ok(
        validatePost(post).includes('O autor é obrigatório.')
    );
});

test('Deve rejeitar tags que não são textos', () => {
    // Criei uma memória com um número dentro das tags
    const post = {
        title: 'Minha viagem',
        message: 'Uma lembrança especial',
        creator: 'Gab',
        tags: ['viagem', 123]
    };

    // Verifico se o sistema avisa que as tags estão inválidas
    assert.ok(
        validatePost(post).includes('As tags devem ser uma lista de textos.')
    );
});

test('Deve rejeitar tags que não são uma lista', () => {
    // Criei uma memória enviando as tags como texto, e não como lista
    const post = {
        title: 'Minha viagem',
        message: 'Uma lembrança especial',
        creator: 'Gab',
        tags: 'viagem'
    };

    // Verifico se o sistema retorna o erro de tags inválidas
    assert.ok(
        validatePost(post).includes('As tags devem ser uma lista de textos.')
    );
});