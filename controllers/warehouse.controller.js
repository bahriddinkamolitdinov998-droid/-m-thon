const { Warehouse } = require('../model/warehouseSchema');

const createWarehouse = async (req, res) => {
  try {
    const { name, city, address, phone_number } = req.body;
    const newWarehouse = new Warehouse({ name, city, address, phone_number });
    await newWarehouse.save();
    return res.status(201).json({
      success: true,
      message: "Warehouse muvaffaqiyatli yaratildi.",
      innerData: newWarehouse,
    });
  } catch (error) {
    console.error('Xato:', error);
    return res.status(500).json({
      success: false,
      message: "Server xatosi: Warehouse yaratishda xato yuz berdi.",
      error: error.message,
    });
  }
};

const getWarehouses = async (req, res) => {
  try {
    const items = await Warehouse.find({});
    res.json({
      success: true,
      message: "Barcha Warehouse ro'yxati olingan",
      innerData: items,
    });
  } catch (error) {
    console.error('Error fetching warehouse:', error);
    res.status(500).json({
      success: false,
      message: "Server xatosi: Warehouse olishda xato yuz berdi.",
    });
  }
};

const getWarehouseById = async (req, res) => {
  try {
    const item = await Warehouse.findById(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Warehouse topilmadi" });
    }
    res.json({
      success: true,
      message: "Warehouse topildi",
      innerData: item,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

const updateWarehouse = async (req, res) => {
  try {
    const { name, city, address, phone_number } = req.body;
    const updatedItem = await Warehouse.findByIdAndUpdate(
      req.params.id,
      { name, city, address, phone_number },
      { new: true }
    );
    if (!updatedItem) {
      return res.status(404).json({
        success: false,
        message: "Warehouse topilmadi",
      });
    }
    res.json({
      success: true,
      message: "Warehouse muvaffaqiyatli yangilandi!",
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

const deleteWarehouse = async (req, res) => {
  try {
    const item = await Warehouse.findByIdAndDelete(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Warehouse topilmadi" });
    }
    res.json({
      success: true,
      message: "Warehouse o'chirildi",
      innerData: item,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Internal Server Error' });
  }
};

const searchWarehouse = async (req, res) => {
  try {
    const { query } = req.query;

    if (!query || typeof query !== 'string') {
      return res.status(400).json({ success: false, message: 'Invalid search query' });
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
      return res.json({
        success: true,
        message: "Bunday Warehouse topilmadi",
        innerData: [],
      });
    }

    res.json({ success: true, innerData: result });
  } catch (err) {
    console.error('Error searching warehouse:', err);
    res.status(500).json({ success: false, message: 'Server error: Failed to search warehouse' });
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
