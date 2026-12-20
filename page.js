module.exports = {
    // Inputs
    fromField: '#from',
    toField: '#to',
    phoneNumberField: '#phone',
    codeField: '#code',
    cardNumberField: '#number.card-input', 
    cardCodeField: '#code.card-input', 
    messageField: '//input[@id="comment"]',
    // Buttons
    callATaxiButton: 'button=Call a taxi',
    phoneNumberButton: '//div[starts-with(text(), "Phone number")]',
    nextButton: 'button=Next',
    confirmButton: 'button=Confirm',
    supportivePlanButton: '//div[contains(text(), "Supportive")]/..',
    paymentMethodButton: '.pp-button.filled',
    addCardButton: '.pp-plus-container',
    submitCardButton: 'button=Link', 
    newCardName: '#card-1',
    orderRequirementsButton: '//div[starts-with(text(), "Order requirements")]', 
    blanketAndHandkerchiesCheckbox: "//div[@class='r-sw-label' and text()='Blanket and handkerchiefs']/following-sibling::div[@class='r-sw']//span[@class='slider round']",
    blanketAndHandkerchiesCheckboxInput: "//div[@class='r-sw-label' and text()='Blanket and handkerchiefs']/following-sibling::div[@class='r-sw']//input",
    iceCreamCounter: "//div[@class='r-counter-label' and text()='Ice cream']/following-sibling::div[@class='r-counter']//div[@class='counter-plus']",
    iceCreamCounterValue: "//div[@class='r-counter-label' and text()='Ice cream']/following-sibling::div[@class='r-counter']//div[@class='counter-value']",
    carSearchButton: 'button.smart-button',
    // Modals
    phoneNumberModal: '.modal',
    paymentMethodModal: '.modal',
    addCardModal: '.modal',
    carSearchModal: '.modal',
    // Functions
    fillAddresses: async function(from, to) {
    const fromField = await $(this.fromField);
        await fromField.setValue(from);
        const toField = await $(this.toField);
        await toField.setValue(to);
        const callATaxiButton = await $(this.callATaxiButton);
        await callATaxiButton.waitForDisplayed();
        await callATaxiButton.click();
    },
    fillPhoneNumber: async function(phoneNumber) {
        const phoneNumberButton = await $(this.phoneNumberButton);
        await phoneNumberButton.waitForDisplayed();
        await phoneNumberButton.click();
        const phoneNumberModal = await $(this.phoneNumberModal);
        await phoneNumberModal.waitForDisplayed()
        const phoneNumberField = await $(this.phoneNumberField);
        await phoneNumberField.waitForDisplayed();
        await phoneNumberField.setValue(phoneNumber);
    },
    submitPhoneNumber: async function(phoneNumber) {
        await this.fillPhoneNumber(phoneNumber);
        // we are starting interception of request from the moment of method call
        await browser.setupInterceptor();
        await $(this.nextButton).click();
        // we should wait for response
        // eslint-disable-next-line wdio/no-pause
        await browser.pause(2000);
        const codeField = await $(this.codeField);
        // collect all responses
        const requests = await browser.getRequests();
        // use first response
        await expect(requests.length).toBeGreaterThanOrEqual(1);
        const code = await requests[0].response.body.code;
        await codeField.setValue(code);
        await $(this.confirmButton).click();
    },
    fillCardNumber: async function(cardNumber) {
        const cardNumberField = await $(this.cardNumberField);
        await cardNumberField.waitForDisplayed();
        await cardNumberField.setValue(cardNumber);
    },
    fillCardCode: async function(cardCode) {
        const cardCodeField = await $(this.cardCodeField);
        await cardCodeField.waitForDisplayed();
        await cardCodeField.setValue(cardCode);
    },
    submitCard: async function(cardNumber, cardCode) {     
        await this.fillCardNumber(cardNumber);
        const cardCodeField = await $(this.cardCodeField);
        await cardCodeField.waitForDisplayed();
        await cardCodeField.click();
        await this.fillCardCode(cardCode);
        await browser.keys('Tab');
        const submitCardButton = await $(this.submitCardButton);
        await submitCardButton.waitForDisplayed();
        await submitCardButton.click();
    }
};