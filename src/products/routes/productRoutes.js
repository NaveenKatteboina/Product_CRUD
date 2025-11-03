


// src/products/routes/productRoutes.js
import express from "express";
import {
  getProductInfo,
  createPrincipalProduct,
  deletePrincipalProduct,
  updatePrincipalProduct // ✅ make sure this is imported
} from "../controllers/productController.js";

const router = express.Router();

// Fetch full product structure
router.get("/:accountId/edit/:principalProductId", getProductInfo);

// Create full product structure
router.post("/:accountId/create", createPrincipalProduct);

router.delete("/:accountId/delete/:principalProductId", deletePrincipalProduct);

router.put("/:accountId/update/:principalProductId",updatePrincipalProduct);


export default router;

