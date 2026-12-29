import { StyleSheet, Text, View } from "react-native";
import { App, sayHello } from "react-native-shared";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text>{sayHello("React Native")}</Text>
      <App style={styles.compose} testID="compose-demo" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  compose: {
    flex: 1,
    minHeight: 360,
    width: "100%",
  },
});
