const mongoose = require("mongoose");
const productService = require("../controllers/product.controller");
const productinsert = require("../models/product.model");

//afterEach(()=>{})
beforeEach(async()=>{
  await productinsert.deleteMany({});
})
afterAll(async()=>{
  await productinsert.deleteMany({});
})
//beforeEachAll(()=>{})
require("dotenv").config();

mongoose.connect(process.env.MONGODB_URI);

/* Testing the API endpoints. */
// describe("GET /api/products", () => {
//   it("should return 0 products", async () => {
//     const res = await productService.getProducts();
//     expect(res.length).toBe(0);
//   });
//   it("should return 1 product", async () => {
//     //insert inside DB
//     await productinsert.insertMany([{name:'TV',price:10000, description:'vnks'}])
//     const res = await productService.getProducts();
//     expect(res.length).toBe(1);
//     //expect(res[0]).toEqual({name:'TV'}); //many properties
//     expect(res[0]).toMatchObject({name:'TV'});
   
//   });
// });

describe("creat product", () => {
  it("should create product with title phone", async () => {
    await productService.createProduct({name:'phone', price: 5000});
    const pro = await productinsert.find({});
    expect(pro.length).toBe(1);
    expect(pro[0]).toMatchObject({name:'phone'});

  });
  
});

