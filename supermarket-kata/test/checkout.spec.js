const { expect } = require('chai');
const Checkout = require('../src/checkout');

describe('Checkout', () => {
  let checkout;

  beforeEach(() => {
    checkout = new Checkout();
  })

  it('can calculate the current total', () => {
    checkout.addItemPrice('a', 1);
    checkout.addItem('a');
    expect(checkout.calculateTotal()).to.equal(1)
  });

  it('can add multiple items and calculate the correct total', () => {
    checkout.addItemPrice('a', 1);
    checkout.addItemPrice('b', 2);
    checkout.addItem('a');
    checkout.addItem('b');
    expect(checkout.calculateTotal()).to.equal(3)
  });
});
