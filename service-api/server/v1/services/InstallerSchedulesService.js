import database from '../../models';
import ErrorCodes from '../../errors/ErrorCodes';
import Responses from '../../utils/constants/Responses';
const { Op } = database.Sequelize;

class InstallerSchedulesService {

  static async getSchedule(id, occupant_id) {
    const getSchedules = await database.installer_schedules.findOne({
      where: { id, occupant_id },
      raw: true,
    }).then((result) => result).catch((error) => {
      const err = ErrorCodes['530001'];
      throw err;
    });

    if (getSchedules) {
      return getSchedules;
    }
    return {};

  }

  static async getAllSchedules(occupant_id, from_date, to_date, page = 1, limit = 10, isAdmin = false) {
    let wheres =  [];
    if (from_date) {
      wheres.push({
        start_date: {
          [Op.gte]: from_date,
        }
      });
    }

    if (to_date) {
      wheres.push({
        end_date: {
          [Op.lte]: to_date,
        }
      });
    }

    if (occupant_id) {
      wheres.push({
        occupant_id: occupant_id
      });
    }

    // Calculate offset for pagination
    const offset = (page - 1) * limit;

    // Get total count for pagination
    const totalCount = await database.installer_schedules.count({
      where: { [Op.and]: wheres },
    }).catch((error) => {
      const err = ErrorCodes['530001'];
      throw err;
    });

    // Get paginated results
    const getAllSchedules = await database.installer_schedules.findAll({
      where: { [Op.and]: wheres },
      limit: parseInt(limit),
      offset: offset,
      order: [['created_at', 'DESC']],
      raw: true,
    }).then((result) => result).catch((error) => {
      const err = ErrorCodes['530001'];
      throw err;
    });

    const totalPages = Math.ceil(totalCount / limit);

    return {
      total_count: totalCount,
      count: totalPages,
      page: parseInt(page),
      records: getAllSchedules
    };
  }

  static async countSchedules(occupant_id, from_date, to_date) {
    let wheres =  [];
    if (from_date) {
      wheres.push({
        start_date: {
          [Op.gte]: from_date,
        }
      });
    }

    if (to_date) {
      wheres.push({
        end_date: {
          [Op.lte]: to_date,
        }
      });
    }

    if (occupant_id) {
      wheres.push({
        occupant_id: occupant_id
      });
    }

    const schedules = await database.installer_schedules.findAll({
      where: { [Op.and]: wheres },
      attributes: [
        [database.Sequelize.fn('DATE', database.Sequelize.col('start_date')), 'date'],
        [database.Sequelize.fn('COUNT', database.Sequelize.col('id')), 'count'],
      ],
      group: [database.Sequelize.fn('DATE', database.Sequelize.col('start_date'))],
      order: [[database.Sequelize.fn('DATE', database.Sequelize.col('start_date')), 'ASC']],
      raw: true,
    }).then((result) => result).catch((error) => {
      const err = ErrorCodes['530001'];
      throw err;
    });

    return schedules;
  }

  static async addSchedules(occupant_id, notes, start_date, end_date, title, customer_name, customer_phone, country, street_line_1, street_line_2, pincode,timezone ) {

    const addSchedule = await database.installer_schedules.create({
       occupant_id, notes, start_date, end_date, title, customer_name, customer_phone, country, street_line_1, street_line_2, pincode,timezone 
    }).then((result) => result).catch((error) => {
      const err = ErrorCodes['530003'];
      throw err;
    });

    //todo add activity log
    // if (addSchedules) {
    // }

    return addSchedule;
  }

  static async updateSchedule(id, occupant_id, start_date, end_date, notes, title, customer_name, customer_phone, country, street_line_1, street_line_2, pincode) {
    const existingData = await this.getSchedule(id, occupant_id);
    if (existingData && Object.keys(existingData).length < 1) {
      const err = ErrorCodes['530002']; // id not found
      throw err;
    }

    const updatedData = await database.installer_schedules.update({
      start_date, end_date, notes, title, customer_name, customer_phone, country, street_line_1, street_line_2, pincode
    }, {
      where: { id },
      returning: true,
    }).then((result) => result).catch((error) => {
      const err = ErrorCodes['530004'];
      throw err;
    });

    const afterUpdate = await this.getSchedule(id, occupant_id).then((result) => result)
      .catch((error) => {
        const err = ErrorCodes['530002'];
        throw err;
      });

    return afterUpdate;
  }

  static async deleteSchedules(id, occupant_id) {
    const deleteSchedules = await database.installer_schedules.findOne({
      where: { id, occupant_id },
    });
    if (!deleteSchedules) {
      const err = ErrorCodes['530002'];
      throw err;
    }

    const deletedData = await database.installer_schedules.destroy({
      where: { id, occupant_id },
    }).then((result) => result).catch((error) => {
      const err = ErrorCodes['530005'];
      throw err;
    });

    return {
      message: Responses.responses.schedules_delete_message,
    };
  }
}

export default InstallerSchedulesService;
