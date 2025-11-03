/*import Product from "../models/product.js";
import { Op } from "sequelize";

export const getProductInfoByAccountId = async (accountId, principalProductId) => {
  let where = { accountId };
  let where = 

  if (search && search.trim()) {
    where.principalProductName = { [Op.like]: `%${search.trim()}%` };
  }

  const products = await Product.findAll({
    where,
    order: [["principalProductName", "ASC"]]
  });

  return products;
};
*/

//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// ✅ Import models
import { PrincipalProduct, Product, Excipient, Substance, Indication } from "../models/index.js";
import { createEditProductResponse } from "../utils/createEditProductResponse.js";
import sequelize from "../../../config/db.js";



// ✅ READ — Get Product Info by Account ID and Principal Product ID
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
// src/services/productService.js

/**
 * Fetch all product info for a given account and principal product
 */
export const getProductInfoByAccountId = async (accountId, principalProductId) => {
  try {
    const productInfo = await PrincipalProduct.findOne({
      where: { id: principalProductId, accountId },
      include: [
        {
          model: Product,
          as: "products",
          attributes: [
            "id",
            "productName",
            "dosageForm",
            "productManufacturerName",
            //"modifiedBy",
            "isActive",
            "createdUpdatedDateTime",
            "lastUpdatedDateTime",
          ],
          include: [
            {
              model: Excipient,
              as: "excipients",
              attributes: [
                "id",
                "excipientNo",
                "excipientName",
               // "modifiedBy",
                "isActive",
                "createdUpdatedDateTime",
                "lastUpdatedDateTime",
              ],
            },
          ],
        },
        {
          model: Substance,
          as: "substances",
          attributes: [
            "id",
            "substanceNo",
            "substanceName",
            "substanceManufacturerName",
            //"modifiedBy",
             "isActive",
            "createdUpdatedDateTime",
            "lastUpdatedDateTime",
          ],
        },
        {
          model: Indication,
          as: "indications",
          attributes: [
            "id",
            "indicationNo",
            "indicationName",
            //"modifiedBy",
             "isActive",
            "createdUpdatedDateTime",
            "lastUpdatedDateTime",
          ],
        },
      ],
    });

    return productInfo;
  } catch (error) {
    console.error("Error fetching product info:", error);
    throw error;
  }
};



// ✅ CREATE — Add new Principal Product with related data
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
// src/products/services/productService.js
export const createPrincipalProductService = async (data, accountId, transaction) => {
  const {
    principalProductName,
    brandName,
    products,
    substances,
    indications,
  } = data;

  // Step 1️⃣: Create Principal Product
  const principal = await PrincipalProduct.create(
    {
      accountId,
      principalProductName,
      brandName,
      isActive: true,
    },
    { transaction }
  );

  // Step 2️⃣: Create Products + Excipients
  if (products && products.length > 0) {
    for (const p of products) {
      const product = await Product.create(
        {
          principalProductId: principal.id,
          productName: p.productName,
          dosageForm: p.dosageForm,
          productManufacturerName: p.productManufacturerName,
          isActive: true,
        },
        { transaction }
      );

      if (p.excipients && p.excipients.length > 0) {
        for (const e of p.excipients) {
          await Excipient.create(
            {
              productId: product.id,
              excipientNo: e.excipientNo,
              excipientName: e.excipientName,
              isActive: true,
            },
            { transaction }
          );
        }
      }
    }
  }

  // Step 3️⃣: Create Substances
  if (substances && substances.length > 0) {
    for (const s of substances) {
      await Substance.create(
        {
          principalProductId: principal.id,
          substanceNo: s.substanceNo,
          substanceName: s.substanceName,
          substanceManufacturerName: s.substanceManufacturerName,
          isActive: true,
        },
        { transaction }
      );
    }
  }

  // Step 4️⃣: Create Indications
  if (indications && indications.length > 0) {
    for (const i of indications) {
      await Indication.create(
        {
          principalProductId: principal.id,
          indicationNo: i.indicationNo,
          indicationName: i.indicationName,
          isActive: true,
        },
        { transaction }
      );
    }
  }

  // ✅ Step 5️⃣: Fetch Full Created Record (with isActive & associations)
  const createdPrincipal = await PrincipalProduct.findOne({
    where: { id: principal.id },
    include: [
      {
        model: Product,
        as: "products",
        include: [
          {
            model: Excipient,
            as: "excipients",
          },
        ],
      },
      {
        model: Substance,
        as: "substances",
      },
      {
        model: Indication,
        as: "indications",
      },
    ],
    transaction,
  });

  return createdPrincipal;
};

//updating the data 
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

/**
 * Service for updating a Principal Product and its related entities.
 */

export const updatePrincipalProductService = async (
  accountId,
  principalProductId,
  updatedData,
  transaction
) => {
  const {
    principalProductName,
    brandName,
    products,
    substances,
    indications,
  } = updatedData;

  // 1️⃣ Find and update main principal product
  const principal = await PrincipalProduct.findOne({
    where: { id: principalProductId, accountId },
  });

  if (!principal) throw new Error("Principal product not found");

  await principal.update(
    { principalProductName, brandName, isActive: true },
    { transaction }
  );

  // 2️⃣ Update or recreate products & excipients
  if (products && products.length > 0) {
    for (const p of products) {
      let product = await Product.findOne({
        where: { id: p.id, principalProductId },
      });

      if (product) {
        await product.update(
          {
            productName: p.productName,
            dosageForm: p.dosageForm,
            productManufacturerName: p.productManufacturerName,
            isActive: true,
          },
          { transaction }
        );
      } else {
        product = await Product.create(
          {
            principalProductId,
            productName: p.productName,
            dosageForm: p.dosageForm,
            productManufacturerName: p.productManufacturerName,
            isActive: true,
          },
          { transaction }
        );
      }

      // Update or recreate excipients
      if (p.excipients && p.excipients.length > 0) {
        for (const e of p.excipients) {
          let excipient = await Excipient.findOne({
            where: { id: e.id, productId: product.id },
          });

          if (excipient) {
            await excipient.update(
              {
                excipientNo: e.excipientNo,
                excipientName: e.excipientName,
                isActive: true,
              },
              { transaction }
            );
          } else {
            await Excipient.create(
              {
                productId: product.id,
                excipientNo: e.excipientNo,
                excipientName: e.excipientName,
                isActive: true,
              },
              { transaction }
            );
          }
        }
      }
    }
  }

  // 3️⃣ Update or create substances
  if (substances && substances.length > 0) {
    for (const s of substances) {
      let sub = await Substance.findOne({
        where: { id: s.id, principalProductId },
      });

      if (sub) {
        await sub.update(
          {
            substanceNo: s.substanceNo,
            substanceName: s.substanceName,
            substanceManufacturerName: s.substanceManufacturerName,
            isActive: true,
          },
          { transaction }
        );
      } else {
        await Substance.create(
          {
            principalProductId,
            substanceNo: s.substanceNo,
            substanceName: s.substanceName,
            substanceManufacturerName: s.substanceManufacturerName,
            isActive: true,
          },
          { transaction }
        );
      }
    }
  }

  // 4️⃣ Update or create indications
  if (indications && indications.length > 0) {
    for (const i of indications) {
      let ind = await Indication.findOne({
        where: { id: i.id, principalProductId },
      });

      if (ind) {
        await ind.update(
          {
            indicationNo: i.indicationNo,
            indicationName: i.indicationName,
            isActive: true,
          },
          { transaction }
        );
      } else {
        await Indication.create(
          {
            principalProductId,
            indicationNo: i.indicationNo,
            indicationName: i.indicationName,
            isActive: true,
          },
          { transaction }
        );
      }
    }
  }

  // 5️⃣ Fetch updated data in nested structure like POST response
  const updatedPrincipal = await PrincipalProduct.findOne({
    where: { id: principalProductId },
    include: [
      {
        model: Product,
        as: "products",
        attributes: ["productName", "dosageForm", "productManufacturerName", "isActive"],
        include: [
          {
            model: Excipient,
            as: "excipients",
            attributes: ["excipientNo", "excipientName", "isActive"],
          },
        ],
      },
      {
        model: Substance,
        as: "substances",
        attributes: ["substanceNo", "substanceName", "substanceManufacturerName", "isActive"],
      },
      {
        model: Indication,
        as: "indications",
        attributes: ["indicationNo", "indicationName", "isActive"],
      },
    ],
    transaction,
  });

  return updatedPrincipal;
};




// delete the data 
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>



/**
 * Deletes a Principal Product by accountId and principalProductId.
 * Automatically cascades to Products, Excipients, Substances, and Indications.
 */
export const deletePrincipalProductById = async (accountId, principalProductId) => {
  try {
    const principal = await PrincipalProduct.findOne({
      where: { id: principalProductId, accountId },
    });

    if (!principal) {
      const error = new Error("Principal product not found");
      error.statusCode = 404;
      throw error;
    }

    // This will trigger cascade deletion for all related child records
    await principal.destroy();

    return {
      message: "Principal product and all related records deleted successfully",
    };
  } catch (error) {
    console.error("Error in deletePrincipalProductById:", error);
    throw error;
  }
};


