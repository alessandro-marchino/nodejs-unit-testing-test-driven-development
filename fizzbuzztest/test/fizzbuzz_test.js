const { expect } = require("chai");

function fizzBuzz(value) {
  if(value % 3 === 0) {
    if(value % 5 === 0) {
      return 'FizzBuzz';
    }
    return 'Fizz';
  }
  if(value % 5 === 0) {
    return 'Buzz';
  }
  return value.toString();
}

function checkFizzBuzz(testValue, expectedResult) {
  const result = fizzBuzz(testValue);
  expect(result).to.equal(expectedResult);
}

describe('fizzbuzz', () => {
  it('returns 1 when 1 is passed in', () => {
    checkFizzBuzz(1, '1');
  });
  it('returns 2 when 2 is passed in', () => {
    checkFizzBuzz(2, '2');
  });
  it('returns Fizz when 3 is passed in', () => {
    checkFizzBuzz(3, 'Fizz');
  });
  it('returns Buzz when 5 is passed in', () => {
    checkFizzBuzz(5, 'Buzz');
  });
  it('returns FizzBuzz when a multiple of 3 and 5 is passed in', () => {
    checkFizzBuzz(15, 'FizzBuzz');
  });
});
