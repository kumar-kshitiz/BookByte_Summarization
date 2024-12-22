import  mongoose from 'mongoose';
const Schema = mongoose.Schema;
import passportLocalMongoose from 'passport-local-mongoose';
// const passportLocalMongoose = require("passport-local-mongoose");

const userSchema = new Schema({

    email: {
        type: String,
        required: true,
    },
   
});

// username, hashing, salting created by User.plugin
userSchema.plugin(passportLocalMongoose);        

const User = mongoose.model('User', userSchema);
export default User;