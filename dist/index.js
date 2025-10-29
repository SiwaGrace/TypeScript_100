"use strict";
let sales = 123456789;
let course = "Typescript";
let is_published = true;
let level;
let numbers = [1, 2, 3];
let user = ["mimi", 5];
let mySize = 3;
console.log(mySize);
function calculate(income, taxYear = 2022) {
    if (taxYear < 2022)
        return income * 1.2;
    return income * 1.5;
}
calculate(2000, 2023);
//# sourceMappingURL=index.js.map