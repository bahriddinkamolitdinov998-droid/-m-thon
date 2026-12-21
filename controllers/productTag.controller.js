const { ProductTag } = require('../model/productTagSchema');

const createProductTag = async (req, res) => {
  try {
    const item = new ProductTag(req.body);
    await item.save();
    return res.status(201).json({
      success: true,
      message: 'ProductTag muvaffaqiyatli yaratildi',
      innerData: item,
    });
  } catch (error) {
    console.error('Error in createProductTag:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: ProductTag yaratishda xatolik',
      error: error.message,
    });
  }
};

const getProductTags = async (req, res) => {
  try {
    const items = await ProductTag.find().populate('product_id tag_id');
    return res.status(200).json({
      success: true,
      message: "Barcha ProductTag ro'yxati olindi",
      innerData: items,
    });
  } catch (error) {
    console.error('Error in getProductTags:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: ProductTag larni olishda xatolik',
      error: error.message,
    });
  }
};

const getProductTagById = async (req, res) => {
  try {
    const item = await ProductTag.findById(req.params.id).populate('product_id tag_id');
    if (!item) {
      return res.status(404).json({ success: false, message: 'ProductTag topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: 'ProductTag topildi',
      innerData: item,
    });
  } catch (error) {
    console.error('Error in getProductTagById:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: ProductTag ni olishda xatolik',
      error: error.message,
    });
  }
};

const updateProductTag = async (req, res) => {
  try {
    const updatedItem = await ProductTag.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedItem) {
      return res.status(404).json({ success: false, message: 'ProductTag topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: 'ProductTag muvaffaqiyatli yangilandi',
      innerData: updatedItem,
    });
  } catch (error) {
    console.error('Error in updateProductTag:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: ProductTag ni yangilashda xatolik',
      error: error.message,
    });
  }
};

const deleteProductTag = async (req, res) => {
  try {
    const deletedItem = await ProductTag.findByIdAndDelete(req.params.id);
    if (!deletedItem) {
      return res.status(404).json({ success: false, message: 'ProductTag topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: "ProductTag muvaffaqiyatli o'chirildi",
      innerData: deletedItem,
    });
  } catch (error) {
    console.error('Error in deleteProductTag:', error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: ProductTag ni o'chirishda xatolik",
      error: error.message,
    });
  }
};

module.exports = {
  createProductTag,
  getProductTags,
  getProductTagById,
  updateProductTag,
  deleteProductTag,
};
