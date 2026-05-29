const express = require("express");
const {getAllIndividualReturns,getIndividualReturnById,updateIndividualReturn,deleteIndividualReturn,addIndividualReturn} = require("../controller/individualReturns");
const verifyToken = require('../middleware/auth')
const authorizeRoles = require('../middleware/authorize')
const router = express.Router();


router.get("/",verifyToken, getAllIndividualReturns);       
router.get("/:id",verifyToken, getIndividualReturnById);   
router.post('/',verifyToken,authorizeRoles('Admin') , addIndividualReturn);    
router.put("/:id",verifyToken,authorizeRoles('Admin') , updateIndividualReturn);  
router.delete("/:id",verifyToken,authorizeRoles('Admin') ,deleteIndividualReturn)
module.exports = router;
