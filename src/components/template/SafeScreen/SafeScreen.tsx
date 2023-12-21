import { SafeAreaView, StatusBar, StyleSheet } from "react-native";
import { useTheme } from "@/theme";

import type { PropsWithChildren } from "react";
import ImageVariant from "@/components/atoms/ImageVariant/ImageVariant";

function SafeScreen({ children }: PropsWithChildren) {
  const { layout, variant, navigationTheme } = useTheme();

  return (
    <SafeAreaView
      style={[
        layout.flex_1,
        { backgroundColor: navigationTheme.colors.background },
      ]}
    >
      <StatusBar
        barStyle={variant === "dark" ? "light-content" : "dark-content"}
      />
      <ImageVariant
        source={require("../../../theme/assets/images/logo.png")}
        style={styles.topImage}
      />
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  topImage: {
    width: "100%",
    height: 100,
    resizeMode: "contain",
    position: "absolute",
    top: 10,
    left: 0,
    zIndex: 1,
  },
});

export default SafeScreen;
