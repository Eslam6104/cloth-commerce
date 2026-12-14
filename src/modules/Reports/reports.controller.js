import Order from "../../models/orders.model.js";
import { User } from "../../models/user.model.js";
import AppError from "../../utils/AppError.util.js";
import CatchAsync from "../../utils/CatchAscync.util.js";

const DATE_FORMATS = {
    day: "%Y-%m-%d",
    month: "%Y-%m",
    year: "%Y"
};

export const getSystemReport = CatchAsync(async (req, res) => {
    const period = req.query.period || "month";
    const format = DATE_FORMATS[period];
    if (!format) {
        throw new AppError("Invalid period. Use 'day', 'month', or 'year'", 400);
    }

    const matchStage = {};
    if (req.query.from || req.query.to) {
        matchStage.createdAt = {};
        if (req.query.from) matchStage.createdAt.$gte = new Date(req.query.from);
        if (req.query.to) matchStage.createdAt.$lte = new Date(req.query.to);
    }

    const [ordersReport, usersReport] = await Promise.all([
        Order.aggregate([
            { $match: matchStage },
            {
                $group: {
                    _id: { $dateToString: { format, date: "$createdAt" } },
                    totalOrders: { $sum: 1 },
                    totalRevenue: {
                        $sum: {
                            $cond: [
                                { $in: ["$status", ["rejected", "cancelledByUser", "cancelledByAdmin", "refunded"]] },
                                0,
                                "$totalPrice"
                            ]
                        }
                    }
                }
            },
            { $sort: { _id: 1 } }
        ]),
        User.aggregate([
            { $match: matchStage },
            {
                $group: {
                    _id: { $dateToString: { format, date: "$createdAt" } },
                    newUsers: { $sum: 1 }
                }
            },
            { $sort: { _id: 1 } }
        ])
    ]);

    res.status(200).json({
        message: "Report generated successfully",
        period,
        ordersReport,
        usersReport
    });
});
