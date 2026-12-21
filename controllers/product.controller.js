const { Product } = require('../model/productSchema');

const createProduct = async (req, res) => {
  try {
    const item = new Product(req.body);
    await item.save();
    return res.status(201).json({
      success: true,
      message: 'Product muvaffaqiyatli yaratildi',
      innerData: item,
    });
  } catch (error) {
    console.error('Error in createProduct:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Product yaratishda xatolik',
      error: error.message,
    });
  }
};

const getProducts = async (req, res) => {
  try {
    const items = await Product.find().populate('category_id brand_id');
    return res.status(200).json({
      success: true,
      message: "Barcha Product ro'yxati olindi",
      innerData: items,
    });
  } catch (error) {
    console.error('Error in getProducts:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Product larni olishda xatolik',
      error: error.message,
    });
  }
};

const getProductById = async (req, res) => {
  try {
    const item = await Product.findById(req.params.id).populate('category_id brand_id');
    if (!item) {
      return res.status(404).json({ success: false, message: 'Product topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: 'Product topildi',
      innerData: item,
    });
  } catch (error) {
    console.error('Error in getProductById:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Product ni olishda xatolik',
      error: error.message,
    });
  }
};

const updateProduct = async (req, res) => {
  try {
    const updatedItem = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedItem) {
      return res.status(404).json({ success: false, message: 'Product topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: 'Product muvaffaqiyatli yangilandi',
      innerData: updatedItem,
    });
  } catch (error) {
    console.error('Error in updateProduct:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Product ni yangilashda xatolik',
      error: error.message,
    });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const deletedItem = await Product.findByIdAndDelete(req.params.id);
    if (!deletedItem) {
      return res.status(404).json({ success: false, message: 'Product topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: "Product muvaffaqiyatli o'chirildi",
      innerData: deletedItem,
    });
  } catch (error) {
    console.error('Error in deleteProduct:', error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: Product ni o'chirishda xatolik",
      error: error.message,
    });
  }
};

// -------------------------------search Product------------------------------

const searchProduct = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || typeof query != 'string') {
      return res.status(400).json({ message: 'Invalid search query' });
    }

    const result = await Product.find({
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } },
      ],
    }).populate('category_id brand_id');

    if (result.length === 0) {
      return res.json({ message: 'Bunday product topilmadi' });
    }
    res.json(result);
  } catch (err) {
    console.error('Error fetching product:', err);
    res.status(500).json({ message: 'Server error: Failed to fetch product' });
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
