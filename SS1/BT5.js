const bookName = prompt("Tên sách: ");
const yearBook = Number(prompt("Năm xuất bản của sách: "));

let year = new Date().getFullYear();
let ageBook = year - yearBook;

console.log("Sách: " + bookName);
console.log("Năm xuất bản: " + yearBook);
console.log("Tuổi của sách: " + ageBook);