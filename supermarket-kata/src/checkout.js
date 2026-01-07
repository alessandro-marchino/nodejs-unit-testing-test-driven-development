module.exports = class Checkout {
  constructor() {
    this.prices = {};
    this.discounts = {};
    this.items = {};
  }

  addItemPrice(item, price) {
    this.prices[item] = price;
  }
  addItem(item) {
    if(!this.prices[item]) {
      throw new Error(`No price defined for item ${c}`);
    }
    if(!this.items[item]) {
      this.items[item] = 0;
    }
    this.items[item]++;
  }
  addDiscount(item, itemCount, discountPrice) {
    this.discounts[item] = { count: itemCount, price: discountPrice };
  }
  calculateTotal() {
    let total = 0;
    for(const item in this.items) {
      total += this.calculateItemTotal(item);
    }
    return total;
  }

  calculateItemTotal(item) {
    const discount = this.discounts[item];
    if(discount) {
      const numberOfDiscounts = Math.floor(this.items[item] / discount.count);
      const remainder = this.items[item] % discount.count;
      return discount.price * numberOfDiscounts + this.prices[item] * remainder;
    }
    return this.prices[item] * this.items[item];
  }
}
