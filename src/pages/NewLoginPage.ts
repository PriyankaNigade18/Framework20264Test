
import {Locator, Page} from "@playwright/test"


export class NewLoginPage
{
    //locator
    private readonly page:Page;
    private readonly username:Locator;
    private readonly password:Locator;
    private readonly loginButton:Locator;

    constructor(page:Page)
    {
        this.page=page;
        this.username=page.getByPlaceholder("Username");
        this.password=page.getByPlaceholder("Password");
        this.loginButton=page.getByRole('button',{name:'Login'});

    }

    //methods
    async gotoLoginPage():Promise<void>
    {
       await this.page.goto("/");

    }

    async doLogin(un:string,pas:string)
    {
        await this.username.fill(un);
        await this.password.fill(pas);
        await this.loginButton.click();
    }

}