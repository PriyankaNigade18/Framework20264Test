
//AAA: Arrange(precondition)====>action(act on locator)=====>assertion(validation)

import {test,expect} from "@playwright/test"
import {LoginPage} from "../src/pages/LoginPage.js";


let loginPage:LoginPage;

//beforeEach(): this will run before every test case
test.beforeEach(async({page})=>{
     loginPage=new LoginPage(page);
    await loginPage.goToLoginPage();
})


test("Test for validate Url",async({page})=>{

let appUrl=await loginPage.getPageUrl();
expect(appUrl).toBe("https://www.saucedemo.com/");
console.log("Current url is: "+appUrl);

})


test("Test for Login Page title",async({page})=>{

let appTitle=await loginPage.getPageTitle();
//expect(appTitle).toBe("Swag Labs");
await expect(page).toHaveTitle("Swag Labs");
console.log("Login page title matched: "+appTitle);

})

test("Test for Standard user login process",async({page})=>{
  
    // await loginPage.fillUserName("standard_user");
    // await loginPage.fillPassword("secret_sauce");
    // await loginPage.clickOnLoginButton();
    await loginPage.doLogin("standard_user","secret_sauce");
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    console.log("User login successfully and Navigated to inventory page!");
    

})