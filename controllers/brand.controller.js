const { Brand } = require('../model/brandSchema');

const createBrand = async (req, res) => {
  try {
    const { name, country, website } = req.body;
    const existingBrand = await Brand.findOne({ name });
    if (existingBrand) {
      return res.status(400).json({
        success: false,
        message: "Bu Brand allaqachon mavjud.",
      });
    }
    const newBrand = new Brand({ name, country, website });
    await newBrand.save();
    return res.status(201).json({
      success: true,
      message: "Brand muvaffaqiyatli yaratildi.",
      innerData: newBrand,
    });
  } catch (error) {
    console.error('Xato:', error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: Brand yaratishda xato yuz berdi.",
      error: error.message,
    });
  }
};

const getBrands = async (req, res) => {
  try {
    const items = await Brand.find({});
    res.json({
      success: true,
      message: "Barcha Brand ro'yxati olingan",
      innerData: items,
    });
  } catch (error) {
    console.error('Error fetching brand:', error);
    res.status(500).json({
      success: false,
      message: "Server xatosi: Brand olishda xato yuz berdi.",
    });
  }
};

const getBrandById = async (req, res) => {
  try {
    const item = await Brand.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Brand topilmadi" });
    }
    res.json({
      success: true,
      message: "Brand topildi",
      innerData: item,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

const updateBrand = async (req, res) => {
  try {
    const { name, country, website } = req.body;
    const updatedItem = await Brand.findByIdAndUpdate(
      req.params.id,
      { name, country, website },
      { new: true }
    );
    if (!updatedItem) {
      return res.status(404).json({
        success: false,
        message: "Brand topilmadi",
      });
    }
    res.json({
      success: true,
      message: "Brand muvaffaqiyatli yangilandi!",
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

const deleteBrand = async (req, res) => {
  try {
    const item = await Brand.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Brand topilmadi" });
    }
    res.json({
      success: true,
      message: "Brand o'chirildi",
      innerData: item,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

const searchBrand = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || typeof query !== 'string') {
      return res.status(400).json({ success: false, message: 'Invalid search query' });
    }

    const result = await Brand.find({
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { country: { $regex: query, $options: 'i' } },
        { website: { $regex: query, $options: 'i' } },
      ],
    });

    if (result.length === 0) {
      return res.json({
        success: true,
        message: "Bunday Brand topilmadi",
        innerData: [],
      });
    }

    res.json({ success: true, innerData: result });
  } catch (err) {
    console.error('Error searching brand:', err);
    res.status(500).json({ success: false, message: 'Server error: Failed to search brand' });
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
