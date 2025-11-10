// Charger les livres du localStorage
let books = JSON.parse(localStorage.getItem('books')) || [];

// Fonction pour afficher le modal d'emprunt
// Fonction pour afficher le modal d'emprunt
function showModal(bookId) {
    const book = books.find(b => b.id === bookId);  // Trouver le livre cliqué par son ID

    // Vérifier si le livre est en rupture de stock
    if (book.available === 0) {
        alert("Désolé, ce livre est en rupture de stock.");
        return; // Ne pas ouvrir le modal
    }

    // Afficher le modal si le livre est disponible
    const modal = document.getElementById("borrowModal");
    document.getElementById("borrowForm").dataset.bookId = bookId;  // Associer l'ID du livre au formulaire
    modal.style.display = "block";  // Afficher le modal
}


// Fonction pour gérer la soumission du formulaire d'emprunt
function submitForm(event) {
    event.preventDefault();

    const bookId = document.getElementById("borrowForm").dataset.bookId;
    const book = books.find(b => b.id === parseInt(bookId));

    // Vérifier si le livre est en rupture de stock
    if (book.available === 0) {
        alert("Désolé, il n'y a plus d'exemplaires disponibles pour ce livre.");
        closeModal();  // Fermer le modal immédiatement
        return;  // Ne pas effectuer l'emprunt
    }

    // Récupérer les informations du formulaire
    const cin = document.getElementById("cin").value;
    const email = document.getElementById("email").value;
    const phone = document.getElementById("phone").value;
    const duration = document.getElementById("duration").value;

    // Décrémenter le nombre d'exemplaires disponibles
    book.available -= 1;

    // Sauvegarder les livres modifiés dans le localStorage
    localStorage.setItem('books', JSON.stringify(books));

    // Afficher le message de succès
    document.getElementById("successMessage").style.display = "block";

    // Mettre à jour la quantité d'exemplaires disponibles ou afficher "Rupture de stock"
    const availableElement = document.querySelector(`[data-book-id="${bookId}"] .available`);
    if (availableElement) {
        if (book.available > 0) {
            availableElement.textContent = book.available;
        } else {
            availableElement.textContent = "Rupture de stock";
        }
    }

    // Réinitialiser le formulaire
    document.getElementById("borrowForm").reset();

    // Fermer le modal après un délai pour laisser l'interface se mettre à jour
    setTimeout(() => {
        closeModal();  // Fermer le modal après un délai
        document.getElementById("successMessage").style.display = "none";  // Masquer le message de succès
    }, 1000);  // Délai de 1 seconde pour laisser le message de succès s'afficher
}

// Fonction pour fermer le modal
function closeModal() {
    const modal = document.getElementById("borrowModal");
    modal.style.display = "none";  // Cacher le modal
}

// Fermer le modal lorsqu'on clique sur la croix
document.querySelector('.close').addEventListener('click', closeModal);

// Fonction pour afficher les livres dans le catalogue
function displayBooks() {
    const bookCardsContainer = document.getElementById("bookCards");

    // Vider le conteneur avant de rajouter les livres
    bookCardsContainer.innerHTML = "";

    // Affichage dynamique des livres
    books.forEach(book => {
        const bookCard = document.createElement("div");
        bookCard.classList.add("book-card");
        bookCard.dataset.bookId = book.id;

        const availableText = book.available > 0 ? book.available : "Rupture de stock";

        bookCard.innerHTML = `
            <img src="${book.image}" alt="${book.title}">
            <h3>${book.title}</h3>
            <p>Exemplaires disponibles: <span class="available">${availableText}</span></p>
            <div class="button-group">
            <button class="borrow-btn" onclick="showModal(${book.id})">Emprunter</button>
            <button class="details-btn" onclick="showDetails(${book.id})">Détails</button>
            </div>
        `;

        // Ajouter la carte du livre à la section catalogue
        bookCardsContainer.appendChild(bookCard);
    });


}



function showDetails(bookId) {
    const book = books.find(b => b.id === bookId); // Trouver le livre par ID
    
    // Remplir les informations dans le modal
    document.getElementById("detailsTitle").textContent = book.title;
    document.getElementById("detailsImage").src = book.image;
    document.getElementById("detailsAuthor").textContent = book.author || "Inconnu";
    document.getElementById("detailsAvailable").textContent = book.available > 0 ? book.available : "Rupture de stock";
    document.getElementById("detailsMaison").textContent = book.publisher || "Inconnu";


    // Afficher le modal
    const detailsModal = document.getElementById("detailsModal");
    detailsModal.style.display = "block";
}

// Fonction pour fermer le modal des détails
function closeDetailsModal() {
    const detailsModal = document.getElementById("detailsModal");
    detailsModal.style.display = "none";
}


// Charger les livres et afficher au démarrage
document.addEventListener('DOMContentLoaded', displayBooks);
