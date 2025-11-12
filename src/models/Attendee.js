const db = require('../config/knexfile');

const TABLE = 'attendees';

const Attendee = {
  // Find a specific speaker by ID
  async findById(id) {
    return db(TABLE)
        .where('id', id)
        .select('id', 'name', 'email')
        
  },
};

module.exports = Attendee;