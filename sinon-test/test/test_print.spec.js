const printNumber = require('../src/test_print');
const { stub, restore } = require('sinon');
const { expect } = require('chai');

describe('test_print', () => {
  let consoleLogStub;
  beforeEach(() => {
    consoleLogStub = stub(console, 'log');
  });
  afterEach(() => {
    restore();
  });
  it('tests printing 1', () => {
    printNumber(1);
    expect(consoleLogStub).to.have.been.calledWith('One\n');
  })
  it('tests printing not one', () => {
    printNumber(2);
    expect(consoleLogStub).to.have.been.calledWith('Not one\n');
  })
})
