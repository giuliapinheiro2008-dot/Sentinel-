// (script.js)

// Espera o DOM ser totalmente carregado antes de executar
document.addEventListener('DOMContentLoaded', () => {

    // Elementos da DOM
    const homeScreen = document.getElementById('home-screen');
    const registrationModals = document.getElementById('registration-modals');
    const dashboardScreen = document.getElementById('dashboard-screen');
    const accountPanel = document.getElementById('account-panel');
    const alertDetailModal = document.getElementById('alert-detail-modal');

    const userCards = document.querySelectorAll('.user-card');
    const closeButtons = document.querySelectorAll('.btn-close-modal');
    const submitButtons = document.querySelectorAll('.btn-submit-registration');
    const navButtons = document.querySelectorAll('.btn-nav-panel');
    const dashboardPanels = document.querySelectorAll('.dashboard-panel');
    const userDashboards = document.querySelectorAll('.user-dashboard');
    
    const btnOpenAccount = document.getElementById('btn-open-account');
    const btnCloseAccount = document.getElementById('btn-close-account');
    const btnLogout = document.querySelectorAll('#btn-logout, #btn-logout-panel');
    
    const btnEditAccount = document.getElementById('btn-edit-account');
    const btnSaveAccount = document.getElementById('btn-save-account');
    const accountFieldset = document.getElementById('account-fieldset');
    
    const alertButtons = document.querySelectorAll('.btn-open-alert-modal');
    const btnCloseAlertModal = document.querySelector('.btn-close-alert-modal');
    
    const btnContatoLogin = document.getElementById('btn-contato-login');
    const contatoAlertPanel = document.getElementById('contato-alert-panel');
    
    const contactYesRadio = document.getElementById('contact_yes');
    const driverCodeInfo = document.getElementById('driver-code-info');

    let currentUserType = null;
    
    // Regra 2: Abrir modal de cadastro
    userCards.forEach(card => {
        card.addEventListener('click', () => {
            const userType = card.dataset.userType;
            showRegistrationModal(userType);
        });
    });

    function showRegistrationModal(userType) {
        // Esconde todos os formulários
        document.querySelectorAll('.registration-form').forEach(form => {
            form.classList.add('hidden');
        });
        
        // Mostra o formulário correto
        const activeForm = document.getElementById(`form-${userType}`);
        if (activeForm) {
            activeForm.classList.remove('hidden');
            if (registrationModals) registrationModals.classList.remove('hidden');
        }
    }

    // Regra 4: Fechar modais de cadastro
    closeButtons.forEach(button => {
        button.addEventListener('click', () => {
            if (registrationModals) registrationModals.classList.add('hidden');
        });
    });

    // Regra 3 (Motorista): Mostrar cadastro de contato
    if (contactYesRadio) {
        contactYesRadio.addEventListener('change', (e) => {
            if (e.target.checked) {
                if (driverCodeInfo) driverCodeInfo.classList.remove('hidden');
                // Simula abertura do cadastro de contato
                setTimeout(() => showRegistrationModal('contato'), 500);
                // // Em um app real, isso seria uma lógica mais complexa
            }
        });
    }

    // Regra 3 e 5: Simular "Login" / Envio de Cadastro
    submitButtons.forEach(button => {
        button.addEventListener('click', () => {
            const userType = button.dataset.userType;
            // // Ponto onde um backend Python fará autenticação real
            login(userType);
        });
    });

    function login(userType) {
        currentUserType = userType;
        if (homeScreen) homeScreen.classList.add('hidden');
        if (registrationModals) registrationModals.classList.add('hidden');
        if (dashboardScreen) dashboardScreen.classList.remove('hidden');
        
        // Configura o painel principal
        showDashboardPanel('painel'); // Mostrar o painel principal por padrão
        setupUserDashboard(userType);
        setupAccountPanel(userType);
    }

    // Simular Logout
    btnLogout.forEach(button => {
        button.addEventListener('click', () => {
            currentUserType = null;
            if (dashboardScreen) dashboardScreen.classList.add('hidden');
            if (accountPanel) {
                accountPanel.classList.add('hidden');
                accountPanel.classList.add('translate-x-full');
            }
            if (homeScreen) homeScreen.classList.remove('hidden');
        });
    });

    // Regra 7: Navegação do Painel Lateral
    navButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const panelName = button.dataset.panel;
            showDashboardPanel(panelName);
        });
    });

    function showDashboardPanel(panelName) {
        dashboardPanels.forEach(panel => {
            if (panel.id === `panel-${panelName}`) {
                panel.classList.remove('hidden');
            } else {
                panel.classList.add('hidden');
            }
        });
    }
    
    // Regra 5: Configurar o painel de acordo com o usuário
    function setupUserDashboard(userType) {
        userDashboards.forEach(dash => {
            dash.classList.add('hidden');
        });
        
        const activeDashboard = document.getElementById(`dashboard-${userType}`);
        if (activeDashboard) {
            activeDashboard.classList.remove('hidden');
        }

        // Atualiza infos no menu lateral
        const userName = "Usuário " + userType.charAt(0).toUpperCase() + userType.slice(1);
        const userNameDisplay = document.getElementById('user-name-display');
        const userTypeDisplay = document.getElementById('user-type-display');
        
        if (userNameDisplay) userNameDisplay.textContent = userName;
        if (userTypeDisplay) userTypeDisplay.textContent = userType.charAt(0).toUpperCase() + userType.slice(1);
    }
    
    // Regra 4 & 7: Abrir/Fechar Painel de Conta
    if (btnOpenAccount) {
        btnOpenAccount.addEventListener('click', (e) => {
            e.preventDefault();
            if (accountPanel) {
                accountPanel.classList.remove('hidden');
                setTimeout(() => accountPanel.classList.remove('translate-x-full'), 10); // Animação
            }
        });
    }
    
    if (btnCloseAccount) {
        btnCloseAccount.addEventListener('click', () => {
            if (accountPanel) {
                accountPanel.classList.add('translate-x-full');
                setTimeout(() => accountPanel.classList.add('hidden'), 300); // Sincroniza com animação
            }
        });
    }
    
    // Configurar o painel de conta (Regra 5)
    function setupAccountPanel(userType) {
        const vehicleInfo = document.getElementById('account-vehicle-info');
        const historySection = document.getElementById('account-history-section');
        const accountUserType = document.getElementById('account-user-type');
        
        if (accountUserType) accountUserType.textContent = userType.charAt(0).toUpperCase() + userType.slice(1);

        // Motorista vê infos de veículo e histórico completo
        if (userType === 'motorista') {
            if (vehicleInfo) vehicleInfo.classList.remove('hidden');
            if (historySection) historySection.classList.remove('hidden');
        } 
        // Gerente vê histórico, mas não veículo pessoal
        else if (userType === 'gerente') {
            if (vehicleInfo) vehicleInfo.classList.add('hidden');
            if (historySection) historySection.classList.remove('hidden');
        }
        // Outros não veem (simplificado)
        else {
            if (vehicleInfo) vehicleInfo.classList.add('hidden');
            if (historySection) historySection.classList.add('hidden');
        }
    }
    
    // Editar/Salvar Conta
    if (btnEditAccount) {
        btnEditAccount.addEventListener('click', () => {
            if (accountFieldset) {
                accountFieldset.disabled = false;
                accountFieldset.querySelectorAll('input').forEach(input => {
                    input.classList.remove('bg-gray-100');
                    input.classList.add('bg-white');
                });
            }
            btnEditAccount.classList.add('hidden');
            if (btnSaveAccount) btnSaveAccount.classList.remove('hidden');
        });
    }
    
    if (btnSaveAccount) {
        btnSaveAccount.addEventListener('click', () => {
            if (accountFieldset) {
                accountFieldset.disabled = true;
                accountFieldset.querySelectorAll('input').forEach(input => {
                    input.classList.add('bg-gray-100');
                    input.classList.remove('bg-white');
                });
            }
            btnSaveAccount.classList.add('hidden');
            if (btnEditAccount) btnEditAccount.classList.remove('hidden');
            // // Python/Backend salvaria as alterações no banco de dados
        });
    }

    // Regra 5: Abrir Modal de Detalhe de Alerta (Gerente/Emergência)
    alertButtons.forEach(button => {
        button.addEventListener('click', () => {
            const alertType = button.dataset.alertType;
            const modalTitle = document.getElementById('alert-modal-title');
            if (modalTitle) modalTitle.textContent = `Alertas do tipo: ${alertType}`;
            // // Aqui, uma chamada Python/Backend traria a lista de alertas desse tipo
            // // Estamos apenas simulando a abertura de um detalhe
            if (alertDetailModal) alertDetailModal.classList.remove('hidden');
        });
    });
    
    // Regra 4: Fechar Modal de Detalhe de Alerta
    if (btnCloseAlertModal) {
        btnCloseAlertModal.addEventListener('click', () => {
            if (alertDetailModal) alertDetailModal.classList.add('hidden');
        });
    }
    
    // Regra 5: Simulação de login do Contato de Confiança
    if (btnContatoLogin) {
        btnContatoLogin.addEventListener('click', () => {
            // // Python/Backend validaria o código
            if (contatoAlertPanel) contatoAlertPanel.classList.remove('hidden');
        });
    }

}); // Fim do DOMContentLoaded