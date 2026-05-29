const express = require("express");
const router = express.Router();
const aboutController = require("../controller/about");
// We import auth middleware to protect the edit route
const auth = require("../middleware/auth"); 

// Everyone can view
router.get("/", aboutController.getAboutData);

// Only logged-in users (or admins) can edit
router.put("/", auth, aboutController.updateAboutData);

module.exports = router;