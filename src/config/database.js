const sql = require('mssql');
require('dotenv').config();

// Database configuration
const config = {
  server: process.env.DB_SERVER,
  database: process.env.DB_NAME,
  authentication: {
    type: 'default',
    options: {
      userName: process.env.DB_USER,
      password: process.env.DB_PASSWORD
    }
  },
  options: {
    encrypt: process.env.DB_ENCRYPT === 'true',
    trustServerCertificate: process.env.DB_TRUST_CERTIFICATE === 'true',
    enableKeepAlive: true,
    connectionTimeout: 30000,
    requestTimeout: 30000
  }
};

// Create connection pool
let pool = null;

/**
 * Initialize database connection pool
 */
async function initializePool() {
  try {
    pool = new sql.ConnectionPool(config);
    await pool.connect();
    console.log('✓ Database connected successfully');
    return pool;
  } catch (err) {
    console.error('✗ Database connection failed:', err.message);
    throw err;
  }
}

/**
 * Get database pool
 */
function getPool() {
  if (!pool) {
    throw new Error('Database pool not initialized');
  }
  return pool;
}

/**
 * Generic function to execute queries
 * @param {string} query - SQL query string
 * @param {Object} params - Query parameters {paramName: value}
 * @returns {Promise<Array>} Query result
 */
async function executeQuery(query, params = {}) {
  try {
    const pool = getPool();
    const request = pool.request();

    // Add parameters to request
    for (const [key, value] of Object.entries(params)) {
      request.input(key, value);
    }

    const result = await request.query(query);
    return result.recordset;
  } catch (err) {
    console.error('Query execution error:', err.message);
    throw err;
  }
}

/**
 * Generic function to execute queries that return scalar values
 * @param {string} query - SQL query string
 * @param {Object} params - Query parameters
 * @returns {Promise<number>} Scalar value
 */
async function executeScalar(query, params = {}) {
  try {
    const result = await executeQuery(query, params);
    return result.length > 0 ? result[0] : null;
  } catch (err) {
    console.error('Scalar query error:', err.message);
    throw err;
  }
}

/**
 * Close database connection pool
 */
async function closePool() {
  if (pool) {
    await pool.close();
    console.log('✓ Database connection closed');
  }
}

module.exports = {
  initializePool,
  getPool,
  executeQuery,
  executeScalar,
  closePool,
  sql
};
