import Util from '../../utils/Utils';
import EmailOtpService from '../services/EmailOtpService';
import ActivityLogs from '../helpers/ActivityUtils';
import Entities from '../../utils/constants/Entities';
import sqsEmailProducer from '../../sqs/EmailQueueProducer';
import database from '../../models';

const util = new Util();

class ValidationController {
  static async validateEmail(req, res) {
    const { email } = req.body || req.query || {};
    const { company_id, occupant_id } = req;

    const record = await EmailOtpService.createOtpForEmail(email);
    let language = Entities.default_language.event_name.default;
    const occupant = await database.occupants.findOne({ where: { id: occupant_id } });
    if (occupant && occupant.language) {
      language = occupant.language;
    }

    const emailEvent = {
      key: Entities.verification_emails.event_name.added,
      receiverList: [{ email }],
      email: record.email,
      otp_code: record.otp_code,
      language,
      type: 'addemailverify',
      company_id,
      occupant_id,
    };

    //console.log("🚀 ~ file: ValidationController.js:22 ~ ValidationController ~ validateEmail ~ emailEvent:", emailEvent);
    await sqsEmailProducer.sendProducer(emailEvent);
    await ActivityLogs.addActivityLog(
      Entities.verification_emails.entity_name,
      Entities.verification_emails.event_name.added,
      record,
      Entities.notes.event_name.added,
      record.id,
      null,
      null,
      null,
      record,
      req.source_IP,
    );
    util.setSuccess(200, { email });
    return util.send(req, res);
  }

  static async verifyOtp(req, res) {
    const { email, otp } = req.body || req.query || {};
    const isValid = await EmailOtpService.verifyOtp(email, otp);
    util.setSuccess(200, { email, valid: isValid });
    return util.send(req, res);
  }
}

export default ValidationController;
