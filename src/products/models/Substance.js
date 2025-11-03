// src/products/models/Substance.js
import { DataTypes } from "sequelize";
import sequelize from "../../../config/db.js";

const Substance = sequelize.define("Substance", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  principalProductId: { type: DataTypes.INTEGER, allowNull: false },
  substanceNo: { type: DataTypes.INTEGER },
  substanceName: { type: DataTypes.STRING },
  substanceManufacturerName: { type: DataTypes.STRING },
  //modifiedBy: { type: DataTypes.STRING },
  isActive:  {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true, // static default value
  },
},
{
     tableName: "Substances", // ✅ Explicitly match DB table
     createdAt: "createdUpdatedDateTime",
     updatedAt: "lastUpdatedDateTime",
     timestamps: true,            //  // ✅ Keep createdAt & updatedAt
     timezone: "+00:00",         // 👇 Force UTC storage   
  });

export default Substance;
