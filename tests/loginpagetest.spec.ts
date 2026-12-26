/*
Importing a JSON file into an ECMAScript module requires a 'type: "json"' 
import attribute when 'module' is set to 'NodeNext'.
solution
import loginData from "../src/testData/loginData.json" with {type:'json'};
*/

import {test,expect} from "../src/fixtures/pagefixtures.js"
import loginData from "../src/testData/loginData.json" with {type:'json'};

import {excelDDT} from "../src/utility/ExcelDDT.js";

test("Test for  url of application",async({loginPage,page})=>{

let pageUrl:string=await loginPage.getPageUrl();
//assert
await expect(page).toHaveURL(/saucedemo/);
console.log("Page url match: "+pageUrl);


})

test("Test for login page title",async({loginPage,page})=>{

    let pageTitle:string=await loginPage.getPageTitle();
    //assert
    await expect(page).toHaveTitle(/Labs/);
    console.log("Title matched!: "+pageTitle);
    
})

test("Test for Login functionality with valid credentials",async({loginPage,page})=>{

   await loginPage.doLogin(loginData.validUser.username,loginData.validUser.password);

    //assert
await expect(page).toHaveURL(/inventory/);
console.log("User Successfully completed login and Navigated to inventory page!");


})

test("Test for Invalid login",async({loginPage,page})=>{

    await loginPage.doLogin(loginData.invalidUser.username,loginData.invalidUser.password);
    expect(await loginPage.getErrorMessage()).toBeTruthy();
    console.log("Error message: "+await loginPage.getErrorMessage());
    

})

//data driven test

let dataset=excelDDT("loginddt");
for(let data of dataset)
{
    test(`Test for Invalid login with ${data.username} `,async({loginPage})=>{
        await loginPage.doLogin(data.username,data.password);
        expect(await loginPage.getErrorMessage()).toBeTruthy();
        console.log("Error message : "+await loginPage.getErrorMessage());
        

    })
}