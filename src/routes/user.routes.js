const express = require("express");

const router = express.Router();

const controller =
require("../controllers/user.controller");

const authMiddleware =
require("../middleware/auth.middleware");



router.post(
    "/sync",
    authMiddleware,
    controller.syncProfile
);



module.exports = router;







