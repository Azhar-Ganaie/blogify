const mongoose = require("mongoose");

async function handelConnectionWithDatabase(databaseUrl) {
  return await mongoose.connect(databaseUrl);
}

module.exports = { handelConnectionWithDatabase };
