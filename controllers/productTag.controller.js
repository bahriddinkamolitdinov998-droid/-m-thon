const { ProductTag } = require('../model/productTagSchema');

const createProductTag = async (req, res) => {
  try {
    const { product_id, tag_id } = req.body;
    const newProductTag = new ProductTag({ product_id, tag_id });
    await newProductTag.save();
    return res.status(201).json({
      success: true,
      message: "ProductTag muvaffaqiyatli yaratildi.",
      innerData: newProductTag,
    });
  } catch (error) {
    console.error('Xato:', error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: ProductTag yaratishda xato yuz berdi.",
      error: error.message,
    });
  }
};

const getProductTags = async (req, res) => {
  try {
    const items = await ProductTag.find({});
    res.json({
      success: true,
      message: "Barcha ProductTag ro'yxati olingan",
      innerData: items,
    });
  } catch (error) {
    console.error('Error fetching productTag:', error);
    res.status(500).json({
      success: false,
      message: "Server xatosi: ProductTag olishda xato yuz berdi.",
    });
  }
};

const getProductTagById = async (req, res) => {
  try {
    const item = await ProductTag.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "ProductTag topilmadi" });
    }
    res.json({
      success: true,
      message: "ProductTag topildi",
      innerData: item,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

const updateProductTag = async (req, res) => {
  try {
    const { product_id, tag_id } = req.body;
    const updatedItem = await ProductTag.findByIdAndUpdate(
      req.params.id,
      { product_id, tag_id },
      { new: true }
    );
    if (!updatedItem) {
      return res.status(404).json({
        success: false,
        message: "ProductTag topilmadi",
      });
    }
    res.json({
      success: true,
      message: "ProductTag muvaffaqiyatli yangilandi!",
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

const deleteProductTag = async (req, res) => {
  try {
    const item = await ProductTag.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "ProductTag topilmadi" });
    }
    res.json({
      success: true,
      message: "ProductTag o'chirildi",
      innerData: item,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

module.exports = {
  createProductTag,
  getProductTags,
  getProductTagById,
  updateProductTag,
  deleteProductTag,
};
