// const User = require("../models/login");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");


// //Register new user
// const register = async(req,res)=>{
//   const {investorId,username,password,role} = req.body;
//   if (!username || !password) {
//         return res.status(400).json({ message: "username and password is required" })
//     }
//   try{
//     let user = await User.findOne({username});
//     if(user){
//       return res.status(400).json({error:"Username is already exist"})
//     }
//     const hashPwd = await bcrypt.hash(password, 10)
//     const newUser = await User.create({investorId,username,password:hashPwd,role});

//           res.status(201).json({message:"User added successfully",user:newUser});
//           }catch(err){
//               console.error("Error adding User:",err);
//               res.status(500).json({message:"Server Error",error:err.message});
//           }

// }



// //login
// const login = async (req, res) => {
//   const { username, password } = req.body;

//   try {
//     const user = await User.findOne({ username });
//     if (!user) return res.status(404).json({ message: "User not found" });

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch )
//       return res.status(400).json({ message: "Invalid credentials or role" });

//     const token = jwt.sign({ userId: user._id, role: user.role, investorId: user.investorId }, process.env.SECRET_KEY, {
//       expiresIn: "2h",
//     });

//     res.cookie("token", token, {
//       httpOnly: true,
//       sameSite: 'None',
//       secure: true,
//       maxAge: 2 * 60 * 60 * 1000,
//     }).json({ message: "Login successful",success: true,user: { role: user.role, username: user.username,investorId:user.investorId }} );
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// }

// const getAllUser = async(req,res)=>{
//     const users = await User.find().populate("investorId","name")
//     return res.json(users);
// }

//  //logout
// const logOut= (req, res) => {
//   res.clearCookie("token", {
//   httpOnly: true,
//   secure: true,
//   sameSite: "None",
// }).json({ message: "Logged out" });
// }

// //check
// const check= async (req, res) => {
//   res.json({ userId: req.user.userId, role: req.user.role,investorId: req.user.investorId });
// }


// /*********Delete Project */
// const deleteUser=async (req, res) => {
//   try {
   
//     const deleted = await User.findByIdAndDelete(req.params.id);
//     if (!deleted) {
       
//       return res.status(404).json({ message: "User not found" });
//     }
//     res.status(200).json({ message: "User deleted successfully" });
//   } catch (error) {
   
//     res.status(400).json({ message: "Invalid user ID", error });
//   }
// }

// module.exports ={login,logOut,check,register,getAllUser,deleteUser}

const User = require("../models/login");
const Investor = require("../models/investor"); // ✅ 1. Import Investor Model
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


//Register new user
const register = async(req,res)=>{
  // ✅ 2. Use 'let' so we can change investorId, and pull investorName from req.body
  let { investorId, investorName, username, password, role } = req.body; 
  
  if (!username || !password) {
        return res.status(400).json({ message: "username and password is required" })
    }
  try{
    let user = await User.findOne({username});
    if(user){
      return res.status(400).json({error:"Username is already exist"})
    }

    // ✅ 3. SMART LOGIC: If no ID or "other", create a new Investor first!
    if (!investorId || investorId === "other") {
      if (!investorName) {
        return res.status(400).json({ message: "Investor Name is required to create a new user" });
      }
      
      // Create the new person in the Investor collection
      const newInvestor = await Investor.create({ name: investorName });
      
      // Grab their newly created MongoDB _id and use it for the User account
      investorId = newInvestor._id;
    }

    const hashPwd = await bcrypt.hash(password, 10)
    
    // Create the user with the guaranteed valid investorId
    const newUser = await User.create({investorId,username,password:hashPwd,role});

    // Populate it immediately so the frontend table displays the name correctly right away
    const populatedUser = await User.findById(newUser._id).populate("investorId", "name");

    res.status(201).json({message:"User added successfully", user: populatedUser || newUser});
  }catch(err){
      console.error("Error adding User:",err);
      res.status(500).json({message:"Server Error",error:err.message});
  }
}



//login
const login = async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await User.findOne({ username });
    if (!user) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch )
      return res.status(400).json({ message: "Invalid credentials or role" });

    const token = jwt.sign({ userId: user._id, role: user.role, investorId: user.investorId }, process.env.SECRET_KEY, {
      expiresIn: "2h",
    });

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: 'None',
      secure: true,
      maxAge: 2 * 60 * 60 * 1000,
    }).json({ message: "Login successful",success: true,user: { role: user.role, username: user.username,investorId:user.investorId }} );
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}

const getAllUser = async(req,res)=>{
    const users = await User.find().populate("investorId","name")
    return res.json(users);
}

 //logout
const logOut= (req, res) => {
  res.clearCookie("token", {
  httpOnly: true,
  secure: true,
  sameSite: "None",
}).json({ message: "Logged out" });
}

//check
const check= async (req, res) => {
  res.json({ userId: req.user.userId, role: req.user.role,investorId: req.user.investorId });
}


/*********Delete Project */
const deleteUser=async (req, res) => {
  try {
    
    const deleted = await User.findByIdAndDelete(req.params.id);
    if (!deleted) {
        
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    
    res.status(400).json({ message: "Invalid user ID", error });
  }
}
// --- UPDATE USER ---
const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    let { investorId, investorName, username, password, role } = req.body;

    let user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // 1. Check if they are changing the username to one that already exists
    if (username && username !== user.username) {
      const existingUser = await User.findOne({ username });
      if (existingUser) {
        return res.status(400).json({ message: "Username already exists" });
      }
      user.username = username;
    }

    // 2. Update Role
    if (role) {
      user.role = role;
    }

    // 3. SMART LOGIC: Did they select "Other" to create a new investor?
    if (investorId === "other") {
      if (!investorName) return res.status(400).json({ message: "Investor Name is required" });
      const newInvestor = await Investor.create({ name: investorName });
      user.investorId = newInvestor._id;
    } else if (investorId) {
      user.investorId = investorId;
    }

    // 4. Update Password ONLY if they typed a new one
    if (password && password.trim() !== "") {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(password, salt);
    }

    await user.save();

    // Populate so the frontend table updates instantly with the name
    const populatedUser = await User.findById(user._id).populate("investorId", "name");

    res.status(200).json({ message: "User updated successfully", user: populatedUser });

  } catch (error) {
    console.error("Error updating User:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};
module.exports = { login, logOut, check, register, getAllUser, deleteUser, updateUser };