const { use, should } = require('chai');
const { spy, stub, restore } = require('sinon');
const { default: sinonChai } = require('sinon-chai');
const request = require('request');
const getUsers = require('../src/get_users');

use(sinonChai);
should();

describe('GetUsers test', () => {
  let callbackSpy;

  beforeEach(() => {
    callbackSpy = spy();

    stub(request, 'get').callsFake((url, callback) => {
      callback(null, { body: '{"users": ["user1", "user2"]}'});
    })
  });
  afterEach(() => {
    restore();
  })


  it('calls the callback', () => {
    getUsers(callbackSpy);
    callbackSpy.should.have.been.calledOnce;
  });
  it('calls the correct URL', () => {
    getUsers(callbackSpy);
    request.get.should.have.been.calledWith('https://www.mysite.com/api/users');
  });
  it('returns correct data', () => {
    getUsers(callbackSpy);
    callbackSpy.should.have.been.calledWith({ users: [ 'user1', 'user2' ] });
  });
});
