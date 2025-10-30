const produtos = [
    // Roupas Femininas
    {
        nome: "Vestido Tropical Com Amarração Na Cintura",
        descricao: "Vestido feminino estampado, leve e confortável.",
        preco: "R$ 289,00",
        imagem: "https://glozify.com.br/cdn/shop/files/1677238082d70660ae078c5f20007a6bb6cc7377e8_700x.jpg?v=1748219476",
        categoria: "feminina"
    },
    {
        nome: "camisa Woman Manga Longa Classica Algodão Pima Rosa Claro",
        descricao: "Blusa feminina básica, ideal para o dia a dia.",
        preco: "R$ 59,99",
        imagem: "https://baumgarten.cdn.magazord.com.br/img/2025/03/produto/3512/camisa-woman-rosa-claro-algodao-pima-frente-proximada.jpg?ims=475x650",
        categoria: "feminina"
    },
    {
        nome: "Saia Midi Plissada",
        descricao: "Saia feminina midi, tecido leve e elegante.",
        preco: "R$ 127,96",
        imagem: "https://img.ltwebstatic.com/v4/j/spmp/2025/03/25/26/1742884827725f29e61a6b25ccb60955231bc538ef_wk_1743650100_thumbnail_384x.webp",
        categoria: "feminina"
    },
    {
        nome: "Blusa Cropped Feminina Ribana Canelada",
        descricao: "Blusa cropped canelada, confortável e estilosa para o dia a dia.",
        preco: "R$ 39,90",
        imagem: "https://img.ltwebstatic.com/v4/p/spmp/2025/08/20/e2/1755639125038764b92dc4d9376daeacf26fd9acf4_thumbnail_384x.webp",
        categoria: "feminina"
    },
    // Roupas Masculinas
    {
        nome: "Camisa Manga Longa Slim Tricoline C/ Elastano Liso",
        descricao: "Camisa masculina elegante para diversas ocasiões.",
        preco: "R$ 299,90",
        imagem: "https://tfbsn4.vteximg.com.br/arquivos/ids/2274946-1112-1630/camisa-manga-longa-docthos-slim-tricoline-c--elastano--liso-pp-007-marinho-frontal-basicos-605-119072-007-1.jpg?v=638919405824100000",
        categoria: "masculina"
    },
    {
        nome: "Kit de 5 Camisetas · Ultra Confort",
        descricao: "Camiseta básica masculina, confortável para o dia a dia.",
        preco: "R$ 199,90",
        imagem: "https://www.davoss.com.br/cdn/shop/files/ChatGPT-Image-2-de-abr.-de-2025-01_35_28_2.png?v=1750834841&width=800",
        categoria: "masculina"
    },
    {
        nome: "Bermuda Masculina Moletom",
        descricao: "Bermuda confortável para o dia a dia.",
        preco: "R$ 30,90",
        imagem: "https://img.ltwebstatic.com/images3_spmp/2025/03/19/64/17423390157a3095e67f13a183430007285e8ccac3_thumbnail_384x.webp",
        categoria: "masculina"
    },
    {
        nome: "Calça Jogger Masculina Moletom",
        descricao: "Calça jogger masculina em moletom, ideal para conforto e estilo.",
        preco: "R$ 119,90",
        imagem: "https://www.youcom.com.br/_next/image?url=https%3A%2F%2Fimg.youcom.com.br%2FCustom%2FContent%2FProducts%2F11%2F44%2F1144570_calca-moletom-jogger-marmorizada-101222745_z3_638814520823160226.webp&w=1080&q=100",
        categoria: "masculina"
    },
    // Perfumes
    {
        nome: "La Vie Est Belle Eau de Parfum Feminino – Lancôme",
        descricao: "Perfume feminino sofisticado com aroma marcante.",
        preco: "R$ 728,00",
        imagem: "https://i0.wp.com/goldglow.com.br/wp-content/uploads/2025/09/6ae233cdc17020252f72125a7e3b4757-scaled.png?w=900&quality=80&ssl=1",
        categoria: "perfume"
    },
    {
        nome: "Bleu de Chanel Paris Eau de Toilette Masculino – Chanel",
        descricao: "Perfume masculino refrescante para todas as ocasiões.",
        preco: "R$ 898,90",
        imagem: "https://i0.wp.com/goldglow.com.br/wp-content/uploads/2025/09/c85bdb5ead378c48e0f9b1689a744532-scaled.png?resize=500%2C500&quality=80&ssl=1",
        categoria: "perfume"
    },
    {
        nome: "Deo Parfum Masculino 100ML NaturaHomem Tato",
        descricao: "Perfume masculino refrescante para todas as ocasiões.",
        preco: "R$  206,71",
        imagem: "https://http2.mlstatic.com/D_NQ_NP_998450-MLB69886873352_062023-O-natura-homem-tato-homem-dom-100ml-deo-parfum.webp",
        categoria: "perfume"
    },
    {
        nome: "Good Girl Carolina Herrera Perfume Feminino EDP 30ml",
        descricao: "Perfume feminino marcante, floral e sofisticado.",
        preco: "R$ 489,00",
        imagem: "https://m.magazineluiza.com.br/a-static/420x420/good-girl-carolina-herrera-perfume-feminino-edp-30ml/nolascoperfumarias/112726/5a6b0db8f072d0af173db1fc1f402ffd.jpeg",
        categoria: "perfume"
    },
    {
        nome: "Perfume Egeo Dolce Boticário Feminino 90ml",
        descricao: "Perfume feminino doce, jovem e marcante.",
        preco: "R$ 129,90",
        imagem: "https://th.bing.com/th?id=OPHS.oT3rMcXQgkoa%2bA474C474&w=300&h=300&o=5&cb=12&pid=21.1",
        categoria: "perfume"
    },
    {
        nome: "Shorts Esportivo Feminino Basico ",
        descricao: "Shorts feminino para prática esportiva, leve e confortável.",
        preco: "R$ 23,99",
        imagem: "https://img.ltwebstatic.com/images3_spmp/2025/01/25/c3/1737736572b10d601c5803b50b6f2941b0eaf3226e_thumbnail_384x.webp",
        categoria: "feminina"
    },
    {
        nome: "Ceyna Vestido Casual com Alças Franzida Floral Tropical",
        descricao: "Adequado para Praia, Roupa Feminina de Verão.",
        preco: "R$ 107,96",
        imagem: "https://img.ltwebstatic.com/v4/j/pi/2025/05/19/da/1747635291c61aa5027c7eedc255e01da7a3ecf2bf_thumbnail_384x.webp",
        categoria: "feminina"
    },
    {
        nome: "Camiseta Gola Polo Masculina Básica",
        descricao: "Camiseta polo masculina, básica e elegante.",
        preco: "R$ 29,99",
        imagem: "https://img.ltwebstatic.com/v4/j/spmp/2025/08/01/c4/17540574878ae5ee9910c7d6a4ae174945c7f69e95_thumbnail_384x.webp",
        categoria: "masculina"
    },
    {
        nome: "Deo Parfum Gigi Lazuli 100ml",
        descricao: "Camiseta polo masculina, básica e elegante.",
        preco: "R$ 245,00",
        imagem: "https://cdn.vnda.com.br/1250x/avatim/2024/05/16/09_45_31_234_9_5_3_387_gigilazulideoparfum021082080100.jpg?v=1715863531",
        categoria: "perfume"
    },
    {
        nome: "Manfinity Homme Conjunto de Camisa com Botões e Shorts Sólido Masculino",
        descricao: "Roupas Casuais de Férias Simples para Marido.",
        preco: "R$ 29,99",
        imagem: "https://img.ltwebstatic.com/images3_pi/2023/05/05/16832499810f91ff5db9304c00d6e0b24c08498584_thumbnail_384x.webp",
        categoria: "masculina"
    },


];

// Estado global
window.itensSacola = window.itensSacola || [];
let categoriaAtual = 'todas';

// Util: parse preço "R$ 1.234,56" -> number
function parsePreco(text) {
    if (!text) return 0;
    return parseFloat(String(text).replace(/\s/g, '').replace('R$', '').replace(/\./g, '').replace(',', '.')) || 0;
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    renderizarCategorias();
    renderizarProdutos();
    inicializarEventos();
    atualizarSacola();
});

function renderizarCategorias() {
    const container = document.querySelector('.categorias');
    if (!container) return;
    const categorias = ['todas', ...new Set(produtos.map(p => p.categoria))];
    container.innerHTML = categorias.map(cat => `
        <button class="categoria-btn ${cat === categoriaAtual ? 'ativa' : ''}" data-categoria="${cat}">
            ${cat === 'todas' ? 'Todas' : cat.charAt(0).toUpperCase() + cat.slice(1)}
        </button>
    `).join('');

    container.addEventListener('click', (e) => {
        const btn = e.target.closest('.categoria-btn');
        if (!btn) return;
        // remove modal aberto ao trocar categoria (evita bug)
        const modalExistente = document.querySelector('.modal-overlay');
        if (modalExistente) modalExistente.remove();

        document.querySelectorAll('.categoria-btn').forEach(b => b.classList.remove('ativa'));
        btn.classList.add('ativa');
        categoriaAtual = btn.dataset.categoria;
        renderizarProdutos();
    });
}

function renderizarProdutos() {
    const catalogo = document.getElementById('catalogo');
    if (!catalogo) return;

    // Mantemos índice original para abrir modal correto
    const produtosComIdx = produtos.map((p, i) => ({ produto: p, idx: i }));
    const filtrados = categoriaAtual === 'todas' ? produtosComIdx : produtosComIdx.filter(pi => pi.produto.categoria === categoriaAtual);

    catalogo.innerHTML = filtrados.map(pi => `
        <article class="card">
            <img src="${pi.produto.imagem}" alt="${pi.produto.nome}" loading="lazy">
            <h3 class="nome-produto">${pi.produto.nome}</h3>
            <p class="descricao-produto">${pi.produto.descricao || ''}</p>
            <p class="preco">${pi.produto.preco}</p>
            <button class="adicionar-sacola" data-idx="${pi.idx}">🛍️ Adicionar à sacola</button>
        </article>
    `).join('');

    // Delegação
    catalogo.querySelectorAll('.adicionar-sacola').forEach(btn => {
        btn.removeEventListener('click', onClickAbrirModal);
        btn.addEventListener('click', onClickAbrirModal);
    });
}

function onClickAbrirModal(e) {
    const idx = parseInt(e.currentTarget.getAttribute('data-idx'), 10);
    if (!Number.isInteger(idx)) return;
    abrirModalProduto(idx);
}

function abrirModalProduto(idx) {
    // remove modal anterior
    const existente = document.querySelector('.modal-overlay');
    if (existente) existente.remove();

    const produto = produtos[idx];
    if (!produto) return;

    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-produto" role="dialog" aria-modal="true">
            <div class="modal-header">
                <h3>${produto.nome}</h3>
                <button class="btn-fechar" aria-label="Fechar">✕</button>
            </div>
            <div class="modal-content">
                <div class="produto-preview">
                    <img src="${produto.imagem}" alt="${produto.nome}" class="imagem-produto-modal">
                    <p class="preco-modal">${produto.preco}</p>
                </div>

                ${produto.categoria !== 'perfume' ? `
                <div class="campo-selecao">
                    <label>Selecione o tamanho:</label>
                    <div class="tamanhos-grid">
                        <button class="btn-tamanho" data-tamanho="P">P</button>
                        <button class="btn-tamanho" data-tamanho="M">M</button>
                        <button class="btn-tamanho" data-tamanho="G">G</button>
                        <button class="btn-tamanho" data-tamanho="GG">GG</button>
                    </div>
                </div>
                ` : ''}

                <div class="campo-selecao">
                    <label>Quantidade:</label>
                    <div class="quantidade-controle">
                        <button class="btn-qtd" data-acao="diminuir">−</button>
                        <input type="number" id="qtd-input" value="1" min="1" max="10" readonly>
                        <button class="btn-qtd" data-acao="aumentar">+</button>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn-confirmar">Adicionar à sacola</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    // elementos
    const qtdInput = modal.querySelector('#qtd-input');
    const btnsQtd = modal.querySelectorAll('.btn-qtd');
    const btnFechar = modal.querySelector('.btn-fechar');
    const btnConfirmar = modal.querySelector('.btn-confirmar');
    const btnsTamanho = modal.querySelectorAll('.btn-tamanho');

    let tamanhoSelecionado = produto.categoria === 'perfume' ? 'Único' : null;

    // quantidade
    btnsQtd.forEach(btn => btn.addEventListener('click', () => {
        let qtd = parseInt(qtdInput.value, 10) || 1;
        if (btn.dataset.acao === 'aumentar' && qtd < 10) qtd++;
        if (btn.dataset.acao === 'diminuir' && qtd > 1) qtd--;
        qtdInput.value = qtd;
    }));

    // tamanhos
    btnsTamanho.forEach(btn => btn.addEventListener('click', () => {
        btnsTamanho.forEach(b => b.classList.remove('ativo'));
        btn.classList.add('ativo');
        tamanhoSelecionado = btn.dataset.tamanho;
    }));
    if (produto.categoria !== 'perfume' && btnsTamanho.length > 0) btnsTamanho[0].click();

    // fechar modal
    const fecharModal = () => modal.remove();
    btnFechar.addEventListener('click', fecharModal);
    modal.addEventListener('click', (ev) => { if (ev.target === modal) fecharModal(); });

    // confirmar adicionar
    btnConfirmar.addEventListener('click', () => {
        const quantidade = parseInt(qtdInput.value, 10) || 1;
        if (produto.categoria !== 'perfume' && !tamanhoSelecionado) {
            alert('Selecione um tamanho');
            return;
        }
        adicionarASacola(idx, quantidade, tamanhoSelecionado);
        fecharModal();
    });
}

function adicionarASacola(produtoOrIndex, quantidade = 1, tamanho = 'Único') {
    let produto = produtoOrIndex;
    if (typeof produtoOrIndex === 'number') produto = produtos[produtoOrIndex];
    if (!produto) return;

    quantidade = parseInt(quantidade, 10) || 1;
    if (quantidade < 1 || quantidade > 10) { alert('Quantidade inválida (1-10)'); return; }

    window.itensSacola = window.itensSacola || [];

    const idxExistente = window.itensSacola.findIndex(item =>
        item.produto.nome === produto.nome && item.tamanho === (tamanho || 'Único')
    );

    if (idxExistente !== -1) {
        const novaQtd = Math.min(10, window.itensSacola[idxExistente].quantidade + quantidade);
        window.itensSacola[idxExistente].quantidade = novaQtd;
    } else {
        window.itensSacola.push({ produto, quantidade, tamanho: tamanho || 'Único' });
    }

    atualizarSacola();
    const sacolaEl = document.getElementById('sacola');
    if (sacolaEl) {
        sacolaEl.classList.remove('oculto');
        sacolaEl.setAttribute('aria-hidden', 'false');
    }
}

function atualizarSacola() {
    const sacolaLista = document.getElementById('sacola-lista');
    const sacolaTotal = document.getElementById('sacola-total');
    const contador = document.getElementById('sacola-contador');

    if (!sacolaLista || !sacolaTotal) return;

    sacolaLista.innerHTML = '';
    let total = 0;

    window.itensSacola.forEach((item, idx) => {
        const preco = parsePreco(item.produto.preco);
        const subtotal = preco * item.quantidade;
        total += subtotal;

        const li = document.createElement('li');
        li.className = 'item-sacola-li';
        li.innerHTML = `
            <div class="item-sacola">
                <div class="item-info">
                    <strong>${item.produto.nome}</strong>
                    <p>Tamanho: ${item.tamanho} | Qtd: ${item.quantidade}</p>
                    <p class="preco">R$ ${subtotal.toFixed(2).replace('.', ',')}</p>
                </div>
                <button class="btn-remover" type="button" data-idx="${idx}" aria-label="Remover item">✕</button>
            </div>
        `;
        sacolaLista.appendChild(li);
    });

    // vincula listeners dos botões remover usando data-idx atual
    sacolaLista.querySelectorAll('.btn-remover').forEach(btn => {
        btn.removeEventListener('click', onRemoverClick);
        btn.addEventListener('click', onRemoverClick);
    });

    sacolaTotal.innerHTML = `Total: R$ ${total.toFixed(2).replace('.', ',')}`;
    if (contador) contador.textContent = window.itensSacola.reduce((acc, it) => acc + it.quantidade, 0);

    atualizarParcelas(total);
}

function onRemoverClick(e) {
    const btn = e.currentTarget;
    const idx = parseInt(btn.getAttribute('data-idx'), 10);
    if (!Number.isInteger(idx)) return;

    // Se houver mais de uma unidade, reduz em 1; caso contrário remove o item
    if (window.itensSacola[idx] && window.itensSacola[idx].quantidade > 1) {
        window.itensSacola[idx].quantidade -= 1;
    } else {
        window.itensSacola.splice(idx, 1);
    }

    atualizarSacola();

    // se vazio, oculta a sacola
    if (window.itensSacola.length === 0) {
        const sacolaEl = document.getElementById('sacola');
        if (sacolaEl) {
            sacolaEl.classList.add('oculto');
            sacolaEl.setAttribute('aria-hidden', 'true');
        }
    }
}

// mantém função compatível caso seja usada em outros pontos
function removerDaSacola(idx) {
    if (idx < 0 || idx >= window.itensSacola.length) return;
    window.itensSacola.splice(idx, 1);
    atualizarSacola();
}

function atualizarParcelas(total) {
    const selectParcela = document.getElementById('select-parcela');
    const sacolaParcelas = document.getElementById('sacola-parcelas');
    if (!sacolaParcelas) return;

    total = typeof total === 'number' ? total : window.itensSacola.reduce((acc, item) => acc + parsePreco(item.produto.preco) * item.quantidade, 0);

    if (total <= 0) {
        sacolaParcelas.innerHTML = '';
        return;
    }

    const parcelas = parseInt(selectParcela?.value || '1', 10) || 1;
    const valorParcela = total / parcelas;
    sacolaParcelas.innerHTML = `${parcelas}x de R$ ${valorParcela.toFixed(2).replace('.', ',')} sem juros`;
}

function inicializarEventos() {
    const sacolaBtn = document.getElementById('sacola-btn');
    const fecharSacola = document.getElementById('fechar-sacola');
    const enviarSacola = document.getElementById('enviar-sacola');
    const comprarSacola = document.getElementById('comprar-sacola');
    const selectParcela = document.getElementById('select-parcela');

    sacolaBtn?.addEventListener('click', () => {
        const sacolaEl = document.getElementById('sacola');
        if (sacolaEl) sacolaEl.classList.toggle('oculto');
        atualizarSacola();
    });

    fecharSacola?.addEventListener('click', () => {
        const sacolaEl = document.getElementById('sacola');
        if (sacolaEl) sacolaEl.classList.add('oculto');
    });

    selectParcela?.addEventListener('change', () => atualizarParcelas());

    enviarSacola?.addEventListener('click', () => {
        if (window.itensSacola.length === 0) { 
            alert('Sua sacola está vazia!'); 
            return; 
        }

        const mensagem = window.itensSacola.map(item => {
            const preco = parsePreco(item.produto.preco);
            const subtotal = (preco * item.quantidade).toFixed(2).replace('.', ',');
            return `${item.produto.nome} (${item.tamanho}) - ${item.quantidade}x ${item.produto.preco} = R$ ${subtotal}`;
        }).join('\n');

        const total = window.itensSacola.reduce((acc, item) => {
            const preco = parsePreco(item.produto.preco);
            return acc + (preco * item.quantidade);
        }, 0);

        const parcelas = document.getElementById('select-parcela')?.value || 1;
        const valorParcela = (total / parcelas).toFixed(2).replace('.', ',');

        const textoCompleto = `
Olá! Gostaria de fazer um pedido:
${mensagem}

Total: R$ ${total.toFixed(2).replace('.', ',')}
Forma de pagamento: ${parcelas}x de R$ ${valorParcela} sem juros`;

        const textoEncoded = encodeURIComponent(textoCompleto);
        window.open(`https://wa.me/5589981327613?text=${textoEncoded}`, '_blank');
    });

    comprarSacola?.addEventListener('click', () => {
        if (window.itensSacola.length === 0) { alert('Sua sacola está vazia!'); return; }
        alert('Compra realizada com sucesso!');
        window.itensSacola = [];
        atualizarSacola();
        const sacolaEl = document.getElementById('sacola');
        if (sacolaEl) sacolaEl.classList.add('oculto');
    });

    // contato modal
    const contatoBtn = document.getElementById('contato-btn');
    const contatoModal = document.getElementById('contato-modal');
    const fecharContato = document.getElementById('fechar-contato');
    contatoBtn?.addEventListener('click', () => {
        if (contatoModal) contatoModal.classList.remove('oculto');
    });
    fecharContato?.addEventListener('click', () => {
        if (contatoModal) contatoModal.classList.add('oculto');
    });
    contatoModal?.addEventListener('click', (e) => { if (e.target === contatoModal) contatoModal.classList.add('oculto'); });
}
