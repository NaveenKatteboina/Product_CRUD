// src/products/models/Indication.js
import { DataTypes } from "sequelize";
import sequelize from "../../../config/db.js";

const Indication = sequelize.define("Indication", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  principalProductId: { type: DataTypes.INTEGER, allowNull: false },
  indicationNo: { type: DataTypes.INTEGER },
  indicationName: { type: DataTypes.STRING },
  //modifiedBy: { type: DataTypes.STRING },
  isActive:  {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true, // static default value
  },
},
{
     tableName: "Indications", // ✅ Explicitly match DB table
     createdAt: "createdUpdatedDateTime",
     updatedAt: "lastUpdatedDateTime",
     timestamps: true,            //  // ✅ Keep createdAt & updatedAt
     timezone: "+00:00",         // 👇 Force UTC storage   
  });

export default Indication;
