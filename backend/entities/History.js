const EntitySchema = require("typeorm").EntitySchema;

module.exports = new EntitySchema({
    name: "History",
    tableName: "user_histories",
    columns: {
        id: {
            primary: true,
            type: "int",
            generated: true
        },
        fileName: {
            name: "file_name",
            type: "varchar"
        },
        data: {
            type: "jsonb",
            nullable: false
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