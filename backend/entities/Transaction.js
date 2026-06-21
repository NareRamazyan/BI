const EntitySchema = require("typeorm").EntitySchema;

module.exports = new EntitySchema({
    name: "Transaction",
    tableName: "transactions",
    columns: {
        id: {
            primary: true,
            type: "int",
            generated: true
        },
        amount: {
            type: "decimal",
            precision: 10,
            scale: 2
        },
        description: {
            type: "varchar",
            nullable: true 
        },
        type: {
            type: "varchar",
            default: "income"
        },
        createdAt: {
            name: "created_at", 
            type: "timestamp",
            createDate: true
        },
        userId: {
            name: "user_id", 
            type: "int"
        }
    },
    relations: {
        user: {
            target: "User",
            type: "many-to-one",
            joinColumn: { name: "user_id" }, 
            onDelete: "CASCADE"
        }
    }
});