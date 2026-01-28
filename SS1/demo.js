console.log("Hello world");
// khai bao bien: var, let, const
var userName = "Nguyễn Văn A"

console.log("username trước khi khai báo lại = ", userName);


// Khai báo lại giá trị

var userName = "Lê Văn B";

console.log("username sau khi khai báo lại = ", userName);

// Gán lại giá trị
userName = "Nguyễn Văn C"
console.log("userName sau khi gán lại giá trị: ", userName);

// Phạm vi (toàn cục)

// Hoisting
age = 10;
console.log("age: ", age);
var age = 30; 

// nhược điểm code khó bảo trì, 


let studentName = "Nguyễn Minh Nam";
console.log(studentName);

studentName = "Lê Văn B";
console.log("studentName sau khi gắn lại: ", studentName);

// Phạm vi (block) {}

// Hoisting (có) TDZ 
console.log(studentName);
let studentCode = "SV001";

// Từ khóa const 
const PI = 3.14;

// Khai báo lại (không)

// Gán lại giá trị 

// Phạm vi (block)

// Hoisting (có và tương tự như let)

// Các kiểu dữ liệu cơ bản

// 1.Kiểu số
const firstNumber = 10;
const secondNumber = 22.1;
console.log("firstNumber: ", firstNumber);
console.log("secondNumber: ", firstNumber);
console.log("Kiểu dữ liệu của biến  firstNumber: ", typeof firstNumber);

console.log(firstNumber + " + " + secondNumber + "=", firstNumber + secondNumber );
console.log(firstNumber + " - " + secondNumber + "=", firstNumber - secondNumber );
console.log(firstNumber + " * " + secondNumber + "=", firstNumber * secondNumber );
console.log(firstNumber + " / " + secondNumber + "=", firstNumber / secondNumber );
console.log(firstNumber + " % " + secondNumber + "=", firstNumber % secondNumber );
// 2. Kiểu chuỗi 
const email = "nva@gmail.com";
const address = "Thanh Xuân, Hà Nội";

// 1. Thao tác nỗi chuỗi
console.log("Email = " + email + "-" + "Địa chỉ =" + address);

// Template string (``)
console.log(`Email = ${email}, Address = ${address}`);

// 3. Kiểu boolean (true/false)
console.log(false);

// 4. kiểu undefined
let gender;
console.log("gender: ", gender);

// 5. Kiểu null: khi khai báo 1 biến, nếu chúng ta chưa muốn hoặc không xác định
//
const user = null;

// 6. Kiểu NaN (Not a Number)
console.log("Kiểu dữ liệu của NaN: ", typeof NaN);
console.log("Result: ", 10 / "abc");

// Chuyển đổi dữ liệu

const mathScore = 10;
const historyScore = "8";

// Chuyển đổi sting 
console.log(mathScore.toString());

// 3 Chuyển đổi Boolean
console.log(Boolean(1));
console.log(Boolean(0));
console.log(Boolean(""));
console.log(Boolean(null));
console.log(Boolean(undefined));
console.log(Boolean(false));
console.log(Boolean(NaN));

// Cơ chế nhập trong JS
const myName = prompt("Nhập tên của ban:");
const myAge = +prompt("Tuổi của bạn: ");

// Cơ chế xuất trong JS
alert(myName);
alert(myAge);

// Cơ chế lựa chọn
const isconfirm = confirm("Bạn có xác nhận đăng xuất!");
console.log("isconfirm: ", isconfirm);
