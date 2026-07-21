const express = require("express");
const router = express.Router();

const prisma = require("../config/prisma");

router.get("/:userId", async (req, res) => {

    try {

        const { userId } = req.params;

        console.log("GET PROFILE:", userId);

        const profile = await prisma.profile.findUnique({
            where: {
                authId: userId
            }
        });

        if (!profile) {

            return res.status(404).json({
                success: false,
                message: "Profile not found"
            });

        }

        return res.json({
            success: true,
            profile
        });

    } catch (err) {

        console.error(err);

        return res.status(500).json({
            success: false,
            message: err.message
        });

    }

});

module.exports = router;