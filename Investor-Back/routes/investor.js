const express = require("express");
const {getAllInvestors,getInvestorById,updateInvestor,deleteInvestor,addInvestor} = require("../controller/investor");
const verifyToken = require('../middleware/auth')
const authorizeRoles = require('../middleware/authorize')
const router = express.Router();



router.get("/",verifyToken, getAllInvestors);       // GET all clients
router.get("/:id",verifyToken, getInvestorById);    // GET single client
router.post('/',verifyToken,authorizeRoles('Admin') , addInvestor);    //add Client from webapp
router.patch("/:id",verifyToken,authorizeRoles('Admin') , updateInvestor);     // UPDATE client
router.delete("/:id",verifyToken,authorizeRoles('Admin') ,deleteInvestor) //delete Client


module.exports = router
// const express = require("express");
// const { 
//     getAllInvestors, 
//     getInvestorById, 
//     updateInvestor, 
//     deleteInvestor, 
//     addInvestor 
// } = require("../controller/investor");
// const verifyToken = require('../middleware/auth');
// const authorizeRoles = require('../middleware/authorize');
// const router = express.Router();

// router.get("/", verifyToken, getAllInvestors);       
// router.get("/:id", verifyToken, getInvestorById);    
// router.post('/', verifyToken, authorizeRoles('Admin'), addInvestor);

// // ✅ FIX: Changed to .put() and added logic to allow "Self Update"
// router.put("/:id", verifyToken, (req, res, next) => {
    
//     // 1. Get the ID from the URL
//     const targetId = req.params.id;
    
//     // 2. Get the logged-in user from the token
//     const user = req.user; 

//     // 3. Check Permissions
//     const isAdmin = user.role === 'admin' || user.role === 'Admin';
    
//     // Check if the logged-in user is trying to update themselves
//     // We check both .id, ._id and .investorId to be safe
//     const isSelf = (user.id === targetId) || (user._id === targetId) || (user.investorId === targetId);

//     if (isAdmin || isSelf) {
//         next(); // Allow the request to proceed to the controller
//     } else {
//         return res.status(403).json({ message: "Access denied. You can only update your own profile." });
//     }
// }, updateInvestor);

// router.delete("/:id", verifyToken, authorizeRoles('Admin'), deleteInvestor);

// module.exports = router;