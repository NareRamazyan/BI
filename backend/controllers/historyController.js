const historyService = require('../services/historyService');

exports.uploadFile = async (req, res, next) => {
    try {
        const { fileName, data } = req.body;
        
        if (!data || !Array.isArray(data) || data.length === 0) {
            return res.status(400).json({ message: "No transactions found in the request" });
        }

        const result = await historyService.saveUserHistory(req.userId, fileName, data);
        res.status(201).json(result);
    } catch (err) {
        next(err);
    }
};

exports.getHistory = async (req, res, next) => {
    try {
        const history = await historyService.getUserHistories(req.userId);
        res.json(history);
    } catch (err) {
        next(err);
    }
};

exports.removeHistory = async (req, res, next) => {
    try {
        await historyService.deleteHistory(req.userId, req.params.id);
        res.json({ message: "Deleted" });
    } catch (err) {
        next(err);
    }
};