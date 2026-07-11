const config = require('./config');
const app = require('./app');
const pool = require('./db/db');

// Import models so they are registered in Sequelize before sync
require('./models/Bouquet');
require('./models/Order');
require('./models/Review');

async function start() {
  try {
    await pool.authenticate();
    console.log('Database connection successful');

    // Automatically sync models (creates missing tables)
    await pool.sync();
    console.log('Database tables synchronized');

    app.listen(config.port, () => {
      console.log(`\n🌸 Flora API is running!`);
      console.log(`   Server:  http://localhost:${config.port}`);
      console.log(`   API:     http://localhost:${config.port}/api`);
      console.log(`   Swagger: http://localhost:${config.port}/api-docs\n`);
    });
  } catch (err) {
    console.error('❌ Failed to connect to database:', err.message);
    console.error('   Make sure PostgreSQL is running and .env is configured.');
    process.exit(1);
  }
}

start();
