const fs = require("fs");
const data = JSON.parse(fs.readFileSync("./data.json", "utf-8"));
const prd = data.products;
const model = require("../Models/productModel.js");
const Product = model.Product;

exports.getAllProduct = async (req, res) => {
  try {
    const prd = await Product.find();
    res.json(prd);
  } catch (error) {
    console.log(error);
  }
};

exports.getOneProduct = async (req, res) => {
  try {
    const id = req.params.id;
    const finalPrd = await Product.findById({ _id: id });
    res.status(200).json(finalPrd);
  } catch (error) {
    console.log(error);
  }
};

exports.addProduct = async (req, res) => {
  const product = new Product(req.body);
  await product.save()
    .then((saveProduct) => {
      if (saveProduct) {
        res.status(202).json(saveProduct);
      }
    })
    .catch((err) => {
      console.log(err);
    });
  res.json(req.body);
};

exports.replaceProduct = async (req, res) => {
  try {
    const id = req.params.id;
    const finalPrd = await Product.findOneAndReplace({ _id: id }, req.body, {
      new: true,
    });
    res.status(200).json(finalPrd);
  } catch (error) {
    console.log(error);
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const id = req.params.id;
    const finalPrd = await Product.findOneAndUpdate({ _id: id }, req.body, {
      new: true,
    });
    res.json(finalPrd);
  } catch (error) {
    console.log(error);
  }
};

exports.deletProduct = async (req, res) => {
  try {
    const id = req.params.id;
    const finalPrd = await Product.findOneAndDelete({ _id: id });
    res.json(finalPrd);
  } catch (error) {
    console.log(error);
  }
};