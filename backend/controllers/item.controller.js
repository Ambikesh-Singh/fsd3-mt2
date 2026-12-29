import mongoose from "mongoose";
import Item from "../models/Item.js";

const validId = (id) => mongoose.Types.ObjectId.isValid(id);

export async function createItem(req, res, next) {
  try {
    const item = await Item.create({ ...req.body, status: "Open" });
    res.status(201).json({ message: "Report submitted.", item });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    next(error);
  }
}

export async function getItems(req, res, next) {
  try {
    const { search, reportType, category } = req.query;
    const filter = {};
    if (reportType && ["Lost", "Found"].includes(reportType)) filter.reportType = reportType;
    if (category) filter.category = category;
    if (search?.trim()) filter.itemName = { $regex: search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };

    const items = await Item.find(filter).sort({ createdAt: -1 });
    res.json({ count: items.length, items });
  } catch (error) {
    next(error);
  }
}

export async function getItem(req, res, next) {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid item id." });
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Report not found." });
    res.json({ item });
  } catch (error) {
    next(error);
  }
}

export async function updateItem(req, res, next) {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid item id." });
    const allowed = [
      "itemName", "description", "reportType", "category", "location",
      "reportDate", "studentName", "rollNumber", "contactEmail", "status"
    ];
    const changes = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
    const item = await Item.findByIdAndUpdate(req.params.id, changes, {
      new: true, runValidators: true
    });
    if (!item) return res.status(404).json({ message: "Report not found." });
    res.json({ message: "Report updated.", item });
  } catch (error) {
    if (error.name === "ValidationError") return res.status(400).json({ message: error.message });
    next(error);
  }
}

export async function deleteItem(req, res, next) {
  try {
    if (!validId(req.params.id)) return res.status(400).json({ message: "Invalid item id." });
    const item = await Item.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: "Report not found." });
    res.json({ message: "Report deleted." });
  } catch (error) {
    next(error);
  }
}
