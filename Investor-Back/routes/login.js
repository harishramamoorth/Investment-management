// const express = require('express');
// const router=express.Router();
// const {login,logOut, check,register,getAllUser,deleteUser} = require("../controller/login");
// const verifyToken = require('../middleware/auth');
// const authorizeRoles = require('../middleware/authorize')

// router.post("/login",login);
// router.post("/logout",logOut);
// router.get("/check",verifyToken,check);
// // router.post("/register",verifyToken,authorizeRoles('Admin'),register);
// router.post("/register",register);
// router.get("/getUser",verifyToken,authorizeRoles("Admin"),getAllUser);
// router.delete("/:id",verifyToken,authorizeRoles('Admin') ,deleteUser) //delete Client
// module.exports= router;
const express = require('express');
const router = express.Router();

// ✅ 1. Added updateUser to the import list here:
const { login, logOut, check, register, getAllUser, deleteUser, updateUser } = require("../controller/login");
const verifyToken = require('../middleware/auth');
const authorizeRoles = require('../middleware/authorize');

router.post("/login", login);
router.post("/logout", logOut);
router.get("/check", verifyToken, check);
// router.post("/register",verifyToken,authorizeRoles('Admin'),register);
router.post("/register", register);
router.get("/getUser", verifyToken, authorizeRoles("Admin"), getAllUser);
router.delete("/:id", verifyToken, authorizeRoles('Admin'), deleteUser); // delete Client

// ✅ 2. Added the PUT route so your frontend Edit button works:
router.put("/:id", verifyToken, authorizeRoles('Admin'), updateUser); 

module.exports = router;