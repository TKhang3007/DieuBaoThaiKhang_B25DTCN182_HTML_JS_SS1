let bookName = prompt("Tên sách: ");
let bookSerialNumber = prompt("Số thứ tự của sách trong thư viện: ");

let bookCode = `LIB-${bookName.trim().toUpperCase()}-${bookSerialNumber}`
console.log("Tên sách: " + bookName);
console.log("Mã sách sau chuẩn hóa: " + bookCode);
