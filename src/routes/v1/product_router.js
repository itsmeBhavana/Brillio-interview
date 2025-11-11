import express from "express";

const productRouter = express.Router();
import {create_product, get_product, get_products, update_products, delete_product} from ("../../controllers/product_controller");

productRouter.post("/", createProductValidator, create_product);
productRouter.get("/", get_products);
productRouter.get("/:id", get_product);
productRouter.put("/:id", update_products);
productRouter.delete("/:id", delete_product);

export default productRouter;
