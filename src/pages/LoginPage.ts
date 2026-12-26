
/*
Every page class must follow rule of Encapsulation
Encapsulation= private data + public method

*/


import { Locator, Page } from "@playwright/test"
//import { BasePage } from "./BasePage.js";

export class LoginPage //extends BasePage
{

    //locators
private readonly page:Page;
private readonly username:Locator;
private readonly password:Locator;
private readonly loginButton:Locator;
private readonly errorMessage;

    //constructor
    constructor(page:Page)
    {
       // super(page);
       this.page=page;
        this.username=page.getByPlaceholder("Username");
        this.password=page.getByPlaceholder("Password");
        this.loginButton=page.locator("#login-button");
        this.errorMessage=page.locator("h3[data-test='error']");
    }


    //methods(actions)

    async goToLoginPage():Promise<void>
    {
       //await this.page.goto("https://www.saucedemo.com/");
       await this.page.goto("/");//this will works only for default base url
    
    }

    async fillUserName(un:string):Promise<void>
    {
        await this.username.waitFor({state:'visible'});
        await this.username.fill(un);
    }

    async fillPassword(psw:string):Promise<void>
    {
        await this.password.waitFor({state:'visible'});
        await this.password.fill(psw);
    }

    async clickOnLoginButton()
    {

        await this.loginButton.waitFor({state:'visible'});
        await this.loginButton.click();
    }

    async getPageTitle():Promise<string>
    {
       return await this.page.title();
    }

   async getPageUrl():Promise<string>
    {
    return this.page.url();
    }

    async doLogin(un:string,psw:string):Promise<void>
    {

        await this.username.fill(un);
        await this.password.fill(psw);
        await this.loginButton.click();

    }

    async getErrorMessage():Promise<string>
    {
        return await this.errorMessage.innerText();
    }
}