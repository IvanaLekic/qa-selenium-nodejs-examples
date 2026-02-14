//"use strict";
import {Builder,By,Key,until} from 'selenium-webdriver'; 

export default class RegisterPage{

    #driver;

    constructor(webdriver){
        this.#driver = webdriver;
    }

    async goToPage(){
       await this.#driver.get("http://shop.qa.rs/register");
    }

    async fillFirstName(firstName){
        let name = this.#driver.wait(until.elementLocated(By.name("ime")),20000);
        await name.clear();
        await name.sendKeys(firstName);

    }

    async fillLastName(lastName){
        let last = this.#driver.wait(until.elementLocated(By.name("prezime")),20000);
        await last.clear();
        await last.sendKeys(lastName);
        
    }

    async fillEmail(email){
        let mail = this.#driver.wait(until.elementLocated(By.name("email")),20000);
        await mail.clear();
        await mail.sendKeys(email);
        
    }

    async fillUsername(userName){
        let user = this.#driver.wait(until.elementLocated(By.name("korisnicko")),20000);
        await user.clear();
        await user.sendKeys(userName);
        
    }

    async fillPassword(password){
        let passw = this.#driver.wait(until.elementLocated(By.id("password")),20000);
        await passw.clear();
        await passw.sendKeys(password);
        
    }

    async fillConfirmPassword(confirmPass){
        let confirmP = this.#driver.wait(until.elementLocated(By.id("passwordAgain")),20000);
        await confirmP.clear();
        await confirmP.sendKeys(confirmPass);
    }

    async getFirstName(){
        let name =  await this.#driver.wait(until.elementLocated(By.name("ime")),20000);
        return name;

    }

    async getLastName(){
        let last = this.#driver.wait(until.elementLocated(By.name("prezime")),20000);
        return last;
        
    }

    async getEmail(){
        let mail = this.#driver.wait(until.elementLocated(By.name("email")),20000);
        return mail;
        
    }

    async getUsername(){
        let user = this.#driver.wait(until.elementLocated(By.name("korisnicko")),20000);
        return user;
        
    }

    async getPassword(){
        let passw = this.#driver.wait(until.elementLocated(By.id("password")),20000);
        return passw;
        
    }

    async getConfirmPassword(){
        let confirmP = this.#driver.wait(until.elementLocated(By.id("passwordAgain")),20000);
        return confirmP;
    }

    async emptyAllFields(){
       await this.#driver.wait(until.elementLocated(By.name("ime")),20000).clear();
       await this.#driver.wait(until.elementLocated(By.name("prezime")),20000).clear();
       await this.#driver.wait(until.elementLocated(By.name("email")),20000).clear();
       await this.#driver.wait(until.elementLocated(By.name("korisnicko")),20000).clear();
       await this.#driver.wait(until.elementLocated(By.id("password")),20000).clear();
       await this.#driver.wait(until.elementLocated(By.id("passwordAgain")),20000).clear();

    }

      getRegisterButton(){
        const button = this.#driver.wait(until.elementLocated(By.xpath("//input[@name='register' and @value='Register']")),20000);
        return button;

    }

    clickOnRegisterButton(){
        this.#driver.wait(until.elementLocated(By.name("register")),20000).click();
        //   this.#driver.wait(until.elementLocated(By.xpath("//input[@name='register' and @value='Register']")),20000).click();

    }

    clickOnResetButton(){
        this.#driver.wait(until.elementLocated(By.name("reset")),20000).click();
        //   this.#driver.wait(until.elementLocated(By.xpath("//input[@name='reset' and @value='Reset']")),20000).click();

    }

    
}

    



    



