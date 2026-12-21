const { Tag } = require('../model/tagSchema');

const createTag = async (req, res) => {
  try {
    const item = new Tag(req.body);
    await item.save();
    return res.status(201).json({
      success: true,
      message: 'Tag muvaffaqiyatli yaratildi',
      innerData: item,
    });
  } catch (error) {
    console.error('Error in createTag:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Tag yaratishda xatolik',
      error: error.message,
    });
  }
};

const getTags = async (req, res) => {
  try {
    const items = await Tag.find();
    return res.status(200).json({
      success: true,
      message: "Barcha Tag ro'yxati olindi",
      innerData: items,
    });
  } catch (error) {
    console.error('Error in getTags:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Tag larni olishda xatolik',
      error: error.message,
    });
  }
};

const getTagById = async (req, res) => {
  try {
    const item = await Tag.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Tag topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: 'Tag topildi',
      innerData: item,
    });
  } catch (error) {
    console.error('Error in getTagById:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Tag ni olishda xatolik',
      error: error.message,
    });
  }
};

const updateTag = async (req, res) => {
  try {
    const updatedItem = await Tag.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedItem) {
      return res.status(404).json({ success: false, message: 'Tag topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: 'Tag muvaffaqiyatli yangilandi',
      innerData: updatedItem,
    });
  } catch (error) {
    console.error('Error in updateTag:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Tag ni yangilashda xatolik',
      error: error.message,
    });
  }
};

const deleteTag = async (req, res) => {
  try {
    const deletedItem = await Tag.findByIdAndDelete(req.params.id);
    if (!deletedItem) {
      return res.status(404).json({ success: false, message: 'Tag topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: "Tag muvaffaqiyatli o'chirildi",
      innerData: deletedItem,
    });
  } catch (error) {
    console.error('Error in deleteTag:', error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: Tag ni o'chirishda xatolik",
      error: error.message,
    });
  }
};

// -------------------------------search Tag------------------------------

const searchTag = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || typeof query != 'string') {
      return res.status(400).json({ message: 'Invalid search query' });
    }

    const result = await Tag.find({
      $or: [
        { name: { $regex: query, $options: 'i' } },
      ],
    });

    if (result.length === 0) {
      return res.json({ message: 'Bunday tag topilmadi' });
    }
    res.json(result);
  } catch (err) {
    console.error('Error fetching tag:', err);
    res.status(500).json({ message: 'Server error: Failed to fetch tag' });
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
