// Variáveis globais
let clients = [];
/* @tweakable Default admin password */
let adminPassword = "admin123"; // Senha padrão
let recoveryCode = '';
let bannerIntervalId = null;
let bannerImages = ['', '', ''];
let ebookFile = null;
let ebookConfig = {
    title: "E-book Exclusivo",
    message: "Obrigado por se cadastrar! Baixe agora seu material exclusivo."
};

// Elementos DOM
const elements = {
    // Containers de página
    cadastroPage: document.getElementById('cadastroPage'),
    adminPanel: document.getElementById('adminPanel'),
    mainContainer: document.getElementById('mainContainer'),
    bannerContainer: document.getElementById('bannerContainer'),
    downloadModal: document.getElementById('downloadModal'),
    
    // Botões de navegação
    whatsappDirectBtn: document.getElementById('whatsappDirectBtn'),
    adminInvisibleBtn: document.getElementById('adminInvisibleBtn'),
    downloadEbookBtn: document.getElementById('downloadEbookBtn'),
    closeDownloadModal: document.getElementById('closeDownloadModal'),
    
    // Formulários
    cadastroForm: document.getElementById('cadastroForm'),
    
    // Modais
    adminPasswordModal: document.getElementById('adminPasswordModal'),
    recoveryModal: document.getElementById('recoveryModal'),
    recoveryCodeModal: document.getElementById('recoveryCodeModal'),
    
    // Botões de modal
    submitAdminPassword: document.getElementById('submitAdminPassword'),
    backFromAdminLogin: document.getElementById('backFromAdminLogin'),
    recoverAdminPassword: document.getElementById('recoverAdminPassword'),
    sendRecoveryCode: document.getElementById('sendRecoveryCode'),
    backFromRecovery: document.getElementById('backFromRecovery'),
    verifyRecoveryCode: document.getElementById('verifyRecoveryCode'),
    backFromCode: document.getElementById('backFromCode'),
    
    // Abas do admin
    adminTabs: document.querySelectorAll('.admin-tab'),
    tabContents: document.querySelectorAll('.tab-content'),
    
    // Botões de voltar
    backFromConfig: document.getElementById('backFromConfig'),
    backFromColors: document.getElementById('backFromColors'),
    backFromBanner: document.getElementById('backFromBanner'),
    backFromEbook: document.getElementById('backFromEbook'),
    backFromSecurity: document.getElementById('backFromSecurity'),
    backFromClients: document.getElementById('backFromClients'),
    
    // Configurações
    whatsappNumber: document.getElementById('whatsappNumber'),
    whatsappMessage: document.getElementById('whatsappMessage'),
    recoveryWhatsAppConfig: document.getElementById('recoveryWhatsAppConfig'),
    destinationLink: document.getElementById('destinationLink'),
    saveConfig: document.getElementById('saveConfig'),
    
    // Cores
    colorPrimary: document.getElementById('colorPrimary'),
    colorSecondary: document.getElementById('colorSecondary'),
    colorSuccess: document.getElementById('colorSuccess'),
    colorAccent: document.getElementById('colorAccent'),
    colorText: document.getElementById('colorText'),
    colorBackground: document.getElementById('colorBackground'),
    saveColors: document.getElementById('saveColors'),
    resetColors: document.getElementById('resetColors'),
    
    // Banner
    bannerImage1: document.getElementById('bannerImage1'),
    bannerImage2: document.getElementById('bannerImage2'),
    bannerImage3: document.getElementById('bannerImage3'),
    bannerInterval: document.getElementById('bannerInterval'),
    saveBannerConfig: document.getElementById('saveBannerConfig'),
    
    // E-book
    ebookUpload: document.getElementById('ebookFile'),
    ebookTitle: document.getElementById('ebookTitle'),
    ebookMessage: document.getElementById('ebookDescription'),
    saveEbookConfig: document.getElementById('saveEbookConfig'),
    uploadProgressContainer: document.getElementById('uploadProgressContainer'),
    uploadProgressBar: document.getElementById('uploadProgressBar'),
    uploadProgressText: document.getElementById('uploadProgressText'),
    
    // Segurança
    changePasswordForm: document.getElementById('changeAdminPassword'),
    
    // Clientes
    clientSearch: document.getElementById('clientSearch'),
    clientList: document.getElementById('clientList'),
    exportPDF: document.getElementById('exportPDF'),
    exportCSV: document.getElementById('exportCSV'),
    deleteAllData: document.getElementById('deleteAllData'),
    
    // Outros
    whatsappBtn: document.getElementById('whatsappBtn'),
    notification: document.getElementById('notification'),
    notificationText: document.getElementById('notificationText'),
    bannerSlides: [
        document.getElementById('bannerSlide1'),
        document.getElementById('bannerSlide2'),
        document.getElementById('bannerSlide3')
    ],
    // Barras de progresso para download
    downloadProgressContainer: document.getElementById('downloadProgressContainer'),
    downloadProgressBar: document.getElementById('downloadProgressBar'),
    downloadProgressText: document.getElementById('downloadProgressText')
};

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    initApp();
    setupEventListeners();
});

function initApp() {
    // Carregar dados salvos
    loadSavedData();
    
    // Aplicar configurações salvas
    applySavedConfig();
    
    // Iniciar banner rotativo apenas se estivermos na página principal
    if (elements.mainContainer.style.display !== 'none') {
        startBannerRotation();
    }
}

function setupEventListeners() {
    // Botão invisível de admin
    elements.adminInvisibleBtn.addEventListener('click', showAdminLogin);
    
    // Botão direto para WhatsApp
    elements.whatsappDirectBtn.addEventListener('click', openWhatsApp);
    
    // Formulários
    elements.cadastroForm.addEventListener('submit', handleCadastro);
    
    // Modais
    elements.submitAdminPassword.addEventListener('click', checkAdminPassword);
    elements.backFromAdminLogin.addEventListener('click', hideAdminLogin);
    elements.recoverAdminPassword.addEventListener('click', showRecoveryModal);
    elements.sendRecoveryCode.addEventListener('click', sendRecoveryCode);
    elements.backFromRecovery.addEventListener('click', hideRecoveryModal);
    elements.verifyRecoveryCode.addEventListener('click', verifyRecoveryCode);
    elements.backFromCode.addEventListener('click', hideRecoveryCodeModal);
    
    // Download modal
    elements.downloadEbookBtn.addEventListener('click', downloadEbook);
    elements.closeDownloadModal.addEventListener('click', closeDownloadModal);
    
    // Abas do admin
    elements.adminTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.getAttribute('data-tab');
            switchTab(tabName);
            
            // Se estiver na aba de banner, parar a rotação
            if (tabName === 'banner') {
                clearInterval(bannerIntervalId);
            } else if (elements.mainContainer.style.display !== 'none') {
                // Se voltou para a página principal, reiniciar a rotação
                startBannerRotation();
            }
        });
    });
    
    // Botões de voltar
    elements.backFromConfig.addEventListener('click', hideAdminPanel);
    elements.backFromColors.addEventListener('click', hideAdminPanel);
    elements.backFromBanner.addEventListener('click', hideAdminPanel);
    elements.backFromEbook.addEventListener('click', hideAdminPanel);
    elements.backFromSecurity.addEventListener('click', hideAdminPanel);
    elements.backFromClients.addEventListener('click', hideAdminPanel);
    
    // Configurações
    elements.saveConfig.addEventListener('click', saveConfig);
    
    // Cores
    elements.colorPrimary.addEventListener('input', updateColorPreview);
    elements.colorSecondary.addEventListener('input', updateColorPreview);
    elements.colorSuccess.addEventListener('input', updateColorPreview);
    elements.colorAccent.addEventListener('input', updateColorPreview);
    elements.colorText.addEventListener('input', updateColorPreview);
    elements.colorBackground.addEventListener('input', updateColorPreview);
    elements.saveColors.addEventListener('click', saveColors);
    elements.resetColors.addEventListener('click', resetColors);
    
    // Banner
    elements.bannerImage1.addEventListener('change', (e) => handleBannerUpload(e, 0));
    elements.bannerImage2.addEventListener('change', (e) => handleBannerUpload(e, 1));
    elements.bannerImage3.addEventListener('change', (e) => handleBannerUpload(e, 2));
    elements.saveBannerConfig.addEventListener('click', saveBannerConfig);
    
    // E-book
    elements.ebookUpload.addEventListener('change', handleEbookUpload);
    elements.saveEbookConfig.addEventListener('click', saveEbookConfig);
    
    // Segurança
    elements.changePasswordForm.addEventListener('click', changePassword);
    
    // Clientes
    elements.clientSearch.addEventListener('input', filterClients);
    elements.exportPDF.addEventListener('click', exportToPDF);
    elements.exportCSV.addEventListener('click', exportToCSV);
    elements.deleteAllData.addEventListener('click', deleteAllData);
}

function openWhatsApp() {
    const whatsappNumber = localStorage.getItem('whatsappNumber');
    const whatsappMessage = localStorage.getItem('whatsappMessage') || 'Olá! Gostaria de mais informações.';
    
    if (whatsappNumber) {
        const number = whatsappNumber.replace(/\D/g, '');
        const message = encodeURIComponent(whatsappMessage);
        window.open(`https://wa.me/${number}?text=${message}`, '_blank');
    } else {
        showNotification('Número do WhatsApp não configurado.', 'error');
    }
}

function showAdminLogin() {
    elements.adminPasswordModal.style.display = 'flex';
}

function hideAdminLogin() {
    elements.adminPasswordModal.style.display = 'none';
}

function showRecoveryModal() {
    elements.adminPasswordModal.style.display = 'none';
    elements.recoveryModal.style.display = 'flex';
}

function hideRecoveryModal() {
    elements.recoveryModal.style.display = 'none';
    elements.adminPasswordModal.style.display = 'flex';
}

function hideRecoveryCodeModal() {
    elements.recoveryCodeModal.style.display = 'none';
    elements.recoveryModal.style.display = 'flex';
}

function checkAdminPassword() {
    const password = document.getElementById('adminPassword').value;
    
    if (password === adminPassword) {
        elements.adminPasswordModal.style.display = 'none';
        elements.adminPanel.style.display = 'block';
        elements.mainContainer.style.display = 'none';
        elements.bannerContainer.style.display = 'none'; // Esconder banner no admin
        loadClients();
    } else {
        showNotification('Senha incorreta. Tente novamente.', 'error');
    }
}

function hideAdminPanel() {
    elements.adminPanel.style.display = 'none';
    elements.mainContainer.style.display = 'block';
    elements.bannerContainer.style.display = 'block'; // Mostrar banner novamente
    startBannerRotation(); // Reiniciar rotação do banner
}

function switchTab(tabName) {
    // Desativar todas as abas
    elements.adminTabs.forEach(tab => tab.classList.remove('active'));
    elements.tabContents.forEach(content => content.classList.remove('active'));
    
    // Ativar a aba selecionada
    document.querySelector(`.admin-tab[data-tab="${tabName}"]`).classList.add('active');
    document.getElementById(`${tabName}-tab`).classList.add('active');
}

function handleCadastro(e) {
    e.preventDefault();
    
    const nome = document.getElementById('nome').value;
    const whatsapp = document.getElementById('whatsapp').value;
    const email = document.getElementById('email').value;
    
    // Adicionar cliente à lista
    clients.push({
        nome,
        whatsapp,
        email,
        data: new Date().toLocaleString('pt-BR')
    });
    
    // Salvar no localStorage
    saveClients();
    
    // Mostrar notificação
    showNotification('Cadastro realizado com sucesso!', 'success');
    
    // Verificar se há redirecionamento ou download de e-book
    const destinationLink = localStorage.getItem('destinationLink');
    const ebookEnabled = localStorage.getItem('ebookFile') !== null;
    
    if (destinationLink && !ebookEnabled) {
        // Redirecionar para link
        setTimeout(() => {
            window.location.href = destinationLink;
        }, 2000);
    } else if (ebookEnabled) {
        // Mostrar modal de download
        setTimeout(() => {
            elements.downloadModal.style.display = 'flex';
        }, 1000);
    }
    
    // Limpar formulário
    elements.cadastroForm.reset();
}

function downloadEbook() {
    const ebookData = localStorage.getItem('ebookFile');
    const ebookConfig = JSON.parse(localStorage.getItem('ebookConfig') || '{}');
    
    if (ebookData) {
        // Mostrar barra de progresso
        elements.downloadProgressContainer.style.display = 'block';
        elements.downloadProgressBar.style.width = '0%';
        elements.downloadProgressText.textContent = '0%';
        
        // Simular download com progresso
        let progress = 0;
        const interval = setInterval(() => {
            progress += 10;
            elements.downloadProgressBar.style.width = `${progress}%`;
            elements.downloadProgressText.textContent = `${progress}%`;
            
            if (progress >= 100) {
                clearInterval(interval);
                
                // Converter base64 para blob
                const byteCharacters = atob(ebookData.split(',')[1]);
                const byteNumbers = new Array(byteCharacters.length);
                for (let i = 0; i < byteCharacters.length; i++) {
                    byteNumbers[i] = byteCharacters.charCodeAt(i);
                }
                const byteArray = new Uint8Array(byteNumbers);
                const blob = new Blob([byteArray], {type: 'application/pdf'});
                
                // Criar link de download
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = ebookConfig.title ? `${ebookConfig.title}.pdf` : 'ebook-exclusivo.pdf';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                
                showNotification('E-book baixado com sucesso!', 'success');
                closeDownloadModal();
            }
        }, 100);
    } else {
        showNotification('Nenhum e-book disponível para download.', 'error');
    }
}

function closeDownloadModal() {
    elements.downloadModal.style.display = 'none';
}

function showNotification(message, type) {
    elements.notification.className = `notification ${type}`;
    elements.notificationText.textContent = message;
    elements.notification.classList.add('show');
    
    setTimeout(() => {
        elements.notification.classList.remove('show');
    }, 3000);
}

function loadSavedData() {
    // Carregar clientes
    const savedClients = localStorage.getItem('clients');
    if (savedClients) {
        clients = JSON.parse(savedClients);
    }
    
    // Carregar senha de admin
    const savedAdminPassword = localStorage.getItem('adminPassword');
    if (savedAdminPassword) {
        adminPassword = savedAdminPassword;
    }
    
    // Carregar cores
    const savedColors = localStorage.getItem('colorSettings');
    if (savedColors) {
        const colors = JSON.parse(savedColors);
        applyColors(colors);
    }
    
    // Carregar configurações de banner
    const savedBanner = localStorage.getItem('bannerSettings');
    if (savedBanner) {
        const bannerSettings = JSON.parse(savedBanner);
        bannerImages = bannerSettings.images || ['', '', ''];
        applyBannerImages();
    }
    
    // Carregar configurações de e-book
    const savedEbookConfig = localStorage.getItem('ebookConfig');
    if (savedEbookConfig) {
        ebookConfig = JSON.parse(savedEbookConfig);
    }
}

function saveClients() {
    localStorage.setItem('clients', JSON.stringify(clients));
}

function applySavedConfig() {
    // Aplicar número do WhatsApp
    const whatsappNumber = localStorage.getItem('whatsappNumber');
    if (whatsappNumber && elements.whatsappNumber) {
        elements.whatsappNumber.value = whatsappNumber;
    }
    
    // Aplicar mensagem do WhatsApp
    const whatsappMessage = localStorage.getItem('whatsappMessage');
    if (whatsappMessage && elements.whatsappMessage) {
        elements.whatsappMessage.value = whatsappMessage;
    }
    
    // Aplicar WhatsApp de recuperação
    const recoveryWhatsApp = localStorage.getItem('recoveryWhatsApp');
    if (recoveryWhatsApp && elements.recoveryWhatsAppConfig) {
        elements.recoveryWhatsAppConfig.value = recoveryWhatsApp;
    }
    
    // Aplicar link de destino
    const destinationLink = localStorage.getItem('destinationLink');
    if (destinationLink && elements.destinationLink) {
        elements.destinationLink.value = destinationLink;
    }
    
    // Aplicar configurações de e-book
    if (elements.ebookTitle) elements.ebookTitle.value = ebookConfig.title || "";
    if (elements.ebookMessage) elements.ebookMessage.value = ebookConfig.message || "";
    
    // Verificar se há e-book salvo
    const savedEbook = localStorage.getItem('ebookFile');
    if (savedEbook) {
        ebookFile = savedEbook;
    }
}

function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function saveConfig() {
    // Salvar número do WhatsApp
    const whatsappNumber = elements.whatsappNumber.value;
    if (whatsappNumber) {
        localStorage.setItem('whatsappNumber', whatsappNumber);
    }
    
    // Salvar mensagem do WhatsApp
    const whatsappMessage = elements.whatsappMessage.value;
    if (whatsappMessage) {
        localStorage.setItem('whatsappMessage', whatsappMessage);
    }
    
    // Salvar WhatsApp de recuperação
    const recoveryWhatsApp = elements.recoveryWhatsAppConfig.value;
    if (recoveryWhatsApp) {
        localStorage.setItem('recoveryWhatsApp', recoveryWhatsApp);
    }
    
    // Salvar link de destino
    const destinationLink = elements.destinationLink.value;
    if (destinationLink) {
        localStorage.setItem('destinationLink', destinationLink);
    }
    
    showNotification('Configurações salvas com sucesso!', 'success');
}

function updateColorPreview() {
    // Atualizar visualização das cores
    document.getElementById('previewPrimary').style.backgroundColor = elements.colorPrimary.value;
    document.getElementById('previewSecondary').style.backgroundColor = elements.colorSecondary.value;
    document.getElementById('previewSuccess').style.backgroundColor = elements.colorSuccess.value;
    document.getElementById('previewAccent').style.backgroundColor = elements.colorAccent.value;
    document.getElementById('previewText').style.backgroundColor = elements.colorText.value;
    document.getElementById('previewBackground').style.backgroundColor = elements.colorBackground.value;
    
    // Aplicar cores temporariamente
    applyColors({
        primary: elements.colorPrimary.value,
        secondary: elements.colorSecondary.value,
        success: elements.colorSuccess.value,
        accent: elements.colorAccent.value,
        text: elements.colorText.value,
        background: elements.colorBackground.value
    });
}

function applyColors(colors) {
    // Atualizar as variáveis CSS
    document.documentElement.style.setProperty('--primary', colors.primary);
    document.documentElement.style.setProperty('--secondary', colors.secondary);
    document.documentElement.style.setProperty('--success', colors.success);
    document.documentElement.style.setProperty('--accent', colors.accent);
    document.documentElement.style.setProperty('--text', colors.text);
    document.documentElement.style.setProperty('--background', colors.background);
    
    // Atualizar os inputs de cor
    if (elements.colorPrimary) elements.colorPrimary.value = colors.primary;
    if (elements.colorSecondary) elements.colorSecondary.value = colors.secondary;
    if (elements.colorSuccess) elements.colorSuccess.value = colors.success;
    if (elements.colorAccent) elements.colorAccent.value = colors.accent;
    if (elements.colorText) elements.colorText.value = colors.text;
    if (elements.colorBackground) elements.colorBackground.value = colors.background;
    
    // Atualizar as visualizações
    if (document.getElementById('previewPrimary')) {
        document.getElementById('previewPrimary').style.backgroundColor = colors.primary;
        document.getElementById('previewSecondary').style.backgroundColor = colors.secondary;
        document.getElementById('previewSuccess').style.backgroundColor = colors.success;
        document.getElementById('previewAccent').style.backgroundColor = colors.accent;
        document.getElementById('previewText').style.backgroundColor = colors.text;
        document.getElementById('previewBackground').style.backgroundColor = colors.background;
    }
}

function saveColors() {
    const colorSettings = {
        primary: elements.colorPrimary.value,
        secondary: elements.colorSecondary.value,
        success: elements.colorSuccess.value,
        accent: elements.colorAccent.value,
        text: elements.colorText.value,
        background: elements.colorBackground.value
    };
    
    localStorage.setItem('colorSettings', JSON.stringify(colorSettings));
    showNotification('Cores salvas com sucesso!', 'success');
}

function resetColors() {
    /* @tweakable Default color scheme */
    const defaultColors = {
        primary: '#4361ee',
        secondary: '#3a0ca3',
        success: '#4cc9f0',
        accent: '#7209b7',
        text: '#2b2d42',
        background: '#ffffff'
    };
    
    applyColors(defaultColors);
    localStorage.setItem('colorSettings', JSON.stringify(defaultColors));
    showNotification('Cores restauradas para os padrões!', 'success');
}

function handleBannerUpload(e, index) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            bannerImages[index] = event.target.result;
            document.getElementById(`bannerPreview${index+1}`).style.backgroundImage = `url(${bannerImages[index]})`;
        };
        reader.readAsDataURL(file);
    }
}

function handleEbookUpload(e) {
    const file = e.target.files[0];
    if (file) {
        if (file.type !== 'application/pdf') {
            showNotification('Por favor, selecione um arquivo PDF.', 'error');
            return;
        }
        
        if (file.size > 10 * 1024 * 1024) { // 10MB limit
            showNotification('O arquivo deve ter no máximo 10MB.', 'error');
            return;
        }
        
        // Mostrar barra de progresso
        elements.uploadProgressContainer.style.display = 'block';
        elements.uploadProgressBar.style.width = '0%';
        elements.uploadProgressText.textContent = '0%';
        
        // Simular upload com progresso
        let progress = 0;
        const interval = setInterval(() => {
            progress += 5;
            elements.uploadProgressBar.style.width = `${progress}%`;
            elements.uploadProgressText.textContent = `${progress}%`;
            
            if (progress >= 100) {
                clearInterval(interval);
                
                const reader = new FileReader();
                reader.onload = function(event) {
                    ebookFile = event.target.result;
                    localStorage.setItem('ebookFile', ebookFile);
                    
                    // Atualizar configurações do e-book
                    if (!elements.ebookTitle.value) {
                        elements.ebookTitle.value = file.name.replace('.pdf', '');
                    }
                    
                    showNotification('E-book carregado com sucesso!', 'success');
                };
                reader.readAsDataURL(file);
            }
        }, 100);
    }
}

function saveEbookConfig() {
    if (!ebookFile) {
        showNotification('Por favor, faça upload de um arquivo PDF primeiro.', 'error');
        return;
    }
    
    // Salvar configurações do e-book
    ebookConfig = {
        title: elements.ebookTitle.value,
        message: elements.ebookMessage.value
    };
    
    localStorage.setItem('ebookConfig', JSON.stringify(ebookConfig));
    
    showNotification('Configurações do e-book salvas com sucesso!', 'success');
}

function applyBannerImages() {
    for (let i = 0; i < 3; i++) {
        if (bannerImages[i]) {
            elements.bannerSlides[i].style.backgroundImage = `url(${bannerImages[i]})`;
            document.getElementById(`bannerPreview${i+1}`).style.backgroundImage = `url(${bannerImages[i]})`;
        }
    }
}

function saveBannerConfig() {
    const bannerSettings = {
        images: bannerImages,
        interval: elements.bannerInterval.value
    };
    
    localStorage.setItem('bannerSettings', JSON.stringify(bannerSettings));
    
    // Reiniciar o banner
    clearInterval(bannerIntervalId);
    startBannerRotation();
    
    showNotification('Configurações do banner salvas com sucesso!', 'success');
}

function startBannerRotation() {
    const bannerSettings = localStorage.getItem('bannerSettings');
    /* @tweakable Default banner rotation interval in seconds */
    let interval = 5; // segundos
    
    if (bannerSettings) {
        const settings = JSON.parse(bannerSettings);
        interval = settings.interval || 5;
        
        // Aplicar imagens
        if (settings.images) {
            bannerImages = settings.images;
            applyBannerImages();
        }
    }
    
    // Iniciar rotação apenas se houver pelo menos uma imagem
    if (bannerImages.filter(img => img).length === 0) {
        elements.bannerContainer.style.display = 'none';
        return;
    }
    
    elements.bannerContainer.style.display = 'block';
    
    // Iniciar rotação
    let currentSlide = 0;
    
    // Mostrar o primeiro slide
    if (bannerImages[0]) {
        elements.bannerSlides[0].classList.add('active');
    }
    
    bannerIntervalId = setInterval(() => {
        if (bannerImages.filter(img => img).length < 2) return;
        
        elements.bannerSlides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % 3;
        
        // Pular slides sem imagem
        let attempts = 0;
        while (!bannerImages[currentSlide] && attempts < 3) {
            currentSlide = (currentSlide + 1) % 3;
            attempts++;
        }
        
        elements.bannerSlides[currentSlide].classList.add('active');
    }, interval * 1000);
}

function changePassword(e) {
    e.preventDefault();
    
    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (currentPassword !== adminPassword) {
        showNotification('Senha atual incorreta.', 'error');
        return;
    }
    
    if (newPassword !== confirmPassword) {
        showNotification('As senhas não coincidem.', 'error');
        return;
    }
    
    adminPassword = newPassword;
    localStorage.setItem('adminPassword', newPassword);
    
    showNotification('Senha alterada com sucesso!', 'success');
    document.getElementById('currentPassword').value = '';
    document.getElementById('newPassword').value = '';
    document.getElementById('confirmPassword').value = '';
}

function loadClients() {
    filterClients();
}

function filterClients() {
    const searchTerm = elements.clientSearch.value.toLowerCase();
    const filteredClients = clients.filter(client => 
        client.nome.toLowerCase().includes(searchTerm) ||
        client.whatsapp.toLowerCase().includes(searchTerm) ||
        client.email.toLowerCase().includes(searchTerm)
    );
    
    displayClients(filteredClients);
}

function displayClients(clientsToDisplay) {
    elements.clientList.innerHTML = '';
    
    if (clientsToDisplay.length === 0) {
        elements.clientList.innerHTML = '<p style="padding: 15px; text-align: center; font-size: 14px;">Nenhum cliente encontrado.</p>';
        return;
    }
    
    clientsToDisplay.forEach(client => {
        const clientItem = document.createElement('div');
        clientItem.className = 'client-item';
        clientItem.innerHTML = `
            <h3 style="font-size: 16px; margin-bottom: 8px;">${client.nome}</h3>
            <p style="font-size: 14px; margin-bottom: 5px;"><i class="fas fa-phone"></i> ${client.whatsapp}</p>
            <p style="font-size: 14px; margin-bottom: 5px;"><i class="fas fa-envelope"></i> ${client.email}</p>
            <p style="font-size: 12px; color: #6c757d;"><i class="fas fa-calendar"></i> ${client.data}</p>
        `;
        elements.clientList.appendChild(clientItem);
    });
}

function exportToPDF() {
    if (clients.length === 0) {
        showNotification('Nenhum dado para exportar.', 'warning');
        return;
    }
    
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Título
    doc.setFontSize(20);
    doc.text('Relatório de Clientes', 105, 15, { align: 'center' });
    
    // Data de emissão
    doc.setFontSize(12);
    doc.text(`Emitido em: ${new Date().toLocaleString('pt-BR')}`, 105, 25, { align: 'center' });
    
    // Cabeçalhos da tabela
    const headers = [['Nome', 'WhatsApp', 'E-mail', 'Data de Cadastro']];
    
    // Dados da tabela
    const data = clients.map(client => [
        client.nome,
        client.whatsapp,
        client.email,
        client.data
    ]);
    
    // Gerar tabela
    doc.autoTable({
        head: headers,
        body: data,
        startY: 35,
        theme: 'grid',
        styles: { fontSize: 10 },
        headStyles: { fillColor: [67, 97, 238] }
    });
    
    // Salvar o PDF
    doc.save('clientes.pdf');
    
    showNotification('PDF exportado com sucesso!', 'success');
}

function exportToCSV() {
    if (clients.length === 0) {
        showNotification('Nenhum dado para exportar.', 'warning');
        return;
    }
    
    let csvContent = "Nome,WhatsApp,E-mail,Data\n";
    clients.forEach(client => {
        csvContent += `"${client.nome}","${client.whatsapp}","${client.email}","${client.data}"\n`;
    });
    
    const encodedUri = encodeURI("data:text/csv;charset=utf-8," + csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "clientes.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showNotification('Dados exportados com sucesso!', 'success');
}

function deleteAllData() {
    if (confirm('Tem certeza que deseja excluir TODOS os dados? Esta ação não pode ser desfeita.')) {
        clients = [];
        localStorage.removeItem('clients');
        filterClients();
        showNotification('Todos os dados foram excluídos.', 'success');
    }
}

function sendRecoveryCode() {
    const recoveryWhatsApp = document.getElementById('recoveryWhatsApp').value;
    const savedRecoveryWhatsApp = localStorage.getItem('recoveryWhatsApp');
    
    if (!recoveryWhatsApp) {
        showNotification('Por favor, informe o número de WhatsApp para recuperação.', 'error');
        return;
    }
    
    if (recoveryWhatsApp !== savedRecoveryWhatsApp) {
        showNotification('Número de WhatsApp não configurado para recuperação.', 'error');
        return;
    }
    
    // Gerar código de 4 dígitos
    recoveryCode = Math.floor(1000 + Math.random() * 9000).toString();
    
    // CORREÇÃO: Abrir WhatsApp com o código formatado
    const formattedNumber = recoveryWhatsApp.replace(/\D/g, '');
    const message = `*RECUPERAÇÃO DE SENHA ADMINISTRATIVA*%0A%0ACódigo de recuperação: *${recoveryCode}*%0A%0ADigite este código no sistema para redefinir sua senha.`;
    window.open(`https://wa.me/${formattedNumber}?text=${message}`, '_blank');
    
    // Mostrar modal para inserir o código
    elements.recoveryModal.style.display = 'none';
    elements.recoveryCodeModal.style.display = 'flex';
    
    showNotification('Código enviado via WhatsApp. Verifique suas mensagens.', 'success');
}

function verifyRecoveryCode() {
    const inputCode = document.getElementById('inputRecoveryCode').value;
    
    if (inputCode === recoveryCode) {
        // Redefinir senha para padrão
        adminPassword = 'admin123';
        localStorage.setItem('adminPassword', adminPassword);
        
        showNotification('Senha redefinida para: admin123. Você pode alterá-la nas configurações.', 'success');
        elements.recoveryCodeModal.style.display = 'none';
        
        // Limpar código
        recoveryCode = '';
        document.getElementById('inputRecoveryCode').value = '';
    } else {
        showNotification('Código incorreto. Tente novamente.', 'error');
    }
}

