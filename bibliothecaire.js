// Tableau pour stocker les livres ajoutés
let books = [
    { id: 1, title: "Book 1", available: 5, image: "book1.jpg", author: "Author 1", publisher: "Publisher 1" },
    { id: 2, title: "Book 2", available: 0, image: "book2.jpg", author: "Author 2", publisher: "Publisher 2" },
    { id: 3, title: "Book 3", available: 5, image: "book3.jpg", author: "Author 3", publisher: "Publisher 3" },
    { id: 4, title: "Book 4", available: 5, image: "book4.jpg", author: "Author 4", publisher: "Publisher 4" },
    { id: 5, title: "Book 5", available: 5, image: "book5.jpg", author: "Author 5", publisher: "Publisher 5" }
];

// Stockez les livres dans le localStorage
localStorage.setItem('books', JSON.stringify(books));

// Fonction pour gérer la soumission du formulaire d'ajout de livre
function submitAddBook(event) {
    event.preventDefault();

    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const publisher = document.getElementById("publisher").value;
    const available = document.getElementById("available").value;
    const image = document.getElementById("image").files[0];

    

    // Afficher le message de succès
    document.getElementById("successMessage").style.display = "block";

   

    // Réinitialiser le formulaire
    document.getElementById("addBookForm").reset();
}





