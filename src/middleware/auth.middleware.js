const supabase = require("../config/supabase");


async function authMiddleware(req,res,next){


try{


const authHeader =
req.headers.authorization;



console.log(
"AUTH HEADER:",
authHeader
);



if(!authHeader){

return res.status(401).json({

message:"No token"

});

}



const token =
authHeader.split(" ")[1];



console.log(
"TOKEN:",
token
);



const {
data,
error
}
=
await supabase.auth.getUser(token);



console.log(
"SUPABASE USER:",
data.user
);



console.log(
"SUPABASE ERROR:",
error
);



if(error || !data.user){


return res.status(401).json({

message:"Invalid token"

});


}



req.user =
data.user;



next();



}
catch(error){


console.log(error);


res.status(401).json({

message:"Auth failed"

});


}


}



module.exports =
authMiddleware;