//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// src/products/controllers/productController.js
import {PrincipalProduct,Product,Excipient,
  Substance,
  Indication
} from "../models/index.js";
import sequelize from "../../../config/db.js";

import { createPrincipalProductService,updatePrincipalProductService,getProductInfoByAccountId,deletePrincipalProductById } from "../services/ProductService.js";


// ✅ CREATE — Principal Product + related tables
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

export const createPrincipalProduct = async (req, res) => {
  const transaction = await sequelize.transaction();
  try {
    const { accountId } = req.params;
    const createdPrincipal = await createPrincipalProductService(req.body, accountId, transaction);
    await transaction.commit();

    res.status(201).json({
      status: "success",
      message: "Principal product created successfully",
      data: createdPrincipal,
    });
  } catch (error) {
    await transaction.rollback();
    console.error("Error creating principal product:", error);
    res.status(500).json({
      status: "error",
      message: "Failed to create principal product",
      error: error.message,
    });
  }
};



// ✅ READ — Get product info with all relationships
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>

// src/controllers/productController.js

// src/products/controllers/productController.js


export const getProductInfo = async (req, res) => {
  try {
    const { accountId, principalProductId } = req.params;
    const productInfo = await getProductInfoByAccountId(accountId, principalProductId);

    if (!productInfo) {
      return res.status(404).json({
        status: "error",
        message: "Principal product not found",
      });
    }

    res.status(200).json({
       productInfo,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Failed to fetch product info",
      error: error.message,
    });
  }
};


//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
// DELETE: /api/accounts/:accountId/principal-products/:principalProductId
/**
 * Controller for deleting a Principal Product and its related data.
 */
export const deletePrincipalProduct = async (req, res) => {
  try {
    const { accountId, principalProductId } = req.params;

    const result = await deletePrincipalProductById(accountId, principalProductId);

    return res.status(200).json({
      status: "success",
      message: result.message,
      isActive:false
    });
  } catch (error) {
    console.error("Error deleting principal product:", error);

    return res.status(error.statusCode || 500).json({
      status: "error",
      message: error.message || "Error deleting principal product",
    });
  }
};

// PUT >>> Updating the data
//>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>
/**
 * Controller for updating PrincipalProduct and related entities.
 */

export const updatePrincipalProduct = async (req, res) => {
  const transaction = await sequelize.transaction();

  try {
    const { accountId, principalProductId } = req.params;
    const updatedData = req.body;

    console.log("Incoming Update Request:", {
      accountId,
      principalProductId,
      data: updatedData,
    });

    const updatedPrincipal = await updatePrincipalProductService(
      accountId,
      principalProductId,
      updatedData,
      transaction
    );

    await transaction.commit();

    res.status(200).json({
      status: "success",
      message: "Principal product updated successfully",
      data: updatedPrincipal,
    });
  } catch (error) {
    await transaction.rollback();
    console.error("❌ Update failed:", error);
    res.status(500).json({
      status: "error",
      message: "Failed to update principal product",
      error: error.message,
    });
  }
};
