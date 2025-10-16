const fs = require("fs");
const data = JSON.parse(fs.readFileSync("./data.json", "utf-8"));
const usr = data.users;
const model = require("../Models/userModel.js");
const Users = model.Users;

exports.getAllUsers = async (req, res) => {
  try {
    const users = await Users.find();
    res.json(users);
  } catch (error) {
    console.log(error);
  }
};

exports.getOneUser = async (req, res) => {
  try {
    const id = req.params.id;
    const finalUsr = await Users.findById({ _id: id });
    res.json(finalUsr);
  } catch (error) {
    console.log(error);
  }
};

exports.addUser = async (req, res) => {
  const newUsers = new Users(req.body);
  await newUsers.save();
  res.status(200).json(newUsers);
};

exports.replaceUser = async (req, res) => {
  try {
    const id = req.params.id;
    const finalUsr = await Users.findOneAndReplace({ _id: id }, req.body, {
      new: true,
    });
    res.status(200).json(finalUsr);
  } catch (error) {
    console.log(error);
  }
};

exports.updateUser = async (req, res) => {
  try {
    const id = req.params.id;
    const finalUsr = await Users.findOneAndUpdate({ _id: id }, req.body, {
      new: true,
    });
    res.json(200).json(finalUsr);
  } catch (error) {
    console.log(error);
  }
};

exports.deletUser = async (req, res) => {
  try {
    const id = req.params.id;
    const finalUsr = await Users.findByIdAndDelete({ _id: id });
    res.status(200).json(finalUsr);
  } catch (error) {
    console.log(error);
  }
};
