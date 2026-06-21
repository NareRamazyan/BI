const dataSource = require('../config/db');

exports.saveUserTransactions = async (userId, transactions) => {
    const queryRunner = dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
        await queryRunner.query('DELETE FROM transactions WHERE user_id = $1', [userId]);

        for (let t of transactions) {
            const revenue = parseFloat(t.revenue) || 0;
            const expense = parseFloat(t.expense) || 0;
            const finalAmount = revenue > 0 ? revenue : expense;
            
            const month = t.month || 'Անհայտ';
            const category = t.category || 'Ընդհանուր';

            await queryRunner.query(
                `INSERT INTO transactions (user_id, amount, description, type, created_at) 
                 VALUES ($1, $2, $3, $4, $5)`,
                [
                    userId,
                    finalAmount,
                    `${month}|${category}`,
                    revenue > 0 ? 'income' : 'expense',
                    t.date ? new Date(t.date) : new Date()
                ]
            );
        }

        await queryRunner.commitTransaction();
        return { success: true };
    } catch (err) {
        await queryRunner.rollbackTransaction();
        console.error("Database Transaction Error:", err.message);
        throw err;
    } finally {
        await queryRunner.release();
    }
};

exports.getUserTransactions = async (userId, filters = {}) => {
    const { startDate, endDate, type, category } = filters;
    
    let query = `
        SELECT 
            id,
            created_at as date, 
            split_part(description, '|', 1) as month,
            split_part(description, '|', 2) as category,
            CASE WHEN type = 'income' THEN amount ELSE 0 END as revenue,
            CASE WHEN type = 'expense' THEN amount ELSE 0 END as expense,
            type
        FROM transactions 
        WHERE user_id = $1
    `;

    const params = [userId];

    // Եթե կա ընտրված սկզբնաժամկետ
    if (startDate) {
        params.push(startDate);
        query += ` AND created_at >= $${params.length}`;
    }

    // Եթե կա ընտրված վերջնաժամկետ
    if (endDate) {
        params.push(endDate);
        query += ` AND created_at <= $${params.length}`;
    }

    // Եթե ընտրված է տիպը (income կամ expense)
    if (type) {
        params.push(type);
        query += ` AND type = $${params.length}`;
    }

    // Եթե գրված է կատեգորիա (քանի որ այն description-ի մեջ է)
    if (category) {
        params.push(`%|${category}%`);
        query += ` AND description LIKE $${params.length}`;
    }

    query += ` ORDER BY created_at DESC`;

    const result = await dataSource.query(query, params);
    return result;
};