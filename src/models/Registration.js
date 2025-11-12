
const db = require('../config/knexfile');

const TABLE = 'registration';

const Registration = {
  async geteventRows(attendeeId) {
    return db('registrations as r')
        .join('events as e', 'e.id','r.event_id')
        .where('r.attendee_id', attendeeId)
        .orderBy('e.start_date', 'asc')
        .select('e.id', 'e.title', 'e.description','e.start_date', 'e.end_date');
  },

  async getattendeeRows(eventIds) {
    return db('registrations as r')
        .join('attendees as a', 'a.id', 'r.attendee_id')
        .whereIn('r.event_id', eventIds)
        .select('r.event_id', 'a.name', 'a.email');
  }
};
module.exports = Registration;
