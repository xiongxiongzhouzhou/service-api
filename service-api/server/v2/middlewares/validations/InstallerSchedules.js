import {
  body, query, param, oneOf,
} from 'express-validator';
const validatePhoneNumber = require('google-libphonenumber').PhoneNumberUtil.getInstance();

const getInstallerSchedules = () => [
  param('id', 'id missing').exists().isUUID().not()
    .isEmpty(),
];

const searchInstallerClients = () => [
  query('key', 'key missing').exists().isString().not()
    .isEmpty(),
    query('page', 'invalid value for page').optional().isInt(),
    query('limit', 'invalid value for limit').optional().isInt()
];

const addInstallerSchedules = () => [
  body('notes', 'notes missing').exists().not()
    .isEmpty(),
    body('timezone', 'notes missing').exists().not()
    .isEmpty(),
    body('start_date', 'start_date missing').exists().not().isEmpty(),
    body('start_date', 'invalid start_date').matches(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?([+-]\d{2}:\d{2})?$/),
    body('end_date', 'end_date missing').exists().not().isEmpty(),
    body('end_date', 'invalid end_date').matches(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?([+-]\d{2}:\d{2})?$/),
    // body('title', 'title missing').optional().isString().isLength({ max: 200 }),
    // body('customer_name', 'customer_name missing').optional().isString().isLength({ max: 200 }),
    // body('customer_phone', 'customer_phone missing').optional().isString().isLength({ max: 200 }),
    // body('country', 'country missing').optional().isString().isLength({ max: 200 }),
    // body('street_line_1', 'street_line_1 missing').optional().isString().isLength({ max: 200 }),
    // body('street_line_2', 'street_line_2 missing').optional().isString().isLength({ max: 200 }),
    // body('pincode', 'pincode missing').optional().isString().isLength({ max: 200 }),
];

const countInstallerSchedules = () => [
  query('start_date', 'start_date missing').exists().not().isEmpty(),
  query('start_date', 'invalid start_date').matches(/^\d{4}-\d{2}-\d{2}?$/),
  query('end_date', 'end_date missing').exists().not().isEmpty(),
  query('end_date', 'invalid end_date').matches(/^\d{4}-\d{2}-\d{2}?$/),
];

const updateInstallerSchedules = () => [
  body('id', 'id missing').exists().isUUID().not()
  .isEmpty(),
    body('notes', 'notes missing').optional().exists().not()
    .isEmpty(),
    body('timezone', 'notes missing').exists().not()
    .isEmpty(),
    body('start_date', 'start_date missing').exists().not().isEmpty(),
    body('start_date', 'invalid start_date').matches(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?([+-]\d{2}:\d{2})?$/),
    body('end_date', 'end_date missing').exists().not().isEmpty(),
    body('end_date', 'invalid end_date').matches(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?([+-]\d{2}:\d{2})?$/),
    // body('title', 'title missing').optional().isString().isLength({ max: 200 }),
    // body('customer_name', 'customer_name missing').optional().isString().isLength({ max: 200 }),
    // body('customer_phone', 'customer_phone missing').optional().isString().isLength({ max: 200 }),
    // body('country', 'country missing').optional().isString().isLength({ max: 200 }),
    // body('street_line_1', 'street_line_1 missing').optional().isString().isLength({ max: 200 }),
    // body('street_line_2', 'street_line_2 missing').optional().isString().isLength({ max: 200 }),
    // body('pincode', 'pincode missing').optional().isString().isLength({ max: 200 }),
];

const deleteInstallerSchedules = () => [
  param('id', 'id missing').exists().isUUID().not()
    .isEmpty(),
];


const validateCustomerPhoneNumber = function (req, res, next) {
  let message = null;
  const { request_id } = req;
  const { customer_phone, country } = req.body;

  if (validatePhoneNumber.isPossibleNumberString(customer_phone)) {
    let phNo = validatePhoneNumber.parse(customer_phone);
    phNo = phNo.values_;
    phNo = Object.values(phNo);
    const country_code = `+${phNo[0]}`;
    const countryForPhoneNumber = validatePhoneNumber.getRegionCodeForCountryCode(
      parseInt(country_code),
    );
    if ((country.toUpperCase()) !== countryForPhoneNumber.toUpperCase()) {
      message = 'Invalid country code for country';
    }
  } else {
    message = 'invalid phone_number value';
  }

  if (message) {
    return res.status(422).json({ code: 422, message, request_id });
  }

  next();
};

const getAllSchedules = () => [
  query('page', 'page must be a positive integer').optional().isInt({ min: 1 }),
  query('limit', 'limit must be a positive integer').optional().isInt({ min: 1, max: 100 }),
  oneOf( // <-- one of the following must exist
    [
      [query('start_date', 'start_date missing').exists().not().isEmpty(),
      query('start_date', 'invalid start_date').matches(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?([+-]\d{2}:\d{2})?$/)],
      [query('end_date', 'end_date missing').exists().not().isEmpty(),
      query('end_date', 'invalid end_date').matches(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?([+-]\d{2}:\d{2})?$/)],
    ]),
];


const getClients =()=>[
  query('page', 'invalid value for page').optional().isInt(),
  query('limit', 'invalid value for limit').optional().isInt()
]

export {
  getInstallerSchedules, getAllSchedules, addInstallerSchedules, updateInstallerSchedules, deleteInstallerSchedules,searchInstallerClients, validateCustomerPhoneNumber,getClients,countInstallerSchedules
};
