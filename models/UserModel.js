const { default: mongoose } = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    require: true,
    trim: true,
  },
  email: {
    type: String,
    require: true,
    trim: true,
    unique:true
  },
  password: {
    type: String,
    require: true,
    trim: true
  },
  age: {
    type: Number,
    min: 18,
    require: true
  },
});

const userModel = mongoose.model("user", userSchema);

module.exports=userModel;