// Configuração dos pacotes com descrições detalhadas
const PACOTES = {
    'basico': {
        nome: 'Pacote Básico',
        preco: '25.500,00 MZN',
        descricao: [
            '4 Câmeras Hikvision HD 1080p',
            'Visão noturna até 20m','Audio de alta qualidade com áudio por cabo coaxial,microfone embutido',
            'DVR 4 Canais',
            'VHD 1TB para gravação',
            '4 cabo UTP Cat6e',
            'Fontes de alimentação bivolt',
            'Instalação completa incluída',
            'Garantia de 6 meses'
        ]
    },
    'basico-plus': {
        nome: 'Pacote Básico Plus',
        preco: '31.000,00 MZN',
        descricao: [
            '8 Câmeras Hikvision HD 1080p',
            'Visão noturna até 20m','Audio de alta qualidade com áudio por cabo coaxial,microfone embutido',
            'DVR 8 Canais',
            'VHD 1TB para gravação',
            '4 cabo UTP Cat5e',
            'Fontes de alimentação bivolt',
            'Instalação completa incluída',
            'Garantia de 6 meses'
        ]
    },
    'basico-extra': {
        nome: 'Pacote Básico Extra',
        preco: '52.000,00 MZN',
        descricao: [
            '16 Câmeras Hikvision analógicas HD 1080p',
            'Visão noturna até 20m','audio de alta qualidade com áudio por cabo coaxial,microfone embutido',
            'DVR 16 Canais',
            'VHD 1TB para gravação',
            '16 cabo UTP Cat6',
            'Fonte de alimentação bivolt',
            'Visão noturna até 20m',
            'Instalação completa incluída',
            'Garantia de 12 meses'
        ]
    },
    'intermediario': {
        nome: 'Pacote Intermediário',
        preco: '32.000,00 MZN',
        descricao: [
            '4 Câmeras HikVision Full HD 2MP','Visão noturna até 20m','audio de alta qualidade com áudio por cabo coaxial,microfone embutido','Tecnolgia 3D DNR proporciona imagens limpas e nítidas',
            'DVR 4 Canais HikVision',
            'VHD 1TB para gravação',
            'cabo UTP Cat6',
            'Fonte de alimentação bivolt',
            'Acesso remoto via aplicação',
            'Router 4G',
            'Detecção de movimento inteligente',
            'Visão noturna até 40m',
            'Instalação completa incluída',
            'Garantia de 6 meses',
        ]
    },
    'intermediario-plus': {
        nome: 'Pacote Intermediário Plus',
        preco: '41.000,00 MZN',
        descricao: [
            '8 Câmeras HikVision Full HD 2MP','Visão noturna até 20m','audio de alta qualidade com áudio por cabo coaxial,microfone embutido','Tecnolgia 3D DNR proporciona imagens limpas e nítidas',
            'DVR 8 Canais HikVision',
            'VHD 1TB para gravação',
            'cabo UTP Cat6',
            'Fonte de alimentação bivolt',
            'Acesso remoto via aplicação',
            'Router 4G',
            'Detecção de movimento inteligente',
            'Visão noturna até 40m',
            'Instalação completa incluída',
            'Garantia de 6 meses',
        ]
    },
    'intermediario-extra': {
        nome: 'Pacote Intermediário Extra',
        preco: '66.500,00 MZN',
        descricao: [
            '4 Câmeras HikVision Full HD 2MP','Visão noturna até 20m','audio de alta qualidade com áudio por cabo coaxial,microfone embutido','Tecnolgia 3D DNR proporciona imagens limpas e nítidas',
            'DVR 4 Canais HikVision',
            'VHD 1TB para gravação',
            'cabo UTP Cat6',
            'Fonte de alimentação bivolt',
            'Acesso remoto via aplicação',
            'Router 4G',
            'Detecção de movimento inteligente',
            'Visão noturna até 40m',
            'Instalação completa incluída',
            'Garantia de 6 meses',
        ]
    },
    'premium': {
        nome: 'Pacote Premium',
        preco: '49.500,00 MZN',
        descricao: [
            '4 Câmeras Hikvision Digital Full HD ','Suporte a Wi-Fi 6',
            'Bom desempenho noturno, com até 30 m de infravermelho e luz branca de 30 m',
            'Suporte à Detecção de Humanos e Veículos',
            'Áudio de alta qualidade com áudio por cabo coaxial,microfone embutido','Acesso remoto via aplicação mobile',
            'NVR 4 Canais',
            'VHD 1TB para gravação',
            'cabo UTP Cat6e',
            'Fonte de alimentação bivolt',
            'Instalação e configuração completa',
            'Garantia de 6 meses',
        ]
    },
    'premium-plus': {
        nome: 'Pacote Premium Plus',
        preco: '64.000,00 MZN',
        descricao: [
            '8 Câmeras Hikvision Digital Full HD ','Suporte a Wi-Fi 6',
            'Bom desempenho noturno, com até 30 m de infravermelho e luz branca de 30 m',
            'Suporte à Detecção de Humanos e Veículos',
            'Áudio de alta qualidade com áudio por cabo coaxial,microfone embutido','Acesso remoto via aplicação mobile',
            'NVR 8 Canais',
            'VHD 1TB para gravação',
            'cabo UTP Cat6e',
            'Fonte de alimentação bivolt',
            'Instalação e configuração completa',
            'Garantia de 6 meses',
        ]
    },
    'premium-extra': {
        nome: 'Pacote Premium Extra',
        preco: '110.000,00 MZN',
        descricao: [
            '4 Câmeras Hikvision Digital Full HD ','Suporte a Wi-Fi 6',
            'Bom desempenho noturno, com até 30 m de infravermelho e luz branca de 30 m',
            'Suporte à Detecção de Humanos e Veículos',
            'Áudio de alta qualidade com áudio por cabo coaxial,microfone embutido','Acesso remoto via aplicação mobile',
            'NVR 4 Canais',
            'VHD 1TB para gravação',
            'cabo UTP Cat6e',
            'Fonte de alimentação bivolt',
            'Instalação e configuração completa',
            'Garantia de 6 meses',
        ]
    }
};

// Recuperar dados do pedido ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    carregarDadosPedido();
    configurarBotaoFinalizar();
});

function carregarDadosPedido() {
    // Recuperar dados do localStorage ou sessionStorage
    const pedidoData = JSON.parse(localStorage.getItem('pedidoAtual') || sessionStorage.getItem('pedidoAtual') || '{}');
    
    if (!pedidoData.nome || !pedidoData.pacote) {
        mostrarErro('Nenhum pedido encontrado. Redirecionando...');
        setTimeout(() => {
            window.location.href = 'index.html#products';
        }, 2000);
        return;
    }

    // Preencher dados do cliente
    document.getElementById('cliente-nome').textContent = pedidoData.nome || '-';
    document.getElementById('cliente-email').textContent = pedidoData.email || '-';
    document.getElementById('cliente-telefone').textContent = pedidoData.telefone || '-';

    // Preencher detalhes do pacote
    const pacoteInfo = PACOTES[pedidoData.pacote];
    
    if (pacoteInfo) {
        document.getElementById('package-name').textContent = pacoteInfo.nome;
        document.getElementById('package-price').textContent = pacoteInfo.preco;
        
        const descricaoHTML = `
            <ul>
                ${pacoteInfo.descricao.map(item => `<li>${item}</li>`).join('')}
            </ul>
        `;
        document.getElementById('package-description').innerHTML = descricaoHTML;
    } else {
        mostrarErro('Pacote não encontrado');
    }
}

function configurarBotaoFinalizar() {
    const btnFinalizar = document.getElementById('finalize-btn');
    
    btnFinalizar.addEventListener('click', () => {
        finalizarPedidoWhatsApp();
    });
}

function finalizarPedidoWhatsApp() {
    const pedidoData = JSON.parse(localStorage.getItem('pedidoAtual') || sessionStorage.getItem('pedidoAtual') || '{}');
    const pacoteInfo = PACOTES[pedidoData.pacote];
    
    if (!pacoteInfo) {
        mostrarErro('Erro ao processar pedido');
        return;
    }

    // Criar mensagem formatada para WhatsApp
    let mensagem = `🛡️ *NOVO PEDIDO - PROTECVISION*\n\n`;
    mensagem += `👤 *DADOS DO CLIENTE*\n`;
    mensagem += `Nome: ${pedidoData.nome}\n`;
    mensagem += `Email: ${pedidoData.email}\n`;
    mensagem += `Telefone: ${pedidoData.telefone}\n\n`;
    mensagem += `📦 *PACOTE SOLICITADO*\n`;
    mensagem += `${pacoteInfo.nome}\n`;
    mensagem += `Valor: ${pacoteInfo.preco}\n\n`;
    mensagem += `📋 *ITENS INCLUÍDOS*\n`;
    pacoteInfo.descricao.forEach((item, index) => {
        mensagem += `${index + 1}. ${item}\n`;
    });
    mensagem += `\n✅ Aguardo confirmação para dar continuidade ao pedido!`;

    // Codificar mensagem para URL
    const mensagemCodificada = encodeURIComponent(mensagem);
    
    // Número de WhatsApp da empresa
    const numeroWhatsApp = '258873770665';
    
    // Criar link do WhatsApp
    const linkWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${mensagemCodificada}`;
    
    // Feedback visual antes de redirecionar
    const btnFinalizar = document.getElementById('finalize-btn');
    btnFinalizar.textContent = '✓ Redirecionando...';
    btnFinalizar.style.background = '#28a745';
    btnFinalizar.disabled = true;
    
    // Limpar dados do pedido
    localStorage.removeItem('pedidoAtual');
    sessionStorage.removeItem('pedidoAtual');
    
    // Redirecionar após pequeno delay
    setTimeout(() => {
        window.open(linkWhatsApp, '_blank');
        
        // Voltar para a página inicial após 2 segundos
        setTimeout(() => {
            window.location.href = 'index.html#home';
        }, 2000);
    }, 500);
}

function mostrarErro(mensagem) {
    const checkoutContent = document.querySelector('.checkout-content');
    checkoutContent.innerHTML = `
        <div class="error-message">
            <h3>⚠️ ${mensagem}</h3>
        </div>
    `;
}

// Animação suave ao carregar
window.addEventListener('load', () => {
    document.querySelectorAll('.customer-info-box, .package-details-box, .checkout-actions').forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(3rem)';
        
        setTimeout(() => {
            el.style.transition = 'all 0.6s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 150);
    });
});