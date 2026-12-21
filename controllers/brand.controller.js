const { Brand } = require('../model/brandSchema');

const createBrand = async (req, res) => {
  try {
    const item = new Brand(req.body);
    await item.save();
    return res.status(201).json({
      success: true,
      message: 'Brand muvaffaqiyatli yaratildi',
      innerData: item,
    });
  } catch (error) {
    console.error('Error in createBrand:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Brand yaratishda xatolik',
      error: error.message,
    });
  }
};

const getBrands = async (req, res) => {
  try {
    const items = await Brand.find();
    return res.status(200).json({
      success: true,
      message: "Barcha Brand ro'yxati olindi",
      innerData: items,
    });
  } catch (error) {
    console.error('Error in getBrands:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Brand larni olishda xatolik',
      error: error.message,
    });
  }
};

const getBrandById = async (req, res) => {
  try {
    const item = await Brand.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Brand topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: 'Brand topildi',
      innerData: item,
    });
  } catch (error) {
    console.error('Error in getBrandById:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Brand ni olishda xatolik',
      error: error.message,
    });
  }
};

const updateBrand = async (req, res) => {
  try {
    const updatedItem = await Brand.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedItem) {
      return res.status(404).json({ success: false, message: 'Brand topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: 'Brand muvaffaqiyatli yangilandi',
      innerData: updatedItem,
    });
  } catch (error) {
    console.error('Error in updateBrand:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Brand ni yangilashda xatolik',
      error: error.message,
    });
  }
};

const deleteBrand = async (req, res) => {
  try {
    const deletedItem = await Brand.findByIdAndDelete(req.params.id);
    if (!deletedItem) {
      return res.status(404).json({ success: false, message: 'Brand topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: "Brand muvaffaqiyatli o'chirildi",
      innerData: deletedItem,
    });
  } catch (error) {
    console.error('Error in deleteBrand:', error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: Brand ni o'chirishda xatolik",
      error: error.message,
    });
  }
};

// -------------------------------search Brand------------------------------

const searchBrand = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || typeof query != 'string') {
      return res.status(400).json({ message: 'Invalid search query' });
    }

    const result = await Brand.find({
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { country: { $regex: query, $options: 'i' } },
        { website: { $regex: query, $options: 'i' } },
      ],
    });

    if (result.length === 0) {
      return res.json({ message: 'Bunday brand topilmadi' });
    }
    res.json(result);
  } catch (err) {
    console.error('Error fetching brand:', err);
    res.status(500).json({ message: 'Server error: Failed to fetch brand' });
  }
};

module.exports = {
  createBrand,
  getBrands,
  getBrandById,
  updateBrand,
  deleteBrand,
  searchBrand,
};
