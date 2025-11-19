describe("Proverbial APK", () => {

  // -------------------------------
  //  BEFORE ALL — AUDIO INJECTION
  // -------------------------------
  before(async () => {
    // Inject audio file
    await driver.execute("lambda-audio-injection=lt://MEDIA63bd6b6b7d7b419c9faffce433c6038e");
  });

  // -------------------------------
  //  TEST CASES
  // -------------------------------

  it("Changes color", async () => {
    const color = await $("id=color");
    await color.waitForDisplayed({ timeout: 30000 });
    await color.click();
    await color.click();
  });

  it("Changes text", async () => {
    const text = await $("id=Text");
    await text.waitForDisplayed({ timeout: 30000 });
    await text.click();
  });

  it("Toast", async () => {
    const toast = await $("id=toast");
    await toast.waitForDisplayed({ timeout: 30000 });
    await toast.click();
  });

  it("Notification", async () => {
    const nf = await $("id=notification");
    await nf.waitForDisplayed({ timeout: 30000 });
    await nf.click();
  });

  it("Geolocation", async () => {
    const geo = await $("id=geoLocation");
    await geo.waitForDisplayed({ timeout: 30000 });
    await geo.click();
    await browser.pause(10000);
    await driver.back();
  });

  // -------------------------------
  // AFTER ALL — STOP AUDIO
  // -------------------------------

});
