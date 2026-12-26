
//To create your own fixture, use test.extend() to create a new test object that will include it.

import {test as base} from "@playwright/test";
import {LoginPage} from "../pages/LoginPage.js"
import {InventoryPage} from "../pages/InventoryPage.js";
import {CartPage} from "../pages/CartPage.js";
import {CheckoutPage} from "../pages/CheckoutPage.js";
import {OverviewPage} from "../pages/OverviewPage.js";


//define type of fixture
type pageFixtures={

    //fixturename:PageClassName
    loginPage:LoginPage,
    inventoryPage:InventoryPage,
    cartPage:CartPage,
    checkoutPage:CheckoutPage,
    overviewPage:OverviewPage


}


//Extends the test object by defining fixtures and/or options that can be used in the tests.
export const test=base.extend<pageFixtures>({

    loginPage:async({page},use)=>{

        //create object of page class
        let loginPage=new LoginPage(page);
        await loginPage.goToLoginPage();

        //use it into testcase:Use the fixture value in the test.
        //use is javascript object which supply current fixture to test case
           await use(loginPage)
    },

    inventoryPage:async({page},use)=>{
        let inventoryPage=new InventoryPage(page);

        await use(inventoryPage);
    },

    cartPage:async({page},use)=>{

        let cartPage=new CartPage(page);
        await use(cartPage);
    },
    checkoutPage:async({page},use)=>{

        let checkoutPage=new CheckoutPage(page);
        await use(checkoutPage);
    }
,
overviewPage:async({page},use)=>{

    let overviewPage=new OverviewPage(page);
    await use(overviewPage);

}

})


export {expect} from "@playwright/test";