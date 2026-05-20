import database from '../../models';

class EmailOtpService {
  static async createOtpForEmail(email) {
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const now = new Date();
    const record = await database.verification_emails.create({
      email,
      otp_code: otp,
      created_at: now,
      updated_at: now,
    });
    return { id: record.id, email: record.email, otp_code: otp };
  }

  static async verifyOtp(email, otp) {
    const record = await database.verification_emails.findOne({
      where: { email, otp_code: otp },
    });
    return Boolean(record);
  }
}

export default EmailOtpService;
