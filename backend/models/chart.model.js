const db = require('../config/db.config');

class Chart {
  static async getAll() {
    const [rows] = await db.query('SELECT * FROM chart_data');
    return rows;
  }

  static async create(data) {
    const [result] = await db.query('INSERT INTO chart_data SET ?', [data]);
    return result;
  }
}

module.exports = Chart;