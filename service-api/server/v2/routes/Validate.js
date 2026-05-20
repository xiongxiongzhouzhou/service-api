import express from 'express';
import ValidationController from '../controllers/ValidationController';
import emailRule, { otpRule } from '../middlewares/validations/Validate';
import { validation } from '../middlewares/validations/Validator';
import asyncErrorHandler from '../middlewares/AsyncErrorHandler';

const { authVerification, verifyOccupant, verifyCompanyCode } = require('../helpers/Authentication');

const router = express.Router();

router.post('/email', authVerification, verifyOccupant, verifyCompanyCode, emailRule(), validation, asyncErrorHandler(ValidationController.validateEmail));
router.post('/otp', authVerification, verifyOccupant, verifyCompanyCode, emailRule(), otpRule(), validation, asyncErrorHandler(ValidationController.verifyOtp));

export default router;
