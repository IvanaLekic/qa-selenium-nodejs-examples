//"use strict";
import {Builder,By,Key,until} from 'selenium-webdriver'; //dodatne biblioteke iz selenijuma, svaka posebno se navodi

export default class HomePage{

    #driver;

    constructor(webdriver){
        this.#driver = webdriver;
    }

    goToPage(){
        this.#driver.get("http://shop.qa.rs");
    }

    clickOnRegisterLink(){
        this.#driver.findElement(By.linkText("Register")).click();
        //this.#driver.findElement(By.xpath("//a[@href='/register']")).click();

    }

    clickOnLoginLink(){
        this.#driver.wait(until.elementLocated(By.linkText("Login")),20000).click();
    }

    getH1(){
        return this.#driver.wait(until.elementLocated(By.xpath("//h1[text()='Quality Assurance (QA) Shop']")),20000);
    }

    async getSuccessAlert(){
       const success = this.#driver.wait(until.elementLocated(By.xpath("//div[@class='alert alert-success']")),20000);
       return success;
    }

    async getSuccessName(){
       const succesName = this.#driver.wait(until.elementLocated(By.xpath("//div[@class='alert alert-success']//strong[2]")),20000);
       return succesName;
    }

    async getSuccessLastName(){
       const succesLastName = this.#driver.wait(until.elementLocated(By.xpath("//div[@class='alert alert-success']//strong[3]")),20000);
       return succesLastName;
    }

    async getDangerAlert(){
       const danger = this.#driver.wait(until.elementLocated(By.xpath("//div[@class='alert alert-danger']")),20000);
       return danger;
    }

    // async getDangerMessage(){
    //    const mess = this.#driver.wait(until.elementLocated(By.xpath("//div[@class='alert alert-danger']//strong[4]")),20000);
    //    return mess;
    // }


    

   

}

//module.exports = HomePage; // stari nacin