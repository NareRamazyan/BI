// backend/controllers/dataController.js

const dataService = require('../services/dataService'); // Համոզվիր, որ ուղին ճիշտ է

exports.saveData = async (req, res, next) => {
    try {
        if (!req.userId) {
            const error = new Error("User ID missing");
            error.status = 401;
            throw error;
        }

        await dataService.saveUserTransactions(req.userId, req.body.transactions);
        res.json({ message: "Saved" });

    } catch (err) {
        next(err);
    }
};

exports.getData = async (req, res, next) => {
    try {
        if (!req.userId) {
            const error = new Error("User ID missing");
            error.status = 401;
            throw error;
        }

        // Վերցնում ենք ֆիլտրերը URL-ի query-ից
        const filters = {
            startDate: req.query.startDate,
            endDate: req.query.endDate,
            type: req.query.type,
            category: req.query.category
        };

        // Փոխանցում ենք սերվիսին թե՛ userId-ն, թե՛ ֆիլտրերը
        const data = await dataService.getUserTransactions(req.userId, filters);
        
        res.json(data);
    } catch (err) {
        next(err);
    }
};