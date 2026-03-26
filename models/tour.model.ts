import { DataTypes } from "sequelize";
import sequelize from "../config/database";

const Tuor = sequelize.define("tuor", {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    title: {
        type: DataTypes.STRING(255),
        allowNull: false,
    },
    code: {
        type: DataTypes.STRING(10)
    },
    price: {
        type: DataTypes.INTEGER
    },
    images: {
        type: DataTypes.TEXT("long")
    },
    information: {
        type: DataTypes.TEXT("long")
    },
    discount: {
        type: DataTypes.INTEGER
    },
    schedule: {
        type: DataTypes.TEXT("long")
    },
    timeStart: {
        type: DataTypes.DATE
    },
    stock: {
        type: DataTypes.INTEGER
    },
    status: {
        type: DataTypes.STRING(20)
    },
    position: {
        type: DataTypes.INTEGER
    },
    slug: {
        type: DataTypes.STRING(255),
        allowNull: false
    },

    deleted: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },

    deletedAt: {
        type: DataTypes.DATE
    },

}, {
    tableName: "tours",
    timestamps: true // tự động quản lý 2 cái trường createAt và updateAt

})

export default Tuor;
