
const db = require('../config/knexfile');

const TABLE = 'speakers';

const Speaker = {
  // Create a new speaker
  async create(data) {
    const [id] = await db(TABLE).insert(data);
    return { id, ...data };
  },

  // Fetch all speakers
  async findAll() {
    return db(TABLE).select('*');
  },

  // Find a specific speaker by ID
  async findById(id) {
    return db(TABLE).where({ id }).first();
  },

  // Find a speaker by email (handy for dedupe)
  async findByEmail(email) {
    return db(TABLE).where({ email }).first();
  },

  // Update speaker details
  async update(id, data) {
    await db(TABLE).where({ id }).update(data);
    return this.findById(id);
  },

  // Delete a speaker
  async delete(id) {
    return db(TABLE).where({ id }).del();
  },
};

module.exports = Speaker;
