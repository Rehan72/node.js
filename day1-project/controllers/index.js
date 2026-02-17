const User = require('../models/user').default;
const  bcrypt=require("bcrypt");

exports.createUser=async (req, res) => {
    try {
        const { name, email,password, } = req.body;
         console.log(name,email,password);
       
            const existingUser = await User.findOne({ email });
            if (existingUser) {
              return res.status(400).json({ error: 'Email already exists' });
            }
            if(password.length<6){
              return res.status(400).json({ error: 'Password must be at least 6 characters long' });
            }
            const hashedpassword = await bcrypt.hash(password, 10);
                
         const user = await User.create({ name, email,password: hashedpassword });
         console.log(user,"Created User");
        // Logic to create a user in the database
        res.status(201).json({ message: 'User created successfully!' });
    } catch (error) {
      console.log(error);
        res.status(500).json({ error: 'An error occurred while creating the user.' });
    }
}
exports.login=async(req,res)=>{
   try {
      const { email, password } = req.body;
      const user = await User.findOne({ email });
      if (!user) {
         return res.status(400).json({ error: 'Invalid email' });
      }
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
         return res.status(400).json({ error: 'Invalid password' });
      }
      console.log(email,password,"Login");
      res.status(200).json({ message: 'Login successful!' });
   } catch (error) {
      console.log(error);
      res.status(500).json({ error: 'An error occurred during login.' });
   }
}

exports.updateUser=async (req, res) => {
   // console.log(req.token,"Req");
   
    try {
        const { id } = req.params;
        const findUser = await User.findById(id);
        if (!findUser) {
          return res.status(404).json({ error: 'User not found' });
        }
      //   const {tokenUser}=req.token;
        const { name, email } = req.body;
        console.log(id,"Update User");
        
        // Logic to update a user in the database
        res.status(200).json({ message: 'User updated successfully!' });
    } catch (error) {
      console.log(error);
      
        res.status(500).json({ error: 'An error occurred while updating the user.' });
    }
}

exports.deleteUser=async (req, res) => {
      try {
            const { id } = req.params;
            console.log(id,"Delete user");
            
            // Logic to delete a user from the database
            res.status(200).json({ message: 'User deleted successfully!' });

      } catch (error) {
            console.log(error);
          res.status(500).json({ error: 'An error occurred while deleting the user.' });
      }
}
