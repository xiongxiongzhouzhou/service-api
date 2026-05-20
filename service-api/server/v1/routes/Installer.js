import express from 'express';
import asyncErrorHandler from '../middlewares/AsyncErrorHandler';
import { validation } from '../middlewares/validations/Validator';
import InstallerSchedulesController from '../controllers/InstallerSchedulesController';
import OccupantsPermissionController from '../controllers/OccupantsPermissionsController';
import {
  getAllSchedules,
  getInstallerSchedules,
  addInstallerSchedules,
  updateInstallerSchedules,
  deleteInstallerSchedules,
  searchInstallerClients,
  validateCustomerPhoneNumber,getClients,getClientsSearch,countInstallerSchedules

} from '../middlewares/validations/InstallerSchedules';

const {
  authVerification, verifyUserOrOccupant,verifyInstaller
} = require('../helpers/Authentication');

const router = express.Router();

router.get('/schedules', authVerification, verifyInstaller,getAllSchedules(), validation, asyncErrorHandler(InstallerSchedulesController.getAllSchedule));
router.post('/schedule', authVerification, verifyInstaller, addInstallerSchedules(), validation, asyncErrorHandler(InstallerSchedulesController.addSchedule));
router.put('/schedule', authVerification, verifyInstaller, updateInstallerSchedules(), validation, asyncErrorHandler(InstallerSchedulesController.updateSchedule));
router.delete('/schedule/:id', authVerification, verifyInstaller, deleteInstallerSchedules(), validation, asyncErrorHandler(InstallerSchedulesController.deleteSchedule));
router.get('/schedule/:id', authVerification, verifyInstaller, getInstallerSchedules(), validation, asyncErrorHandler(InstallerSchedulesController.getSchedule));
router.get('/clients', authVerification,  verifyInstaller,getClients(), validation,  asyncErrorHandler(OccupantsPermissionController.getInstallerUniquePermissionUsers));
router.get('/clients/search', authVerification, verifyInstaller,searchInstallerClients(),validation, asyncErrorHandler(OccupantsPermissionController.searchInstallerUniquePermissionUsers));
router.get('/count', authVerification, verifyInstaller, countInstallerSchedules(), validation, asyncErrorHandler(InstallerSchedulesController.countSchedules));

export default router;
