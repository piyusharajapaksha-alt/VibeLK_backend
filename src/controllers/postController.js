const prisma = require("../config/db");


exports.createPost = async (req,res)=>{

    try {

        const post = await prisma.post.create({

            data:{

                userId:req.body.userId || null,

                type:req.body.type || "post",

                title:req.body.title || null,

                content:req.body.content,

                image:req.body.image || null,

                category:req.body.category || null,

                location:req.body.location || null,

                feeling:req.body.feeling || null,

                privacy:req.body.privacy || "public",


                eventTitle:req.body.eventTitle || null,

                eventDate:req.body.eventDate || null,

                eventTime:req.body.eventTime || null,

                eventPrice:req.body.eventPrice || null

            }

        });


        res.json({
            success:true,
            post
        });


    }catch(error){

        console.log(error);

        res.status(500).json({
            success:false,
            error:error.message
        });

    }

};