const { Address } = require('../model/addressSchema');

const createAddress = async (req, res) => {
  try {
    const item = new Address(req.body);
    await item.save();
    return res.status(201).json({
      success: true,
      message: 'Address muvaffaqiyatli yaratildi',
      innerData: item,
    });
  } catch (error) {
    console.error('Error in createAddress:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Address yaratishda xatolik',
      error: error.message,
    });
  }
};

const getAddresss = async (req, res) => {
  try {
    const items = await Address.find().populate('user_id');
    return res.status(200).json({
      success: true,
      message: "Barcha Address ro'yxati olindi",
      innerData: items,
    });
  } catch (error) {
    console.error('Error in getAddresss:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Address larni olishda xatolik',
      error: error.message,
    });
  }
};

const getAddressById = async (req, res) => {
  try {
    const item = await Address.findById(req.params.id).populate('user_id');
    if (!item) {
      return res.status(404).json({ success: false, message: 'Address topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: 'Address topildi',
      innerData: item,
    });
  } catch (error) {
    console.error('Error in getAddressById:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Address ni olishda xatolik',
      error: error.message,
    });
  }
};

const updateAddress = async (req, res) => {
  try {
    const updatedItem = await Address.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedItem) {
      return res.status(404).json({ success: false, message: 'Address topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: 'Address muvaffaqiyatli yangilandi',
      innerData: updatedItem,
    });
  } catch (error) {
    console.error('Error in updateAddress:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Address ni yangilashda xatolik',
      error: error.message,
    });
  }
};

const deleteAddress = async (req, res) => {
  try {
    const deletedItem = await Address.findByIdAndDelete(req.params.id);
    if (!deletedItem) {
      return res.status(404).json({ success: false, message: 'Address topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: "Address muvaffaqiyatli o'chirildi",
      innerData: deletedItem,
    });
  } catch (error) {
    console.error('Error in deleteAddress:', error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: Address ni o'chirishda xatolik",
      error: error.message,
    });
  }
};

// -------------------------------search Address------------------------------

const searchAddress = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || typeof query != 'string') {
      return res.status(400).json({ message: 'Invalid search query' });
    }

    const result = await Address.find({
      $or: [
        { city: { $regex: query, $options: 'i' } },
        { district: { $regex: query, $options: 'i' } },
        { street: { $regex: query, $options: 'i' } },
        { postal_code: { $regex: query, $options: 'i' } },
      ],
    }).populate('user_id');

    if (result.length === 0) {
      return res.json({ message: 'Bunday address topilmadi' });
    }
    res.json(result);
  } catch (err) {
    console.error('Error fetching address:', err);
    res.status(500).json({ message: 'Server error: Failed to fetch address' });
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
