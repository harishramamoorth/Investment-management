// const express = require("express");
// const {getAllSummaries,getSummaryById,updateSummary,deleteSummary,addSummary} = require("../controller/individualSummary");
// const verifyToken = require('../middleware/auth')
// const authorizeRoles = require('../middleware/authorize')
// const router = express.Router();


// router.get("/",verifyToken, getAllSummaries);       
// router.get("/:id",verifyToken, getSummaryById);   
// router.post('/',verifyToken,authorizeRoles('Admin') , addSummary);    
// router.put("/:id",verifyToken,authorizeRoles('Admin') , updateSummary);  
// router.delete("/:id",verifyToken,authorizeRoles('Admin') ,deleteSummary)
// module.exports = router;
const express = require("express");
const { getAllSummaries, getSummariesByYear, getSummaryById, updateSummary, deleteSummary, addSummary } = require("../controller/individualSummary");
const verifyToken = require('../middleware/auth')
const authorizeRoles = require('../middleware/authorize')
const router = express.Router();


router.get("/", verifyToken, getAllSummaries);
// ✅ NEW: Fetch all investor summaries for a specific financial year
router.get("/by-year/:yearSummaryId", verifyToken, getSummariesByYear);
router.get("/:id", verifyToken, getSummaryById);
router.post('/', verifyToken, authorizeRoles('Admin'), addSummary);
router.put("/:id", verifyToken, authorizeRoles('Admin'), updateSummary);
router.delete("/:id", verifyToken, authorizeRoles('Admin'), deleteSummary)
module.exports = router;