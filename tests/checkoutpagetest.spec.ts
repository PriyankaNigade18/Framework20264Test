


import {test,expect} from "../src/fixtures/pagefixtures.js";
import checkoutData from "../src/testData/checkoutData.json" with {type:'json'};


test.beforeEach(async({loginPage,inventoryPage,cartPage})=>{
//user must be login
await loginPage.doLogin(process.env.APPUSERNAME!,process.env.APPPASSWORD!);
//product should be added intocart
await inventoryPage.addProductToCart(process.env.PRODUCTNAME!);
//open cart page-->click on checkout button
await cartPage.navigateToCartPage();
await cartPage.clickCheckoutButton();
})

test("Test for Checkout Process",async({checkoutPage,page})=>{
await checkoutPage.enterUserDetails(checkoutData.customer.firstname,checkoutData.customer.lastname,checkoutData.customer.postalcode);
await checkoutPage.continueCheckout();
await expect(page).toHaveURL(/checkout\-step\-two\.html/);
console.log("User Navigated to Checkout step two page!");

})

test("Test for cancel checkout process",async({checkoutPage,page})=>{

    await checkoutPage.clickOnCancelButton();
    await expect(page).toHaveURL(/cart\.html/);
    console.log("Check out process cancel and user navigated to cartpage!");
    
})