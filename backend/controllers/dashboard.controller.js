import Item from "../models/Item.js";

export async function getDashboard(req, res, next) {
  try {
    const [totalReports, totalLostItems, totalFoundItems, totalOpenReports, totalReturnedItems] =
      await Promise.all([
        Item.countDocuments(),
        Item.countDocuments({ reportType: "Lost" }),
        Item.countDocuments({ reportType: "Found" }),
        Item.countDocuments({ status: "Open" }),
        Item.countDocuments({ status: "Returned" })
      ]);

    res.json({ totalReports, totalLostItems, totalFoundItems, totalOpenReports, totalReturnedItems });
  } catch (error) {
    next(error);
  }
}
