const { DataSource } = require("typeorm");
require("dotenv").config();
const UserEntity = require("../entities/User");
const TransactionEntity = require("../entities/Transaction");
const HistoryEntity = require("../entities/History");

const AppDataSource = new DataSource({
    type: "postgres",
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    synchronize: true,
    logging: true,
    entities: [UserEntity, TransactionEntity, HistoryEntity],
});

AppDataSource.initialize()
    .then(() => {
        console.log("Data Source has been initialized! (TypeORM)");
    })
    .catch((err) => {
        console.error("Error during Data Source initialization", err);
    });

module.exports = AppDataSource;