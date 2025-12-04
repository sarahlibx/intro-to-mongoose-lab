const dotenv = require('dotenv');
dotenv.config();
const mongoose = require('mongoose');

const { create } = require('./models/customer');

const prompt = require('prompt-sync')();

// CREATE
const Newcustomer = require('./models/customer.js');

const createUser = async () => {
  const name = prompt("Enter name: ");
  const age = parseInt(prompt("Enter age: "));

  const newUser = await Newcustomer.create({name, age});
  console.log('User created:', newUser);
};

const connect = async () => {
  // Connect to MongoDB using the MONGODB_URI specified in our .env file.
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');

  // Call the runQueries function, which will eventually hold functions to work
  // with data in our db.
  await runQueries()

  // Disconnect our app from MongoDB after our queries run.
  await mongoose.disconnect();
  console.log('Disconnected from MongoDB');

  // Close our app, bringing us back to the command line.
  process.exit();
};

const runQueries = async () => {
    await createUser();
};

connect()