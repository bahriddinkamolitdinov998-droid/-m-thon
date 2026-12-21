const { Order } = require('../model/orderSchema');

const createOrder = async (req, res) => {
  try {
    const { user_id, address_id, coupon_id, status, total_amount, delivered_at } = req.body;
    const newOrder = new Order({ user_id, address_id, coupon_id, status, total_amount, delivered_at });
    await newOrder.save();
    return res.status(201).json({
      success: true,
      message: "Order muvaffaqiyatli yaratildi.",
      innerData: newOrder,
    });
  } catch (error) {
    console.error('Xato:', error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: Order yaratishda xato yuz berdi.",
      error: error.message,
    });
  }
};

const getOrders = async (req, res) => {
  try {
    const items = await Order.find({});
    res.json({
      success: true,
      message: "Barcha Order ro'yxati olingan",
      innerData: items,
    });
  } catch (error) {
    console.error('Error fetching order:', error);
    res.status(500).json({
      success: false,
      message: "Server xatosi: Order olishda xato yuz berdi.",
    });
  }
};

const getOrderById = async (req, res) => {
  try {
    const item = await Order.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Order topilmadi" });
    }
    res.json({
      success: true,
      message: "Order topildi",
      innerData: item,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

const updateOrder = async (req, res) => {
  try {
    const { user_id, address_id, coupon_id, status, total_amount, delivered_at } = req.body;
    const updatedItem = await Order.findByIdAndUpdate(
      req.params.id,
      { user_id, address_id, coupon_id, status, total_amount, delivered_at },
      { new: true }
    );
    if (!updatedItem) {
      return res.status(404).json({
        success: false,
        message: "Order topilmadi",
      });
    }
    res.json({
      success: true,
      message: "Order muvaffaqiyatli yangilandi!",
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

const deleteOrder = async (req, res) => {
  try {
    const item = await Order.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Order topilmadi" });
    }
    res.json({
      success: true,
      message: "Order o'chirildi",
      innerData: item,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

const searchOrder = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || typeof query !== 'string') {
      return res.status(400).json({ success: false, message: 'Invalid search query' });
    }

    const result = await Order.find({
      $or: [
        { status: { $regex: query, $options: 'i' } },
      ],
    });

    if (result.length === 0) {
      return res.json({
        success: true,
        message: "Bunday Order topilmadi",
        innerData: [],
      });
    }

    res.json({ success: true, innerData: result });
  } catch (err) {
    console.error('Error searching order:', err);
    res.status(500).json({ success: false, message: 'Server error: Failed to search order' });
  }
};

module.exports = {
  createOrder,
  getOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
  searchOrder,
};
