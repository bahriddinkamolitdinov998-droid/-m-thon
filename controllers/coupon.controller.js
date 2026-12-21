const { Coupon } = require('../model/couponSchema');

const createCoupon = async (req, res) => {
  try {
    const { code, discount_percent, valid_from, valid_to, usage_limit, is_active } = req.body;
    const existingCoupon = await Coupon.findOne({ code });
    if (existingCoupon) {
      return res.status(400).json({
        success: false,
        message: "Bu Coupon allaqachon mavjud.",
      });
    }
    const newCoupon = new Coupon({ code, discount_percent, valid_from, valid_to, usage_limit, is_active });
    await newCoupon.save();
    return res.status(201).json({
      success: true,
      message: "Coupon muvaffaqiyatli yaratildi.",
      innerData: newCoupon,
    });
  } catch (error) {
    console.error('Xato:', error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: Coupon yaratishda xato yuz berdi.",
      error: error.message,
    });
  }
};

const getCoupons = async (req, res) => {
  try {
    const items = await Coupon.find({});
    res.json({
      success: true,
      message: "Barcha Coupon ro'yxati olingan",
      innerData: items,
    });
  } catch (error) {
    console.error('Error fetching coupon:', error);
    res.status(500).json({
      success: false,
      message: "Server xatosi: Coupon olishda xato yuz berdi.",
    });
  }
};

const getCouponById = async (req, res) => {
  try {
    const item = await Coupon.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Coupon topilmadi" });
    }
    res.json({
      success: true,
      message: "Coupon topildi",
      innerData: item,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

const updateCoupon = async (req, res) => {
  try {
    const { code, discount_percent, valid_from, valid_to, usage_limit, is_active } = req.body;
    const updatedItem = await Coupon.findByIdAndUpdate(
      req.params.id,
      { code, discount_percent, valid_from, valid_to, usage_limit, is_active },
      { new: true }
    );
    if (!updatedItem) {
      return res.status(404).json({
        success: false,
        message: "Coupon topilmadi",
      });
    }
    res.json({
      success: true,
      message: "Coupon muvaffaqiyatli yangilandi!",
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

const deleteCoupon = async (req, res) => {
  try {
    const item = await Coupon.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Coupon topilmadi" });
    }
    res.json({
      success: true,
      message: "Coupon o'chirildi",
      innerData: item,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

const searchCoupon = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || typeof query !== 'string') {
      return res.status(400).json({ success: false, message: 'Invalid search query' });
    }

    const result = await Coupon.find({
      $or: [
        { code: { $regex: query, $options: 'i' } },
      ],
    });

    if (result.length === 0) {
      return res.json({
        success: true,
        message: "Bunday Coupon topilmadi",
        innerData: [],
      });
    }

    res.json({ success: true, innerData: result });
  } catch (err) {
    console.error('Error searching coupon:', err);
    res.status(500).json({ success: false, message: 'Server error: Failed to search coupon' });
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
