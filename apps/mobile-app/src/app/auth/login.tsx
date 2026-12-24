import { COLORS } from "@/design/colors";
import { FONTS } from "@/design/fonts";
import { Image } from "expo-image";
import { Text, View, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LoginScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.logoContainer}>
        <Image source={require("@/assets/icon.png")} style={styles.logoImage} />
        <Text style={styles.logoText}>pulse</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "column",
    flex: 1,
    backgroundColor: COLORS.background,
    paddingLeft: 30,
    paddingRight: 30,
    paddingTop: 72,
  },
  logoContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
  },
  logoText: {
    width: "fit",
    fontFamily: FONTS.IBM_Plex_Mono[600],
    color: COLORS.text,
    fontSize: 20,
  },
  logoImage: {
    width: 44,
    height: 44,
    borderRadius: 10,
  },
});
