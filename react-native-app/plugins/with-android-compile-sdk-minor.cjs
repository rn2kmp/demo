const { withAppBuildGradle } = require("expo/config-plugins");

module.exports = function withAndroidCompileSdkMinor(config) {
  return withAppBuildGradle(config, (config) => {
    const original = "compileSdk rootProject.ext.compileSdkVersion";
    const sdkWithMinor = [
      "compileSdk {",
      "        version = release(rootProject.ext.compileSdkVersion) {",
      "            minorApiLevel = 1",
      "        }",
      "    }",
    ].join("\n");
    if (config.modResults.contents.includes(sdkWithMinor)) return config;
    if (!config.modResults.contents.includes(original)) {
      throw new Error("Cannot configure the Compose compile SDK in this Expo template.");
    }
    config.modResults.contents = config.modResults.contents.replace(original, sdkWithMinor);
    return config;
  });
};
