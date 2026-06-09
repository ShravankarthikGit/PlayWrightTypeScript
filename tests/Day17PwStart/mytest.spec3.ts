import {test, expect} from "@playwright/test";


test("my test", async ({page})=>{

    await page.goto("https://demowebshop.tricentis.com/");
    await page.waitForTimeout(5000);
    console.log(await page.title());

    let url:string = await page.url();
    console.log(url);

    await expect(page).toHaveTitle("Demo Web Shop");
    await expect(page).toHaveURL(url);
});


// npx playwright test mytest.spec.ts --project=chromium --headed