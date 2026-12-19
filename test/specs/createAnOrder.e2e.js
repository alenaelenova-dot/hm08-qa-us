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
    it('should open phone number modal', async () => {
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
    it('should open payment method modal', async () => {
        const paymentMethodButton = await $(page.paymentMethodButton);
        await paymentMethodButton.waitForDisplayed();
        await paymentMethodButton.click();
        const paymentMethodModal = await $(page.paymentMethodModal);
        await expect(paymentMethodModal).toBeExisting();
    })

})

