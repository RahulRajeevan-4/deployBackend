const userModel = require("../models/UserModel");

async function getUsers(req, res, next) {
  try {
    const users = await userModel.find({});
    res.render("users",{
        users
    });
    // res.send(users);
  } catch (err) {
    next(err);
  }
}

async function showUserForm(req, res, next) {
  try {
    res.render("userForm");
  } catch (err) {
    next(err);
  }
}


async function deleteAllUsers() {
  try {
    const result = await userModel.deleteMany({});
    console.log(`Deleted ${result.deletedCount} users.`);
  } catch (error) {
    console.error("Error deleting users:", error);
  }
}

async function postUser(req,res,next){
  try{
    let user=await userModel.insertOne({
      name:req.body.name,
      email:req.body.email,
      password:req.body.password,
      age:req.body.age
    })
    return res.redirect("/users");
  }catch(err){
    next(err)
  }
}



module.exports={getUsers,deleteAllUsers,showUserForm, postUser};