let age = 20;

let isStudent = true;

function movieDiscount(age, isStudent) {
    if (age < 18 || isStudent) {
        return "Discount ticket granted ✅";
    } if (isStudent) {
        return "Regular ticket only ❌";
    }
}
console.log(movieDiscount(age, isStudent));