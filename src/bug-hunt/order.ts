interface Product {
  id: number;
  name: string;
  price: number;
}

interface Customer {
  name: string;
  email: string;
}

const products: Product[] = [

{ id: 1, name: "laptop", price: 1000 },

{ id: 2, name: "Phone", price: 500 },

];

function findProduct(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}

function addTax(price: number, taxRate: number): number {
  return price + price * taxRate;
}

function shippingFee(total: number, isExpress: boolean): number {
  return isExpress ? total + 50 : total;
}

const customer: Customer = { name: "Asha", email: "asha@example.com" };

const giftWrap = "20"; // came from a form field, so it is text
const laptop = findProduct(1);
if(!laptop){
    console.log("No laptop found");
    
}else{
const subtotal: number = laptop.price + Number(giftWrap);
console.log("Subtotal:", subtotal);

const withTax = addTax(subtotal, 0.1);
console.log("With tax:", withTax);
}



console.log("Send receipt to:", customer.email);

const finalTotal = shippingFee(1000, false);
console.log("Final total:", finalTotal);

const tablet = findProduct(3);
if(!tablet){
    console.log("No tablet found");
    
}else{
console.log("Tablet price:", tablet.price);
}
