const { Inventory } = require('../model/inventorySchema');

const createInventory = async (req, res) => {
  try {
    const item = new Inventory(req.body);
    await item.save();
    return res.status(201).json({
      success: true,
      message: 'Inventory muvaffaqiyatli yaratildi',
      innerData: item,
    });
  } catch (error) {
    console.error('Error in createInventory:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Inventory yaratishda xatolik',
      error: error.message,
    });
  }
};

const getInventorys = async (req, res) => {
  try {
    const items = await Inventory.find().populate('product_id warehouse_id');
    return res.status(200).json({
      success: true,
      message: "Barcha Inventory ro'yxati olindi",
      innerData: items,
    });
  } catch (error) {
    console.error('Error in getInventorys:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Inventory larni olishda xatolik',
      error: error.message,
    });
  }
};

const getInventoryById = async (req, res) => {
  try {
    const item = await Inventory.findById(req.params.id).populate('product_id warehouse_id');
    if (!item) {
      return res.status(404).json({ success: false, message: 'Inventory topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: 'Inventory topildi',
      innerData: item,
    });
  } catch (error) {
    console.error('Error in getInventoryById:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Inventory ni olishda xatolik',
      error: error.message,
    });
  }
};

const updateInventory = async (req, res) => {
  try {
    const updatedItem = await Inventory.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedItem) {
      return res.status(404).json({ success: false, message: 'Inventory topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: 'Inventory muvaffaqiyatli yangilandi',
      innerData: updatedItem,
    });
  } catch (error) {
    console.error('Error in updateInventory:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Inventory ni yangilashda xatolik',
      error: error.message,
    });
  }
};

const deleteInventory = async (req, res) => {
  try {
    const deletedItem = await Inventory.findByIdAndDelete(req.params.id);
    if (!deletedItem) {
      return res.status(404).json({ success: false, message: 'Inventory topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: "Inventory muvaffaqiyatli o'chirildi",
      innerData: deletedItem,
    });
  } catch (error) {
    console.error('Error in deleteInventory:', error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: Inventory ni o'chirishda xatolik",
      error: error.message,
    });
  }
};

module.exports = {
  createInventory,
  getInventorys,
  getInventoryById,
  updateInventory,
  deleteInventory,
};
