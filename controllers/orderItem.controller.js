const { OrderItem } = require('../model/orderItemSchema');

const createOrderItem = async (req, res) => {
  try {
    const { order_id, product_id, quantity, unit_price } = req.body;
    const newOrderItem = new OrderItem({ order_id, product_id, quantity, unit_price });
    await newOrderItem.save();
    return res.status(201).json({
      success: true,
      message: "OrderItem muvaffaqiyatli yaratildi.",
      innerData: newOrderItem,
    });
  } catch (error) {
    console.error('Xato:', error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: OrderItem yaratishda xato yuz berdi.",
      error: error.message,
    });
  }
};

const getOrderItems = async (req, res) => {
  try {
    const items = await OrderItem.find({});
    res.json({
      success: true,
      message: "Barcha OrderItem ro'yxati olingan",
      innerData: items,
    });
  } catch (error) {
    console.error('Error fetching orderItem:', error);
    res.status(500).json({
      success: false,
      message: "Server xatosi: OrderItem olishda xato yuz berdi.",
    });
  }
};

const getOrderItemById = async (req, res) => {
  try {
    const item = await OrderItem.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "OrderItem topilmadi" });
    }
    res.json({
      success: true,
      message: "OrderItem topildi",
      innerData: item,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

const updateOrderItem = async (req, res) => {
  try {
    const { order_id, product_id, quantity, unit_price } = req.body;
    const updatedItem = await OrderItem.findByIdAndUpdate(
      req.params.id,
      { order_id, product_id, quantity, unit_price },
      { new: true }
    );
    if (!updatedItem) {
      return res.status(404).json({
        success: false,
        message: "OrderItem topilmadi",
      });
    }
    res.json({
      success: true,
      message: "OrderItem muvaffaqiyatli yangilandi!",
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

const deleteOrderItem = async (req, res) => {
  try {
    const item = await OrderItem.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "OrderItem topilmadi" });
    }
    res.json({
      success: true,
      message: "OrderItem o'chirildi",
      innerData: item,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

module.exports = {
  createOrderItem,
  getOrderItems,
  getOrderItemById,
  updateOrderItem,
  deleteOrderItem,
};
