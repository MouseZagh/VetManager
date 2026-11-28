export function validarAnimal(a) {
    return typeof a?.nome === 'string' && !!a.nome.trim() &&
        typeof a.tutor === 'string' && !!a.tutor.trim() &&
        ['Cachorro', 'Gato', 'Ave', 'Outra'].includes(a.especie);
}
export function cadastrarAnimal(animais, animal) {
    if (!validarAnimal(animal)) throw new Error('Dados inválidos');
    if (animais.some(a => a.id === animal.id)) throw new Error('ID duplicado');
    return [...animais, animal];
}
export function buscarAnimal(animais, id) {
    return animais.find(a => a.id === id);
}
export function editarAnimal(animais, id, dados) {
    return animais.map(a => {
        if (a.id !== id) return a;
        const atualizado = {...a, ...dados, id: a.id};
        if (!validarAnimal(atualizado)) throw new Error('Dados inválidos');
        return atualizado;
    });
}
export function excluirAnimal(animais, id) {
    return animais.filter(a => a.id !== id);
}
export function pesquisarAnimais(animais, texto) {
    const termo = texto.trim().toLowerCase();
    return animais.filter(a => a.nome.toLowerCase().includes(termo) || a.tutor.toLowerCase().includes(termo));
}
