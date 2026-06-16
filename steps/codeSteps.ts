import * as dotenv from 'dotenv'; //has been install: npm install dotenv
dotenv.config({ path: './config/.env' });
import {Given, When, Then} from '@cucumber/cucumber';
import {expect} from '@playwright/test'; //import it
// Make sure the file exists at the correct path and exports 'page'
// Update the import path if your browserSetup file is located elsewhere, for example:
// Update the import path to match your actual file location and name
import { page } from '../cypress/e2e/features/browserSetup'; //import the page object

// If the file does not exist, create 'src/test/browserSetup/browserSetup.ts' with the following content:
// import { chromium, Browser, Page } from 'playwright';
// export const browser = await chromium.launch();
// export const page = await browser.newPage();
// Update the import path if the file is named differently or in another location
import {LoginPage} from '../page-objects/login-page.pom'; //import the page object
import * as readline from 'readline';
// Update the import path if the file is named differently or in another location
// Update the import path to the correct location if needed
// Update the import path below to the correct location of CryptojsUtil.ts
// Make sure the path and file exist, or update to the correct location
import {decrypt, encrypt} from '../utils/CryptojsUtil'; //import the utils functions
import { encryptEnvFile, decryptEnvFile } from '../utils/EncyptEnvFile';
//import 'dotenv/config';
// or require('dotenv').config();

let loginPage: LoginPage; //declare the page object variable
// This file contains the step definitions for the login feature

//start of the steps
Given('I launch the page', async () => {

    loginPage = new LoginPage(page); //create a new instance of the page object

    await loginPage.goto();
    // Optionally, set viewport size if you want to simulate maximizing the window
    await page.setViewportSize({ width: 1920, height: 1080 });

    });
Then('I see the page', async function () {
    await page.goto(`https://www.youtube.com/watch?v=W5Sq71VTJ9Q&list=RDEM6O-jkl0goxKWYzwoO4zYkg&index=1`);

});

Given('I open the login page', async () => {

    loginPage = new LoginPage(page); //create a new instance of the page object

    await loginPage.goto();
    // Optionally, set viewport size if you want to simulate maximizing the window
    await page.setViewportSize({ width: 1920, height: 1080 });

    });
Then('I utube until close', { timeout: 60 * 60 * 1000 }, async () => {
    await new Promise<void>((resolve) => {
        const rl = readline.createInterface({   
            input: process.stdin,
            output: process.stdout
        }); 
        rl.question('Test paused. Press Enter to continue...', () => {
            rl.close();
            resolve();
            loginPage.linkSkip.click(); // Call the method to click the Skip link
        });
    });
    

    /* await page.goto(`https://www.youtube.com/watch?v=W5Sq71VTJ9Q&list=RDEM6O-jkl0goxKWYzwoO4zYkg&index=1`);
    // Wait for the video to load and play
    await page.waitForSelector('video');
    // Optionally, you can wait for a specific time or user interaction
    await page.waitForTimeout(10000); // Wait for 10 seconds */

});

When('I login with my username and password', async () => {
    try {
    await loginPage.username.fill('jtest');
    } catch (error) {
        console.error('Error filling username:', error);
    }

    try {
   await loginPage.passwordLocator.fill(decrypt(process.env.password!)); // Use the environment variable for the password
    //await loginPage.passwordLocator.fill('pass123');
    } catch (error) {
        console.error('Error filling password:', error);
    }
    await loginPage.signInButtonLocator.click();

});




Then('load order {string}', async function (orderId) {
    await page.goto(`https://nesedgeqa12.jaggedpeak.com/index.jp?edge=orders.detail&orderHeaderID=${orderId}`);

});





When('I login with my username and password2', async () => {
    //await loginPage.emailLocator.fill('test@example.com');
    await loginPage.passwordLocator.fill('pass123');
    await loginPage.signInButtonLocator.click();


});
// If you want to skip this step, use Given.skip (if supported by your cucumber version):
// Given.skip('Sample env Test', async () => {
//     encryptEnvFile(); // Uncomment this line to encrypt the .env file
// });

// Otherwise, just use Given:
Given('Sample env Test', async () => {
    // const plaintext = 'Hello Mars!';
    // const encryptedText = encrypt(plaintext);
    // console.log('SALT:', process.env.SALT);
    // console.log('Encrypted Text:', encryptedText);
    // const decryptedText = decrypt(encryptedText);
    // console.log('Decrypted Text:', decryptedText);
     encryptEnvFile(); // Uncomment this line to encrypt the .env file
    //return 'pending'; // Mark this step as pending/skipped
});
Given('Sample env Test2', async () => {
    // const plaintext = 'Hello Mars!';
    // const encryptedText = encrypt(plaintext);
    // console.log('SALT:', process.env.SALT);
    // console.log('Encrypted Text:', encryptedText);
    // const decryptedText = decrypt(encryptedText);
    // console.log('Decrypted Text:', decryptedText);
     encryptEnvFile(); // Uncomment this line to encrypt the .env file
    //return 'pending'; // Mark this step as pending/skipped
});

Then('I should see the dashboard', async () => {
    await expect(page).toHaveURL(/test%40example.com/);
    setTimeout(() => { }, 10000); // wait for the page to load
    //await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});


Then('I pause', { timeout: 60 * 60 * 1000 }, async () => {
    await new Promise<void>((resolve) => {
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });
        rl.question('Test paused. Press Enter to continue...', () => {
            rl.close();
            resolve();
        });
    });
});

// This function is not implemented, but you can use it to skip a step if needed
// You can implement it later if you want to use it for skipping steps
function skip(arg0: string, arg1: () => Promise<void>) {
    throw new Error('Function not implemented.');
}

