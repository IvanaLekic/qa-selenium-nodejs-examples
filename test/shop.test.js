//"use strict";
//import 'chromedriver';
import {Builder,By,Key,until} from 'selenium-webdriver';
import * as chai from 'chai'; 
import HomePage from '../pages/home.page.js';
import RegisterPage from '../pages/register.page.js';
//import LoginPage from '../pages/login.page.js';
//import { elementIsDisabled } from 'selenium-webdriver/lib/until.js';

const assert = chai.assert;
const expect = chai.expect;

function generateUsername() {
  return `user_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
}


describe("QA Shop - Home", ()=>{
    let driver;
    let oHomePage;
    let oRegisterPage;
   // let oLoginPage;

    before( function() {
        driver = new Builder().forBrowser("chrome").build();
        oHomePage = new HomePage(driver);
        oRegisterPage = new RegisterPage(driver);
        //oLoginPage = new LoginPage(driver);
        
    }); 

    after(async function (){
        await driver.quit();

    });

    beforeEach(async function(){
        await oHomePage.goToPage();

    });
    // afterEach(async function(){

    // });


    it("Verify homepage is open", async function(){

        await oHomePage.goToPage();

        const title = await oHomePage.getH1().getText();
        expect(await title).to.equal('Quality Assurance (QA) Shop');
        
        //assert.exists(title);  
        //expect(title).to.exist;

    });


    it("Verify Register link is displayed and functional", async function(){
        await oHomePage.clickOnRegisterLink();
        expect(await oRegisterPage.getRegisterButton()).to.exist;

    });

    
});

describe("QA Shop - Registration", ()=>{
    let driver;
    let oHomePage;
    let oRegisterPage;
    //let oLoginPage;

    let correctFirstName = "Zika";
    let correctLastName = "Zikic";
    let correctEmail ="zika222@local.com";
    let correctUsername = generateUsername();
    let correctPassword = "petar123.";
    let correctConfirmPassword = "petar123.";

    let incorrectEmail = "zika222.local";
    let incorrectPassword = "123";
    let incorrectConfirmPassword = "123";
    let incorrectConfirmPassword2 = "petar123!";

    before( function() {
        driver = new Builder().forBrowser("chrome").build();
        oHomePage = new HomePage(driver);
        oRegisterPage = new RegisterPage(driver);
        //oLoginPage = new LoginPage(driver);
        
    }); 

    after(async function (){
        await driver.quit();

    });

    beforeEach(async function(){
        await oRegisterPage.goToPage();
        await oRegisterPage.emptyAllFields();
        
        
    });

    // afterEach(async function(){
       

    // });


    it("Verify Register Page is open", async function(){

        //await oRegisterPage.goToPage();
        expect(await oRegisterPage.getRegisterButton()).to.exist;

    });

    it("Verify user is unable to register without entering First Name", async function(){
        //await oRegisterPage.fillFirstName(correctFirstName);
        await oRegisterPage.fillLastName(correctLastName);
        await oRegisterPage.fillEmail(correctEmail);
        await oRegisterPage.fillUsername(correctUsername);
        await oRegisterPage.fillPassword(correctPassword);
        await oRegisterPage.fillConfirmPassword(correctConfirmPassword);

        await oRegisterPage.clickOnRegisterButton();
        
        expect(await oRegisterPage.getRegisterButton().isDisplayed()).to.be.true;

    });

    it("Verify user is unable to register without entering Last Name", async function(){

        await oRegisterPage.fillFirstName(correctFirstName);
        //await oRegisterPage.fillLastName(correctLastName);
        await oRegisterPage.fillEmail(correctEmail);
        await oRegisterPage.fillUsername(correctUsername);
        await oRegisterPage.fillPassword(correctPassword);
        await oRegisterPage.fillConfirmPassword(correctConfirmPassword);

        
        await oRegisterPage.getRegisterButton().click();
        expect(await oRegisterPage.getRegisterButton().isDisplayed()).to.be.true;

    });

    it("Verify user is unable to register without entering email", async function(){

        await oRegisterPage.fillFirstName(correctFirstName);
        await oRegisterPage.fillLastName(correctLastName);
        //await oRegisterPage.fillEmail(correctEmail);
        await oRegisterPage.fillUsername(correctUsername);
        await oRegisterPage.fillPassword(correctPassword);
        await oRegisterPage.fillConfirmPassword(correctConfirmPassword);

        
        await oRegisterPage.getRegisterButton().click();
        expect(await oRegisterPage.getRegisterButton().isDisplayed()).to.be.true;

    });

    it("Verify user is unable to register without entering valid email", async function(){

        await oRegisterPage.fillFirstName(correctFirstName);
        await oRegisterPage.fillLastName(correctLastName);
        await oRegisterPage.fillEmail(incorrectEmail);
        await oRegisterPage.fillUsername(correctUsername);
        await oRegisterPage.fillPassword(correctPassword);
        await oRegisterPage.fillConfirmPassword(correctConfirmPassword);

        
        await oRegisterPage.getRegisterButton().click();
        expect(await oRegisterPage.getRegisterButton().isDisplayed()).to.be.true;

    });

    it("Verify user is unable to register without entering Username", async function(){

        await oRegisterPage.fillFirstName(correctFirstName);
        await oRegisterPage.fillLastName(correctLastName);
        await oRegisterPage.fillEmail(correctEmail);
        //await oRegisterPage.fillUsername(correctUsername);
        await oRegisterPage.fillPassword(correctPassword);
        await oRegisterPage.fillConfirmPassword(correctConfirmPassword);

        
        await oRegisterPage.getRegisterButton().click();
        expect(await oRegisterPage.getRegisterButton().isDisplayed()).to.be.true;

    });

    it("Verify user is unable to register without entering Password", async function(){

        await oRegisterPage.fillFirstName(correctFirstName);
        await oRegisterPage.fillLastName(correctLastName);
        await oRegisterPage.fillEmail(correctEmail);
        await oRegisterPage.fillUsername(correctUsername);
        //await oRegisterPage.fillPassword(correctPassword);
        await oRegisterPage.fillConfirmPassword(correctConfirmPassword);

        
        await oRegisterPage.getRegisterButton().click();
        expect(await oRegisterPage.getRegisterButton().isDisplayed()).to.be.true;

    });

    

    it("Verify user is able to register when all fields are populated with valid data", async function(){

        await oRegisterPage.fillFirstName(correctFirstName);
        await oRegisterPage.fillLastName(correctLastName);
        await oRegisterPage.fillEmail(correctEmail);
        await oRegisterPage.fillUsername(correctUsername);
        await oRegisterPage.fillPassword(correctPassword);
        await oRegisterPage.fillConfirmPassword(correctConfirmPassword);

        
        await oRegisterPage.getRegisterButton().click();
        //await driver.sleep(4000);
        expect(await oHomePage.getSuccessAlert()).to.exist;
        const succName = await oHomePage.getSuccessName();
        const succLast = await oHomePage.getSuccessLastName();
        expect(await succName.getText()).to.be.equal(correctFirstName);
        expect(await succLast.getText()).to.be.equal(correctLastName);

    });

    it("Verify user is unable to register when Username already exists", async function(){

        await oRegisterPage.fillFirstName(correctFirstName);
        await oRegisterPage.fillLastName(correctLastName);
        await oRegisterPage.fillEmail(correctEmail);
        await oRegisterPage.fillUsername(correctUsername);
        await oRegisterPage.fillPassword(correctPassword);
        await oRegisterPage.fillConfirmPassword(correctConfirmPassword);

        
        await oRegisterPage.getRegisterButton().click();
        //await driver.sleep(4000);
        expect(await oHomePage.getDangerAlert()).to.exist;
        const message = await oHomePage.getDangerAlert();
        const error = " Greška prilikom dodavanja korisnika ";
        expect(await message.getText()).to.contain(error);
       

    });

    it("Verify Reset button is displayed and functional", async function(){

        await oRegisterPage.fillFirstName(correctFirstName);
        await oRegisterPage.fillLastName(correctLastName);
        await oRegisterPage.fillEmail(correctEmail);
        await oRegisterPage.fillUsername(correctUsername);
        await oRegisterPage.fillPassword(correctPassword);
        await oRegisterPage.fillConfirmPassword(correctConfirmPassword);

        let field1 = await oRegisterPage.getFirstName();
        let field2 = await oRegisterPage.getLastName();

        let provera = await driver.executeScript("return [arguments[0].value, arguments[1].value];",field1, field2);

        expect(provera[0]).to.be.equal(correctFirstName);
        expect(provera[1]).to.be.equal(correctLastName);

        
        await oRegisterPage.clickOnResetButton();

        field1 = await oRegisterPage.getFirstName();
        field2 = await oRegisterPage.getLastName();
        let field3 = await oRegisterPage.getEmail();
        let field4 = await oRegisterPage.getUsername();
        let field5 = await oRegisterPage.getPassword();
        let field6 = await oRegisterPage.getConfirmPassword();
       
        provera = await driver.executeScript("return [arguments[0].value, arguments[1].value, arguments[2].value, arguments[3].value, arguments[4].value, arguments[5].value];",field1, field2, field3, field4, field5, field6);

        expect(provera).deep.equal(Array(provera.length).fill(""));

        // expect(provera[0]).to.be.equal("");
        // expect(provera[1]).to.be.equal("");
       
        //assert.isEmpty(await field1.getDomProperty("value"));

        // assert.isEmpty(provera[0]);
        // assert.isEmpty(provera[1]);
        // assert.isEmpty(provera[2]);
        // assert.isEmpty(provera[3]);
        // assert.isEmpty(provera[4]);
        // assert.isEmpty(provera[5]);
       

    });

    // it("Verify user is unable to register without entering valid Password", async function(){

    //      await oRegisterPage.fillFirstName(correctFirstName);
    //      await oRegisterPage.fillLastName(correctLastName);
    //      await oRegisterPage.fillEmail(correctEmail);
    //     await oRegisterPage.fillUsername(correctUsername);
    //      await oRegisterPage.fillPassword(incorrectPassword);
    //      await oRegisterPage.fillConfirmPassword(incorrectConfirmPassword);

        
    //     await oRegisterPage.getRegisterButton().click();
    //     expect(await oRegisterPage.getRegisterButton().isDisplayed()).to.be.true;

    //  });

    //  it("Verify user is unable to register without entering proper Confirm Password", async function(){

    //      await oRegisterPage.fillFirstName(correctFirstName);
    //      await oRegisterPage.fillLastName(correctLastName);
    //      await oRegisterPage.fillEmail(correctEmail);
    //      await oRegisterPage.fillUsername(correctUsername);
    //      await oRegisterPage.fillPassword(correctPassword);
    //      await oRegisterPage.fillConfirmPassword(incorrectConfirmPassword2);

        
    //      await oRegisterPage.getRegisterButton().click();
    //     expect(await oRegisterPage.getRegisterButton().isDisplayed()).to.be.true;

    //  });

    
    
});
