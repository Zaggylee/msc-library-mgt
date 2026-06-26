
class Book {

 constructor(id,title,author){
   this.id = id;
   this.title = title;
   this.author = author;
   this.status = "Available";
 }


 borrow(){
   this.status = "Issued";
 }


 returnBook(){
   this.status = "Available";
 }

}


const book = new Book(
 1,
 "Clean Code",
 "Robert Martin"
);

book.borrow();

console.log(book.status);
