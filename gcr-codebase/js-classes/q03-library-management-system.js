// Q3: Library Management System (Classes + Objects)
class Book {
  constructor(title, author, isbn, isIssued = false) {
    this.title = title;
    this.author = author;
    this.isbn = isbn;
    this.isIssued = isIssued;
  }

  issueBook() {
    if (this.isIssued) {
      return `Cannot issue "${this.title}" (ISBN: ${this.isbn}) — already issued.`;
    }
    this.isIssued = true;
    return `Successfully issued "${this.title}" (ISBN: ${this.isbn}).`;
  }

  returnBook() {
    if (!this.isIssued) {
      return `"${this.title}" (ISBN: ${this.isbn}) was not issued.`;
    }
    this.isIssued = false;
    return `Successfully returned "${this.title}" (ISBN: ${this.isbn}).`;
  }
}

const libraryBooks = [
  new Book("Clean Code", "Robert C. Martin", "978-0132350884", false),
  new Book("You Don't Know JS", "Kyle Simpson", "978-1491904244", true),
  new Book("Designing Data-Intensive Applications", "Martin Kleppmann", "978-1449373320", false),
  new Book("JavaScript: The Good Parts", "Douglas Crockford", "978-0596517748", false),
];

function displayAvailableBooks(books) {
  const available = books.filter((book) => !book.isIssued);
  console.log("=== Available Books ===");
  available.forEach((b) => console.log(`- ${b.title} by ${b.author} [ISBN: ${b.isbn}]`));
}

function issueBookByISBN(books, targetIsbn) {
  const foundBook = books.find((book) => book.isbn === targetIsbn);
  if (!foundBook) {
    console.log(`No book found with ISBN: ${targetIsbn}`);
    return;
  }
  console.log(foundBook.issueBook());
}

displayAvailableBooks(libraryBooks);

console.log("\n--- Issuing Book by ISBN ---");
issueBookByISBN(libraryBooks, "978-1449373320");
issueBookByISBN(libraryBooks, "978-1491904244"); // Already issued

console.log("");
displayAvailableBooks(libraryBooks);
