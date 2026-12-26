

import { assert } from "node:console";
import {test,expect} from "../src/fixtures/pagefixtures.js";
import { log } from "reporting-labs";

test.beforeEach(async({loginPage,inventoryPage})=>{
//user must be login
await loginPage.doLogin(process.env.APPUSERNAME!,process.env.APPPASSWORD!);

//product should be added intocart
await inventoryPage.addProductToCart(process.env.PRODUCTNAME!);

})

test("Test for count of total product from cart",async({cartPage})=>{

    await cartPage.navigateToCartPage();
    let count=await cartPage.getCartProductCount();

    //assert
    //expect(count).toBeGreaterThanOrEqual(1);
    console.log("Total products added into Cart: "+count);
    
})

test("Test for get the cart product detials",async({cartPage,page})=>{

    await cartPage.navigateToCartPage();
    let productName:string=await cartPage.getCartProductDetails();

    expect(productName).toContain("Sauce Labs");
    console.log("Products added into cart: "+productName);
    


})

test("Test for remove product",async({cartPage})=>{

    await cartPage.navigateToCartPage();
    await cartPage.removeProduct();
    expect(await cartPage.getCartProductCount()).toBe(0);
    console.log("Product removed from cart!");
    
})

test("Test for Continue shopping button feature",async({cartPage,page})=>{

    await cartPage.navigateToCartPage();

    await cartPage.clickContionueShopping();

    await expect(page).toHaveURL(/inventory\.html/);
    console.log("User navigated to Inventory page!");
    
})

test("Test for Checkout button functinality",async({page,cartPage})=>{

    await cartPage.navigateToCartPage();
    await cartPage.clickCheckoutButton();
    await page.waitForTimeout(1000);
   // expect(await cartPage.getCheckoutPageHeadingText()).toContain("Your");
    console.log("User navigated to Checkout page!");
    
})