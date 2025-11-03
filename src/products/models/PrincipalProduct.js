// src/products/models/PrincipalProduct.js
import { DataTypes } from "sequelize";
import sequelize from "../../../config/db.js";

const PrincipalProduct = sequelize.define("PrincipalProduct", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  accountId: { type: DataTypes.INTEGER, allowNull: false },
  principalProductName: { type: DataTypes.STRING, allowNull: false },
  brandName: { type: DataTypes.STRING },
 // modifiedBy: { type: DataTypes.STRING },
 isActive:  {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true, // static default value
  },
},
 {
     tableName: "PrincipalProducts", // ✅ Explicitly match DB table
     createdAt: "createdUpdatedDateTime",
     updatedAt: "lastUpdatedDateTime",
     timestamps: true,            //  // ✅ Keep createdAt & updatedAt
     timezone: "+00:00",         // 👇 Force UTC storage   
  }
);

export default PrincipalProduct;
