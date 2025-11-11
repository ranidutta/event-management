// models/event.model.js
const db = require('../config/knexfile'); // import your knex instance

const TABLE = 'events';

const Event = {
  // Create new event
  async create(data) {
    const [id] = await db(TABLE).insert(data);
    return { id, ...data };
  },

  // Find all events
  async findAll() {
    return db(TABLE).select('*');
  },

  // Find one event by ID
  async findById(id) {
    return db(TABLE).where({ id }).first();
  },

  // Update an event
  async update(id, data) {
    await db(TABLE).where({ id }).update(data);
    return this.findById(id);
  },

  // Delete an event
  async delete(id) {
    return db(TABLE).where({ id }).del();
  },

  // Find events within a date range
  async findByDateRange(startDate, endDate) {
    return db(TABLE)
      .whereBetween('start_date', [startDate, endDate])
      .orWhereBetween('end_date', [startDate, endDate]);
  },
};

module.exports = Event;
