import { buildCheckFunction } from 'express-validator';

const checkBodyAndQuery = buildCheckFunction(['body', 'query', 'params']);

const emailRule = () => [
  checkBodyAndQuery('email', 'inavlid email address').exists().notEmpty().isString()
    .isEmail(),
];

const otpRule = () => [
  checkBodyAndQuery('otp', 'invalid otp')
    .exists()
    .notEmpty()
    .isString()
    .isLength({ min: 6, max: 6 }),
];

export default emailRule;
export { otpRule };
