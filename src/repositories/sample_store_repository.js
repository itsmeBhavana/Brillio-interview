import axios from "axios";

class SampleStoreRespository {
  async getProducts() {
    try {
      const response = await axios.get("https://sampleapi.com/products");
      return response.data;
    } catch (err) {
      console.log(err);
    }
  }

  async getProduct(id) {
    try {
      const response = await axios.get(
        "https://sampleapi.com/products/" + id
      );
      return response.data;
    } catch (err) {
      console.log(err);
    }
  }

  async createProduct(product) {
    try {
      const response = await axios.post(
        "https://sampleapi.com/products/",
        product
      );
      return response.data;
    } catch (err) {
      console.log(err);
    }
  }

  async updateProduct(product) {
    try {
      const response = await axios.put(
        "https://sampleapi.com/product/:id",
        product
      );
      return response.data;
    } catch (err) {
      console.log(err);
    }
  }

  async deleteProduct(product) {
    try {
      const response = await axios.delete(
        "https://sampleapi.com/product/:id",
        product
      );
      return response.data;
    } catch (err) {
      console.log(err);
    }
  }
}

module.exports = SampleStoreRespository;
