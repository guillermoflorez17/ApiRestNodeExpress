import { DataTypes } from "sequelize";
import { sequelize } from "../config/db.js";

export const Categorias = sequelize.define("Categorias", {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  }
}, {
  tableName: "categorias",
  timestamps: true
});
