const dotenv = require('dotenv');
dotenv.config();
const mongoose = require('mongoose');

const { create } = require('./models/customer');

const prompt = require('prompt-sync')();

const mainMenu = () => {
    console.clear();
    console.log("Welcome to CRM");
    console.log("1. Create Customer");
    console.log("2. View Customers");
    console.log("3. Update Customer");
    console.log("4. Delete Customer");
    console.log("5. Quit");
    return prompt("Choose an option (1-5): ");
};

// CREATE - 1. Create a customer
const Newcustomer = require('./models/customer.js');

const createUser = async () => {
    console.log("Create a new customer:")
    const name = prompt("Enter name: ");
    const age = parseInt(prompt("Enter age: "));

    const newUser = await Newcustomer.create({name, age});
    console.log('User created:', newUser);
    prompt('Press ENTER to continue...');
};

// READ - 2. View all customers
const findUsers = async () => {
    const users = await Newcustomer.find({});
    console.log('All users', users);
    prompt('Press ENTER to continue...');
};

// UPDATE - 3. Update a customer
const updateUsers = async () => {
    // get all users
    const updateUser = await Newcustomer.find();
    updateUser.forEach(user => {
        console.log(`ID: ${user._id} | Name: ${user.name} | Age: ${user.age}`);
    });
    const id = prompt("\nEnter the ID of the customer to update: ");

    // get selected customer
    const selectedUser = await Newcustomer.findById(id);

    // gather new data for user
    const newName = prompt(`New name: (${selectedUser.name}): `);
    const newAge = prompt(`New age: (${selectedUser.age}): `);

    // update object
    const updateData = {
        name: newName !== '' ? newName : selectedUser.name,
        age: newAge !== '' ? newAge : selectedUser.age,
    };

    await Newcustomer.findByIdAndUpdate(id, updateData, { new: true });
    console.log('Updated user!');
    prompt('Press ENTER to continue...');
};

// DELETE - 4. Delete a customer
const deleteUsers = async () => {
    // list of users
    const users = await Newcustomer.find();

    // display customer list with IDs
    users.forEach(user => {
        console.log(`ID: ${user._id} | Name: ${user.name} | Age: ${user.age}`);
    });
    const id = prompt("\nEnter the ID of the customer to update: ");

    // delete user
    const removedUser = await Newcustomer.findByIdAndDelete(id);
    console.log('Removed user:', removedUser);
    prompt('Press ENTER to continue...');
};

// RUN CRM
const actions = {
    "1": createUser,
    "2": findUsers,
    "3": updateUsers,
    "4": deleteUsers,
};

const runCRM = async () => {
    let running = true;
    while (running) {
        const choice = mainMenu();

    if (choice === "5") {
        running = false;
        console.log('Exiting...');
    };
    
    const action = actions[choice];

    if (action) {
        await action();
    } else {
        prompt('Press ENTER to continue...');
    }
  }
};

const connect = async () => {
  // Connect to MongoDB using the MONGODB_URI specified in our .env file.
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');

  // Call the runCRM function
  await runCRM();

  // Disconnect our app from MongoDB after our queries run.
  await mongoose.disconnect();
  console.log('Disconnected from MongoDB');

  // Close our app, bringing us back to the command line.
  process.exit();
};

// const runQueries = async () => {
//     runCRM();
//     // CREATE
//     await createUser();
//     // READ
//     await findUsers();
//     // UPDATE
//     await updateUsers();
//     // DELETE
//     await deleteUsers();
//     // EXIT
// };

connect();