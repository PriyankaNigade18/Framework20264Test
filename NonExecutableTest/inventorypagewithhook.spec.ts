

//AAA

import {test,expect} from "@playwright/test";
import { LoginPage } from "../src/pages/LoginPage.js";
import {InventoryPage} from "../src/pages/InventoryPage.js";
import { log } from "console";

let loginPage:LoginPage;
let inventoryPage:InventoryPage;

test.beforeEach(async({page})=>{
loginPage=new LoginPage(page);
await loginPage.goToLoginPage();
await loginPage.doLogin("standard_user","secret_sauce");
inventoryPage=new InventoryPage(page);
})



test("Test for Total products from Inventory",async({page})=>{

    let totalProducts=await inventoryPage.getProductCount();
    expect(totalProducts).toBe(6);
    console.log("Total Products are: "+totalProducts);
    
})

test("Test for Product details",async({page})=>{

    let allProducts=await inventoryPage.printProductDetails();
    console.log(allProducts);
    expect(allProducts).toContain("Sauce Labs Bolt T-Shirt");
    console.log("Product Found!");
})

test("Test for Adding product into Cart",async({page})=>{

   await inventoryPage.addProductToCart("Sauce Labs Bolt T-Shirt");
    let pageUrl=await loginPage.getPageUrl();
   //url inventory-item
   console.log(pageUrl);
      await expect(page).toHaveURL(/inventory\-item/);
    console.log("InventoryPage url matched!");
   
})