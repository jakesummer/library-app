const library = [];

function Book(title, author, numOfPages, isRead) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }
    
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.numOfPages = numOfPages;
    this.isRead = isRead;
}

function addBookToLibrary(bookToAdd) {
    for (book of library) {
        if (bookToAdd.id === book.id) {
            return;
        }
    }
    library.push(bookToAdd);
}