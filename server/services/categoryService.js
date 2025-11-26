const Category = require("../models/Category");

exports.getAllCategories = async (page = 1, limit = 10, search = "") => {
  // Regex Search
  const query = search ? { name: { $regex: search, $options: "i" } } : {};

  const categories = await Category.find(query)
    // .populate("categoryId") // Join กับ Category เพื่อเอาชื่อมาแสดง
    .limit(limit * 1)
    .skip((page - 1) * limit)
    .exec();

  const count = await Category.countDocuments(query);

  return {
    categories,
    totalPages: Math.ceil(count / limit),
    currentPage: page,
  };
};

exports.getCategoryById = async (id) => {
  return await Category.findById(id);
};

exports.createCategory = async (data) => {
  return await Category.create(data);
};

exports.updateCategory = async (id, data) => {
  return await Category.findByIdAndUpdate(id, data, { new: true });
};

exports.deleteCategory = async (id) => {
  return await Category.findByIdAndDelete(id);
};
