const { Inventory } = require('../model/inventorySchema');

const createInventory = async (req, res) => {
  try {
    const { product_id, warehouse_id, quantity } = req.body;
    const newInventory = new Inventory({ product_id, warehouse_id, quantity });
    await newInventory.save();
    return res.status(201).json({
      success: true,
      message: "Inventory muvaffaqiyatli yaratildi.",
      innerData: newInventory,
    });
  } catch (error) {
    console.error('Xato:', error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: Inventory yaratishda xato yuz berdi.",
      error: error.message,
    });
  }
};

const getInventorys = async (req, res) => {
  try {
    const items = await Inventory.find({});
    res.json({
      success: true,
      message: "Barcha Inventory ro'yxati olingan",
      innerData: items,
    });
  } catch (error) {
    console.error('Error fetching inventory:', error);
    res.status(500).json({
      success: false,
      message: "Server xatosi: Inventory olishda xato yuz berdi.",
    });
  }
};

const getInventoryById = async (req, res) => {
  try {
    const item = await Inventory.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Inventory topilmadi" });
    }
    res.json({
      success: true,
      message: "Inventory topildi",
      innerData: item,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

const updateInventory = async (req, res) => {
  try {
    const { product_id, warehouse_id, quantity } = req.body;
    const updatedItem = await Inventory.findByIdAndUpdate(
      req.params.id,
      { product_id, warehouse_id, quantity },
      { new: true }
    );
    if (!updatedItem) {
      return res.status(404).json({
        success: false,
        message: "Inventory topilmadi",
      });
    }
    res.json({
      success: true,
      message: "Inventory muvaffaqiyatli yangilandi!",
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

const deleteInventory = async (req, res) => {
  try {
    const item = await Inventory.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Inventory topilmadi" });
    }
    res.json({
      success: true,
      message: "Inventory o'chirildi",
      innerData: item,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

module.exports = {
  createInventory,
  getInventorys,
  getInventoryById,
  updateInventory,
  deleteInventory,
};
