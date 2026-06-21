const AppDataSource = require("../config/db");

const saveUserHistory = async (userId, fileName, transactions) => {
    const historyRepository = AppDataSource.getRepository("user_histories");
    
    const newHistory = historyRepository.create({
        userId: userId,
        fileName: fileName,
        data: transactions,
        createdAt: new Date()
    });

    return await historyRepository.save(newHistory);
};

const getUserHistories = async (userId) => {
    const historyRepository = AppDataSource.getRepository("user_histories");
    return await historyRepository.find({
        where: { userId: userId },
        order: { createdAt: "DESC" }
    });
};

const deleteHistory = async (userId, id) => {
    const historyRepository = AppDataSource.getRepository("user_histories");
    return await historyRepository.delete({ 
        id: id, 
        userId: userId 
    });
};

const getDashboardData = async (userId) => {
    const historyRepository = AppDataSource.getRepository("user_histories");
    const histories = await historyRepository.find({
        where: { userId: userId }
    });

    return histories.flatMap(h => h.data || []);
};

module.exports = { 
    saveUserHistory, 
    getUserHistories, 
    deleteHistory,
    getDashboardData
};