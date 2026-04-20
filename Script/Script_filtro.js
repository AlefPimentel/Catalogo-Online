import { itens } from '../Classe/item_instancia.js';

const catalogoContainer = document.getElementById('catalogo-container');
const tituloCategoria = document.getElementById('titulo-categoria');

const formatarMoeda = (valor) => {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

// Pega a categoria da URL
const params = new URLSearchParams(window.location.search);
const tipoUrl = params.get('tipo'); 

// Filtra a lista
const itensFiltrados = itens.filter(item => item.tipo === tipoUrl);

if (tipoUrl) {
    // Transforma algo como "lencol-queen" em "Lencol Queen"
    const nomeCategoriaCapitalizado = tipoUrl.split('-')
                                              .map(palavra => palavra.charAt(0).toUpperCase() + palavra.slice(1))
                                              .join(' ');
    
    tituloCategoria.textContent = `Categoria: ${nomeCategoriaCapitalizado}`;
    document.title = `${nomeCategoriaCapitalizado} - Maria Lucia`;
} else {
    tituloCategoria.textContent = "Categoria não encontrada";
}

const renderizarItensFiltrados = () => {
    catalogoContainer.innerHTML = '';

    if (itensFiltrados.length === 0) {
        catalogoContainer.innerHTML = `
            <div style="text-align:center; grid-column: 1 / -1; padding: 40px;">
                <h2 style="color: #d81b60; margin-bottom: 10px;">Poxa!</h2>
                <p style="color: #666; font-size: 1.1rem;">Ainda não temos peças cadastradas nesta categoria.</p>
            </div>
        `;
        return;
    }

    itensFiltrados.forEach(item => {
        const cartaoLink = document.createElement('a');
        cartaoLink.className = 'cartao-item';
        cartaoLink.href = `Item_view.html?id=${item.id}`;

        // AQUI É A CORREÇÃO: Garante pegar só a primeira imagem do produto
        const fotoPrincipal = Array.isArray(item.foto) ? item.foto[0] : item.foto;

        cartaoLink.innerHTML = `
            <img src="${fotoPrincipal}" alt="${item.nome}">
            <h3>${item.nome}</h3>
            <p class="preco">${formatarMoeda(item.preco)}</p>
            <p class="id-tipo">Cód: ${item.id}</p>
        `;

        catalogoContainer.appendChild(cartaoLink);
    });
};

renderizarItensFiltrados();
