

import { log } from "reporting-labs";
import {test,expect} from "../src/fixtures/pagefixtures.js";
import checkoutData  from "../src/testData/checkoutData.json" with{type:'json'};

test.beforeEach(async({loginPage,inventoryPage,cartPage,checkoutPage})=>{
//user must be login
await loginPage.doLogin(process.env.APPUSERNAME!,process.env.APPPASSWORD!);
//product should be added intocart
await inventoryPage.addProductToCart(process.env.PRODUCTNAME!);
//open cart page-->click on checkout button
await cartPage.navigateToCartPage();
await cartPage.clickCheckoutButton();
await checkoutPage.enterUserDetails(checkoutData.customer.firstname,checkoutData.customer.lastname,checkoutData.customer.postalcode);
await checkoutPage.continueCheckout();
})

test("Test for get the product details from Overview page",async({overviewPage})=>{

    let productName=await overviewPage.getFinalProductDetails();
    expect(productName).toBeTruthy();
    console.log("Overview page product details: ",productName);
    

})

test("Test for Payment details",async({overviewPage})=>{

    let data=await overviewPage.getPaymentDetails();
    console.log(data);
    let amount=data[7];
    expect(data).toContain(amount);
    console.log("Amount data: "+amount);
    
    
})

test("Test for Complete purches with successMessage",async({overviewPage})=>{

    await overviewPage.completeProductPurches();
    let message=await overviewPage.getSuccessMessage();
    expect(message).toBe("Thank you for your order!");
    console.log("Process completed: ",message);
    
})