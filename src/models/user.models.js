import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true,"Username is required"],
            unique: [true,"Username must be unique"]
        },

        email: {
            type: String,
            required: [true,"email is required"],
            trim: true,
            lowercase: true,
            match:[/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,"Invalid email adress"],
            unique: [true,"Username must be unique"],
        },

        password: {
            type: String,
            required: [true,"Password is required"],
            minlength: [6,"pssword should contain more than 6 characters"],
            select: false,
        },
    }, 

    {
        timestamps: true
    }
);

userSchema.pre('save', async function () {
  if (!this.isModified('password')) {
    return
  }

  try {
    this.password = await bcrypt.hash(this.password, 10);
    
  } 
  
  catch (err) {
    console.log(err);
  }
});

userSchema.methods.comparePassword = async (password) => {
    return await bcrypt.compare(password, this.password)
}

const userModel = mongoose.model("userData", userSchema);

export default userModel;