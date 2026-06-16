import { StatusBar } from "expo-status-bar";
import { StyleSheet, View } from "react-native";
import { PaperProvider } from "react-native-paper";
import SingleMovie from "./src/pages/SingleMovie";

export default function App() {
  return (
    <PaperProvider>
      <View style={styles.container}>
        <StatusBar style="light" />
        <SingleMovie />
      </View>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
  },
});