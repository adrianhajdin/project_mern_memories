
export function validatePost(post = {}) {
    const errors = [];

    if (typeof post.title !== 'string' || !post.title.trim()) {
        errors.push('O título é obrigatório.');
    }

    if (typeof post.message !== 'string' || !post.message.trim()) {
        errors.push('A mensagem é obrigatória.');
    }

    if (typeof post.creator !== 'string' || !post.creator.trim()) {
        errors.push('O autor é obrigatório.');
    }

    if (
        post.tags !== undefined &&
        (!Array.isArray(post.tags) ||
            post.tags.some(tag => typeof tag !== 'string'))
    ) {
        errors.push('As tags devem ser uma lista de textos.');
    }

    return errors;
}
