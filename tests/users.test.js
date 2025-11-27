const frisby = require('frisby');


//--------- GET USER TEST --------- 

describe('GET API Tests', () => {
  it('GET single user - status 200', () => {
    return frisby
      .get('https://reqres.in/api/users/2')
      .expect('status', 200)
      .then((res) => {
        console.log('GET Response:', res.json);
      });
  });
});


//--------- POST USER TEST --------- 

describe('POST API Tests', () => {
  it('POST create user - status 201', () => {
    return frisby
      .post('https://reqres.in/api/users', {
        name: 'Abuzar',
        job: 'Student'
      })
      .expect('status', 201)
      .then((res) => {
        console.log('POST Response:', res.json);
      });
  });
});


//--------- PUT USER TEST --------- 

describe('PUT API Tests', () => {
  it('PUT update user - status 200', () => {
    return frisby
      .put('https://reqres.in/api/users/2', {
        name: 'Abuzar',
        job: 'Software Student'
      })
      .expect('status', 200)
      .then((res) => {
        console.log('PUT Response:', res.json);
      });
  });
});


//--------- DELETE USER TEST ----------

describe('DELETE API Tests', () => {
  it('DELETE user - status 204', () => {
    return frisby
      .del('https://reqres.in/api/users/2')
      .expect('status', 204)
      .then(() => {
        console.log('DELETE Response: User deleted successfully');
      });
  });
});
