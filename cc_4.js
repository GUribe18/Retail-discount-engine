let products = [
    {
        name: "mouse",
        category: "electronics",
        price: 10,
        inventory: 10
    },
{
    name: "tshirt",
    category: "apperal",
    price: 15,
    inventory: 20
},
{
    name: "bread",
    category: "groceries",
    price: 3,
    inventory: 20
},
{
    name: "pan",
    category: "household",
    price: 20,
    inventory: 15
},
{
    name: "pen",
    category: "other",
    price: 1,
    inventory: 25
}
];

for (let product of products) {
    let discount = 0;
    switch (product.category) {
        case "electronics":
            discount = product.price * 0.20;
            break;

        case "apperal":
            discount = product.price * 0.15;
            break;

        case "groceries":
            discount = product.price * 0.10;
            break;

        case "household":
            discount = product.price * 0.10;
            break;

        default:
            discount = 0;
    }
    product.discountedPrice = product.price - discount;
}

let customerType = "student";
let extraDiscount = 0;
if (customerType === "student"){
    extraDiscount = 0.05
}
else if (customerType === "senior"){
    extraDiscount = 0.07
}
else {
    extraDisocount = 0;
}

for (let customer = 1; customer <=3; customer ++) {
    let totalCost = 0;
    for (let product of products) {
        totalCost += product.discountedPrice;
        product.inventory--;
    }
    totalCost = totalCost - (totalCost * extraDiscount);
    console.log("Customer #" + customer);
    console.log("Total Cost: $" + totalCost.toFixed(2));
}

let singleProduct = products[0];
for (let key in singleProduct) {
    console.log(key + ":" + singleProduct[key]);
}

for (let product of products) {
    for (let [key, value] of Object.entries(product)) {
        console.log(key + ": " + value);
    }
}