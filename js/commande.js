// Configuration de l'API
const API_URL = "http://localhost:5000/commande";
const USER_API_URL = "http://localhost:5000/user";

// Variables globales
let allCommandes = [];
let users = [];

/**
 * Récupère la liste des utilisateurs
 */
async function fetchUsers() {
    try {
        const res = await fetch(USER_API_URL, {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        });
        
        if (!res.ok) {
            throw new Error("Erreur lors du chargement des utilisateurs");
        }
        
        const data = await res.json();
        users = data.users || [];
    } catch (err) {
        console.error("Erreur fetchUsers:", err);
    }
}

/**
 * Charge toutes les commandes depuis l'API
 */
async function loadCommandes() {
    try {
        showLoading();
        hideError();
        
        const token = localStorage.getItem("token");
        const res = await fetch(API_URL, {
            headers: {
                "Authorization": `Bearer ${token}`
            }
        });

        if (!res.ok) {
            throw new Error("Erreur lors du chargement des commandes");
        }

        const data = await res.json();
        allCommandes = data.commandes || [];
        updateStats();
        displayCommandes(allCommandes);

    } catch (err) {
        console.error("Erreur loadCommandes:", err);
        showError("Impossible de charger les commandes. Vérifiez votre connexion.");
    }
}

/**
 * Affiche les commandes dans le DOM
 * @param {Array} commandes - Liste des commandes à afficher
 */
function displayCommandes(commandes) {
    const container = document.getElementById("commandesList");
    container.innerHTML = "";

    if (!commandes || commandes.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="12" y1="8" x2="12" y2="12"/>
                    <line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                <h2>Aucune commande trouvée</h2>
                <p>Il n'y a aucune commande correspondant à vos critères.</p>
            </div>
        `;
        return;
    }

    commandes.forEach(commande => {
        const card = createCommandeCard(commande);
        container.appendChild(card);
    });
}

/**
 * Crée une carte de commande
 * @param {Object} commande - Objet commande
 * @returns {HTMLElement} - Élément DOM de la carte
 */
function createCommandeCard(commande) {
    const card = document.createElement("div");
    card.className = "commande-card";
    
    // Récupérer l'utilisateur correspondant
    const user = users.find(u => u.id === commande.userId);
    const clientName = user ? `${user.nom} ${user.prenom}` : 'Client inconnu';
    
    // Gérer le statut
    const currentStatus = commande.status || 'en-attente';
    const statusLabels = {
        'en-attente': 'En attente',
        'validee': 'Validée',
        'livree': 'Livrée'
    };

    card.innerHTML = `
        <span class="status-badge status-${currentStatus}">${statusLabels[currentStatus] || 'En attente'}</span>
        <div class="commande-header">
            <div class="info-item">
                <span class="info-label">ID Commande</span>
                <span class="info-value">#${commande.id}</span>
            </div>
            <div class="info-item">
                <span class="info-label">Client</span>
                <span class="info-value">${clientName}</span>
            </div>
            <div class="info-item">
                <span class="info-label">Date</span>
                <span class="info-value">${formatDate(commande.date || commande.createdAt || new Date())}</span>
            </div>
            <div class="info-item">
                <span class="info-label">Total</span>
                <span class="total-badge">${formatPrice(commande.total)} FCFA</span>
            </div>
        </div>
        <div class="commande-details" id="details-${commande.id}">
            <!-- Les détails seront chargés dynamiquement -->
        </div>
        <div class="actions">
            <button class="btn-detail" onclick="toggleDetails(${commande.id})">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                    <circle cx="12" cy="12" r="3"/>
                </svg>
                Voir détails
            </button>
            <button class="btn-secondary" onclick="changeStatus(${commande.id})">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                </svg>
                Modifier statut
            </button>
        </div>
    `;

    return card;
}

/**
 * Affiche ou masque les détails d'une commande
 * @param {number} id - ID de la commande
 */
function toggleDetails(id) {
    const details = document.getElementById(`details-${id}`);
    const btn = event.target.closest('button');
    
    // Trouver la commande correspondante
    const commande = allCommandes.find(cmd => cmd.id === id);
    
    if (details.style.display === "block") {
        // Masquer les détails
        details.style.display = "none";
        btn.classList.remove('active');
        btn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
            </svg>
            Voir détails
        `;
    } else {
        // Afficher les détails
        if (commande && commande.ligneCommande && commande.ligneCommande.length > 0) {
            // Générer le HTML des détails avec les données réelles
            details.innerHTML = `
                <h3 style="margin-bottom: 12px; color: #333;">Articles commandés</h3>
                ${commande.ligneCommande.map(item => `
                    <div class="detail-item">
                        <div>
                            <div class="detail-name">${item.nomArticle}</div>
                            <div class="detail-quantity">Quantité: ${item.quantite}</div>
                        </div>
                        <div class="detail-price">${formatPrice(item.prix * item.quantite)} FCFA</div>
                    </div>
                `).join("")}
                <div style="margin-top: 16px; padding-top: 16px; border-top: 2px solid #e5e7eb;">
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <strong style="font-size: 16px; color: #333;">Total de la commande:</strong>
                        <span style="font-size: 20px; font-weight: bold; color: #059669;">${formatPrice(commande.total)} FCFA</span>
                    </div>
                </div>
            `;
        } else {
            details.innerHTML = `<p style="color: #666; padding: 12px;">Aucun article dans cette commande</p>`;
        }
        
        details.style.display = "block";
        btn.classList.add('active');
        btn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/>
                <line x1="1" y1="1" x2="23" y2="23"/>
            </svg>
            Masquer détails
        `;
    }
}

/**
 * Change le statut d'une commande
 * @param {number} id - ID de la commande
 */
async function changeStatus(id) {
    const commande = allCommandes.find(cmd => cmd.id === id);
    if (!commande) return;

    const statuses = ['en-attente', 'validee', 'livree'];
    const currentStatus = commande.status || 'en-attente';
    const currentIndex = statuses.indexOf(currentStatus);
    const nextStatus = statuses[(currentIndex + 1) % statuses.length];

    try {
        const token = localStorage.getItem("token");
        const res = await fetch(`${API_URL}/${id}`, {
            method: 'PATCH',
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ status: nextStatus })
        });

        if (res.ok) {
            // Mise à jour locale immédiate pour une meilleure UX
            commande.status = nextStatus;
            displayCommandes(allCommandes);
            // Puis recharger pour synchroniser
            setTimeout(() => loadCommandes(), 500);
        } else {
            showError("Impossible de modifier le statut de la commande");
        }
    } catch (err) {
        console.error("Erreur changeStatus:", err);
        showError("Erreur lors de la modification du statut");
    }
}

/**
 * Met à jour les statistiques
 */
function updateStats() {
    const totalCommandes = allCommandes.length;
    const totalRevenu = allCommandes.reduce((sum, cmd) => sum + (cmd.total || 0), 0);
    
    document.getElementById('totalCommandes').textContent = totalCommandes;
    document.getElementById('totalRevenu').textContent = formatPrice(totalRevenu) + ' FCFA';
}

/**
 * Filtre et trie les commandes
 */
function filterAndSort() {
    let filtered = [...allCommandes];
    
    // Filtre de recherche
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    if (searchTerm) {
        filtered = filtered.filter(cmd => {
            const user = users.find(u => u.id === cmd.userId);
            const clientName = user ? `${user.nom} ${user.prenom}`.toLowerCase() : '';
            const clientEmail = user?.email?.toLowerCase() || '';
            
            return cmd.id.toString().includes(searchTerm) ||
                   clientName.includes(searchTerm) ||
                   clientEmail.includes(searchTerm);
        });
    }
    
    // Filtre de statut
    const statusFilter = document.getElementById('filterStatus').value;
    if (statusFilter) {
        filtered = filtered.filter(cmd => (cmd.status || 'en-attente') === statusFilter);
    }
    
    // Tri
    const sortBy = document.getElementById('sortBy').value;
    filtered.sort((a, b) => {
        switch(sortBy) {
            case 'date-asc':
                return new Date(a.date || a.createdAt || 0) - new Date(b.date || b.createdAt || 0);
            case 'date-desc':
                return new Date(b.date || b.createdAt || 0) - new Date(a.date || a.createdAt || 0);
            case 'total-asc':
                return (a.total || 0) - (b.total || 0);
            case 'total-desc':
                return (b.total || 0) - (a.total || 0);
            default:
                return 0;
        }
    });
    
    displayCommandes(filtered);
}

/**
 * Formate une date
 * @param {Date|string} date - Date à formater
 * @returns {string} - Date formatée
 */
function formatDate(date) {
    const d = new Date(date);
    if (isNaN(d.getTime())) {
        return 'Date invalide';
    }
    return d.toLocaleDateString('fr-FR', { 
        day: '2-digit', 
        month: 'short', 
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

/**
 * Formate un prix
 * @param {number} price - Prix à formater
 * @returns {string} - Prix formaté
 */
function formatPrice(price) {
    return new Intl.NumberFormat('fr-FR').format(price || 0);
}

/**
 * Affiche l'état de chargement
 */
function showLoading() {
    document.getElementById('commandesList').innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            <p>Chargement des commandes...</p>
        </div>
    `;
}

/**
 * Affiche un message d'erreur
 * @param {string} message - Message à afficher
 */
function showError(message) {
    const errorDiv = document.getElementById('errorMessage');
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
    
    // Masquer l'erreur après 5 secondes
    setTimeout(() => {
        hideError();
    }, 5000);
}

/**
 * Masque le message d'erreur
 */
function hideError() {
    document.getElementById('errorMessage').style.display = 'none';
}

/**
 * Initialisation au chargement de la page
 */
async function init() {
    // Charger les utilisateurs d'abord
    await fetchUsers();
    
    // Event listeners
    document.getElementById('searchInput').addEventListener('input', filterAndSort);
    document.getElementById('filterStatus').addEventListener('change', filterAndSort);
    document.getElementById('sortBy').addEventListener('change', filterAndSort);

    // Charger les commandes
    loadCommandes();

    // Auto-refresh toutes les 30 secondes
    setInterval(() => {
        fetchUsers();
        loadCommandes();
    }, 30000);
}

// Démarrer l'application quand le DOM est prêt
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}