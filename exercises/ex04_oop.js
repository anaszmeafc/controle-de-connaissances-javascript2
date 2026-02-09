/*
Exercice 4 — POO : Gestion de bibliothèque

Énoncé résumé :
- Créer Book (title, author, #isBorrowed) + méthodes borrow/returnBook/isBorrowed
- Créer User (name, borrowedCount) + borrow(book)
- Créer Librarian extends User + forceReturn(book)
- Faire les tests obligatoires en bas
*/

class Book {
  #isBorrowed;

  constructor(title, author) {
    this.title = title;
    this.author = author;
    this.#isBorrowed = false;
  }

  borrow() { 
    // si déjà emprunté -> false 
    if (this.#isBorrowed) { 
      return false; 
    } 
    // sinon marquer emprunté -> true 
    this.#isBorrowed = true; 
    return true; 
  } 
  
  returnBook() { 
    // remettre non emprunté et retourner true 
    this.#isBorrowed = false; 
    return true; 
  }
  
  isBorrowed() { 
    // retourner true/false 
    return this.#isBorrowed; }
}

class User {
  constructor(name) {
    this.name = name;
    this.borrowedCount = 0;
  }

 borrow(book) {
  // appeler book.borrow()
  const result = book.borrow();

  // si true : borrowedCount++ et return true
  if (result) {
    this.borrowedCount= this.borrowedCount+1;
    return true;
  }

  // sinon return false
  return false;
}

}

class Librarian extends User {
  forceReturn(book) {
    // TODO : forcer le retour du livre (book.returnBook())
    // retourner true si réussi
  }
}

// --------------------
// Tests obligatoires
// --------------------
const book1 = new Book("1984", "George Orwell");
const book2 = new Book("Le Petit Prince", "Antoine de Saint-Exupéry");

const user = new User("Sara");
const librarian = new Librarian("Mr. Smith");

console.log("User emprunte book1:", user.borrow(book1)); // attendu: true
console.log("Book1 emprunté ?", book1.isBorrowed()); // attendu: true

console.log("Librarian essaie d'emprunter book1:", librarian.borrow(book1)); // attendu: false

console.log("Force return book1:", librarian.forceReturn(book1)); // attendu: true
console.log("Book1 emprunté ?", book1.isBorrowed()); // attendu: false

console.log("User ré-emprunte book1:", user.borrow(book1)); // attendu: true
console.log("Borrowed count user:", user.borrowedCount); // attendu: 2 (si user a emprunté 2 fois)
