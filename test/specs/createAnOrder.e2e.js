const page = require('../../page');
const helper = require('../../helper')

describe('Create a taxi order', () => {
    beforeEach(async () => {
        await browser.url(`/`)
        await page.fillAddresses('East 2nd Street, 601', '1300 1st St');
    });
    it('should fill addresses and call a taxi', async () => {
        const callATaxiButton = await $(page.callATaxiButton);
        await expect(callATaxiButton).toBeExisting();
    })
    it ('should select supportive plan', async () => {
        const supportivePlanButton = await $(page.supportivePlanButton);
        await supportivePlanButton.waitForDisplayed();
        await supportivePlanButton.click();
        const classList = await supportivePlanButton.getAttribute('class');
        await expect(classList).toContain('tcard active');
    })
    it('should open the phone number modal', async () => {
        const phoneNumberButton = await $(page.phoneNumberButton);
        await phoneNumberButton.waitForDisplayed();
        await phoneNumberButton.click();
        const phoneNumberModal = await $(page.phoneNumberModal);
        await expect(phoneNumberModal).toBeExisting();
    })
    it('should save the phone', async () => {
        const phoneNumber = helper.getPhoneNumber("+1");
        await page.submitPhoneNumber(phoneNumber);
        await expect(await helper.getElementByText(phoneNumber)).toBeExisting();
    }) 
    it('should save card number and code', async () => {
        const paymentMethodButton = await $(page.paymentMethodButton);
        await paymentMethodButton.waitForDisplayed();
        await paymentMethodButton.click();
        const paymentMethodModal = await $(page.paymentMethodModal);
        await expect(paymentMethodModal).toBeExisting();
        const addCardButton = await $(page.addCardButton);
        await addCardButton.waitForDisplayed();
        await addCardButton.click();
        const addCardModal = await $(page.addCardModal);
        await expect(addCardModal).toBeExisting();
        const cardNumber = helper.getCardNumber();
        const cardCode = helper.getCardCode();
        await page.submitCard(cardNumber, cardCode);
        await expect(await $(page.newCardName)).toBeExisting();
    })
    it('should write a message to the driver', async () => {
        const messageField = await $(page.messageField);
        await messageField.waitForDisplayed();
        await messageField.setValue('Happy to see you soon!');
        await expect(messageField).toHaveValue('Happy to see you soon!');
    }) 
    it('should order a Blanket and handkerchiefs', async () => {
        const supportivePlanButton = await $(page.supportivePlanButton);
        await supportivePlanButton.waitForDisplayed();
        await supportivePlanButton.click();
        const classList = await supportivePlanButton.getAttribute('class'); 
        await expect(classList).toContain('tcard active');
        const blanketAndHandkerchiesCheckbox = await $(page.blanketAndHandkerchiesCheckbox);
        await blanketAndHandkerchiesCheckbox.waitForDisplayed();
        await blanketAndHandkerchiesCheckbox.click();
        const blanketAndHandkerchiesCheckboxInput = await $(page.blanketAndHandkerchiesCheckboxInput);
        await expect(blanketAndHandkerchiesCheckboxInput).toBeChecked();
    })
    it('should order 2 Ice creams', async () => {
        const supportivePlanButton = await $(page.supportivePlanButton);
        await supportivePlanButton.waitForDisplayed();
        await supportivePlanButton.click();
        const classList = await supportivePlanButton.getAttribute('class'); 
        await expect(classList).toContain('tcard active');
        const iceCreamCounter = await $(page.iceCreamCounter);
        await iceCreamCounter.waitForDisplayed();
        await iceCreamCounter.click();
        await iceCreamCounter.click();
        const iceCreamCounterValue = await $(page.iceCreamCounterValue);
        await expect(iceCreamCounterValue).toHaveText('2');
    })
    it('should open the car search modal', async () => {
        const carSearchButton = await $(page.carSearchButton);
        await carSearchButton.waitForDisplayed();
        await carSearchButton.click();
        const carSearchModal = await $(page.carSearchModal);
        await expect(carSearchModal).toBeExisting();
    })
})
