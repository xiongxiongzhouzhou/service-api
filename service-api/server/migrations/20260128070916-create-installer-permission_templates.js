'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.sequelize.query(`delete from activity_log_communication_configs where event_name ='InstallerPermissionAdded';
      INSERT INTO public.activity_log_communication_configs(
        id, event_name, email_enabled, sms_enabled, notification_enabled, placeholders, created_at, updated_at)
        VALUES ('648bd354-fee1-4da8-9c8c-e5284b67631f', 'InstallerPermissionAdded',false, false,true, '{}',  '2026-01-28 14:01:23.35+05:30', '2026-01-28 14:01:23.35+05:30');
      delete from template_contents where key ='InstallerPermissionAdded';
      INSERT INTO template_contents (id,key,language,email_config,sms_config,notification_config, created_at, updated_at, type)
  VALUES ('648bd354-fee1-4da8-9c8c-e5284b67631f', 'InstallerPermissionAdded', 'en',null,null, '{
      "body": "You have a new connection from {{sharer_email}}. You can now access their gateway.",
      "title": "New User Connection"
  }', '2026-01-28 14:01:23.35+05:30', '2026-01-28 14:01:23.35+05:30', 'activity');
  delete from activity_log_communication_configs where event_name ='InstallerAdded';
      INSERT INTO public.activity_log_communication_configs(
        id, event_name, email_enabled, sms_enabled, notification_enabled, placeholders, created_at, updated_at)
        VALUES ('743bd354-fee1-4da8-9c8c-e5284b67631f', 'InstallerAdded',false, false,true, '{}',  '2026-01-28 14:01:23.35+05:30', '2026-01-28 14:01:23.35+05:30');
      delete from template_contents where key ='InstallerAdded';
      INSERT INTO template_contents (id,key,language,email_config,sms_config,notification_config, created_at, updated_at, type)
  VALUES ('743bd354-fee1-4da8-9c8c-e5284b67631f', 'InstallerAdded', 'en',null,null, '{
      "body": "Congratulations! Your Installer Pro subscription is now active. Your dashboard is ready to use.",
      "title": "Welcome to Installer Pro - Subscription Confirmed"
  }', '2026-01-28 14:01:23.35+05:30', '2026-01-28 14:01:23.35+05:30', 'activity');
  delete from activity_log_communication_configs where event_name ='InstallerReminder';
      INSERT INTO public.activity_log_communication_configs(
        id, event_name, email_enabled, sms_enabled, notification_enabled, placeholders, created_at, updated_at)
        VALUES ('943bd354-fee1-4da8-9c8c-e5284b67631f', 'InstallerReminder',false, false,true, '{}',  '2026-01-28 14:01:23.35+05:30', '2026-01-28 14:01:23.35+05:30');
      delete from template_contents where key ='InstallerReminder';
      INSERT INTO template_contents (id,key,language,email_config,sms_config,notification_config, created_at, updated_at, type)
  VALUES ('943bd354-fee1-4da8-9c8c-e5284b67631f', 'InstallerReminder', 'en',null,null, '{
      "body": "You have a gateway maintenance appointment with {{client_name}} {{schedule_date}} at {{schedule_time}}.",
      "title": "Reminder: maintenance appointment scheduled"
  }', '2026-01-28 14:01:23.35+05:30', '2026-01-28 14:01:23.35+05:30', 'activity');
      `);
  },

  async down (queryInterface, Sequelize) {

  }
};
