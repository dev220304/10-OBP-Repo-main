const cart = {
    customerName: "Rahul",
    items: [],
    totalAmount: 0,

    addItem(name, price, quantity) {
        this.items.push({ name, price, quantity });
        this.calculateTotal();
    },

    removeItem(name) {
        this.items = this.items.filter(item => item.name !== name);
        this.calculateTotal();
    },

    updateQuantity(name, newQuantity) {
        const item = this.items.find(item => item.name === name);
        if (item) {
            item.quantity = newQuantity;
        }
        this.calculateTotal();
    },

    calculateTotal() {
        this.totalAmount = this.items.reduce((total, item) => {
            return total + item.price * item.quantity;
        }, 0);
        return this.totalAmount;
    },

    applyDiscount(percent) {
        let discount = this.totalAmount * percent / 100;
        this.totalAmount = this.totalAmount - discount;
        return this.totalAmount;
    },

    displayCart() {
        console.log(`Customer: ${this.customerName}`);
        console.log("Items:");
        this.items.forEach(item => {
            console.log(`${item.name} - Price: ${item.price} x Qty: ${item.quantity} = ${item.price * item.quantity}`);
        });
        console.log(`Total Amount: ${this.totalAmount}`);
        console.log("--------------------");
    }
};

cart.addItem("Laptop", 50000, 1);
cart.addItem("Mouse", 500, 2);
cart.addItem("Keyboard", 1500, 1);
cart.addItem("Headphones", 2000, 1);

cart.displayCart();

cart.removeItem("Mouse");
cart.updateQuantity("Headphones", 2);

cart.displayCart();

cart.applyDiscount(10);

console.log("After 10% Discount:");
cart.displayCart();