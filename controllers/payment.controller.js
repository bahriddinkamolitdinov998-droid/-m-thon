const { Payment } = require('../model/paymentSchema');

const createPayment = async (req, res) => {
  try {
    const { order_id, amount, method, status, transaction_code, paid_at } = req.body;
    const existingPayment = await Payment.findOne({ order_id });
    if (existingPayment) {
      return res.status(400).json({
        success: false,
        message: "Bu Payment allaqachon mavjud.",
      });
    }
    const newPayment = new Payment({ order_id, amount, method, status, transaction_code, paid_at });
    await newPayment.save();
    return res.status(201).json({
      success: true,
      message: "Payment muvaffaqiyatli yaratildi.",
      innerData: newPayment,
    });
  } catch (error) {
    console.error('Xato:', error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: Payment yaratishda xato yuz berdi.",
      error: error.message,
    });
  }
};

const getPayments = async (req, res) => {
  try {
    const items = await Payment.find({});
    res.json({
      success: true,
      message: "Barcha Payment ro'yxati olingan",
      innerData: items,
    });
  } catch (error) {
    console.error('Error fetching payment:', error);
    res.status(500).json({
      success: false,
      message: "Server xatosi: Payment olishda xato yuz berdi.",
    });
  }
};

const getPaymentById = async (req, res) => {
  try {
    const item = await Payment.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Payment topilmadi" });
    }
    res.json({
      success: true,
      message: "Payment topildi",
      innerData: item,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

const updatePayment = async (req, res) => {
  try {
    const { order_id, amount, method, status, transaction_code, paid_at } = req.body;
    const updatedItem = await Payment.findByIdAndUpdate(
      req.params.id,
      { order_id, amount, method, status, transaction_code, paid_at },
      { new: true }
    );
    if (!updatedItem) {
      return res.status(404).json({
        success: false,
        message: "Payment topilmadi",
      });
    }
    res.json({
      success: true,
      message: "Payment muvaffaqiyatli yangilandi!",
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

const deletePayment = async (req, res) => {
  try {
    const item = await Payment.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Payment topilmadi" });
    }
    res.json({
      success: true,
      message: "Payment o'chirildi",
      innerData: item,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

const searchPayment = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || typeof query !== 'string') {
      return res.status(400).json({ success: false, message: 'Invalid search query' });
    }

    const result = await Payment.find({
      $or: [
        { method: { $regex: query, $options: 'i' } },
        { status: { $regex: query, $options: 'i' } },
        { transaction_code: { $regex: query, $options: 'i' } },
      ],
    });

    if (result.length === 0) {
      return res.json({
        success: true,
        message: "Bunday Payment topilmadi",
        innerData: [],
      });
    }

    res.json({ success: true, innerData: result });
  } catch (err) {
    console.error('Error searching payment:', err);
    res.status(500).json({ success: false, message: 'Server error: Failed to search payment' });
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
