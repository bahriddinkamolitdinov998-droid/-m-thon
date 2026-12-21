const { Order } = require('../model/orderSchema');

const createOrder = async (req, res) => {
  try {
    const item = new Order(req.body);
    await item.save();
    return res.status(201).json({
      success: true,
      message: 'Order muvaffaqiyatli yaratildi',
      innerData: item,
    });
  } catch (error) {
    console.error('Error in createOrder:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Order yaratishda xatolik',
      error: error.message,
    });
  }
};

const getOrders = async (req, res) => {
  try {
    const items = await Order.find().populate('user_id address_id coupon_id');
    return res.status(200).json({
      success: true,
      message: "Barcha Order ro'yxati olindi",
      innerData: items,
    });
  } catch (error) {
    console.error('Error in getOrders:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Order larni olishda xatolik',
      error: error.message,
    });
  }
};

const getOrderById = async (req, res) => {
  try {
    const item = await Order.findById(req.params.id).populate('user_id address_id coupon_id');
    if (!item) {
      return res.status(404).json({ success: false, message: 'Order topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: 'Order topildi',
      innerData: item,
    });
  } catch (error) {
    console.error('Error in getOrderById:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Order ni olishda xatolik',
      error: error.message,
    });
  }
};

const updateOrder = async (req, res) => {
  try {
    const updatedItem = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedItem) {
      return res.status(404).json({ success: false, message: 'Order topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: 'Order muvaffaqiyatli yangilandi',
      innerData: updatedItem,
    });
  } catch (error) {
    console.error('Error in updateOrder:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Order ni yangilashda xatolik',
      error: error.message,
    });
  }
};

const deleteOrder = async (req, res) => {
  try {
    const deletedItem = await Order.findByIdAndDelete(req.params.id);
    if (!deletedItem) {
      return res.status(404).json({ success: false, message: 'Order topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: "Order muvaffaqiyatli o'chirildi",
      innerData: deletedItem,
    });
  } catch (error) {
    console.error('Error in deleteOrder:', error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: Order ni o'chirishda xatolik",
      error: error.message,
    });
  }
};

// -------------------------------search Order------------------------------

const searchOrder = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || typeof query != 'string') {
      return res.status(400).json({ message: 'Invalid search query' });
    }

    const result = await Order.find({
      $or: [
        { status: { $regex: query, $options: 'i' } },
      ],
    }).populate('user_id address_id coupon_id');

    if (result.length === 0) {
      return res.json({ message: 'Bunday order topilmadi' });
    }
    res.json(result);
  } catch (err) {
    console.error('Error fetching order:', err);
    res.status(500).json({ message: 'Server error: Failed to fetch order' });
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
