
const db = require('../config/knexfile');

const TABLE = 'speakers';

const Speaker = {
  async findById(id) {
    return db(TABLE).where({ id }).first();
  }
};

module.exports = Speaker;
