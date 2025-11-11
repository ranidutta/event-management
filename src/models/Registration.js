// models/registration.model.js
const db = require('../config/knexfile'); // your knex instance

/**
 * Registration model — using Knex directly.
 * Provides helper functions for common queries.
 */
const TABLE = 'registrations';

const Registration = {
  // Create a registration (with dedupe check)
  async create(data) {
    const exists = await db(TABLE)
      .where({ attendee_id: data.attendee_id, event_id: data.event_id })
      .first();
    if (exists) {
      throw new Error('Registration already exists for this attendee and event.');
    }

    const [id] = await db(TABLE).insert(data);
    return { id, ...data };
  },

  // Get all registrations
  async findAll() {
    return db(TABLE).select('*');
  },

  // Find one by ID
  async findById(id) {
    return db(TABLE).where({ id }).first();
  },

  // Get registrations by attendee
  async findByAttendee(attendeeId) {
    return db(TABLE).where({ attendee_id: attendeeId });
  },

  // Get registrations by event
  async findByEvent(eventId) {
    return db(TABLE).where({ event_id: eventId });
  },

  // Delete by ID
  async delete(id) {
    return db(TABLE).where({ id }).del();
  },
};

module.exports = Registration;
