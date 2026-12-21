const { User } = require('../model/userSchema');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const createUser = async (req, res) => {
  try {
    const {
      first_name,
      last_name,
      email,
      phone_number,
      password_hash,
      birth_date,
      is_active,
    } = req.body;
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Bu email bilan ro'yxatdan o'tgan foydalanuvchi mavjud.",
      });
    }

    const hashedPassword = await bcrypt.hash(password_hash, 10);
    const newUser = new User({
      first_name,
      last_name,
      email,
      phone_number,
      password_hash: hashedPassword,
      birth_date,
      is_active,
    });
    await newUser.save();
    return res.status(201).json({
      success: true,
      message: "Ro'yxatdan o'tish muvaffaqiyatli yakunlandi.",
      innerData: newUser,
    });
  } catch (error) {
    console.error('Xato:', error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: Ro'yxatdan o'tish jarayonida xato yuz berdi",
    });
  }
};

const postLogin = async (req, res) => {
  try {
    const { email, password_hash } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: 'email invalide' });
    }

    const passwordMatch = await bcrypt.compare(password_hash, user.password_hash);
    if (!passwordMatch) {
      return res
        .status(401)
        .json({ success: false, message: 'Email or password is invalid' });
    }

    const token = jwt.sign({ email: user.email }, process.env.JWT_SECRET || 'secret');
    return res.json({ message: 'Token', token: token });
  } catch (error) {
    console.error('Error', error);
    return res.status(500).json({
      success: false,
      message: 'Server error: An error occurred during login process',
    });
  }
};

const getUsers = async (req, res) => {
  try {
    const users = await User.find({});
    res.json({
      success: true,
      message: "Barcha foydalanuvchilar ro'yxati olingan",
      innerData: users,
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({
      success: false,
      message: 'Server xatosi: Foydalanuvchilarni olishda xato yuz berdi.',
    });
  }
};

const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.json({ success: true, message: 'User found', innerData: user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

const updateUser = async (req, res) => {
  try {
    const {
      first_name,
      last_name,
      email,
      phone_number,
      password_hash,
      birth_date,
      is_active,
    } = req.body;
    const updateData = {
      first_name,
      last_name,
      email,
      phone_number,
      birth_date,
      is_active,
    };
    if (password_hash) {
      updateData.password_hash = await bcrypt.hash(password_hash, 10);
    }
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );
    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }
    res.json({
      success: true,
      message: 'User updated successfully!',
      innerData: updatedUser,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({
      success: false,
      message: 'Internal server Error',
      error: err.message,
    });
  }
};

const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    res.json({ success: true, message: 'User deleted', innerData: user });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

const searchUsers = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || typeof query !== 'string') {
      return res.status(400).json({ success: false, message: 'Invalid search query' });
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
      return res.json({
        success: true,
        message: 'Bunday foydalanuvchi topilmadi',
        innerData: [],
      });
    }
    res.json({ success: true, innerData: result });
  } catch (err) {
    console.error('Error searching users:', err);
    res.status(500).json({ success: false, message: 'Server error: Failed to fetch users' });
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
