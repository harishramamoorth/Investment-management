// File: Investor-Back/routes/agreementForm.js
const express = require("express");
const router = express.Router(); 
// ADD getNomineeDetails TO THIS IMPORT:
const { saveNomineeDetails, saveInvestorProfile, getNomineeDetails } = require("../controller/agreementForm");
const verifyToken = require('../middleware/auth');
const authorizeRoles = require('../middleware/authorize');

// --- NEW GET ROUTE ---
// Route: Fetch Nominee Details
router.get(
    "/nominee/:investId", 
    verifyToken, 
    authorizeRoles('Admin', 'admin', 'investor', 'Investor', 'user'), 
    getNomineeDetails
);

// Route 1: Update Nominee Details (Accessible by Admin AND Investor)
router.put(
    "/nominee/:investId", 
    verifyToken, 
    authorizeRoles('Admin', 'admin', 'investor', 'Investor', 'user'), 
    saveNomineeDetails
);

// Route 2: Update Investor Profile (Accessible by Admin AND Investor)
router.put(
    "/profile/:id", 
    verifyToken, 
    authorizeRoles('Admin', 'admin', 'investor', 'Investor', 'user'), 
    saveInvestorProfile
);

module.exports = router;