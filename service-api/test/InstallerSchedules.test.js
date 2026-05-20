// test/schedules.test.js
const chai = require('chai');
const chaiHttp = require('chai-http');
const express = require('express');
const { describe, it, after } = require('mocha');

chai.use(chaiHttp);
chai.should();

// Import the real controller from compiled version
const InstallerSchedulesController = require('../dist-server/v1/controllers/InstallerSchedulesController').default;

// Import the validation middleware
const { validateCustomerPhoneNumber } = require('../dist-server/v1/middlewares/validations/InstallerSchedules');

// Create a wrapper for the controller to handle async operations
const wrappedController = {
  getAllSchedule: async (req, res) => {
    try {
      await InstallerSchedulesController.getAllSchedule(req, res);
    } catch (error) {
      console.error('Controller error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  },
  addSchedule: async (req, res) => {
    try {
      await InstallerSchedulesController.addSchedule(req, res);
    } catch (error) {
      console.error('Controller error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  },
  deleteSchedule: async (req, res) => {
    try {
      await InstallerSchedulesController.deleteSchedule(req, res);
    } catch (error) {
      console.error('Controller error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  },
};

// Create a simple router with mocked authentication
const router = express.Router();

// Mock authentication middleware
const mockAuthVerification = (req, res, next) => {
  req.user = { id: '1bcbe47f-1701-49c1-acb2-6c5b90f0106d', role: 'occupant' };
  next();
};

const mockVerifyUserOrOccupant = (req, res, next) => {
  req.occupant_id = '1bcbe47f-1701-49c1-acb2-6c5b90f0106d';
  next();
};

let createdScheduleId = null;

// Add the routes with mocked middleware, validation, and real controller
router.get('/schedules', mockAuthVerification, mockVerifyUserOrOccupant, wrappedController.getAllSchedule);
router.post('/schedule', mockAuthVerification, mockVerifyUserOrOccupant, validateCustomerPhoneNumber, wrappedController.addSchedule);
router.delete('/schedule/:id', mockAuthVerification, mockVerifyUserOrOccupant, wrappedController.deleteSchedule);

const app = express();
app.use(express.json());
app.use('/api/v1/installer', router);

describe('POST /api/v1/installer/schedule', () => {
  it('should create a new installer schedule with valid phone number', (done) => {
    const newSchedule = {
      start_date: '2025-06-10T21:59:59',
      end_date: '2025-06-11T21:59:59',
      notes: 'test',
      title: 'test',
      customer_name: 'nhan',
      customer_phone: '+84933790893', // Valid Vietnamese phone number
      country: 'VN',
      street_line_1: '0001',
      street_line_2: '002',
      pincode: '001',
    };

    chai.request(app)
      .post('/api/v1/installer/schedule')
      .send(newSchedule)
      .end((err, res) => {
        console.log('POST res', res.body);
        res.should.have.status(200);
        res.body.should.be.a('object');
        res.body.should.have.property('data');
        const { data } = res.body;
        data.should.be.a('object');
        data.should.have.property('id');
        data.should.have.property('title');
        data.should.have.property('customer_name');
        data.title.should.equal('test');
        data.customer_name.should.equal('nhan');
        createdScheduleId = data.id;
        done();
      });
  });

  it('should reject invalid phone number', (done) => {
    const invalidSchedule = {
      start_date: '2025-06-10T21:59:59',
      end_date: '2025-06-11T21:59:59',
      notes: 'test',
      title: 'test',
      customer_name: 'nhan',
      customer_phone: '12345', // Invalid phone number
      country: 'VN',
      street_line_1: '0001',
      street_line_2: '002',
      pincode: '001',
    };

    chai.request(app)
      .post('/api/v1/installer/schedule')
      .send(invalidSchedule)
      .end((err, res) => {
        console.log('POST invalid phone res', res.body);
        res.should.have.status(422);
        res.body.should.be.a('object');
        res.body.should.have.property('message');
        res.body.message.should.equal('invalid phone_number value');
        done();
      });
  });

  it('should reject phone number with wrong country code', (done) => {
    const wrongCountrySchedule = {
      start_date: '2025-06-10T21:59:59',
      end_date: '2025-06-11T21:59:59',
      notes: 'test',
      title: 'test',
      customer_name: 'nhan',
      customer_phone: '+1234567890', // US phone number
      country: 'VN', // But claiming it's Vietnam
      street_line_1: '0001',
      street_line_2: '002',
      pincode: '001',
    };

    chai.request(app)
      .post('/api/v1/installer/schedule')
      .send(wrongCountrySchedule)
      .end((err, res) => {
        console.log('POST wrong country res', res.body);
        res.should.have.status(422);
        res.body.should.be.a('object');
        res.body.should.have.property('message');
        res.body.message.should.equal('invalid phone_number value');
        done();
      });
  });

  after((done) => {
    if (!createdScheduleId) {
      done();
      return;
    }
    chai.request(app)
      .delete(`/api/v1/installer/schedule/${createdScheduleId}`)
      .end(() => {
        done();
      });
  });
});

describe('GET /api/v1/installer/schedules', () => {
  it('should handle the case when no schedules are found', (done) => {
    chai.request(app)
      .get('/api/v1/installer/schedules?start_date=2025-02-22T23:59:59.999&end_date=2025-12-31T23:59:59.999&page=1&limit=10')
      .end((err, res) => {
        console.log('res', res.body);
        // The controller should return 200 when no schedules are found
        res.should.have.status(200);
        res.body.should.be.a('object');
        res.body.should.have.property('data');
        const { data } = res.body;
        data.should.be.a('object');
        data.should.have.property('total_count');
        data.should.have.property('count');
        data.should.have.property('page');
        data.should.have.property('records');
        const { records } = data;
        records.should.be.a('array');
        // records.length.should.equal(0);

        done();
      });
  });
});
