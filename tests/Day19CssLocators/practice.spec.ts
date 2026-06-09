import {test, expect, type Locator} from "@playwright/test"


test("first test" ,async ({page}) =>{

await page.goto ("https://demowebshop.tricentis.com/");

await expect(page.getByText("Welcome to our store")).toBeVisible();

await expect(page.getByAltText("Tricentis Demo Web Shop")).toBeVisible();

await page.locator("#small-searchterms").fill("T-Shirts");

await page.getByRole("button", {name : "Search"}).click();


await page.waitForTimeout(5000);

})