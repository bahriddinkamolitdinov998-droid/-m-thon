const { Payment } = require('../model/paymentSchema');

const createPayment = async (req, res) => {
  try {
    const item = new Payment(req.body);
    await item.save();
    return res.status(201).json({
      success: true,
      message: 'Payment muvaffaqiyatli yaratildi',
      innerData: item,
    });
  } catch (error) {
    console.error('Error in createPayment:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Payment yaratishda xatolik',
      error: error.message,
    });
  }
};

const getPayments = async (req, res) => {
  try {
    const items = await Payment.find().populate('order_id');
    return res.status(200).json({
      success: true,
      message: "Barcha Payment ro'yxati olindi",
      innerData: items,
    });
  } catch (error) {
    console.error('Error in getPayments:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Payment larni olishda xatolik',
      error: error.message,
    });
  }
};

const getPaymentById = async (req, res) => {
  try {
    const item = await Payment.findById(req.params.id).populate('order_id');
    if (!item) {
      return res.status(404).json({ success: false, message: 'Payment topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: 'Payment topildi',
      innerData: item,
    });
  } catch (error) {
    console.error('Error in getPaymentById:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Payment ni olishda xatolik',
      error: error.message,
    });
  }
};

const updatePayment = async (req, res) => {
  try {
    const updatedItem = await Payment.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedItem) {
      return res.status(404).json({ success: false, message: 'Payment topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: 'Payment muvaffaqiyatli yangilandi',
      innerData: updatedItem,
    });
  } catch (error) {
    console.error('Error in updatePayment:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Payment ni yangilashda xatolik',
      error: error.message,
    });
  }
};

const deletePayment = async (req, res) => {
  try {
    const deletedItem = await Payment.findByIdAndDelete(req.params.id);
    if (!deletedItem) {
      return res.status(404).json({ success: false, message: 'Payment topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: "Payment muvaffaqiyatli o'chirildi",
      innerData: deletedItem,
    });
  } catch (error) {
    console.error('Error in deletePayment:', error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: Payment ni o'chirishda xatolik",
      error: error.message,
    });
  }
};

// -------------------------------search Payment------------------------------

const searchPayment = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || typeof query != 'string') {
      return res.status(400).json({ message: 'Invalid search query' });
    }

    const result = await Payment.find({
      $or: [
        { method: { $regex: query, $options: 'i' } },
        { status: { $regex: query, $options: 'i' } },
        { transaction_code: { $regex: query, $options: 'i' } },
      ],
    }).populate('order_id');

    if (result.length === 0) {
      return res.json({ message: 'Bunday payment topilmadi' });
    }
    res.json(result);
  } catch (err) {
    console.error('Error fetching payment:', err);
    res.status(500).json({ message: 'Server error: Failed to fetch payment' });
  }
};

module.exports = {
  createPayment,
  getPayments,
  getPaymentById,
  updatePayment,
  deletePayment,
  searchPayment,
};
