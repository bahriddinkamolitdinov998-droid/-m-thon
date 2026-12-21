const { Product } = require('../model/productSchema');

const createProduct = async (req, res) => {
  try {
    const { category_id, brand_id, name, description, price, discount_percent, is_active } = req.body;
    const newProduct = new Product({ category_id, brand_id, name, description, price, discount_percent, is_active });
    await newProduct.save();
    return res.status(201).json({
      success: true,
      message: "Product muvaffaqiyatli yaratildi.",
      innerData: newProduct,
    });
  } catch (error) {
    console.error('Xato:', error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: Product yaratishda xato yuz berdi.",
      error: error.message,
    });
  }
};

const getProducts = async (req, res) => {
  try {
    const items = await Product.find({});
    res.json({
      success: true,
      message: "Barcha Product ro'yxati olingan",
      innerData: items,
    });
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({
      success: false,
      message: "Server xatosi: Product olishda xato yuz berdi.",
    });
  }
};

const getProductById = async (req, res) => {
  try {
    const item = await Product.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Product topilmadi" });
    }
    res.json({
      success: true,
      message: "Product topildi",
      innerData: item,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { category_id, brand_id, name, description, price, discount_percent, is_active } = req.body;
    const updatedItem = await Product.findByIdAndUpdate(
      req.params.id,
      { category_id, brand_id, name, description, price, discount_percent, is_active },
      { new: true }
    );
    if (!updatedItem) {
      return res.status(404).json({
        success: false,
        message: "Product topilmadi",
      });
    }
    res.json({
      success: true,
      message: "Product muvaffaqiyatli yangilandi!",
      innerData: updatedItem,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({
      success: false,
      message: 'Internal Server Error',
      error: err.message,
    });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const item = await Product.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Product topilmadi" });
    }
    res.json({
      success: true,
      message: "Product o'chirildi",
      innerData: item,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

const searchProduct = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || typeof query !== 'string') {
      return res.status(400).json({ success: false, message: 'Invalid search query' });
    }

    const result = await Product.find({
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } },
      ],
    });

    if (result.length === 0) {
      return res.json({
        success: true,
        message: "Bunday Product topilmadi",
        innerData: [],
      });
    }

    res.json({ success: true, innerData: result });
  } catch (err) {
    console.error('Error searching product:', err);
    res.status(500).json({ success: false, message: 'Server error: Failed to search product' });
  }
};

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  searchProduct,
};
