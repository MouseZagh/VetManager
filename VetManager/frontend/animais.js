import { request } from "./services/api.mjs";
import * as service from "./services/animalService.mjs";
const formulario = document.getElementById("formAnimal");
const tabela = document.getElementById("tabelaAnimais");
const pesquisa = document.getElementById("pesquisa");
const campoNome = document.getElementById("nome");
const campoEspecie = document.getElementById("especie");
const campoRaca = document.getElementById("raca");
const campoTutor = document.getElementById("tutor");
const btnSalvar = document.getElementById("btnSalvar");
const modalElemento = document.getElementById("modalAnimal");
const modal = new bootstrap.Modal(modalElemento);
const tituloModal = document.getElementById("tituloModal");
document.getElementById("btnNovo").addEventListener("click", () => {
    limparFormulario();
    modal.show();
});
modalElemento.addEventListener("hidden.bs.modal", limparFormulario);
let animais = [];
let idEdicao = null;
async function carregarAnimais() {
    animais = await request('/animais');
    atualizarTabela();
}
function mostrarErro(e) { alert(e.message); }
function listarAnimais(lista = animais) {
    tabela.innerHTML = "";
    if (lista.length === 0) {
        const linha = tabela.insertRow();
        const coluna = linha.insertCell();
        coluna.colSpan = 6;
        coluna.className = "text-center text-secondary";
        coluna.textContent = "Nenhum animal encontrado.";
    }
    lista.forEach(animal => {
        const linha = document.createElement("tr");
        const valores = [animal.id, animal.nome, animal.especie, animal.raca, animal.tutor];
        valores.forEach(valor => {
            const coluna = document.createElement("td");
            coluna.textContent = valor ?? "";
            linha.appendChild(coluna);
        });
        const acoes = document.createElement("td");
        const editar = document.createElement("button");
        editar.textContent = "Editar";
        editar.className = "btn btn-warning btn-sm me-2";
        editar.type = "button";
        editar.addEventListener("click", () => editarAnimal(animal.id));
        const excluir = document.createElement("button");
        excluir.textContent = "Excluir";
        excluir.className = "btn btn-danger btn-sm";
        excluir.type = "button";
        excluir.addEventListener("click", () => excluirAnimal(animal.id));
        acoes.appendChild(editar);
        acoes.appendChild(excluir);
        linha.appendChild(acoes);
        tabela.appendChild(linha);
    });
}
formulario.addEventListener("submit", async function(evento) {
    evento.preventDefault();
    const dados = { nome: campoNome.value.trim(), especie: campoEspecie.value, raca: campoRaca.value.trim(), id_tutor: Number(campoTutor.value) };
    if (!dados.nome || !dados.id_tutor) { alert("Preencha os campos obrigatórios!"); return; }
    btnSalvar.disabled = true;
    try {
        if (idEdicao === null) await request('/animais', 'POST', dados);
        else await request('/animais/' + idEdicao, 'PUT', dados);
        modal.hide();
        await carregarAnimais();
    } catch(e) { mostrarErro(e); }
    finally { btnSalvar.disabled = false; }
});
function editarAnimal(id) {
    const animal = service.buscarAnimal(animais, id);
    if (!animal) return;
    campoNome.value = animal.nome;
    campoEspecie.value = animal.especie;
    campoRaca.value = animal.raca;
    campoTutor.value = animal.id_tutor;
    idEdicao = id;
    btnSalvar.textContent = "Salvar alterações";
    tituloModal.textContent = "Editar animal";
    modal.show();
}
async function excluirAnimal(id) {
    if (!confirm("Deseja realmente excluir este animal?")) return;
    try { await request('/animais/' + id, 'DELETE'); await carregarAnimais(); }
    catch(e) { mostrarErro(e); }
}
function atualizarTabela() {
    const texto = pesquisa.value.toLowerCase().trim();
    listarAnimais(service.pesquisarAnimais(animais, texto));
}
function limparFormulario() {
    formulario.reset();
    idEdicao = null;
    btnSalvar.textContent = "Cadastrar";
    tituloModal.textContent = "Cadastrar animal";
}
pesquisa.addEventListener("input", atualizarTabela);
async function iniciar(){const tutores=await request('/tutores');campoTutor.add(new Option('Selecione um tutor',''));for(const t of tutores)campoTutor.add(new Option(t.nome,t.id));await carregarAnimais();}iniciar().catch(mostrarErro);
