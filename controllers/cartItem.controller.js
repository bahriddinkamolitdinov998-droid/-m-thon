const { CartItem } = require('../model/cartItemSchema');

const createCartItem = async (req, res) => {
  try {
    const { user_id, product_id, quantity } = req.body;
    const newCartItem = new CartItem({ user_id, product_id, quantity });
    await newCartItem.save();
    return res.status(201).json({
      success: true,
      message: "CartItem muvaffaqiyatli yaratildi.",
      innerData: newCartItem,
    });
  } catch (error) {
    console.error('Xato:', error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: CartItem yaratishda xato yuz berdi.",
      error: error.message,
    });
  }
};

const getCartItems = async (req, res) => {
  try {
    const items = await CartItem.find({});
    res.json({
      success: true,
      message: "Barcha CartItem ro'yxati olingan",
      innerData: items,
    });
  } catch (error) {
    console.error('Error fetching cartItem:', error);
    res.status(500).json({
      success: false,
      message: "Server xatosi: CartItem olishda xato yuz berdi.",
    });
  }
};

const getCartItemById = async (req, res) => {
  try {
    const item = await CartItem.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "CartItem topilmadi" });
    }
    res.json({
      success: true,
      message: "CartItem topildi",
      innerData: item,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

const updateCartItem = async (req, res) => {
  try {
    const { user_id, product_id, quantity } = req.body;
    const updatedItem = await CartItem.findByIdAndUpdate(
      req.params.id,
      { user_id, product_id, quantity },
      { new: true }
    );
    if (!updatedItem) {
      return res.status(404).json({
        success: false,
        message: "CartItem topilmadi",
      });
    }
    res.json({
      success: true,
      message: "CartItem muvaffaqiyatli yangilandi!",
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

const deleteCartItem = async (req, res) => {
  try {
    const item = await CartItem.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "CartItem topilmadi" });
    }
    res.json({
      success: true,
      message: "CartItem o'chirildi",
      innerData: item,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

module.exports = {
  createCartItem,
  getCartItems,
  getCartItemById,
  updateCartItem,
  deleteCartItem,
};
