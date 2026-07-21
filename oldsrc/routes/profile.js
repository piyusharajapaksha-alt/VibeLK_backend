const express = require("express");
const prisma = require("../config/db");

const router = express.Router();


router.get("/:authId", async (req,res)=>{

    try {

        const user = await prisma.user.findUnique({
            where:{
                authId:req.params.authId
            },
            include:{
                posts:true
            }
        });


        if(!user){
            return res.status(404).json({
                message:"User not found"
            });
        }


        res.json(user);


    } catch(error){

        console.log(error);

        res.status(500).json({
            message:"Server error"
        });

    }

});


module.exports = router;