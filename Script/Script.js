import { itens } from '../Classe/item_instancia.js';

const homeContainer = document.getElementById('home-container');
const btnAbrirFiltro = document.getElementById('btn-abrir-filtro');
const menuFiltro = document.getElementById('menu-filtro');

const itensOpcoesFiltro = document.querySelectorAll('.filtro-dropdown li[data-tipo]');
const menusComSub = document.querySelectorAll('.menu-com-sub');

const formatarMoeda = (valor) => {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

const formatarTituloCategoria = (tipo) => {
    return tipo.split('-')
               .map(palavra => palavra.charAt(0).toUpperCase() + palavra.slice(1))
               .join(' ');
};

const renderizarPrateleirasIniciais = () => {
    if (!homeContainer) return; 
    homeContainer.innerHTML = '';

    const categorias = {};
    itens.forEach(item => {
        if (!categorias[item.tipo]) categorias[item.tipo] = [];
        categorias[item.tipo].push(item);
    });

    for (const [tipo, listaDeItens] of Object.entries(categorias)) {
        
        const section = document.createElement('section');
        section.className = 'categoria-secao';

        const titulo = formatarTituloCategoria(tipo);
        const itensCarrossel = listaDeItens.slice(0, 6);

        let htmlCards = '';
        itensCarrossel.forEach(item => {
            
            // AQUI É A CORREÇÃO: Pega a primeira imagem se for array, ou a string normal
            const fotoPrincipal = Array.isArray(item.foto) ? item.foto[0] : item.foto;

            htmlCards += `
                <a href="View/Item_view.html?id=${item.id}" class="cartao-item">
                    <img src="${fotoPrincipal}" alt="${item.nome}">
                    <h3>${item.nome}</h3>
                    <p class="preco">${formatarMoeda(item.preco)}</p>
                    <p class="id-tipo">Cód: ${item.id}</p>
                </a>
            `;
        });

        section.innerHTML = `
            <div class="categoria-header">
                <h2>${titulo}</h2>
                <a href="View/view_filtro.html?tipo=${tipo}" class="ver-mais-btn">Ver todos <span>&rarr;</span></a>
            </div>
            <div class="carrossel-itens">
                ${htmlCards}
            </div>
        `;

        homeContainer.appendChild(section);
    }
};

renderizarPrateleirasIniciais();

// --- LÓGICA DO MENU ---
btnAbrirFiltro.addEventListener('click', (evento) => {
    evento.stopPropagation();
    menuFiltro.classList.toggle('ativo');
});

document.addEventListener('click', (evento) => {
    if (!btnAbrirFiltro.contains(evento.target) && !menuFiltro.contains(evento.target)) {
        menuFiltro.classList.remove('ativo');
        menusComSub.forEach(menu => menu.classList.remove('aberto'));
    }
});

menusComSub.forEach(menu => {
    const textoAbreFecha = menu.querySelector('.menu-item-texto');
    if (textoAbreFecha) {
        textoAbreFecha.addEventListener('click', (evento) => {
            evento.stopPropagation();
            menu.classList.toggle('aberto');
        });
    }
});

itensOpcoesFiltro.forEach(opcao => {
    opcao.addEventListener('click', (evento) => {
        evento.stopPropagation(); 
        const tipoSelecionado = opcao.getAttribute('data-tipo');
        if (tipoSelecionado === 'todos') {
            window.location.href = 'index.html'; 
        } else {
            window.location.href = `View/view_filtro.html?tipo=${tipoSelecionado}`;
        }
    });
});
