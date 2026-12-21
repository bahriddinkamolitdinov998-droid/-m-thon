const { Warehouse } = require('../model/warehouseSchema');

const createWarehouse = async (req, res) => {
  try {
    const item = new Warehouse(req.body);
    await item.save();
    return res.status(201).json({
      success: true,
      message: 'Warehouse muvaffaqiyatli yaratildi',
      innerData: item,
    });
  } catch (error) {
    console.error('Error in createWarehouse:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Warehouse yaratishda xatolik',
      error: error.message,
    });
  }
};

const getWarehouses = async (req, res) => {
  try {
    const items = await Warehouse.find();
    return res.status(200).json({
      success: true,
      message: "Barcha Warehouse ro'yxati olindi",
      innerData: items,
    });
  } catch (error) {
    console.error('Error in getWarehouses:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Warehouse larni olishda xatolik',
      error: error.message,
    });
  }
};

const getWarehouseById = async (req, res) => {
  try {
    const item = await Warehouse.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: 'Warehouse topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: 'Warehouse topildi',
      innerData: item,
    });
  } catch (error) {
    console.error('Error in getWarehouseById:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Warehouse ni olishda xatolik',
      error: error.message,
    });
  }
};

const updateWarehouse = async (req, res) => {
  try {
    const updatedItem = await Warehouse.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedItem) {
      return res.status(404).json({ success: false, message: 'Warehouse topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: 'Warehouse muvaffaqiyatli yangilandi',
      innerData: updatedItem,
    });
  } catch (error) {
    console.error('Error in updateWarehouse:', error);
    return res.status(500).json({
      success: false,
      message: 'Server xatosi: Warehouse ni yangilashda xatolik',
      error: error.message,
    });
  }
};

const deleteWarehouse = async (req, res) => {
  try {
    const deletedItem = await Warehouse.findByIdAndDelete(req.params.id);
    if (!deletedItem) {
      return res.status(404).json({ success: false, message: 'Warehouse topilmadi' });
    }
    return res.status(200).json({
      success: true,
      message: "Warehouse muvaffaqiyatli o'chirildi",
      innerData: deletedItem,
    });
  } catch (error) {
    console.error('Error in deleteWarehouse:', error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: Warehouse ni o'chirishda xatolik",
      error: error.message,
    });
  }
};

// -------------------------------search Warehouse------------------------------

const searchWarehouse = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || typeof query != 'string') {
      return res.status(400).json({ message: 'Invalid search query' });
    }

    const result = await Warehouse.find({
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { city: { $regex: query, $options: 'i' } },
        { address: { $regex: query, $options: 'i' } },
        { phone_number: { $regex: query, $options: 'i' } },
      ],
    });

    if (result.length === 0) {
      return res.json({ message: 'Bunday warehouse topilmadi' });
    }
    res.json(result);
  } catch (err) {
    console.error('Error fetching warehouse:', err);
    res.status(500).json({ message: 'Server error: Failed to fetch warehouse' });
  }
};

module.exports = {
  createWarehouse,
  getWarehouses,
  getWarehouseById,
  updateWarehouse,
  deleteWarehouse,
  searchWarehouse,
};
