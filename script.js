// DOM elements
const mainContent = document.getElementById("content");
const bookCardsContainer = document.getElementById("book-cards-container");
const newBookBtn = document.getElementById("new-book-btn");
const newBookModal = document.getElementById("new-book-modal");
const newBookForm = document.getElementById("new-book-form")
const titleInput = document.getElementById("title-input");
const authorInput = document.getElementById("author-input");
const pagesInput = document.getElementById("pages-input");
const isReadInput = document.getElementById("book-read-input");
const isReadLabel = document.getElementById("book-read-label");
const cancelNewBookBtn = document.getElementById("cancel-btn");

const inputs = [titleInput, authorInput, pagesInput];

class Book {
    id;
    title;
    author;
    numOfPages;
    isRead;

    constructor(title, author, numOfPages, isRead) {
        this.id = crypto.randomUUID();
        this.title = title;
        this.author = author;
        this.numOfPages = numOfPages;
        this.isRead = isRead;
    }

    toggleReadStatus() {
        this.isRead = !this.isRead;
    }

    static library = [];

    static addBookToLibrary(bookToAdd) {
        for (const book of this.library) {
            if (bookToAdd.id === book.id) {
                return;
            }
        }
        Book.library.push(bookToAdd);
    }

    static removeBookFromLibrary(bookID) {
        const bookIndex = Book.library.findIndex(element => element.id === bookID);
        if (bookIndex > -1) Book.library.splice(bookIndex, 1);
    }
}

function displayBooks() {
    for (const book of Book.library) {
        // Check if book is already on page, if it is go onto the next book
        if (document.getElementById(book.id)) continue;

        const newBookCard = document.createElement("div");
        newBookCard.classList.add("book-card");
        // Set id of book to its ID so we can easily tell which card represents which book
        newBookCard.id = book.id;

        const topOfCard = document.createElement("div");
        topOfCard.classList.add("book-card-top");

        const bottomOfCard = document.createElement("div");
        bottomOfCard.classList.add("book-card-bottom");

        const bookTitleLabel = document.createElement("h2");
        bookTitleLabel.classList.add("book-card-title");
        bookTitleLabel.textContent = book.title; 

        const bookAuthorLabel = document.createElement("p");
        bookAuthorLabel.classList.add("book-card-author");
        bookAuthorLabel.textContent = book.author;

        const bookPageCountLabel = document.createElement("p");
        bookPageCountLabel.classList.add("book-card-page-count");
        bookPageCountLabel.textContent = `${book.numOfPages} pages`;
        
        const bookReadCheckbox = document.createElement("input");
        bookReadCheckbox.type = "checkbox";
        bookReadCheckbox.classList.add("book-card-read-checkbox")
        bookReadCheckbox.id = `${book.id}-checkbox`;
        bookReadCheckbox.dataset.id = book.id;
        bookReadCheckbox.checked = book.isRead;
        const bookReadLabel = document.createElement("label");
        bookReadLabel.classList.add("book-card-read-label");
        bookReadLabel.setAttribute("for", `${book.id}-checkbox`);
        bookReadLabel.textContent = getReadText(book.isRead);

        const removeBookBtn = document.createElement("button");
        removeBookBtn.classList.add("remove-book-btn");
        removeBookBtn.dataset.id = book.id;
        removeBookBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>Remove Book</title><path d="M9,3V4H4V6H5V19A2,2 0 0,0 7,21H17A2,2 0 0,0 19,19V6H20V4H15V3H9M7,6H17V19H7V6M9,8V17H11V8H9M13,8V17H15V8H13Z" /></svg>';
        for (child of removeBookBtn.children) child.dataset.id = book.id;

        bookReadCheckbox.addEventListener("change", (e) => displayReadStatus(e.target.dataset.id));
        removeBookBtn.addEventListener("click", (e) => removeBook(e.target.parentElement.dataset.id));

        topOfCard.appendChild(bookTitleLabel);
        topOfCard.appendChild(bookAuthorLabel);
        topOfCard.appendChild(bookPageCountLabel);
        topOfCard.appendChild(removeBookBtn);

        bottomOfCard.appendChild(bookReadCheckbox);
        bottomOfCard.appendChild(bookReadLabel);

        newBookCard.appendChild(topOfCard);
        newBookCard.appendChild(bottomOfCard);

        bookCardsContainer.appendChild(newBookCard);
    }
}

function removeBook(bookID) {
    const bookCardToDelete = document.getElementById(bookID);
    bookCardToDelete.remove();

    Book.removeBookFromLibrary(bookID);
}

function displayReadStatus(bookID) {
    const book = Book.library.find(element => element.id === bookID);
    book.toggleReadStatus();
    const readLabel = document.querySelector(`label[for="${bookID}-checkbox"]`);
    readLabel.textContent = getReadText(book.isRead);
}

function getReadText(isRead) {
    return isRead ? "Read": "Mark as Read"
}

function closeNewBookModal() {
    newBookModal.close();
    newBookForm.reset();
    mainContent.style.display = "flex";
}

// Event Listeners
newBookBtn.addEventListener("click", () => {
    newBookModal.showModal();
    mainContent.style.display = "none";
});

newBookForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const newBook = new Book(titleInput.value, authorInput.value, pagesInput.value, isReadInput.checked)
    Book.addBookToLibrary(newBook);
    displayBooks();
    closeNewBookModal();
});

isReadInput.addEventListener("change", () => {
    isReadLabel.textContent = getReadText(isReadInput.checked);
});

cancelNewBookBtn.addEventListener("click", closeNewBookModal);

newBookModal.addEventListener("close", closeNewBookModal);

inputs.forEach(input => {
    input.addEventListener("input", () => input.setCustomValidity(""));

    input.addEventListener("invalid", () => {
        if (input.validity.valueMissing) {
            let [ fieldName ] = input.id.split("-")
            fieldName = fieldName[0].toUpperCase() + fieldName.slice(1);
            input.setCustomValidity(`${fieldName} must be filled!`);
        } 
    });
});

// Default books
const book1 = new Book("Project Hail Mary", "Andy Weir", "496", false);
Book.addBookToLibrary(book1);
const book2 = new Book("Dune Messiah", "Frank Herbert", "336", true);
Book.addBookToLibrary(book2);
const book3 = new Book("The Ballad of Songbirds and Snakes", "Suzanne Collins", "528", false);
Book.addBookToLibrary(book3);

displayBooks();