import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import validator from 'validator';

const userSchema = mongoose.Schema({
    name: { type: String, required: [true, 'name is required'], trim: true },
    email: { 
        type: String, 
        required: [true, 'email is required'], 
        unique: true, 
        lowercase: true,
        validate: [validator.isEmail, 'please provide a valid email address']
    },
    password: { 
        type: String, 
        required: [true, 'password is required'], 
        minlength: [8, 'password must be at least 8 characters long'], 
    },
    phone: { 
        type: String, 
        required: [true, 'phone number is required'],
        validate: {
            validator: function(v) { return /^01[0125][0-9]{8}$/.test(v); },
            message: 'invalid phone number'
        }
    },
    address: { type: String, required: [true, 'address is required'] }, 
    isAdmin: { type: Boolean, required: true, default: false },
}, { timestamps: true });
userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
}
userSchema.pre("save", async function(){
    if(!this.isModified('password')){
return ;
    }   
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});
const User = mongoose.model("User", userSchema);
export default User;