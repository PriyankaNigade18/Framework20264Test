
//import {BasePage} from "./BasePage.js";
import {Locator, Page} from "@playwright/test";

export class InventoryPage //extends BasePage
{

//locators
private readonly page:Page;
private readonly productList:Locator;
private readonly footerList:Locator;
private readonly addToCartButton:Locator;
private readonly cartOption:Locator;
private readonly selectDropdown:Locator;


//constructor
constructor(page:Page)
{
//super(page);
this.page=page;
this.productList=page.locator("div[class^='inventory_item_name']");
this.footerList=page.locator("footer a");
this.addToCartButton=page.getByRole('button',{name:'Add to cart'});
this.cartOption=page.locator("a.shopping_cart_link");
this.selectDropdown=page.locator("select.product_sort_container");
}


//methods
async getProductCount():Promise<number>
{
    await this.productList.first().waitFor({state:'visible'});
    return await this.productList.count();

}

async printProductDetails():Promise<string[]>
{
    await this.productList.first().waitFor({state:'visible'});
   return await this.productList.allInnerTexts();
}

async getFooterCount():Promise<number>
{
    await this.footerList.first().waitFor({state:'visible'})
   return await this.footerList.count();
}

//Sauce Labs Bolt T-Shirt
async addProductToCart(productName:string)
{
    await this.productList.first().waitFor({state:'visible'});
let allProduct:Locator[]=await this.productList.all();
for(let product of allProduct)
{
    if((await product.innerText()).includes(productName))
    {
        //click on product
        await product.click();//page will open
        break;
    }
}


//click on Add to cart button
await this.addToCartButton.first().waitFor({state:'visible'});
await this.addToCartButton.first().click();
console.log("Product added to cart: "+productName);



}

async sortProducts(label:string)
{
    await this.selectDropdown.selectOption({label:label})
}







}
