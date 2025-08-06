import {test, expect} from '@playwright/test'
import {Page} from '@playwright/test'
import HomePage  from './HomePage';
import { error } from 'console';

export default class LoginPage  //export.LoginPage = class LoginPage {}
{

private readonly usernameInputSelector = "#username";
private readonly passwordInputSelector = "#password";
private readonly loginButtonSelector = "Login";

//Creating a constructot
//------------------
/*
/**
 * 
 * @param {import ('@playwright/test').Page}page 
 */
/*
constructor(page)
{
    //initilize the page object
    this.page = page;

    // store all the elements
}

*/

// second method
// in the below constructor we are passing page object to the constructor and it will have it's own local page.

constructor(private page:Page) {
    
}

async navigateToLoginPage()
{
    await this.page.goto('/') // / has given bcz in config file we have given baseURL. so directly it ponts to the baseURL of config file

}

async fillUserName(username: string)
{
    await this.page.locator(this.usernameInputSelector).fill(username);
}

async fillPassword(password: string)
{
    await this.page.locator(this.passwordInputSelector).fill(password);
}

async clickLoginButton()
{
    await this.page
        .locator(this.loginButtonSelector)
        .click()
        .catch((error) => {
            console.error('error clicking login button :' ,{error} );
            throw error;
        });

        const homePage = new HomePage(this.page);
        return homePage;
}
}
