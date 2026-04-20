import { itens } from '../Classe/item_instancia.js';

const detalheContainer = document.getElementById('detalhe-item-container');

const formatarMoeda = (valor) => {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
};

const renderizarDetalhe = (item) => {
    if (!item) {
        detalheContainer.innerHTML = '<h2 style="text-align:center; padding: 50px;">Item não encontrado.</h2>';
        return;
    }

    document.title = `${item.nome} - Maria Lucia`;

    const textoZap = `Olá, Maria Lucia! Me interessei pela peça: *${item.nome}* (Cód: ${item.id}) no valor de ${formatarMoeda(item.preco)}. Gostaria de mais informações!`;
    const linkWhatsApp = `https://wa.me/5511988441982?text=${encodeURIComponent(textoZap)}`;

    // 1. LÓGICA DO CARROSSEL DE FOTOS
    // Verifica se a foto é um Array (várias fotos) ou uma string (uma foto só)
    const arrayDeFotos = Array.isArray(item.foto) ? item.foto : [item.foto];
    
    let fotosHtml = '';
    arrayDeFotos.forEach(urlFoto => {
        fotosHtml += `<img class="carrossel-slide" src="${urlFoto}" alt="${item.nome}">`;
    });

    // Só cria as setinhas se tiver mais de 1 foto
    let controlesCarrossel = '';
    if (arrayDeFotos.length > 1) {
        controlesCarrossel = `
            <button class="carrossel-btn prev" id="btn-prev">&#10094;</button>
            <button class="carrossel-btn next" id="btn-next">&#10095;</button>
            <div class="carrossel-indicador">Arraste para o lado 👉</div>
        `;
    }

    // 2. MONTAGEM DA TELA
    detalheContainer.innerHTML = `
        <div class="visualizacao-grid">
            
            <div class="detalhe-imagem-container">
                <div class="carrossel-track" id="carrossel-track">
                    ${fotosHtml}
                </div>
                ${controlesCarrossel}
            </div>

            <div class="detalhe-info">
                <span class="detalhe-tipo">${item.tipo.replace('-', ' ')}</span>
                <h1>${item.nome}</h1>
                <p class="detalhe-id">Código do produto: <strong>${item.id}</strong></p>
                <p class="detalhe-preco">${formatarMoeda(item.preco)}</p>
                
                <div class="detalhe-acoes">
                    <div class="chamada-acao">
                        <p>Gostou desta peça?</p>
                        <span>Venha ver pessoalmente ou nos chame no WhatsApp para tirar dúvidas e reservar a sua!</span>
                    </div>
                    
                    <a href="${linkWhatsApp}" target="_blank" rel="noopener noreferrer" class="comprar-btn btn-zap">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp" width="24" height="24">
                        Chamar no WhatsApp
                    </a>
                </div>
            </div>
        </div>
    `;

    // 3. ATIVAR OS BOTÕES DO CARROSSEL (Se existirem)
    if (arrayDeFotos.length > 1) {
        const track = document.getElementById('carrossel-track');
        const btnPrev = document.getElementById('btn-prev');
        const btnNext = document.getElementById('btn-next');

        // Pula o tamanho exato de uma imagem para o lado
        btnNext.addEventListener('click', () => {
            track.scrollBy({ left: track.clientWidth, behavior: 'smooth' });
        });

        btnPrev.addEventListener('click', () => {
            track.scrollBy({ left: -track.clientWidth, behavior: 'smooth' });
        });
    }
};

const params = new URLSearchParams(window.location.search);
const idUrl = params.get('id');
const idItem = parseInt(idUrl);
const itemEncontrado = itens.find(item => item.id === idItem);

renderizarDetalhe(itemEncontrado);
