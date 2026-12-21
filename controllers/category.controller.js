const { Category } = require('../model/categorySchema');

const createCategory = async (req, res) => {
  try {
    const { parent_id, name, slug } = req.body;
    const existingCategory = await Category.findOne({ slug });
    if (existingCategory) {
      return res.status(400).json({
        success: false,
        message: "Bu Category allaqachon mavjud.",
      });
    }
    const newCategory = new Category({ parent_id, name, slug });
    await newCategory.save();
    return res.status(201).json({
      success: true,
      message: "Category muvaffaqiyatli yaratildi.",
      innerData: newCategory,
    });
  } catch (error) {
    console.error('Xato:', error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: Category yaratishda xato yuz berdi.",
      error: error.message,
    });
  }
};

const getCategorys = async (req, res) => {
  try {
    const items = await Category.find({});
    res.json({
      success: true,
      message: "Barcha Category ro'yxati olingan",
      innerData: items,
    });
  } catch (error) {
    console.error('Error fetching category:', error);
    res.status(500).json({
      success: false,
      message: "Server xatosi: Category olishda xato yuz berdi.",
    });
  }
};

const getCategoryById = async (req, res) => {
  try {
    const item = await Category.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Category topilmadi" });
    }
    res.json({
      success: true,
      message: "Category topildi",
      innerData: item,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

const updateCategory = async (req, res) => {
  try {
    const { parent_id, name, slug } = req.body;
    const updatedItem = await Category.findByIdAndUpdate(
      req.params.id,
      { parent_id, name, slug },
      { new: true }
    );
    if (!updatedItem) {
      return res.status(404).json({
        success: false,
        message: "Category topilmadi",
      });
    }
    res.json({
      success: true,
      message: "Category muvaffaqiyatli yangilandi!",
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

const deleteCategory = async (req, res) => {
  try {
    const item = await Category.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Category topilmadi" });
    }
    res.json({
      success: true,
      message: "Category o'chirildi",
      innerData: item,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

const searchCategory = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || typeof query !== 'string') {
      return res.status(400).json({ success: false, message: 'Invalid search query' });
    }

    const result = await Category.find({
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { slug: { $regex: query, $options: 'i' } },
      ],
    });

    if (result.length === 0) {
      return res.json({
        success: true,
        message: "Bunday Category topilmadi",
        innerData: [],
      });
    }

    res.json({ success: true, innerData: result });
  } catch (err) {
    console.error('Error searching category:', err);
    res.status(500).json({ success: false, message: 'Server error: Failed to search category' });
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
