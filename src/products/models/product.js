/*import { DataTypes } from "sequelize";
import sequelize from "../../../config/db.js";

const Product = sequelize.define("Product", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  accountId: { type: DataTypes.INTEGER, allowNull: false },
  principalProductName: { type: DataTypes.STRING, allowNull: false },
  price: { type: DataTypes.FLOAT },
  description: { type: DataTypes.STRING }
});

export default Product; */ 


// src/products/models/Product.js
import { DataTypes } from "sequelize";
import sequelize from "../../../config/db.js";

const Product = sequelize.define("Product", {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  principalProductId: { type: DataTypes.INTEGER, allowNull: false },
  productName: { type: DataTypes.STRING, allowNull: false },
  dosageForm: { type: DataTypes.STRING },
  productManufacturerName: { type: DataTypes.STRING },
  //modifiedBy: { type: DataTypes.STRING },
  isActive:  {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true, // static default value
  },
},
{
     tableName: "Products", // ✅ Explicitly match DB table
     createdAt: "createdUpdatedDateTime",
     updatedAt: "lastUpdatedDateTime",
     timestamps: true,            //  // ✅ Keep createdAt & updatedAt
     timezone: "+00:00",         // 👇 Force UTC storage   
  });

export default Product;


