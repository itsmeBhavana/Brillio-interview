import { StatusCodes } from "http-status-codes";
import ProductService from "../services/product_service";
import SampleStoreRepository from "../repositories/sample_store_repository";

const productService = new ProductService(new SampleStoreRepository());

async function create_product(req, res) {
  try {
    const response = await productService.createProduct(req.body);
    return res.status(StatusCodes.CREATED).json({
      success: true,
      error: {},
      message: "CREATED",
      data: response,
    });
  } catch (err) {
    console.log("Something went wrong", err);
  }
}

async function get_products(req, res) {
  try {
    const response = await productService.getProducts();
    res.status(StatusCodes.OK).json({
      success: true,
      error: {},
      message: "Products fetched successfull",
      data: response,
    });
  } catch (err) {
    console.log("Something went wrong");
  }
}

async function get_product(req, res) {
  try {
    const response = await productService.getProduct(req.params.id);
    res.status(StatusCodes.OK).json({
      success: true,
      error: {},
      message: "Product fetched successfully",
      data: response,
    })
  } catch(err) {
    console.log('Something went wrong');
  }
}

async function update_product(req, res) {
  try {
    const response = await productService.getProduct(req.params.id);
    res.status(StatusCodes.OK).json({
      success: true,
      error: {},
      message: "Product fetched successfully",
      data: response,
    })
  } catch(err) {
    console.log('Something went wrong');
  }
}

async function delete_product(req, res) {
  try {
    const response = await productService.getProduct(req.params.id);
    res.status(StatusCodes.OK).json({
      success: true,
      error: {},
      message: "Product fetched successfully",
      data: response,
    })
  } catch(err) {
    console.log('Something went wrong');
  }
}

module.exports = { create_product, get_products, get_product, update_product, delete_product };
