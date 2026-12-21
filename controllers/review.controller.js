const { Review } = require('../model/reviewSchema');

const createReview = async (req, res) => {
  try {
    const item = new Review(req.body);
    await item.save();
    return res.status(201).json({
      success: true,
      message: 'Review muvaffaqiyatli yaratildi',
      innerData: item,
    });
  } catch (error) {
    console.error('Error in createReview:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Review yaratishda xatolik',
      error: error.message,
    });
  }
};

const getReviews = async (req, res) => {
  try {
    const items = await Review.find().populate('user_id product_id');
    return res.status(200).json({
      success: true,
      message: "Barcha Review ro'yxati olindi",
      innerData: items,
    });
  } catch (error) {
    console.error('Error in getReviews:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Review larni olishda xatolik',
      error: error.message,
    });
  }
};

const getReviewById = async (req, res) => {
  try {
    const item = await Review.findById(req.params.id).populate('user_id product_id');
    if (!item) {
      return res.status(404).json({ success: false, message: 'Review topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: 'Review topildi',
      innerData: item,
    });
  } catch (error) {
    console.error('Error in getReviewById:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Review ni olishda xatolik',
      error: error.message,
    });
  }
};

const updateReview = async (req, res) => {
  try {
    const updatedItem = await Review.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedItem) {
      return res.status(404).json({ success: false, message: 'Review topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: 'Review muvaffaqiyatli yangilandi',
      innerData: updatedItem,
    });
  } catch (error) {
    console.error('Error in updateReview:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Review ni yangilashda xatolik',
      error: error.message,
    });
  }
};

const deleteReview = async (req, res) => {
  try {
    const deletedItem = await Review.findByIdAndDelete(req.params.id);
    if (!deletedItem) {
      return res.status(404).json({ success: false, message: 'Review topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: "Review muvaffaqiyatli o'chirildi",
      innerData: deletedItem,
    });
  } catch (error) {
    console.error('Error in deleteReview:', error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: Review ni o'chirishda xatolik",
      error: error.message,
    });
  }
};

// -------------------------------search Review------------------------------

const searchReview = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || typeof query != 'string') {
      return res.status(400).json({ message: 'Invalid search query' });
    }

    const result = await Review.find({
      $or: [
        { comment: { $regex: query, $options: 'i' } },
      ],
    }).populate('user_id product_id');

    if (result.length === 0) {
      return res.json({ message: 'Bunday review topilmadi' });
    }
    res.json(result);
  } catch (err) {
    console.error('Error fetching review:', err);
    res.status(500).json({ message: 'Server error: Failed to fetch review' });
  }
};

module.exports = {
  createReview,
  getReviews,
  getReviewById,
  updateReview,
  deleteReview,
  searchReview,
};
