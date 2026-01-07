const { expect } = require('chai');
const Checkout = require('../src/checkout');

describe('Checkout', () => {
  let checkout;

  beforeEach(() => {
    checkout = new Checkout();
    checkout.addItemPrice('a', 1);
    checkout.addItemPrice('b', 2);
  })

  it('can calculate the current total', () => {
    checkout.addItem('a');
    expect(checkout.calculateTotal()).to.equal(1)
  });

  it('can add multiple items and calculate the correct total', () => {
    checkout.addItem('a');
    checkout.addItem('b');
    expect(checkout.calculateTotal()).to.equal(3)
  });

  it('can add discount rule', () => {
    checkout.addDiscount('a', 3, 2);
  });
  it('can apply discount rules to the total', () => {
    checkout.addDiscount('a', 3, 2);
    checkout.addItem('a');
    checkout.addItem('a');
    checkout.addItem('a');
    expect(checkout.calculateTotal()).to.equal(2)
  });

  it('throws when item added with no price', () => {
    expect(() => checkout.addItem('c')).to.throw();
  });
});
