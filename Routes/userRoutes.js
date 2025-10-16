const userController=require('../Controller/userControlle.js');
const express=require('express');

const userRoute=express.Router()

userRoute.get('/',userController.getAllUsers)
.get('/:id',userController.getOneUser)
.post('/',userController.addUser)
.put('/:id',userController.replaceUser)
.patch('/:id',userController.updateUser)
.delete('/:id',userController.deletUser);

exports.userRoute=userRoute;