/*// src/products/models/index.js
import sequelize from "../../../config/db.js";
import PrincipalProduct from "./PrincipalProduct.js";
import Product from "./Product.js";
import Excipient from "./Excipient.js";
import Substance from "./Substance.js";
import Indication from "./Indication.js";

// PrincipalProduct ↔ Product
PrincipalProduct.hasMany(Product, { foreignKey: "principalProductId", as: "products" });
Product.belongsTo(PrincipalProduct, { foreignKey: "principalProductId", as: "principalProduct" });

// Product ↔ Excipient
Product.hasMany(Excipient, { foreignKey: "productId", as: "excipients" });
Excipient.belongsTo(Product, { foreignKey: "productId", as: "product" });

// PrincipalProduct ↔ Substance
PrincipalProduct.hasMany(Substance, { foreignKey: "principalProductId", as: "substances" });
Substance.belongsTo(PrincipalProduct, { foreignKey: "principalProductId", as: "principalProduct" });

// PrincipalProduct ↔ Indication
PrincipalProduct.hasMany(Indication, { foreignKey: "principalProductId", as: "indications" });
Indication.belongsTo(PrincipalProduct, { foreignKey: "principalProductId", as: "principalProduct" });

export { sequelize, PrincipalProduct, Product, Excipient, Substance, Indication };*/


import PrincipalProduct from "./PrincipalProduct.js";
import Product from "./Product.js";
import Substance from "./Substance.js";
import Indication from "./Indication.js";
import Excipient from "./Excipient.js";
import sequelize from "../../../config/db.js";

// 🟢 1. One PrincipalProduct → Many Products
PrincipalProduct.hasMany(Product, {
  foreignKey: "principalProductId",
  as: "products",  // lowercase alias
  onDelete: "CASCADE",
  hooks: true,
});

Product.belongsTo(PrincipalProduct, {
  foreignKey: "principalProductId",
  as: "principalProduct",
});

// 🟢 2. One PrincipalProduct → Many Substances
PrincipalProduct.hasMany(Substance, {
  foreignKey: "principalProductId",
  as: "substances",
  onDelete: "CASCADE",
  hooks: true,
});

Substance.belongsTo(PrincipalProduct, {
  foreignKey: "principalProductId",
  as: "principalProduct",
});

// 🟢 3. One PrincipalProduct → Many Indications
PrincipalProduct.hasMany(Indication, {
  foreignKey: "principalProductId",
  as: "indications",
  onDelete: "CASCADE",
  hooks: true,
});

Indication.belongsTo(PrincipalProduct, {
  foreignKey: "principalProductId",
  as: "principalProduct",
});

// 🟢 4. One Product → Many Excipients
Product.hasMany(Excipient, {
  foreignKey: "productId",
  as: "excipients",
  onDelete: "CASCADE",
  hooks: true,
});

Excipient.belongsTo(Product, {
  foreignKey: "productId",
  as: "product",
});

export {
  sequelize,
  PrincipalProduct,
  Product,
  Substance,
  Indication,
  Excipient,
};
