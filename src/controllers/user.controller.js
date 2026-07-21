const profileService =
require("../services/profile.service");



async function syncProfile(req,res){


    try{


        const authUser = req.user;



        const profile =
        await profileService.syncProfile({

            authId: authUser.id,

            email: authUser.email,

            name:
            authUser.user_metadata?.name || "",

            provider:
            authUser.app_metadata?.provider || "email"

        });



        return res.json({

            success:true,

            profile

        });



    }
    catch(error){


        console.error(error);


        return res.status(500).json({

            success:false,

            message:error.message

        });


    }


}



module.exports = {

    syncProfile

};