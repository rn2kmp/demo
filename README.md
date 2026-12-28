# rn2kmp demo project

This is a demo project to demonstrate the usage of rn2kmp, with the explanation of each step to recreate it.

## Create the React Native app

Create a new React Native app using the following command:

```bash
npx create-expo-app@latest
```

Then reset to default and prebuild to have your own build (opt out of Expo Go):

```bash
npm run reset-project
npx expo prebuild
```

The created React Native app here is in the `react-native-app` directory.

## Create the Kotlin Multiplatform app

We're creating a Kotlin Multiplatform app that we will embed into our React Native app.

Create the Kotlin Multiplatform app using the Kotlin Multiplatform plugin in IntelliJ IDEA or Android Studio.

The created Kotlin Multiplatform app here is in the `kotlin-multiplatform-app` directory.

## Install the plugin on the Kotlin Multiplatform app

Open your `shared/build.gradle.kts` file and add the rn2kmp plugin:

```kotlin
plugins {
    id("dev.rn2kmp") version "0.1.0" // Use the latest version of the rn2kmp plugin
}
```

Then configure the rn2kmp plugin in the same `shared/build.gradle.kts` file:

```kotlin
rn2kmp {
    packageDirectory = file("../../react-native-app/packages/kotlin-multiplatform-app")
}
```

Also ensure your root `build.gradle.kts` sets a version so the Kotlin Multiplatform package can be imported by the generated React Native package:

```kotlin
allprojects {
    version = "1.0.0"
}
```

You can annotate your Kotlin Multiplatform code with `@ReactNativeFunction` or `@ReactNativeComponent` to expose it to the React Native side.

Finally launch the task to generate the package once so it can be installed on the React Native side.
This has to be done once, and then building the React Native app automatically rebuilds the Kotlin Multiplatform package as needed.

```bash
./gradlew generateReactNativeBindings
```

## Install the package in the React Native app

Navigate to the React Native app directory and install the generated package:

```bash
cd react-native-app
npm install ./packages/kotlin-multiplatform-app
```

Also install expo build properties and ensure Kotlin version is set to a compatible version with your Kotlin Multiplatform app.

```bash
npx expo install expo-build-properties
```

```json
{
  "expo": {
    "plugins": [
      [
        "expo-build-properties",
        {
          "android": {
            "kotlinVersion": "2.4.0"
          }
        }
      ]
    ]
  }
}
```

Then import and use the generated package in your React Native code as needed.

```ts
import { App, sayHello } from "react-native-shared";

export default function Index() {
  console.log(sayHello("World")); // Call a function from KMP

  return (
    <App style={styles.container}/> // Render a component from KMP
  );
}
```

Finally launch the app using one of those commands:

```bash
npm run android
npm run ios
```

## Run the same package on the web

The demo uses a Kotlin/JS browser target alongside Android and iOS. The Gradle plugin detects it and adds
a browser entry point when you run `./gradlew :shared:generateReactNativeBindings`. Use Compose Multiplatform
1.13 or later for embedded Compose views so removing a viewport also disposes the composition.

```kotlin
kotlin {
    js {
        browser()
        useEsModules()
    }
}
```

Both web hosts use `import { App, sayHello } from "react-native-shared"`. The package's
`browser` export selects the Kotlin/JS adapter. The native app uses the `react-native` export
for TurboModules and Fabric. On web, give the Compose host a definite size so its canvas can fit inside it.

The branch uses a `0.3.0-web-SNAPSHOT` of both the compiler and Gradle plugin from Maven local.
After generating the package from `kotlin-multiplatform-app`, install and run either host from the repository root.

### React DOM with Vite

```sh
npm --prefix react-dom-app install
npm --prefix react-dom-app run dev
```

Vite resolves Skiko's WASM URL during its build. The demo also stages the `composeResources` directory
and configures Vite to use one copy of React for both the app and the linked package.

### React Native Web with Expo

```sh
npm --prefix react-native-app install
npm --prefix react-native-app run web:export
cd react-native-app
npx expo serve
```

The export uses Expo Router's single-page output. It stages the Compose resources at the web root and copies
`skiko.wasm` next to the Metro scripts, where the generated Skiko loader looks for it. The Kotlin/JS
Compose renderer runs in the browser.

Enjoy your Kotlin Multiplatform app integrated with React Native!

Then, when you're done migrating all code from your React Native app to the Kotlin Multiplatform app, you can remove the original React Native app and rely entirely on the Kotlin Multiplatform app.
