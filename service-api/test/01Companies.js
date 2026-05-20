global.crypto = require('crypto');
const chai = require('chai');
const chaiHttp = require('chai-http');
const mocha = require('mocha');

const { describe } = mocha;
const { it } = mocha;

const path = require('path');
const server = require('../dist-server/app');

chai.use(chaiHttp);
chai.should();

let companiesId = null;
let companieName = null;

function generateRandomCompanieName(element) {
  const random = element + Math.random();
  return random;
}

// 1 CREATE AUTH TOKEN

describe('/GET Get Auth Token', () => {
  it('It should get auth token', (done) => {
    chai
      .request(server)
      .get('/api/v1/test/token')
      .end((err, res) => {
        const { token } = res.body;
        global.token = token;
        done();
      });
  });
});

// 1 EMPTY ALL COMPANIES LIST

describe('/GET Get All Companies', () => {
  it('It should not get all companies list', (done) => {
    chai.request(server)
      .get('/api/v1/companies')
      .set('x-auth-token', global.token)
      .end((err, res) => {
        res.should.have.status(404);
        done();
      });
  });
  it('It should not get all companies list with wrong end point', (done) => {
    chai.request(server)
      .get('/api/v1/companie')
      .set('x-auth-token', global.token)
      .end((err, res) => {
        res.should.have.status(404);
        done();
      });
  });
  it('It should not get all companies list with wrong auth point', (done) => {
    chai.request(server)
      .get('/api/v1/companies')
      .end((err, res) => {
        res.should.have.status(401);
        done();
      });
  });
});

// 2 CREATE COMPANIES
describe('/POST Create Companies', () => {
  it('It should create Companie', (done) => {
    const element = 'Hubble';
    const companyName = generateRandomCompanieName(element);
    const createCompanies = {
      name: companyName,
      code: companyName,
      aws_cognito_id: 'cognito-idp.amazonaws.com',
      aws_cognito_identity_pool: 'us-east-1:18bbc2de-586b-4078-b544-e9411916088a',
      aws_cognito_region: 'us-east-1',
      aws_cognito_user_pool: 'us-east-1_7SgzK79GB',
      aws_cognito_userpool_web_client_id: '7kmpjhi61sa36nmd942o11k8c5',
      aws_iam_access_key: 'AKIAYH5RHRNMZ2GPOCQP',
      aws_iam_access_secret: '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',
      aws_iot_end_point: 'a1ty7z4bzro6y8-ats.iot.us-east-1.amazonaws.com',
      aws_region: 'us-east-1',
      aws_s3_bucket_name: 'devverificationtest',
      aws_topics_to_subscribe: 'devtest',
      device_to_user_list: 'arn:aws:dynamodb:us-east-1:477884758503:table/DeviceToUser_list',
      es_endpoint: 'https://elk-iot.hubble.in/verification-*/_search',
      es_password: 'Hubble@2020',
      es_username: 'aws-iot',
      index_name: 'Salus International Ltd',
      user_to_device_list: 'arn:aws:dynamodb:us-east-1:477884758503:table/UserToDevice_list',
      status: null,
      rate_limit_policy_id: null,
      root_user_id: null,
      created_by: null,
      updated_by: null,
    };
    chai.request(server)
      .post('/api/v1/companies')
      .set('x-auth-token', global.token)
      .send(createCompanies)
      .end((err, res) => {
        companiesId = res.body.data.id;
        companieName = res.body.data.name;
        res.should.have.status(200);
        res.body.data.should.be.a('object');
        done();
      });
  });
  it('It should not create companie with empty string in name', (done) => {
    const element = 'Hubble';
    const companyName = generateRandomCompanieName(element);
    const createCompanies = {
      name: '',
      code: companyName,
      aws_cognito_id: 'cognito-idp.amazonaws.com',
      aws_cognito_identity_pool: 'us-east-1:18bbc2de-586b-4078-b544-e9411916088a',
      aws_cognito_region: 'us-east-1',
      aws_cognito_user_pool: 'us-east-1_7SgzK79GB',
      aws_cognito_userpool_web_client_id: '7kmpjhi61sa36nmd942o11k8c5',
      aws_iam_access_key: 'AKIAYH5RHRNMZ2GPOCQP',
      aws_iam_access_secret: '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',
      aws_iot_end_point: 'a1ty7z4bzro6y8-ats.iot.us-east-1.amazonaws.com',
      aws_region: 'us-east-1',
      aws_s3_bucket_name: 'devverificationtest',
      aws_topics_to_subscribe: 'devtest',
      device_to_user_list: 'arn:aws:dynamodb:us-east-1:477884758503:table/DeviceToUser_list',
      es_endpoint: 'https://elk-iot.hubble.in/verification-*/_search',
      es_password: 'Hubble@2020',
      es_username: 'aws-iot',
      index_name: 'Salus International Ltd',
      user_to_device_list: 'arn:aws:dynamodb:us-east-1:477884758503:table/UserToDevice_list',
      status: null,
      rate_limit_policy_id: null,
      root_user_id: null,
      created_by: null,
      updated_by: null,
    };
    chai.request(server)
      .post('/api/v1/companies')
      .set('x-auth-token', global.token)
      .send(createCompanies)
      .end((err, res) => {
        res.should.have.status(422);
        done();
      });
  });
  it('It should not create companie with empty string code', (done) => {
    const element = 'Hubble';
    const companyName = generateRandomCompanieName(element);
    const createCompanies = {
      name: companyName,
      code: '',
      aws_cognito_id: 'cognito-idp.amazonaws.com',
      aws_cognito_identity_pool: 'us-east-1:18bbc2de-586b-4078-b544-e9411916088a',
      aws_cognito_region: 'us-east-1',
      aws_cognito_user_pool: 'us-east-1_7SgzK79GB',
      aws_cognito_userpool_web_client_id: '7kmpjhi61sa36nmd942o11k8c5',
      aws_iam_access_key: 'AKIAYH5RHRNMZ2GPOCQP',
      aws_iam_access_secret: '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',
      aws_iot_end_point: 'a1ty7z4bzro6y8-ats.iot.us-east-1.amazonaws.com',
      aws_region: 'us-east-1',
      aws_s3_bucket_name: 'devverificationtest',
      aws_topics_to_subscribe: 'devtest',
      device_to_user_list: 'arn:aws:dynamodb:us-east-1:477884758503:table/DeviceToUser_list',
      es_endpoint: 'https://elk-iot.hubble.in/verification-*/_search',
      es_password: 'Hubble@2020',
      es_username: 'aws-iot',
      index_name: 'Salus International Ltd',
      user_to_device_list: 'arn:aws:dynamodb:us-east-1:477884758503:table/UserToDevice_list',
      status: null,
      rate_limit_policy_id: null,
      root_user_id: null,
      created_by: null,
      updated_by: null,
    };
    chai.request(server)
      .post('/api/v1/companies')
      .set('x-auth-token', global.token)
      .send(createCompanies)
      .end((err, res) => {
        res.should.have.status(422);
        done();
      });
  });
  it('It should not create companie with duplicate companie name', (done) => {
    const createCompanies = {
      name: companieName,
      code: companieName,
      aws_cognito_id: 'cognito-idp.amazonaws.com',
      aws_cognito_identity_pool: 'us-east-1:18bbc2de-586b-4078-b544-e9411916088a',
      aws_cognito_region: 'us-east-1',
      aws_cognito_user_pool: 'us-east-1_7SgzK79GB',
      aws_cognito_userpool_web_client_id: '7kmpjhi61sa36nmd942o11k8c5',
      aws_iam_access_key: 'AKIAYH5RHRNMZ2GPOCQP',
      aws_iam_access_secret: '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',
      aws_iot_end_point: 'a1ty7z4bzro6y8-ats.iot.us-east-1.amazonaws.com',
      aws_region: 'us-east-1',
      aws_s3_bucket_name: 'devverificationtest',
      aws_topics_to_subscribe: 'devtest',
      device_to_user_list: 'arn:aws:dynamodb:us-east-1:477884758503:table/DeviceToUser_list',
      es_endpoint: 'https://elk-iot.hubble.in/verification-*/_search',
      es_password: 'Hubble@2020',
      es_username: 'aws-iot',
      index_name: 'Salus International Ltd',
      user_to_device_list: 'arn:aws:dynamodb:us-east-1:477884758503:table/UserToDevice_list',
      status: null,
      rate_limit_policy_id: null,
      root_user_id: null,
      created_by: null,
      updated_by: null,
    };
    chai.request(server)
      .post('/api/v1/companies')
      .set('x-auth-token', global.token)
      .send(createCompanies)
      .end((err, res) => {
        res.should.have.status(422);
        done();
      });
  });
  it('It should create companie without address fields', (done) => {
    const element = 'Hubble';
    const companyName = generateRandomCompanieName(element);
    const createCompanies = {
      name: companyName,
      code: companyName,
      aws_cognito_id: 'cognito-idp.amazonaws.com',
      aws_cognito_identity_pool: 'us-east-1:18bbc2de-586b-4078-b544-e9411916088a',
      aws_cognito_region: 'us-east-1',
      aws_cognito_user_pool: 'us-east-1_7SgzK79GB',
      aws_cognito_userpool_web_client_id: '7kmpjhi61sa36nmd942o11k8c5',
      aws_iam_access_key: 'AKIAYH5RHRNMZ2GPOCQP',
      aws_iam_access_secret: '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',
      aws_iot_end_point: 'a1ty7z4bzro6y8-ats.iot.us-east-1.amazonaws.com',
      aws_region: 'us-east-1',
      aws_s3_bucket_name: 'devverificationtest',
      aws_topics_to_subscribe: 'devtest',
      device_to_user_list: 'arn:aws:dynamodb:us-east-1:477884758503:table/DeviceToUser_list',
      es_endpoint: 'https://elk-iot.hubble.in/verification-*/_search',
      es_password: 'Hubble@2020',
      es_username: 'aws-iot',
      index_name: 'Salus International Ltd',
      user_to_device_list: 'arn:aws:dynamodb:us-east-1:477884758503:table/UserToDevice_list',
      status: null,
      rate_limit_policy_id: null,
      root_user_id: null,
    };
    chai.request(server)
      .post('/api/v1/companies')
      .set('x-auth-token', global.token)
      .send(createCompanies)
      .end((err, res) => {
        res.should.have.status(200);
        done();
      });
  });
  it('It should not create companie with empty body', (done) => {
    const createCompanies = {};
    chai.request(server)
      .post('/api/v1/companies')
      .set('x-auth-token', global.token)
      .send(createCompanies)
      .end((err, res) => {
        res.should.have.status(422);
        done();
      });
  });
  it('It should not create companie without body', (done) => {
    chai.request(server)
      .post('/api/v1/companies')
      .set('x-auth-token', global.token)
      .end((err, res) => {
        res.should.have.status(422);
        done();
      });
  });
  it('It should not create companie with wrong end point', (done) => {
    const createCompanies = {
      name: 'ka111',
      code: 'ka111',
      line_1: 'Bengaluru',
      line_2: 'Whitefield',
      line_3: 'Whitefield',
      city: 'Bengaluru',
      state: 'KA',
      country: 'India',
      zip_code: '560068',
      geo_location: {},
      total_area: 123.345,
      aws_cognito_id: 'cognito-idp.amazonaws.com',
      aws_cognito_identity_pool: 'us-east-1:18bbc2de-586b-4078-b544-e9411916088a',
      aws_cognito_region: 'us-east-1',
      aws_cognito_user_pool: 'us-east-1_7SgzK79GB',
      aws_cognito_userpool_web_client_id: '7kmpjhi61sa36nmd942o11k8c5',
      aws_iam_access_key: 'AKIAYH5RHRNMZ2GPOCQP',
      aws_iam_access_secret: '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',
      aws_iot_end_point: 'a1ty7z4bzro6y8-ats.iot.us-east-1.amazonaws.com',
      aws_region: 'us-east-1',
      aws_s3_bucket_name: 'devverificationtest',
      aws_topics_to_subscribe: 'devtest',
      device_to_user_list: 'arn:aws:dynamodb:us-east-1:477884758503:table/DeviceToUser_list',
      es_endpoint: 'https://elk-iot.hubble.in/verification-*/_search',
      es_password: 'Hubble@2020',
      es_username: 'aws-iot',
      index_name: 'Salus International Ltd',
      user_to_device_list: 'arn:aws:dynamodb:us-east-1:477884758503:table/UserToDevice_list',
      rate_limit_policy_id: null,
      root_user_id: null,
    };
    chai.request(server)
      .post('/api/v1/companie')
      .set('x-auth-token', global.token)
      .send(createCompanies)
      .end((err, res) => {
        res.should.have.status(404);
        done();
      });
  });
  it('It should not create companie without auth token', (done) => {
    const createCompanies = {
      name: 'ka112',
      code: 'ka112',
      line_1: 'Bengaluru',
      line_2: 'Whitefield',
      line_3: 'Whitefield',
      city: 'Bengaluru',
      state: 'KA',
      country: 'India',
      zip_code: '560068',
      geo_location: {},
      total_area: 123.345,
      aws_cognito_id: 'cognito-idp.amazonaws.com',
      aws_cognito_identity_pool: 'us-east-1:18bbc2de-586b-4078-b544-e9411916088a',
      aws_cognito_region: 'us-east-1',
      aws_cognito_user_pool: 'us-east-1_7SgzK79GB',
      aws_cognito_userpool_web_client_id: '7kmpjhi61sa36nmd942o11k8c5',
      aws_iam_access_key: 'AKIAYH5RHRNMZ2GPOCQP',
      aws_iam_access_secret: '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',
      aws_iot_end_point: 'a1ty7z4bzro6y8-ats.iot.us-east-1.amazonaws.com',
      aws_region: 'us-east-1',
      aws_s3_bucket_name: 'devverificationtest',
      aws_topics_to_subscribe: 'devtest',
      device_to_user_list: 'arn:aws:dynamodb:us-east-1:477884758503:table/DeviceToUser_list',
      es_endpoint: 'https://elk-iot.hubble.in/verification-*/_search',
      es_password: 'Hubble@2020',
      es_username: 'aws-iot',
      index_name: 'Salus International Ltd',
      user_to_device_list: 'arn:aws:dynamodb:us-east-1:477884758503:table/UserToDevice_list',
      rate_limit_policy_id: null,
      root_user_id: null,
    };
    chai.request(server)
      .post('/api/v1/companies')
      .send(createCompanies)
      .end((err, res) => {
        res.should.have.status(401);
        done();
      });
  });
});

// 3 GET COMPANIES BY ID
describe('/GET Get Companies by Id', () => {
  it('It should get companies by Id', (done) => {
    chai.request(server)
      .get(`/api/v1/companies/${companiesId}`)
      .set('x-auth-token', global.token)
      .end((err, res) => {
        res.should.have.status(200);
        done();
      });
  });
  it('It should not get companies by incomplete id', (done) => {
    const inCompleteId = 'b0d89030-8f8a-489e-a1d9-5a9d24c62cb';
    chai.request(server)
      .get(`/api/v1/companies/${inCompleteId}`)
      .set('x-auth-token', global.token)
      .end((err, res) => {
        res.should.have.status(422);
        done();
      });
  });
  it('It should not get companies by Id with wrong Id', (done) => {
    const inCorrectId = 'b0d89030-8f8a-489e-a1d9-5a9d24c62cb4';
    chai.request(server)
      .get(`/api/v1/companies/${inCorrectId}`)
      .set('x-auth-token', global.token)
      .end((err, res) => {
        res.should.have.status(404);
        done();
      });
  });
  it('It should not get companies by Id with wrong end point', (done) => {
    chai.request(server)
      .get(`/api/v1/companie/${companiesId}`)
      .set('x-auth-token', global.token)
      .end((err, res) => {
        res.should.have.status(404);
        done();
      });
  });
  it('It should not get companies by Id without auth', (done) => {
    chai.request(server)
      .get(`/api/v1/companies/${companiesId}`)
      .end((err, res) => {
        res.should.have.status(401);
        done();
      });
  });
});

// 4 GET ALL COMPANIES LIST

describe('/GET Get All Companies List ', () => {
  it('It should get all companies list', (done) => {
    chai.request(server)
      .get('/api/v1/companies')
      .set('x-auth-token', global.token)
      .end((err, res) => {
        res.should.have.status(200);
        done();
      });
  });
  it('It should not get all companies list with wrong end point', (done) => {
    chai.request(server)
      .get('/api/v1/companie')
      .set('x-auth-token', global.token)
      .end((err, res) => {
        res.should.have.status(404);
        done();
      });
  });
  it('It should not get all companies list without auth', (done) => {
    chai.request(server)
      .get('/api/v1/companies')
      .end((err, res) => {
        res.should.have.status(401);
        done();
      });
  });
});

// 5 UPDATE THE COMPANIES

describe('/PUT Update the companie ', () => {
  it('It should update the companie details', (done) => {
    const updateDetails = {
      line_1: 'Hubble connected HSR',
      line_2: 'Connected',
      line_3: 'LTD',
      city: 'Bengaluru,HSR,31st',
      state: 'KA',
      country: 'India',
      zip_code: '560068',
      geo_location: {},
      total_area: 123.345,
      name: 'Binatone 2',
    };
    chai.request(server)
      .put(`/api/v1/companies/${companiesId}`)
      .set('x-auth-token', global.token)
      .send(updateDetails)
      .end((err, res) => {
        res.should.have.status(200);
        done();
      });
  });
  it('It should update the companie details without name property', (done) => {
    const updateDetails = {
      line_1: 'Hubble connected HSR',
      line_2: 'Connected',
      line_3: 'LTD',
      city: 'Bengaluru,HSR,31st',
      state: 'KA',
      country: 'India',
      zip_code: '560068',
      geo_location: {},
      total_area: 123.345,
    };
    chai.request(server)
      .put(`/api/v1/companies/${companiesId}`)
      .set('x-auth-token', global.token)
      .send(updateDetails)
      .end((err, res) => {
        res.should.have.status(200);
        done();
      });
  });
  it('It should update the companie details without address field', (done) => {
    const updateDetails = {
      name: 'Binatone 2',
    };
    chai.request(server)
      .put(`/api/v1/companies/${companiesId}`)
      .set('x-auth-token', global.token)
      .send(updateDetails)
      .end((err, res) => {
        res.should.have.status(200);
        done();
      });
  });
  it('It should update the companie details with only address field', (done) => {
    const updateDetails = {
      line_1: 'Hubble connected HSR',
      name: 'Binatone 2',
    };
    chai.request(server)
      .put(`/api/v1/companies/${companiesId}`)
      .set('x-auth-token', global.token)
      .send(updateDetails)
      .end((err, res) => {
        res.should.have.status(200);
        done();
      });
  });
  it('It should not update the companie details with wrong end point', (done) => {
    const updateDetails = {
      line_1: 'Hubble connected HSR',
      line_2: 'Connected',
      line_3: 'LTD',
      city: 'Bengaluru,HSR,31st',
      state: 'KA',
      country: 'India',
      zip_code: '560068',
      geo_location: {},
      total_area: 123.345,
      name: 'Binatone 2',
    };
    chai.request(server)
      .put(`/api/v1/companie/${companiesId}`)
      .set('x-auth-token', global.token)
      .send(updateDetails)
      .end((err, res) => {
        res.should.have.status(404);
        done();
      });
  });
  it('It should not update the companie details without auth', (done) => {
    const updateDetails = {
      line_1: 'Hubble connected HSR',
      line_2: 'Connected',
      line_3: 'LTD',
      city: 'Bengaluru,HSR,31st',
      state: 'KA',
      country: 'India',
      zip_code: '560068',
      geo_location: {},
      total_area: 123.345,
      name: 'Binatone 2',
    };
    chai.request(server)
      .put(`/api/v1/companies/${companiesId}`)
      .send(updateDetails)
      .end((err, res) => {
        res.should.have.status(401);
        done();
      });
  });
  it('It should not update the companie details without auth', (done) => {
    const updateDetails = {
      line_1: 'Hubble connected HSR',
      line_2: 'Connected',
      line_3: 'LTD',
      city: 'Bengaluru,HSR,31st',
      state: 'KA',
      country: 'India',
      zip_code: '560068',
      geo_location: {},
      total_area: 123.345,
      name: 'Binatone 2',
    };
    const wrongCompanieId = 'b0d89030-8f8a-489e-a1d9-5a9d24c62cb4';
    chai.request(server)
      .put(`/api/v1/companies/${wrongCompanieId}`)
      .set('x-auth-token', global.token)
      .send(updateDetails)
      .end((err, res) => {
        res.should.have.status(404);
        done();
      });
  });
});

// 6 DELETE THE COMPANIES

describe('/DELETE Delete the Companies ', () => {
  it('It should not delete the companie with wrong end point', (done) => {
    chai.request(server)
      .delete(`/api/v1/companie/${companiesId}`)
      .set('x-auth-token', global.token)
      .end((err, res) => {
        res.should.have.status(404);
        done();
      });
  });
  it('It should not delete the companie without auth', (done) => {
    chai.request(server)
      .delete(`/api/v1/companies/${companiesId}`)
      .end((err, res) => {
        res.should.have.status(401);
        done();
      });
  });
  it('It should not delete the companie with wrong id', (done) => {
    const wrongCompanieId = 'b0d89030-8f8a-489e-a1d9-5a9d24c62cb4';
    chai.request(server)
      .delete(`/api/v1/companies/${wrongCompanieId}`)
      .set('x-auth-token', global.token)
      .end((err, res) => {
        res.should.have.status(404);
        done();
      });
  });
  it('It should not delete the companie with incomplete id', (done) => {
    const wrongCompanieId = 'b0d89030-8f8a-489e-a1d9-5a9d24c62cb';
    chai.request(server)
      .delete(`/api/v1/companies/${wrongCompanieId}`)
      .set('x-auth-token', global.token)
      .end((err, res) => {
        res.should.have.status(422);
        done();
      });
  });
  it('It should delete the companie with Id', (done) => {
    chai.request(server)
      .delete(`/api/v1/companies/${companiesId}`)
      .set('x-auth-token', global.token)
      .end((err, res) => {
        res.should.have.status(200);
        done();
      });
  });
  it('It should not delete the companie with deleted id', (done) => {
    chai.request(server)
      .delete(`/api/v1/companies/${companiesId}`)
      .set('x-auth-token', global.token)
      .end((err, res) => {
        res.should.have.status(404);
        done();
      });
  });
});

// 7 CREATE COMPANIES

describe('/POST Create Companies', () => {
  it('It should create Companie', (done) => {
    const element = 'Hubble';
    const companyName = generateRandomCompanieName(element);
    const createCompanies = {
      name: companyName,
      code: companyName,
      line_1: 'Bengaluru',
      line_2: 'Whitefield',
      line_3: 'Whitefield',
      city: 'Bengaluru',
      state: 'KA',
      country: 'India',
      zip_code: '560068',
      geo_location: {},
      total_area: 123.345,
      aws_cognito_id: 'cognito-idp.amazonaws.com',
      aws_cognito_identity_pool: 'us-east-1:18bbc2de-586b-4078-b544-e9411916088a',
      aws_cognito_region: 'us-east-1',
      aws_cognito_user_pool: 'us-east-1_7SgzK79GB',
      aws_cognito_userpool_web_client_id: '7kmpjhi61sa36nmd942o11k8c5',
      aws_iam_access_key: 'AKIAYH5RHRNMZ2GPOCQP',
      aws_iam_access_secret: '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',
      aws_iot_end_point: 'a1ty7z4bzro6y8-ats.iot.us-east-1.amazonaws.com',
      aws_region: 'us-east-1',
      aws_s3_bucket_name: 'devverificationtest',
      aws_topics_to_subscribe: 'devtest',
      device_to_user_list: 'arn:aws:dynamodb:us-east-1:477884758503:table/DeviceToUser_list',
      es_endpoint: 'https://elk-iot.hubble.in/verification-*/_search',
      es_password: 'Hubble@2020',
      es_username: 'aws-iot',
      index_name: 'Salus International Ltd',
      user_to_device_list: 'arn:aws:dynamodb:us-east-1:477884758503:table/UserToDevice_list',
      rate_limit_policy_id: null,
    };
    chai.request(server)
      .post('/api/v1/companies')
      .set('x-auth-token', global.token)
      .send(createCompanies)
      .end((err, res) => {
        global.companieCode = res.body.data.code;
        res.should.have.status(200);
        res.body.data.should.be.a('object');
        done();
      });
  });
});

describe('/POST Upload Companies', () => {
  const pathOfExcel = path.join('./public/uploads/Import_Company_template.xlsx');
  it('It should upload Company from excel', (done) => {
    chai.request(server)
      .post('/api/v1/companies/upload')
      .set('x-auth-token', global.token)
      .attach('file', pathOfExcel)
      .end((err, res) => {
        res.should.have.status(200);
        done();
      });
  });
});
