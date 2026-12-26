
import {Page,Locator} from "@playwright/test";

export class CheckoutPage
{
    private readonly page:Page;
    private readonly fname:Locator;
    private readonly lname:Locator;
    private readonly postalCode:Locator;
    private readonly cancelButton:Locator;
    private readonly continueButton:Locator;

    constructor(page:Page)
    {
        this.page=page;
        this.fname=page.getByPlaceholder("First Name");
        this.lname=page.getByPlaceholder("Last Name");
        this.postalCode=page.getByPlaceholder("Zip/Postal Code");
        this.cancelButton=page.locator("#cancel");
        this.continueButton=page.locator("#continue");


    }

async enterUserDetails(fn:string,ln:string,zc:string)
{
    await this.fname.fill(fn);
    await this.lname.fill(ln);
    await this.postalCode.fill(zc);

}

async clickOnCancelButton()
{
    await this.cancelButton.click();
}


async continueCheckout()
{
    await this.continueButton.click();
}















}