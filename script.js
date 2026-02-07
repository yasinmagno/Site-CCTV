// Menu Toggle para Mobile
const menuToggle = document.getElementById('menu-toggle');
const navbar = document.getElementById('navbar');

menuToggle?.addEventListener('click', () => {
    navbar.classList.toggle('active');
    menuToggle.classList.toggle('active');
});

// Fechar menu ao clicar em um link
const navLinks = document.querySelectorAll('.navbar a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('active');
        menuToggle.classList.remove('active');
    });
});

// Fechar menu ao clicar fora
document.addEventListener('click', (e) => {
    if (navbar.classList.contains('active') && 
        !navbar.contains(e.target) && 
        !menuToggle.contains(e.target)) {
        navbar.classList.remove('active');
        menuToggle.classList.remove('active');
    }
});

// Header com scroll
const header = document.querySelector('.header');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.padding = '1rem 0';
        header.style.boxShadow = '0 0.5rem 2rem rgba(0, 61, 102, 0.1)';
        header.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        header.style.padding = '';
        header.style.boxShadow = '';
        header.style.background = '';
    }
    
    if (currentScroll > lastScroll && currentScroll > 200) {
        header.style.transform = 'translateY(-100%)';
    } else {
        header.style.transform = 'translateY(0)';
    }
    
    lastScroll = currentScroll;
});

// Ativar link do menu
const sections = document.querySelectorAll('section[id]');

function activateMenuLink() {
    const scrollY = window.pageYOffset;
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 150;
        const sectionId = section.getAttribute('id');
        const link = document.querySelector(`.navbar a[href="#${sectionId}"]`);

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(l => l.classList.remove('active'));
            link?.classList.add('active');
        }
    });
}

window.addEventListener('scroll', activateMenuLink);

// Animação de entrada
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -80px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }, index * 100);
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

const animatedElements = document.querySelectorAll(
    '.service-card, .product-card, .stat-item, .about-text, .about-image'
);

animatedElements.forEach((el, index) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(4rem)';
    el.style.transition = `all 0.8s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`;
    observer.observe(el);
});

// ==============================================
// FORMULÁRIO DE CONTATO COM BANCO DE DADOS
// ==============================================
const contactForm = document.querySelector('.contact-form');

contactForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    // Obter valores dos inputs
    const inputs = contactForm.querySelectorAll('input, textarea');
    const formData = new FormData();
    
    formData.append('nome', inputs[0].value);
    formData.append('email', inputs[1].value);
    formData.append('telefone', inputs[2].value);
    formData.append('mensagem', inputs[3].value);
    
    // Feedback visual
    submitBtn.textContent = 'Enviando...';
    submitBtn.style.opacity = '0.7';
    submitBtn.disabled = true;
    
    try {
        const response = await fetch('processar_contato.php', {
            method: 'POST',
            body: formData
        });
        
        const resultado = await response.json();
        
        if (resultado.sucesso) {
            submitBtn.textContent = '✓ Enviado!';
            submitBtn.style.background = '#28a745';
            submitBtn.style.opacity = '1';
            
            inputs.forEach((input, i) => {
                setTimeout(() => {
                    input.style.borderColor = '#28a745';
                }, i * 100);
            });
            
            mostrarNotificacao('Sucesso!', resultado.mensagem, 'sucesso');
            
            setTimeout(() => {
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
                inputs.forEach(input => input.style.borderColor = '');
            }, 3000);
            
        } else {
            submitBtn.textContent = '✗ Erro';
            submitBtn.style.background = '#dc3545';
            
            const mensagemErro = resultado.erros ? resultado.erros.join('<br>') : resultado.mensagem;
            mostrarNotificacao('Erro', mensagemErro, 'erro');
            
            setTimeout(() => {
                submitBtn.textContent = originalText;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
            }, 3000);
        }
        
    } catch (erro) {
        console.error('Erro:', erro);
        submitBtn.textContent = '✗ Erro';
        submitBtn.style.background = '#dc3545';
        mostrarNotificacao('Erro', 'Erro ao conectar com o servidor.', 'erro');
        
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.style.background = '';
            submitBtn.disabled = false;
        }, 3000);
    }
});

// ==============================================
// MAPEAMENTO DE PRODUTOS PARA PACOTES
// ==============================================
const PRODUTO_PACOTE_MAP = {
    1: 'basico',
    2: 'basico-plus',
    3: 'basico-extra',
    4: 'intermediario',
    5: 'intermediario-plus',
    6: 'intermediario-extra',
    7: 'premium',
    8: 'premium-plus',
    9: 'premium-extra'
};

// ==============================================
// ADICIONAR AO CARRINHO COM CHECKOUT
// ==============================================
const cartButtons = document.querySelectorAll('.btn-cart');
let cartCount = 0;

cartButtons.forEach((button, index) => {
    button.addEventListener('click', async (e) => {
        e.preventDefault();
        
        const productCard = button.closest('.product-card');
        const nomeProduto = productCard.querySelector('h3').textContent;
        const precoProduto = productCard.querySelector('.price').textContent;
        
        const modal = criarModalPedido(nomeProduto, precoProduto, index + 1);
        document.body.appendChild(modal);
    });
});

// Criar modal para pedido COM INTEGRAÇÃO AO CHECKOUT
function criarModalPedido(nomeProduto, preco, produtoId) {
    const modal = document.createElement('div');
    modal.className = 'modal-pedido';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="modal-close">&times;</span>
            <h3>Solicitar Orçamento</h3>
            <p class="produto-info"><strong>${nomeProduto}</strong><br>${preco}</p>
            <form class="form-pedido">
                <input type="text" name="nome" placeholder="Seu Nome" required>
                <input type="email" name="email" placeholder="Seu Email" required>
                <input type="tel" name="telefone" placeholder="Seu Telefone" required>
                <input type="hidden" name="produto_id" value="${produtoId}">
                <button type="submit" class="btn btn-primary">Continuar para Checkout</button>
            </form>
        </div>
    `;
    
    modal.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100%; height: 100%; 
        background: rgba(0,0,0,0.8); display: flex; align-items: center; 
        justify-content: center; z-index: 10000; opacity: 0;
    `;
    
    const modalContent = modal.querySelector('.modal-content');
    modalContent.style.cssText = `
        background: white; padding: 3rem; border-radius: 1.5rem; 
        max-width: 500px; width: 90%; position: relative;
    `;
    
    modal.querySelector('.modal-close').style.cssText = `
        position: absolute; top: 1rem; right: 1.5rem; font-size: 3rem; 
        cursor: pointer; color: #999;
    `;
    
    const inputs = modal.querySelectorAll('input:not([type="hidden"])');
    inputs.forEach(input => {
        input.style.cssText = `
            width: 100%; padding: 1.2rem; margin-bottom: 1.5rem; 
            border: 2px solid #e9ecef; border-radius: 0.8rem; 
            font-size: 1.5rem;
        `;
    });
    
    modal.querySelector('.modal-close').addEventListener('click', () => modal.remove());
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
    
    setTimeout(() => modal.style.opacity = '1', 10);
    
    // ========================================
    // HANDLER DO FORMULÁRIO ATUALIZADO
    // ========================================
    const formPedido = modal.querySelector('.form-pedido');
    formPedido.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        
        const formData = new FormData(formPedido);
        const nome = formData.get('nome');
        const email = formData.get('email');
        const telefone = formData.get('telefone');
        const produtoIdForm = parseInt(formData.get('produto_id'));
        
        // Mapear produto para pacote
        const pacoteId = PRODUTO_PACOTE_MAP[produtoIdForm];
        
        if (!pacoteId) {
            mostrarNotificacao('Erro', 'Pacote não encontrado', 'erro');
            return;
        }
        
        // Salvar dados do pedido
        const pedidoData = {
            nome,
            email,
            telefone,
            pacote: pacoteId,
            produtoId: produtoIdForm,
            timestamp: new Date().toISOString()
        };
        
        // Salvar no localStorage e sessionStorage para redundância
        localStorage.setItem('pedidoAtual', JSON.stringify(pedidoData));
        sessionStorage.setItem('pedidoAtual', JSON.stringify(pedidoData));
        
        const btnEnviar = formPedido.querySelector('button[type="submit"]');
        btnEnviar.textContent = '✓ Redirecionando...';
        btnEnviar.style.background = '#28a745';
        
        // Também enviar para o banco de dados como antes
        formData.append('acao', 'adicionar_carrinho');
        formData.append('produto_id', produtoIdForm);
        formData.append('quantidade', 1);
        
        try {
            const response = await fetch('processar_pedido.php', {
                method: 'POST',
                body: formData
            });
            
            const resultado = await response.json();
            
            if (resultado.sucesso) {
                cartCount++;
                updateCartBadge(cartCount);
            }
        } catch (erro) {
            console.log('Aviso: Erro ao salvar no banco, mas prosseguindo para checkout');
        }
        
        // Redirecionar para checkout
        setTimeout(() => {
            modal.remove();
            window.location.href = 'checkout.html';
        }, 500);
    });
    
    return modal;
}

// Mostrar notificação
function mostrarNotificacao(titulo, mensagem, tipo = 'info') {
    const notif = document.createElement('div');
    notif.className = `notificacao notif-${tipo}`;
    notif.innerHTML = `<strong>${titulo}</strong><br>${mensagem}`;
    
    const cores = {
        sucesso: '#28a745',
        erro: '#dc3545',
        info: '#0099ff'
    };
    
    notif.style.cssText = `
        position: fixed; top: 2rem; right: 2rem; background: ${cores[tipo]}; 
        color: white; padding: 2rem; border-radius: 1rem; 
        box-shadow: 0 0.5rem 2rem rgba(0,0,0,0.3); z-index: 10001; 
        max-width: 400px; opacity: 0; transform: translateX(100px); 
        font-size: 1.5rem;
    `;
    
    document.body.appendChild(notif);
    
    setTimeout(() => {
        notif.style.opacity = '1';
        notif.style.transform = 'translateX(0)';
    }, 10);
    
    setTimeout(() => {
        notif.style.opacity = '0';
        notif.style.transform = 'translateX(100px)';
        setTimeout(() => notif.remove(), 300);
    }, 5000);
}

function updateCartBadge(count) {
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
        let badge = cartIcon.parentElement.querySelector('.cart-badge');
        if (!badge && count > 0) {
            badge = document.createElement('span');
            badge.className = 'cart-badge';
            badge.style.cssText = `
                position: absolute; top: -8px; right: -8px; 
                background: linear-gradient(135deg, #f95701, #ff6b35); 
                color: white; border-radius: 50%; width: 22px; height: 22px; 
                display: flex; align-items: center; justify-content: center; 
                font-size: 12px; font-weight: bold;
            `;
            cartIcon.parentElement.style.position = 'relative';
            cartIcon.parentElement.appendChild(badge);
        }
        if (badge) badge.textContent = count;
    }
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = header.offsetHeight;
            const targetPosition = target.offsetTop - headerHeight - 20;
            window.scrollTo({ top: targetPosition, behavior: 'smooth' });
        }
    });
});

console.log('✓ ProtecVision - Sistema integrado com checkout e WhatsApp!');