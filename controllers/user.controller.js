const { User } = require('../model/userSchema');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const createUser = async (req, res) => {
  try {
    const existingUser = await User.findOne({ email: req.body.email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Bu email bilan ro'yxatdan o'tgan foydalanuvchi mavjud",
      });
    }

    const hashedPassword = await bcrypt.hash(req.body.password_hash, 10);
    const newUser = new User({ ...req.body, password_hash: hashedPassword });
    await newUser.save();
    return res.status(201).json({
      success: true,
      message: "Ro'yxatdan o'tish muvaffaqiyatli yakunlandi",
      innerData: newUser,
    });
  } catch (error) {
    console.error('Error in createUser:', error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: Ro'yxatdan o'tishda xatolik",
      error: error.message,
    });
  }
};

const postLogin = async (req, res) => {
  try {
    const { email, password_hash } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ success: false, message: 'email invalide' });
    }

    const passwordMatch = await bcrypt.compare(password_hash, user.password_hash);
    if (!passwordMatch) {
      return res.status(401).json({ success: false, message: 'Email or password is invalid' });
    }

    const token = jwt.sign({ email: user.email }, process.env.JWT_SECRET || 'secret');
    return res.json({ message: 'Token', token: token });
  } catch (error) {
    console.error('Error in postLogin:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Login jarayonida xatolik',
      error: error.message,
    });
  }
};

const getUsers = async (req, res) => {
  try {
    const items = await User.find();
    return res.status(200).json({
      success: true,
      message: "Barcha User ro'yxati olindi",
      innerData: items,
    });
  } catch (error) {
    console.error('Error in getUsers:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: User larni olishda xatolik',
      error: error.message,
    });
  }
};

const getUserById = async (req, res) => {
  try {
    const item = await User.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'User topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: 'User topildi',
      innerData: item,
    });
  } catch (error) {
    console.error('Error in getUserById:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: User ni olishda xatolik',
      error: error.message,
    });
  }
};

const updateUser = async (req, res) => {
  try {
    const updateData = { ...req.body };
    if (req.body.password_hash) {
      updateData.password_hash = await bcrypt.hash(req.body.password_hash, 10);
    }
    const updatedItem = await User.findByIdAndUpdate(req.params.id, updateData, { new: true });
    if (!updatedItem) {
      return res.status(404).json({ success: false, message: 'User topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: 'User muvaffaqiyatli yangilandi',
      innerData: updatedItem,
    });
  } catch (error) {
    console.error('Error in updateUser:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: User ni yangilashda xatolik',
      error: error.message,
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const deletedItem = await User.findByIdAndDelete(req.params.id);
    if (!deletedItem) {
      return res.status(404).json({ success: false, message: 'User topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: "User muvaffaqiyatli o'chirildi",
      innerData: deletedItem,
    });
  } catch (error) {
    console.error('Error in deleteUser:', error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: User ni o'chirishda xatolik",
      error: error.message,
    });
  }
};

// -------------------------------search User------------------------------

const searchUsers = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || typeof query != 'string') {
      return res.status(400).json({ message: 'Invalid search query' });
    }

    const result = await User.find({
      $or: [
        { first_name: { $regex: query, $options: 'i' } },
        { last_name: { $regex: query, $options: 'i' } },
        { email: { $regex: query, $options: 'i' } },
        { phone_number: { $regex: query, $options: 'i' } },
      ],
    });

    if (result.length === 0) {
      return res.json({ message: 'Bunday user topilmadi' });
    }
    res.json(result);
  } catch (err) {
    console.error('Error fetching user:', err);
    res.status(500).json({ message: 'Server error: Failed to fetch user' });
  }
};

module.exports = {
  createUser,
  postLogin,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  searchUsers,
};
