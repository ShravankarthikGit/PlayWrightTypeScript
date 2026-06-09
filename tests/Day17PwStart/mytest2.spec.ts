import {test,expect} from "@playwright/test";


// 1. Title String    --> Verify page URL
// 2. Asynchronous execution fixture --> {page}

test("Verify page URL",async ({page})=>{

   await page.goto("https://demowebshop.tricentis.com/"); 
   
   let url:string=await page.url();
    console.log("Url:",url);

   await expect(page).toHaveURL(/demowebshop/); 

})







