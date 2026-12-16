"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const products = [
    { id: 1, name: "laptop", price: 1000 },
    { id: 2, name: "Phone", price: 500 },
];
function findProduct(id) {
    return products.find((p) => p.id === id);
}
function addTax(price, taxRate) {
    return price + price * taxRate;
}
function shippingFee(total, isExpress) {
    return isExpress ? total + 50 : total;
}
const customer = { name: "Asha", email: "asha@example.com" };
const giftWrap = "20"; // came from a form field, so it is text
const laptop = findProduct(1);
if (!laptop) {
    console.log("No laptop found");
}
else {
    const subtotal = laptop.price + Number(giftWrap);
    console.log("Subtotal:", subtotal);
    const withTax = addTax(subtotal, 0.1);
    console.log("With tax:", withTax);
}
console.log("Send receipt to:", customer.email);
const finalTotal = shippingFee(1000, false);
console.log("Final total:", finalTotal);
const tablet = findProduct(3);
if (!tablet) {
    console.log("No tablet found");
}
else {
    console.log("Tablet price:", tablet.price);
}
//# sourceMappingURL=order.js.map