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
    if(!this.#isBorrowed){
      this.#isBorrowed = true
      return true
    }
    return false
  }

  returnBook() {
    this.#isBorrowed = false
    return true
  }

  isBorrowed() {
    return this.#isBorrowed
  }
}


class User {
  constructor(name) {
    this.name = name;
    this.borrowedCount = 0;
  }

  borrow(book) {
    if(book.borrow()){
      this.borrowedCount++
      return true
    }
    return false
  }
}

class Librarian extends User {
  forceReturn(book) {
    return book.returnBook()
  }
}

const book3 = new Book("Le malade imaginaire", "Molière")
const book4 = new Book("Dune", "Frank Herbert")

const user = new User("Alice")
const librarian = new Librarian("Benoit")

console.log(user.borrow(book3))
console.log(librarian.borrow(book3))
console.log(librarian.forceReturn(book3))
console.log(user.borrow(book3))
console.log(user.borrowedCount)
console.log(book3.isBorrowed())
const book1 = new Book("1984", "George Orwell");
const book2 = new Book("Le Petit Prince", "Antoine de Saint-Exupéry");



console.log("User emprunte book1:", user.borrow(book1)); // attendu: true
console.log("Book1 emprunté ?", book1.isBorrowed()); // attendu: true

console.log("Librarian essaie d'emprunter book1:", librarian.borrow(book1)); // attendu: false

console.log("Force return book1:", librarian.forceReturn(book1)); // attendu: true
console.log("Book1 emprunté ?", book1.isBorrowed()); // attendu: false

console.log("User ré-emprunte book1:", user.borrow(book1)); // attendu: true
console.log("Borrowed count user:", user.borrowedCount); // attendu: 2 (si user a emprunté 2 fois)
