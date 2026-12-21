const { Tag } = require('../model/tagSchema');

const createTag = async (req, res) => {
  try {
    const { name } = req.body;
    const existingTag = await Tag.findOne({ name });
    if (existingTag) {
      return res.status(400).json({
        success: false,
        message: "Bu Tag allaqachon mavjud.",
      });
    }
    const newTag = new Tag({ name });
    await newTag.save();
    return res.status(201).json({
      success: true,
      message: "Tag muvaffaqiyatli yaratildi.",
      innerData: newTag,
    });
  } catch (error) {
    console.error('Xato:', error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: Tag yaratishda xato yuz berdi.",
      error: error.message,
    });
  }
};

const getTags = async (req, res) => {
  try {
    const items = await Tag.find({});
    res.json({
      success: true,
      message: "Barcha Tag ro'yxati olingan",
      innerData: items,
    });
  } catch (error) {
    console.error('Error fetching tag:', error);
    res.status(500).json({
      success: false,
      message: "Server xatosi: Tag olishda xato yuz berdi.",
    });
  }
};

const getTagById = async (req, res) => {
  try {
    const item = await Tag.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Tag topilmadi" });
    }
    res.json({
      success: true,
      message: "Tag topildi",
      innerData: item,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

const updateTag = async (req, res) => {
  try {
    const { name } = req.body;
    const updatedItem = await Tag.findByIdAndUpdate(
      req.params.id,
      { name },
      { new: true }
    );
    if (!updatedItem) {
      return res.status(404).json({
        success: false,
        message: "Tag topilmadi",
      });
    }
    res.json({
      success: true,
      message: "Tag muvaffaqiyatli yangilandi!",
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

const deleteTag = async (req, res) => {
  try {
    const item = await Tag.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Tag topilmadi" });
    }
    res.json({
      success: true,
      message: "Tag o'chirildi",
      innerData: item,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

const searchTag = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || typeof query !== 'string') {
      return res.status(400).json({ success: false, message: 'Invalid search query' });
    }

    const result = await Tag.find({
      $or: [
        { name: { $regex: query, $options: 'i' } },
      ],
    });

    if (result.length === 0) {
      return res.json({
        success: true,
        message: "Bunday Tag topilmadi",
        innerData: [],
      });
    }

    res.json({ success: true, innerData: result });
  } catch (err) {
    console.error('Error searching tag:', err);
    res.status(500).json({ success: false, message: 'Server error: Failed to search tag' });
  }
};

module.exports = {
  createTag,
  getTags,
  getTagById,
  updateTag,
  deleteTag,
  searchTag,
};
