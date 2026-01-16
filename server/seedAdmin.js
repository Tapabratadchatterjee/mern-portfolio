const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Admin = require('./models/Admin');

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected...'))
  .catch(err => console.log(err));

const createAdmin = async () => {
  try {
    // 1. Delete any old admins (start fresh)
    await Admin.deleteMany();

    // 2. Create the new Master Admin
    const user = new Admin({
      username: 'admin', 
      password: 'Tapa@2003' // <--- CHANGE THIS later if you want
    });

    await user.save();
    console.log('Admin Account Created Successfully! 🔒');
    console.log('Username: admin');
    console.log('Password: password123');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

createAdmin();