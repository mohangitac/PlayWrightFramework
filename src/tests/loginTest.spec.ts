import {test} from '@playwright/test';

import LoginPage from '../pages/LoginPage';

test("test", async({page}) =>{

    const loginPage = new LoginPage(page);

    await loginPage.navigateToLoginPage();
    await loginPage.fillUserName("mohan.pydeveloper@gmail.com");
    await loginPage.fillPassword("salesforcepw@123*");

    const homePage = await loginPage.clickLoginButton();
    await homePage.expectServiceTitleToBeVisible();

});
