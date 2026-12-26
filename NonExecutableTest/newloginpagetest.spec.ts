
import {test,expect} from "@playwright/test";
import {NewLoginPage} from "../src/pages/NewLoginPage.js";

test("Test for Login Functionality",async({page})=>{

    const loginPage=new NewLoginPage(page);
    await loginPage.gotoLoginPage();

    await loginPage.doLogin("standard_user","secret_sauce");

    //assert
    await expect(page).toHaveURL(/inventory/);


})
