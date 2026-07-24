const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const User = require("../models/User");


const router = express.Router();





// REGISTER

router.post(
"/register",
async(req,res)=>{


try{


const {
name,
email,
password
}=req.body;



if(!name || !email || !password){

return res.status(400).json({

message:"Please fill all fields"

});

}



const existingUser =
await User.findOne({email});



if(existingUser){

return res.status(400).json({

message:"User already exists"

});

}




const hashedPassword =
await bcrypt.hash(password,10);



const user =
await User.create({

name,

email,

password:hashedPassword

});



res.status(201).json({

message:"User Registered Successfully"

});



}

catch(error){

console.log(error);


res.status(500).json({

message:"Server Error"

});

}


});









// LOGIN


router.post(
"/login",
async(req,res)=>{


try{


const {
email,
password
}=req.body;



if(!email || !password){

return res.status(400).json({

message:"Please fill all fields"

});

}



const user =
await User.findOne({email});



if(!user){

return res.status(400).json({

message:"Invalid Email or Password"

});

}



const match =
await bcrypt.compare(
password,
user.password
);



if(!match){

return res.status(400).json({

message:"Invalid Email or Password"

});

}





const token =
jwt.sign(

{
id:user._id
},

process.env.JWT_SECRET,

{
expiresIn:"7d"
}

);





res.json({

message:"Login Successful",

token,

user:{

id:user._id,

name:user.name,

email:user.email

}


});



}

catch(error){

console.log(error);


res.status(500).json({

message:"Server Error"

});


}


});









// UPDATE PROFILE


router.put(
"/update-profile",
async(req,res)=>{


try{


const {
id,
name
}=req.body;



const user =
await User.findByIdAndUpdate(

id,

{
name
},

{
new:true
}

);



res.json({

message:"Profile Updated",

user

});



}

catch(error){

console.log(error);


res.status(500).json({

message:"Server Error"

});

}


});









// CHANGE PASSWORD


router.put(
"/change-password",
async(req,res)=>{


try{


const {
id,
oldPassword,
newPassword
}=req.body;



const user =
await User.findById(id);



const match =
await bcrypt.compare(

oldPassword,

user.password

);



if(!match){

return res.status(400).json({

message:"Old password incorrect"

});

}




const newHash =
await bcrypt.hash(
newPassword,
10
);



user.password=newHash;


await user.save();



res.json({

message:"Password Updated Successfully"

});



}



catch(error){

console.log(error);


res.status(500).json({

message:"Server Error"

});

}


});









// UPDATE NOTIFICATION


router.put(
"/notification",
async(req,res)=>{


try{


const {
id,
notifications
}=req.body;



const user =
await User.findByIdAndUpdate(

id,

{
notifications
},

{
new:true
}

);



res.json(user);


}


catch(error){

console.log(error);


res.status(500).json({

message:"Server Error"

});


}



});






module.exports = router;