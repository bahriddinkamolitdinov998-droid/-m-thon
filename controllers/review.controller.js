const { Review } = require('../model/reviewSchema');

const createReview = async (req, res) => {
  try {
    const { user_id, product_id, rating, comment } = req.body;
    const newReview = new Review({ user_id, product_id, rating, comment });
    await newReview.save();
    return res.status(201).json({
      success: true,
      message: "Review muvaffaqiyatli yaratildi.",
      innerData: newReview,
    });
  } catch (error) {
    console.error('Xato:', error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: Review yaratishda xato yuz berdi.",
      error: error.message,
    });
  }
};

const getReviews = async (req, res) => {
  try {
    const items = await Review.find({});
    res.json({
      success: true,
      message: "Barcha Review ro'yxati olingan",
      innerData: items,
    });
  } catch (error) {
    console.error('Error fetching review:', error);
    res.status(500).json({
      success: false,
      message: "Server xatosi: Review olishda xato yuz berdi.",
    });
  }
};

const getReviewById = async (req, res) => {
  try {
    const item = await Review.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Review topilmadi" });
    }
    res.json({
      success: true,
      message: "Review topildi",
      innerData: item,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

const updateReview = async (req, res) => {
  try {
    const { user_id, product_id, rating, comment } = req.body;
    const updatedItem = await Review.findByIdAndUpdate(
      req.params.id,
      { user_id, product_id, rating, comment },
      { new: true }
    );
    if (!updatedItem) {
      return res.status(404).json({
        success: false,
        message: "Review topilmadi",
      });
    }
    res.json({
      success: true,
      message: "Review muvaffaqiyatli yangilandi!",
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

const deleteReview = async (req, res) => {
  try {
    const item = await Review.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Review topilmadi" });
    }
    res.json({
      success: true,
      message: "Review o'chirildi",
      innerData: item,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

const searchReview = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || typeof query !== 'string') {
      return res.status(400).json({ success: false, message: 'Invalid search query' });
    }

    const result = await Review.find({
      $or: [
        { comment: { $regex: query, $options: 'i' } },
      ],
    });

    if (result.length === 0) {
      return res.json({
        success: true,
        message: "Bunday Review topilmadi",
        innerData: [],
      });
    }

    res.json({ success: true, innerData: result });
  } catch (err) {
    console.error('Error searching review:', err);
    res.status(500).json({ success: false, message: 'Server error: Failed to search review' });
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
