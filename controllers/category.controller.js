const { Category } = require('../model/categorySchema');

const createCategory = async (req, res) => {
  try {
    const item = new Category(req.body);
    await item.save();
    return res.status(201).json({
      success: true,
      message: 'Category muvaffaqiyatli yaratildi',
      innerData: item,
    });
  } catch (error) {
    console.error('Error in createCategory:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Category yaratishda xatolik',
      error: error.message,
    });
  }
};

const getCategorys = async (req, res) => {
  try {
    const items = await Category.find().populate('parent_id');
    return res.status(200).json({
      success: true,
      message: "Barcha Category ro'yxati olindi",
      innerData: items,
    });
  } catch (error) {
    console.error('Error in getCategorys:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Category larni olishda xatolik',
      error: error.message,
    });
  }
};

const getCategoryById = async (req, res) => {
  try {
    const item = await Category.findById(req.params.id).populate('parent_id');
    if (!item) {
      return res.status(404).json({ success: false, message: 'Category topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: 'Category topildi',
      innerData: item,
    });
  } catch (error) {
    console.error('Error in getCategoryById:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Category ni olishda xatolik',
      error: error.message,
    });
  }
};

const updateCategory = async (req, res) => {
  try {
    const updatedItem = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedItem) {
      return res.status(404).json({ success: false, message: 'Category topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: 'Category muvaffaqiyatli yangilandi',
      innerData: updatedItem,
    });
  } catch (error) {
    console.error('Error in updateCategory:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Category ni yangilashda xatolik',
      error: error.message,
    });
  }
};

const deleteCategory = async (req, res) => {
  try {
    const deletedItem = await Category.findByIdAndDelete(req.params.id);
    if (!deletedItem) {
      return res.status(404).json({ success: false, message: 'Category topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: "Category muvaffaqiyatli o'chirildi",
      innerData: deletedItem,
    });
  } catch (error) {
    console.error('Error in deleteCategory:', error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: Category ni o'chirishda xatolik",
      error: error.message,
    });
  }
};

// -------------------------------search Category------------------------------

const searchCategory = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || typeof query != 'string') {
      return res.status(400).json({ message: 'Invalid search query' });
    }

    const result = await Category.find({
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { slug: { $regex: query, $options: 'i' } },
      ],
    }).populate('parent_id');

    if (result.length === 0) {
      return res.json({ message: 'Bunday category topilmadi' });
    }
    res.json(result);
  } catch (err) {
    console.error('Error fetching category:', err);
    res.status(500).json({ message: 'Server error: Failed to fetch category' });
  }
};

module.exports = {
  createCategory,
  getCategorys,
  getCategoryById,
  updateCategory,
  deleteCategory,
  searchCategory,
};
