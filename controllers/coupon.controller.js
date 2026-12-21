const { Coupon } = require('../model/couponSchema');

const createCoupon = async (req, res) => {
  try {
    const item = new Coupon(req.body);
    await item.save();
    return res.status(201).json({
      success: true,
      message: 'Coupon muvaffaqiyatli yaratildi',
      innerData: item,
    });
  } catch (error) {
    console.error('Error in createCoupon:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Coupon yaratishda xatolik',
      error: error.message,
    });
  }
};

const getCoupons = async (req, res) => {
  try {
    const items = await Coupon.find();
    return res.status(200).json({
      success: true,
      message: "Barcha Coupon ro'yxati olindi",
      innerData: items,
    });
  } catch (error) {
    console.error('Error in getCoupons:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Coupon larni olishda xatolik',
      error: error.message,
    });
  }
};

const getCouponById = async (req, res) => {
  try {
    const item = await Coupon.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Coupon topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: 'Coupon topildi',
      innerData: item,
    });
  } catch (error) {
    console.error('Error in getCouponById:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Coupon ni olishda xatolik',
      error: error.message,
    });
  }
};

const updateCoupon = async (req, res) => {
  try {
    const updatedItem = await Coupon.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedItem) {
      return res.status(404).json({ success: false, message: 'Coupon topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: 'Coupon muvaffaqiyatli yangilandi',
      innerData: updatedItem,
    });
  } catch (error) {
    console.error('Error in updateCoupon:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Coupon ni yangilashda xatolik',
      error: error.message,
    });
  }
};

const deleteCoupon = async (req, res) => {
  try {
    const deletedItem = await Coupon.findByIdAndDelete(req.params.id);
    if (!deletedItem) {
      return res.status(404).json({ success: false, message: 'Coupon topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: "Coupon muvaffaqiyatli o'chirildi",
      innerData: deletedItem,
    });
  } catch (error) {
    console.error('Error in deleteCoupon:', error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: Coupon ni o'chirishda xatolik",
      error: error.message,
    });
  }
};

// -------------------------------search Coupon------------------------------

const searchCoupon = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || typeof query != 'string') {
      return res.status(400).json({ message: 'Invalid search query' });
    }

    const result = await Coupon.find({
      $or: [
        { code: { $regex: query, $options: 'i' } },
      ],
    });

    if (result.length === 0) {
      return res.json({ message: 'Bunday coupon topilmadi' });
    }
    res.json(result);
  } catch (err) {
    console.error('Error fetching coupon:', err);
    res.status(500).json({ message: 'Server error: Failed to fetch coupon' });
  }
};

module.exports = {
  createCoupon,
  getCoupons,
  getCouponById,
  updateCoupon,
  deleteCoupon,
  searchCoupon,
};
