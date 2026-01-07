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
});
