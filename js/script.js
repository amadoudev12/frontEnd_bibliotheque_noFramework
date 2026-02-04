// DONNÉES DES LIVRES PAR NIVEAU
const booksData = {
    PrimairesSuperNova: [
        {
            id: 1,
            nom: "Mathématiques CP1",
            description: "Manuel de mathématiques pour le Cours Préparatoire 1",
            prix: 3000,
            classe: "CP1",
            image: "./images/default-book.jpg" // Image par défaut
        },
        {
            id: 2,
            nom: "Mathématiques CP2",
            description: "Manuel de mathématiques pour le Cours Préparatoire 2",
            prix: 3000,
            classe: "CP2",
            image: "./images/default-book.jpg"
        },
        {
            id: 3,
            nom: "Français CP1",
            description: "Lecture, écriture et langage pour le CP1",
            prix: 2800,
            classe: "CP1",
            image: "./images/default-book.jpg"
        },
        {
            id: 4,
            nom: "Français CP2",
            description: "Lecture et expression écrite pour le CP2",
            prix: 2800,
            classe: "CP2",
            image: "./images/default-book.jpg"
        },
        {
            id: 5,
            nom: "Mathématiques CE1",
            description: "Calculs et problèmes pour le CE1",
            prix: 3500,
            classe: "CE1",
            image: "./images/default-book.jpg"
        },
        {
            id: 6,
            nom: "Français CE1",
            description: "Grammaire et compréhension pour le CE1",
            prix: 3300,
            classe: "CE1",
            image: "./images/default-book.jpg"
        },
        {
            id: 7,
            nom: "Mathématiques CE2",
            description: "Manuel de mathématiques pour le CE2",
            prix: 3800,
            classe: "CE2",
            image: "./images/default-book.jpg"
        },
        {
            id: 8,
            nom: "Français CE2",
            description: "Français : lecture, conjugaison et grammaire",
            prix: 3600,
            classe: "CE2",
            image: "./images/default-book.jpg"
        },
        {
            id: 9,
            nom: "Mathématiques CM1",
            description: "Mathématiques avancées pour le CM1",
            prix: 4200,
            classe: "CM1",
            image: "./images/default-book.jpg"
        },
        {
            id: 10,
            nom: "Français CM1",
            description: "Étude de la langue et expression écrite CM1",
            prix: 4000,
            classe: "CM1",
            image: "./images/default-book.jpg"
        },
        {
            id: 11,
            nom: "Mathématiques CM2",
            description: "Préparation à l'entrée en 6ème – mathématiques",
            prix: 4500,
            classe: "CM2",
            image: "./images/default-book.jpg"
        },
        {
            id: 12,
            nom: "Français CM2",
            description: "Lecture, grammaire et rédaction CM2",
            prix: 4300,
            classe: "CM2",
            image: "./images/default-book.jpg"
        }
    ],
    CollegeSupernova: [
        {
            id: 13,
            nom: "Mathématiques 6ème",
            description: "Manuel de mathématiques conforme au programme de 6ème",
            prix: 6000,
            classe: "6ème",
            image: "./images/default-book.jpg"
        },
        {
            id: 14,
            nom: "Français 6ème",
            description: "Grammaire, conjugaison et compréhension écrite",
            prix: 5800,
            classe: "6ème",
            image: "./images/default-book.jpg"
        },
        {
            id: 15,
            nom: "Sciences de la Vie et de la Terre 6ème",
            description: "Découverte du monde vivant et de l'environnement",
            prix: 6200,
            classe: "6ème",
            image: "./images/default-book.jpg"
        },
        {
            id: 16,
            nom: "Mathématiques 5ème",
            description: "Cours et exercices de mathématiques pour la 5ème",
            prix: 6500,
            classe: "5ème",
            image: "./images/default-book.jpg"
        },
        {
            id: 17,
            nom: "Français 5ème",
            description: "Lecture, expression écrite et orale",
            prix: 6300,
            classe: "5ème",
            image: "./images/default-book.jpg"
        },
        {
            id: 18,
            nom: "Physique-Chimie 5ème",
            description: "Introduction à la physique et à la chimie",
            prix: 6700,
            classe: "5ème",
            image: "./images/default-book.jpg"
        },
        {
            id: 19,
            nom: "Mathématiques 4ème",
            description: "Algèbre, géométrie et problèmes",
            prix: 7000,
            classe: "4ème",
            image: "./images/default-book.jpg"
        },
        {
            id: 20,
            nom: "Français 4ème",
            description: "Analyse de textes et production écrite",
            prix: 6800,
            classe: "4ème",
            image: "./images/default-book.jpg"
        },
        {
            id: 21,
            nom: "Physique-Chimie 4ème",
            description: "Électricité, chimie et expériences",
            prix: 7200,
            classe: "4ème",
            image: "./images/default-book.jpg"
        },
        {
            id: 22,
            nom: "Mathématiques 3ème",
            description: "Préparation au BEPC – mathématiques",
            prix: 7500,
            classe: "3ème",
            image: "./images/default-book.jpg"
        },
        {
            id: 23,
            nom: "Français 3ème",
            description: "Préparation au BEPC – français",
            prix: 7300,
            classe: "3ème",
            image: "./images/default-book.jpg"
        },
        {
            id: 24,
            nom: "Physique-Chimie 3ème",
            description: "Révisions et exercices pour le BEPC",
            prix: 7800,
            classe: "3ème",
            image: "./images/default-book.jpg"
        }
    ],
    LyceeSupernova: [
        {
            id: 25,
            nom: "Mathématiques Seconde",
            description: "Manuel de mathématiques pour la classe de seconde",
            prix: 9000,
            classe: "Seconde",
            image: "./images/default-book.jpg"
        },
        {
            id: 26,
            nom: "Français Seconde",
            description: "Étude de textes, grammaire et expression écrite",
            prix: 8500,
            classe: "Seconde",
            image: "./images/default-book.jpg"
        },
        {
            id: 27,
            nom: "Physique-Chimie Seconde",
            description: "Notions de base en physique et chimie",
            prix: 9200,
            classe: "Seconde",
            image: "./images/default-book.jpg"
        },
        {
            id: 28,
            nom: "Mathématiques Première",
            description: "Mathématiques générales pour la classe de première",
            prix: 10000,
            classe: "Première",
            image: "./images/default-book.jpg"
        },
        {
            id: 29,
            nom: "Physique-Chimie Première",
            description: "Cours et exercices de physique-chimie",
            prix: 9800,
            classe: "Première",
            image: "./images/default-book.jpg"
        },
        {
            id: 30,
            nom: "SVT Première",
            description: "Sciences de la Vie et de la Terre – programme de première",
            prix: 9700,
            classe: "Première",
            image: "./images/default-book.jpg"
        },
        {
            id: 31,
            nom: "Mathématiques Terminale",
            description: "Préparation au baccalauréat – mathématiques",
            prix: 11000,
            classe: "Terminale",
            image: "./images/default-book.jpg"
        },
        {
            id: 32,
            nom: "Physique-Chimie Terminale",
            description: "Préparation au baccalauréat – physique-chimie",
            prix: 10800,
            classe: "Terminale",
            image: "./images/default-book.jpg"
        },
        {
            id: 33,
            nom: "SVT Terminale",
            description: "Révisions et exercices pour le BAC",
            prix: 10500,
            classe: "Terminale",
            image: "./images/default-book.jpg"
        },
        {
            id: 34,
            nom: "Philosophie Terminale",
            description: "Cours et méthodes pour la philosophie au BAC",
            prix: 9500,
            classe: "Terminale",
            image: "./images/default-book.jpg"
        }
    ]
};
const token = localStorage.getItem('token')
const login_button = document.querySelector('.login-button')

if (token !== undefined && login_button) {
    login_button.style.display = 'none'
}

// VARIABLES GLOBALES
let books = [];
let cart = {};
let quantities = {};
let totalPrice = 0;
const CART_STORAGE_KEY = "supernova_cart"
// Configuration de l'API
const API_CONFIG = {
    baseURL: 'http://localhost:5000',
    endpoints: {
        createCommande: '/commande/create-commande'
    }
};

function saveCartToLocalStorage() {
    try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
        console.log('Panier sauvegardé dans localStorage');
    } catch (error) {
        console.error('Erreur lors de la sauvegarde du panier:', error);
    }
}

//Vide le panier du localStorage
function clearCartFromLocalStorage() {
    try {
        localStorage.removeItem(CART_STORAGE_KEY);
        console.log('Panier vidé du localStorage');
    } catch (error) {
        console.error('Erreur lors du vidage du panier:', error);
    }
}
/**
 * Charge le panier depuis localStorage
 */
function loadCartFromLocalStorage() {
    try {
        const savedCart = localStorage.getItem(CART_STORAGE_KEY);
        if (savedCart) {
            cart = JSON.parse(savedCart);
            console.log('Panier chargé depuis localStorage:', cart);
        } else {
            cart = {};
            console.log('Aucun panier sauvegardé');
        }
    } catch (error) {
        console.error('Erreur lors du chargement du panier:', error);
        cart = {};
    }
}

// INITIALISATION
function init() {
    // verifyConnexion();
    loadBooksForLevel();
    loadCartFromLocalStorage();
    renderBooks();
    updateCart();
}

/**
 * Charge les livres selon le niveau spécifié dans data-level
 */
function loadBooksForLevel() {
    const bodyLevel = document.body.dataset.level;
    
    if (!bodyLevel) {
        console.error('Aucun niveau spécifié dans data-level du body');
        showToast('Erreur: Niveau non spécifié', 'error');
        return;
    }
    
    books = booksData[bodyLevel];
    
    if (!Array.isArray(books)) {
        console.error(`Niveau "${bodyLevel}" non trouvé dans booksData`);
        showToast('Erreur: Niveau invalide', 'error');
        books = [];
        return;
    }
    
    console.log(`Chargé ${books.length} livres pour le niveau: ${bodyLevel}`);
}


// AFFICHAGE DES LIVRES
function renderBooks() {
    const grid = document.getElementById('booksGrid');
    
    if (!grid) {
        console.error('Element #booksGrid non trouvé');
        return;
    }
    
    if (!books || books.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: #6b7280;">
                <p style="font-size: 18px;">Aucun livre disponible pour ce niveau.</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = books.map(book => createBookCard(book)).join('');
    
    // Initialiser les quantités
    books.forEach(book => {
        quantities[book.id] = 1;
    });
}

/**
 * Crée le HTML d'une carte de livre
 */
function createBookCard(book) {
    return `
        <div class="book-card">
            <div class="book-content">
                <h3 class="book-title">${book.nom}</h3>
                <div class="book-author">SuperNova</div>
                <p class="book-description">${book.description}</p>
                <div class="book-footer">
                    <div>
                        <div class="price-label">Prix</div>
                        <div class="book-price">${formatPrice(book.prix)} FCFA</div>
                    </div>
                </div>
                <div class="quantity-section" id="qty-${book.id}">
                    <div class="quantity-wrapper">
                        <div class="quantity-control">
                            <button class="qty-btn" onclick="changeQty(${book.id}, -1)" aria-label="Diminuer la quantité">−</button>
                            <input type="number" 
                                    class="quantity-input" 
                                    id="input-${book.id}" 
                                    value="1" 
                                    min="1" 
                                    readonly>
                            <button class="qty-btn" onclick="changeQty(${book.id}, 1)" aria-label="Augmenter la quantité">+</button>
                        </div>
                        <button class="btn btn-validate" onclick="validateQuantity(${book.id})">
                            Valider
                        </button>
                    </div>
                </div>
                <button class="btn btn-add" onclick="showQuantityInput(${book.id})">
                    <span>🛒</span>
                    <span>Ajouter au panier</span>
                </button>
            </div>
        </div>
    `;
}

// ========================================
// GESTION DES QUANTITÉS
// ========================================
/**
 * Modifie la quantité d'un livre
 */
function changeQty(bookId, delta) {
    const input = document.getElementById(`input-${bookId}`);
    
    if (!input) {
        console.error(`Input #input-${bookId} non trouvé`);
        return;
    }
    
    let newValue = (quantities[bookId] || 1) + delta;
    newValue = Math.max(1, newValue); // Minimum 1
    
    quantities[bookId] = newValue;
    input.value = newValue;
}

/**
 * Affiche la section de sélection de quantité
 */
function showQuantityInput(bookId) {
    const qtySection = document.getElementById(`qty-${bookId}`);
    
    if (!qtySection) {
        console.error(`Section #qty-${bookId} non trouvée`);
        return;
    }
    
    qtySection.classList.add('active');
}

/**
 * Valide et ajoute la quantité au panier
 */
function validateQuantity(bookId) {
    const quantity = quantities[bookId] || 1;
    const book = books.find(b => b.id === bookId);
    
    if (!book) {
        console.error(`Livre avec id ${bookId} non trouvé`);
        showToast('Erreur: Livre non trouvé', 'error');
        return;
    }
    
    // Ajouter ou mettre à jour le panier
    if (cart[bookId]) {
        cart[bookId].quantity += quantity;
    } else {
        cart[bookId] = {
            id: book.id,
            nom: book.nom,
            prix: book.prix,
            image: book.image,
            quantity: quantity
        };
    }
    // Sauvegarder dans localStorage
    saveCartToLocalStorage();


    updateCart();
    showToast(`${quantity} × "${book.nom}" ajouté au panier`);
    
    // Réinitialiser l'interface
    const qtySection = document.getElementById(`qty-${bookId}`);
    if (qtySection) {
        qtySection.classList.remove('active');
    }
    
    quantities[bookId] = 1;
    const input = document.getElementById(`input-${bookId}`);
    if (input) {
        input.value = 1;
    }
}

function updateCart() {
    const cartItems = document.getElementById('cartItems');
    const cartFooter = document.getElementById('cartFooter');
    const cartBadge = document.getElementById('cartBadge');
    
    if (!cartItems || !cartFooter || !cartBadge) {
        console.error('Éléments du panier non trouvés');
        return;
    }
    
    // Calculer les totaux
    const totalItems = Object.values(cart).reduce((sum, item) => sum + item.quantity, 0);
    totalPrice = Object.values(cart).reduce((sum, item) => sum + (item.prix * item.quantity), 0);
    
    // Mettre à jour le badge
    cartBadge.textContent = totalItems;
    
    // Panier vide
    if (totalItems === 0) {
        cartItems.innerHTML = `
            <div style="text-align: center; padding: 60px 20px; color: #6b7280;">
                <div style="font-size: 64px; margin-bottom: 16px;">🛒</div>
                <div style="font-size: 18px; font-weight: 500;">Votre panier est vide</div>
            </div>
        `;
        cartFooter.innerHTML = '';
        return;
    }
    
    // Afficher les articles
    cartItems.innerHTML = Object.values(cart).map(item => createCartItem(item)).join('');
    
    // Afficher le footer avec le total
    cartFooter.innerHTML = `
        <div style="padding: 20px; border-top: 2px solid #e5e7eb; background: white;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
                <span style="font-size: 18px; font-weight: 600;">Total</span>
                <span style="font-size: 24px; font-weight: 700; color: #059669;">${formatPrice(totalPrice)} FCFA</span>
            </div>
            <button onclick="createCommande()" 
                    style="width: 100%; padding: 14px; background: linear-gradient(135deg, #059669 0%, #047857 100%); color: white; border: none; border-radius: 8px; font-weight: 600; cursor: pointer; font-size: 16px;">
                Valider la commande (${totalItems} article${totalItems > 1 ? 's' : ''})
            </button>
        </div>
    `;
}

/**
 * Crée le HTML d'un article du panier
 */
function createCartItem(item) {
    return `
        <div style="display: flex; gap: 12px; padding: 12px; background: #f9fafb; border-radius: 8px; margin-bottom: 8px;">
            <div style="flex: 1;">
                <div style="font-weight: 600; margin-bottom: 4px;">${item.nom}</div>
                <div style="color: #059669; font-weight: 600;">${formatPrice(item.prix)} FCFA</div>
                <div style="color: #6b7280; font-size: 14px;">Quantité: ${item.quantity}</div>
                <div style="color: #374151; font-size: 14px; font-weight: 500; margin-top: 4px;">
                    Sous-total: ${formatPrice(item.prix * item.quantity)} FCFA
                </div>
            </div>
            <button onclick="removeFromCart(${item.id})" 
                    style="background: none; border: none; color: #ef4444; cursor: pointer; font-size: 20px; padding: 4px;"
                    title="Retirer du panier">
                ×
            </button>
        </div>
    `;
}

//Retire un article du panier
function removeFromCart(bookId) {
    const item = cart[bookId];
    if (!item) return;
    
    delete cart[bookId];
    updateCart();
    showToast(`"${item.nom}" retiré du panier`);
}

//Bascule l'affichage du panier
function toggleCart() {
    const panel = document.getElementById('cartPanel');
    const overlay = document.getElementById('cartOverlay');
    
    if (panel && overlay) {
        panel.classList.toggle('open');
        overlay.classList.toggle('active');
    }
}

//Crée une commande
async function createCommande() {
    const token = localStorage.getItem('token');
    console.log('la fonction est lance')
    if (!token) {
        showToast('Veuillez vous connecter pour passer commande', 'error');
        setTimeout(() => {
            window.location.href = '../login.html';
        }, 1500);
        return;
    }
    
    if (Object.keys(cart).length === 0) {
        showToast('Votre panier est vide', 'error');
        return;
    }
    
    // Préparer les données de la commande
    const commandes = Object.values(cart).map(item => ({
        nomArticle: item.nom,
        quantite: item.quantity,
        prix: item.prix
    }));
    
    const commandeData = {
        total: totalPrice,
        commandes: commandes
    };
    
    console.log('Envoi de la commande:', commandeData);
    
    try {
        const res = await fetch(`${API_CONFIG.baseURL}${API_CONFIG.endpoints.createCommande}`, {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
            },
            body: JSON.stringify(commandeData)
        });
        
        const data = await res.json();
        
        if (res.ok) {
            console.log('Commande créée avec succès:', data);
            showToast(data.message || 'Commande validée avec succès !');
            
            // Vider le panier après succès
            cart = {};
            clearCartFromLocalStorage()
            updateCart();
            toggleCart();
        } else {
            console.error('Erreur lors de la création de la commande:', data);
            showToast(data.message || 'Une erreur est survenue lors de la commande', 'error');
        }
    } catch (err) {
        console.error('Échec de la requête:', err);
        showToast('Erreur de connexion au serveur', 'error');
    }
}


//Affiche une notification toast
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    
    if (!toast || !toastMessage) {
        console.error('Éléments toast non trouvés');
        return;
    }
    
    toastMessage.textContent = message;
    toast.className = `toast show ${type}`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

//Formate un prix avec des espaces pour les milliers

function formatPrice(price) {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}

//Vérifie si l'utilisateur est connecté

// function verifyConnexion() {
//     const token = localStorage.getItem('token');
    
//     if (!token) {
//         console.warn('Aucun token trouvé - redirection vers login');
//         window.location.href = 'login.html';
//     }
// }

// Attendre que le DOM soit chargé
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}