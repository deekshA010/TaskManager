const mongoose = require("mongoose");


const taskSchema = new mongoose.Schema(

{

title:{

type:String,

required:true

},


completed:{

type:Boolean,

default:false

},


priority:{

type:String,

enum:[
"Low",
"Medium",
"High"
],

default:"Medium"

},


category:{

type:String,

enum:[

"Coding",
"Study",
"Work",
"Personal",
"Health",
"Other"

],

default:"Other"

},


dueDate:{

type:Date,

default:null

},


user:{

type:mongoose.Schema.Types.ObjectId,

ref:"User",

required:true

}


},

{

timestamps:true

}

);



module.exports = mongoose.model(
"Task",
taskSchema
);