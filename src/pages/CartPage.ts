
import {Page,Locator} from "@playwright/test"

export class CartPage
{
    //locator
    private readonly cartOption:Locator;
    private readonly page:Page;
    private readonly removeButton:Locator;
    private readonly continueShopButton:Locator;
    private readonly checkoutButton:Locator;
    private readonly cartProductName:Locator;
    private readonly checkoutPageHeading:Locator;

    constructor(page:Page)
    {
        this.page=page;
        this.cartOption=page.locator("a.shopping_cart_link");
        this.removeButton=page.getByRole('button',{name:'Remove'});
        this.continueShopButton=page.locator("#continue-shopping");
        this.checkoutButton=page.locator("#checkout");
        this.cartProductName=page.locator("div.inventory_item_name");
        this.checkoutPageHeading=page.locator("span.title");
       
    }

    //methods
    async navigateToCartPage()
    {
        await this.cartOption.click();
    }

    async getCartProductCount():Promise<number>
    {
        return await this.cartProductName.count();
    }

    async getCartProductDetails():Promise<string>
    {
        return await this.cartProductName.innerText();
    }

    async removeProduct()
    {
        await this.removeButton.click();
    }


    async clickContionueShopping()
    {
        await this.continueShopButton.click();
    }

    async clickCheckoutButton()
    {
        await this.checkoutButton.click();
    }

    async getCheckoutPageHeadingText():Promise<string>
    {
        return await this.checkoutPageHeading.innerText();
    }
}