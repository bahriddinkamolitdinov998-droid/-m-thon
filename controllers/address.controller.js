const { Address } = require('../model/addressSchema');

const createAddress = async (req, res) => {
  try {
    const { user_id, city, district, street, house_number, postal_code, is_default } = req.body;
    const newAddress = new Address({ user_id, city, district, street, house_number, postal_code, is_default });
    await newAddress.save();
    return res.status(201).json({
      success: true,
      message: "Address muvaffaqiyatli yaratildi.",
      innerData: newAddress,
    });
  } catch (error) {
    console.error('Xato:', error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: Address yaratishda xato yuz berdi.",
      error: error.message,
    });
  }
};

const getAddresss = async (req, res) => {
  try {
    const items = await Address.find({});
    res.json({
      success: true,
      message: "Barcha Address ro'yxati olingan",
      innerData: items,
    });
  } catch (error) {
    console.error('Error fetching address:', error);
    res.status(500).json({
      success: false,
      message: "Server xatosi: Address olishda xato yuz berdi.",
    });
  }
};

const getAddressById = async (req, res) => {
  try {
    const item = await Address.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Address topilmadi" });
    }
    res.json({
      success: true,
      message: "Address topildi",
      innerData: item,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

const updateAddress = async (req, res) => {
  try {
    const { user_id, city, district, street, house_number, postal_code, is_default } = req.body;
    const updatedItem = await Address.findByIdAndUpdate(
      req.params.id,
      { user_id, city, district, street, house_number, postal_code, is_default },
      { new: true }
    );
    if (!updatedItem) {
      return res.status(404).json({
        success: false,
        message: "Address topilmadi",
      });
    }
    res.json({
      success: true,
      message: "Address muvaffaqiyatli yangilandi!",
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

const deleteAddress = async (req, res) => {
  try {
    const item = await Address.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Address topilmadi" });
    }
    res.json({
      success: true,
      message: "Address o'chirildi",
      innerData: item,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

const searchAddress = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || typeof query !== 'string') {
      return res.status(400).json({ success: false, message: 'Invalid search query' });
    }

    const result = await Address.find({
      $or: [
        { city: { $regex: query, $options: 'i' } },
        { district: { $regex: query, $options: 'i' } },
        { street: { $regex: query, $options: 'i' } },
        { postal_code: { $regex: query, $options: 'i' } },
      ],
    });

    if (result.length === 0) {
      return res.json({
        success: true,
        message: "Bunday Address topilmadi",
        innerData: [],
      });
    }

    res.json({ success: true, innerData: result });
  } catch (err) {
    console.error('Error searching address:', err);
    res.status(500).json({ success: false, message: 'Server error: Failed to search address' });
  }
};

module.exports = {
  createAddress,
  getAddresss,
  getAddressById,
  updateAddress,
  deleteAddress,
  searchAddress,
};
