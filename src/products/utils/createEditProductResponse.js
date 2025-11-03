/*export const createEditProductResponse = (product) => {
  return {
    principalProductId: product.id,
    principalProductName: product.principalProductName,
    brandName: product.brandName,
    createdDateTime: product.createdAt,
    modifiedBy: product.modifiedBy,
    lastUpdatedDateTime: product.updatedAt,
    // ✅ include all related products here
    products: product.products?.map((p) => ({
      productId: p.productId,
      productName: p.productName,
      dosageForm: p.dosageForm,
      productManufacturerName: p.productManufacturerName,
      price: p.price,
      createdDateTime: p.createdDateTime,
      modifiedBy: p.modifiedBy,
      lastUpdatedDateTime: p.lastUpdatedDateTime
    })) || [],
    message: "Product fetched successfully"
  };
};*/

export const createEditProductResponse = (product) => {
  return {
    principalProductId: product.id, // or product.principalProductId if that’s the actual column
    accountId: product.accountId,
    principalProductName: product.principalProductName,
    brandName: product.brandName,
    createdDateTime: product.createdAt,
    modifiedBy: product.modifiedBy,
    lastUpdatedDateTime: product.updatedAt,

    // ✅ include related products with their excipients
    products: product.products?.map((p) => ({
      productId: p.productId,
      productName: p.productName,
      dosageForm: p.dosageForm,
      productManufacturerName: p.productManufacturerName,
      price: p.price,
      createdDateTime: p.createdDateTime,
      modifiedBy: p.modifiedBy,
      lastUpdatedDateTime: p.lastUpdatedDateTime,
      
      // nested excipients
      excipients: p.excipients?.map((e) => ({
        excipientId: e.excipientId,
        excipientName: e.excipientName,
        excipientType: e.excipientType,
        createdDateTime: e.createdDateTime,
        modifiedBy: e.modifiedBy,
        lastUpdatedDateTime: e.lastUpdatedDateTime
      })) || []
    })) || [],

    // ✅ include all related substances
    substances: product.substances?.map((s) => ({
      substanceId: s.substanceId,
      substanceName: s.substanceName,
      strength: s.strength,
      strengthUnit: s.strengthUnit,
      createdDateTime: s.createdDateTime,
      modifiedBy: s.modifiedBy,
      lastUpdatedDateTime: s.lastUpdatedDateTime
    })) || [],

    // ✅ include all related indications
    indications: product.indications?.map((i) => ({
      indicationId: i.indicationId,
      indicationName: i.indicationName,
      description: i.description,
      createdDateTime: i.createdDateTime,
      modifiedBy: i.modifiedBy,
      lastUpdatedDateTime: i.lastUpdatedDateTime
    })) || [],

    message: "Product fetched successfully"
  };
};
