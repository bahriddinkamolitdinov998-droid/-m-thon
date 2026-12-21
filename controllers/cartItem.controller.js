const { CartItem } = require('../model/cartItemSchema');

const createCartItem = async (req, res) => {
  try {
    const item = new CartItem(req.body);
    await item.save();
    return res.status(201).json({
      success: true,
      message: 'CartItem muvaffaqiyatli yaratildi',
      innerData: item,
    });
  } catch (error) {
    console.error('Error in createCartItem:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: CartItem yaratishda xatolik',
      error: error.message,
    });
  }
};

const getCartItems = async (req, res) => {
  try {
    const items = await CartItem.find().populate('user_id product_id');
    return res.status(200).json({
      success: true,
      message: "Barcha CartItem ro'yxati olindi",
      innerData: items,
    });
  } catch (error) {
    console.error('Error in getCartItems:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: CartItem larni olishda xatolik',
      error: error.message,
    });
  }
};

const getCartItemById = async (req, res) => {
  try {
    const item = await CartItem.findById(req.params.id).populate('user_id product_id');
    if (!item) {
      return res.status(404).json({ success: false, message: 'CartItem topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: 'CartItem topildi',
      innerData: item,
    });
  } catch (error) {
    console.error('Error in getCartItemById:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: CartItem ni olishda xatolik',
      error: error.message,
    });
  }
};

const updateCartItem = async (req, res) => {
  try {
    const updatedItem = await CartItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedItem) {
      return res.status(404).json({ success: false, message: 'CartItem topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: 'CartItem muvaffaqiyatli yangilandi',
      innerData: updatedItem,
    });
  } catch (error) {
    console.error('Error in updateCartItem:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: CartItem ni yangilashda xatolik',
      error: error.message,
    });
  }
};

const deleteCartItem = async (req, res) => {
  try {
    const deletedItem = await CartItem.findByIdAndDelete(req.params.id);
    if (!deletedItem) {
      return res.status(404).json({ success: false, message: 'CartItem topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: "CartItem muvaffaqiyatli o'chirildi",
      innerData: deletedItem,
    });
  } catch (error) {
    console.error('Error in deleteCartItem:', error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: CartItem ni o'chirishda xatolik",
      error: error.message,
    });
  }
};

module.exports = {
  createCartItem,
  getCartItems,
  getCartItemById,
  updateCartItem,
  deleteCartItem,
};
