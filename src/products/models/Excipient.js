// src/products/models/Excipient.js
import { DataTypes } from "sequelize";
import sequelize from "../../../config/db.js";

const Excipient = sequelize.define("Excipient", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  productId: { type: DataTypes.INTEGER, allowNull: false },
  excipientNo: { type: DataTypes.INTEGER },
  excipientName: { type: DataTypes.STRING },
 // modifiedBy: { type: DataTypes.STRING },
  isActive:  {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true, // static default value
  },
},
{
     tableName: "Excipients", // ✅ Explicitly match DB table
     createdAt: "createdUpdatedDateTime",
     updatedAt: "lastUpdatedDateTime",
     timestamps: true,            //  // ✅ Keep createdAt & updatedAt
     timezone: "+00:00",         // 👇 Force UTC storage   
  });

export default Excipient;
