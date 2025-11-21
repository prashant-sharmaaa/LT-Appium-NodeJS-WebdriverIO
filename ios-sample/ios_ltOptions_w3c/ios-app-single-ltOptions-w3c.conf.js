exports.config = {
  user: process.env.LT_USERNAME || "username",
  key: process.env.LT_ACCESS_KEY || "accesskey",

  updateJob: false,
  specs: [
    "/Users/prashantsharma/Documents/code/LT-appium-nodejs-webdriverio/specs/ios-test.js"
  ],
  exclude: [],

  maxInstances: 10,

  capabilities: [
    {
      platformName: "iOS",

      // All LT capabilities must go here
      "lt:options": {
        deviceName: "iPhone .*",
        platformVersion: "17",
        app: process.env.LT_APP_ID || "lt://App_ID",
        enableCustomTranslation: true,
        enableAudioInjection: true,
        isRealMobile: true,
        iosLiveInteraceion: true,
        media: "lt://media",
        w3c: true,
        name: "ios_ltOptions_w3c",

        // moved from commonCapabilities
        build: "Testing",
        network: true,
        devicelog: true,
        visual: true,
      }
    }
  ],

  logLevel: "info",
  coloredLogs: true,
  screenshotPath: "./errorShots/",

  baseUrl: "",
  waitforTimeout: 10000,
  connectionRetryTimeout: 90000,
  connectionRetryCount: 3,

  path: "/wd/hub",
  hostname: process.env.LT_GRID_URL || "mobile-hub.lambdatest.com",
  port: 80,

  framework: "mocha",
  mochaOpts: {
    ui: "bdd",
    timeout: 20000
  }
};
