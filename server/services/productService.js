const Product = require("../models/Product");

exports.getAllProducts = async (page = 1, limit = 10, search = "") => {
  // Regex Search
  const query = search ? { name: { $regex: search, $options: "i" } } : {};

  const products = await Product.find(query)
    .populate("categoryId") // Join กับ Category เพื่อเอาชื่อมาแสดง
    .limit(limit * 1)
    .skip((page - 1) * limit)
    .exec();

  const count = await Product.countDocuments(query);

  return {
    products,
    totalPages: Math.ceil(count / limit),
    currentPage: page,
  };
};

exports.getProductById = async (id) => {
  return await Product.findById(id);
};

exports.createProduct = async (data) => {
  return await Product.create(data);
};

exports.updateProduct = async (id, data) => {
  return await Product.findByIdAndUpdate(id, data, { new: true });
};

exports.deleteProduct = async (id) => {
  return await Product.findByIdAndDelete(id);
};
