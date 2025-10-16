const productController=require('../Controller/productController.js');
const express=require('express');

const productRoute=express.Router()

productRoute.get('/',productController.getAllProduct)
.get('/:id',productController.getOneProduct)
.post('/',productController.addProduct)
.put('/:id',productController.replaceProduct)
.patch('/:id',productController.updateProduct)
.delete('/:id',productController.deletProduct);

exports.productRoute=productRoute;