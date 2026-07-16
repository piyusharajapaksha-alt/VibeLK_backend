const express = require("express");
const prisma = require("../config/db");

const router = express.Router();

router.post("/sync", async (req, res) => {
    try {

        const user = await prisma.user.upsert({

            where: {
                authId: req.body.authId
            },

            update: {},

            create: {
                authId: req.body.authId,
                email: req.body.email,
                name: req.body.name,
                provider: req.body.provider
            }

        });

        res.json(user);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }
});


module.exports = router;