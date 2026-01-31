const express = require("express");
const { googleLogin } = require("../controllers/usercontroller");

const router = express.Router();

router.post("/google", googleLogin);

module.exports = router;
