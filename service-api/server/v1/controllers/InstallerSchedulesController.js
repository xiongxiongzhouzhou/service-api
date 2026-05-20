import Util from '../../utils/Utils';
import InstallerSchedulesService from '../services/InstallerSchedulesService';
import ErrorCodes from '../../errors/ErrorCodes';
import ApplicationError from '../../errors/ApplicationError';

const util = new Util();

class InstallerSchedulesController {
  static async getSchedule(req, res) {
    const { id } = req.params;
    const { occupant_id } = req;
    const schedulesObj = await InstallerSchedulesService.getSchedule(id, occupant_id)
      .then((result) => result).catch((e) => {
        const err = e;
        throw (err);
      });
    util.setSuccess(200, schedulesObj);
    return util.send(req, res);
  }

  static async getAllSchedule(req, res) {
    const { start_date, end_date, page = 1, limit = 10 } = req.query;
    const { occupant_id } = req;
    //const { isAdmin } = req.header;

    const schedulesObj = await InstallerSchedulesService.getAllSchedules(occupant_id, start_date, end_date, page, limit)
      .then((result) => result).catch((e) => {
        const err = e;
        throw (err);
      });
    util.setSuccess(200, schedulesObj);
    return util.send(req, res);
  }

  static async countSchedules(req, res) {
    const { start_date, end_date, limit } = req.query;
    const { occupant_id } = req;

    const schedulesObj = await InstallerSchedulesService.countSchedules(occupant_id, start_date, end_date)
      .then((result) => result).catch((e) => {
        const err = e;
        throw (err);
      });
    util.setSuccess(200, schedulesObj);
    return util.send(req, res);
  }

  static async addSchedule(req, res) {
    const { notes, start_date, end_date, title, customer_name, customer_phone, country, street_line_1, street_line_2, pincode,timezone  } = req.body;
    const { occupant_id } = req;

  const schedulesObj = await InstallerSchedulesService.addSchedules(occupant_id, notes, start_date, end_date, title, customer_name, customer_phone, country, street_line_1, street_line_2, pincode,timezone )
      .then((result) => result).catch((e) => {
        const err = e;
        throw (err);
      });
    util.setSuccess(200, schedulesObj);
    return util.send(req, res);
  }

  static async updateSchedule(req, res) {
    const { id, notes, end_date, start_date, title, customer_name, customer_phone, country, street_line_1, street_line_2, pincode } = req.body;
    const { occupant_id } = req;
    const schedulesObj = await InstallerSchedulesService.updateSchedule(id, occupant_id, start_date, end_date, notes, title, customer_name, customer_phone, country, street_line_1, street_line_2, pincode)
      .then((result) => result).catch((e) => {
        const err = e;
        throw (err);
      });

    util.setSuccess(200, schedulesObj);
    return util.send(req, res);
  }

  static async deleteSchedule(req, res) {
    const { id } = req.params;
    const { occupant_id } = req;

    const schedulesObj = await InstallerSchedulesService.deleteSchedules(id, occupant_id)
      .then((result) => result).catch((e) => {
        const err = e;
        throw (err);
      });
    util.setSuccess(200, schedulesObj);
    return util.send(req, res);
  }
}

export default InstallerSchedulesController;
