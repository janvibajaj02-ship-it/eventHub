const mongoose = require('mongoose');
require('dotenv').config();

// Fetch and display all events from MongoDB
const listEvents = async () => {
  try {
    // Connect to the EventHub database
    await mongoose.connect(
      process.env.MONGO_URI || 'mongodb://localhost:27017/eventhub'
    );

    console.log('Connected to MongoDB successfully!');

    // Retrieve all event records
    const db = mongoose.connection.db;
    const events = await db.collection('events')
      .find({})
      .toArray();

    // Display events in formatted JSON
    console.log('All Events:');
    console.log(JSON.stringify(events, null, 2));

  } catch (error) {
    console.error('Failed to fetch events:', error);
    process.exitCode = 1;

  } finally {
    // Close database connection
    await mongoose.disconnect();
  }
};

// Execute function
listEvents();
