const { OrderItem } = require('../model/orderItemSchema');

const createOrderItem = async (req, res) => {
  try {
    const item = new OrderItem(req.body);
    await item.save();
    return res.status(201).json({
      success: true,
      message: 'OrderItem muvaffaqiyatli yaratildi',
      innerData: item,
    });
  } catch (error) {
    console.error('Error in createOrderItem:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: OrderItem yaratishda xatolik',
      error: error.message,
    });
  }
};

const getOrderItems = async (req, res) => {
  try {
    const items = await OrderItem.find().populate('order_id product_id');
    return res.status(200).json({
      success: true,
      message: "Barcha OrderItem ro'yxati olindi",
      innerData: items,
    });
  } catch (error) {
    console.error('Error in getOrderItems:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: OrderItem larni olishda xatolik',
      error: error.message,
    });
  }
};

const getOrderItemById = async (req, res) => {
  try {
    const item = await OrderItem.findById(req.params.id).populate('order_id product_id');
    if (!item) {
      return res.status(404).json({ success: false, message: 'OrderItem topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: 'OrderItem topildi',
      innerData: item,
    });
  } catch (error) {
    console.error('Error in getOrderItemById:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: OrderItem ni olishda xatolik',
      error: error.message,
    });
  }
};

const updateOrderItem = async (req, res) => {
  try {
    const updatedItem = await OrderItem.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedItem) {
      return res.status(404).json({ success: false, message: 'OrderItem topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: 'OrderItem muvaffaqiyatli yangilandi',
      innerData: updatedItem,
    });
  } catch (error) {
    console.error('Error in updateOrderItem:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: OrderItem ni yangilashda xatolik',
      error: error.message,
    });
  }
};

const deleteOrderItem = async (req, res) => {
  try {
    const deletedItem = await OrderItem.findByIdAndDelete(req.params.id);
    if (!deletedItem) {
      return res.status(404).json({ success: false, message: 'OrderItem topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: "OrderItem muvaffaqiyatli o'chirildi",
      innerData: deletedItem,
    });
  } catch (error) {
    console.error('Error in deleteOrderItem:', error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: OrderItem ni o'chirishda xatolik",
      error: error.message,
    });
  }
};

module.exports = {
  createOrderItem,
  getOrderItems,
  getOrderItemById,
  updateOrderItem,
  deleteOrderItem,
};
