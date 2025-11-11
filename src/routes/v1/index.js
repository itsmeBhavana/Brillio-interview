import express from "express";
const v1_router = express.Router();
import productRouter from "./product_router";
v1_router.use("/products", productRouter);

export default productRouter;
