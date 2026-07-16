import React, { useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Easing,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { StatusBar as ExpoStatusBar } from "expo-status-bar";

import RespirarScreen from "./screens/RespirarScreen";
import GratitudScreen from "./screens/GratitudScreen";
import CalmaScreen from "./screens/CalmaScreen";
import { colors, spacing } from "./theme";

const { width } = Dimensions.get("window");
const DRAWER_WIDTH = Math.min(width * 0.78, 300);

const SCREENS = [
  { key: "respirar", num: "01", label: "Respirar", Component: RespirarScreen },
  { key: "gratitud", num: "02", label: "Gratitud", Component: GratitudScreen },
  { key: "calma", num: "03", label: "Calma", Component: CalmaScreen },
];

export default function App() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const translateX = useRef(new Animated.Value(-DRAWER_WIDTH)).current;
  const scrimOpacity = useRef(new Animated.Value(0)).current;

  const openDrawer = () => {
    setDrawerOpen(true);
    Animated.parallel([
      Animated.timing(translateX, {
        toValue: 0,
        duration: 300,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(scrimOpacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const closeDrawer = () => {
    Animated.parallel([
      Animated.timing(translateX, {
        toValue: -DRAWER_WIDTH,
        duration: 260,
        easing: Easing.in(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(scrimOpacity, {
        toValue: 0,
        duration: 260,
        useNativeDriver: true,
      }),
    ]).start(() => setDrawerOpen(false));
  };

  const goToScreen = (index) => {
    setActiveIndex(index);
    closeDrawer();
  };

  const ActiveScreen = SCREENS[activeIndex].Component;

  return (
    <SafeAreaView style={styles.root}>
      <ExpoStatusBar style="dark" />
      <StatusBar barStyle="dark-content" />

      {/* Top bar */}
      <View style={styles.topbar}>
        <TouchableOpacity style={styles.burger} onPress={openDrawer} activeOpacity={0.7}>
          <View style={styles.burgerLine} />
          <View style={styles.burgerLine} />
          <View style={styles.burgerLine} />
        </TouchableOpacity>
        <Text style={styles.brand}>
          Respiro <Text style={styles.brandAccent}>·</Text>
        </Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Active screen */}
      <ActiveScreen />

      {/* Bottom dots */}
      <View style={styles.bottomNav}>
        {SCREENS.map((s, i) => (
          <Pressable
            key={s.key}
            onPress={() => setActiveIndex(i)}
            style={[styles.dot, i === activeIndex && styles.dotActive]}
          />
        ))}
      </View>

      {/* Scrim */}
      {drawerOpen && (
        <Animated.View style={[styles.scrim, { opacity: scrimOpacity }]}>
          <Pressable style={StyleSheet.absoluteFill} onPress={closeDrawer} />
        </Animated.View>
      )}

      {/* Drawer */}
      <Animated.View
        style={[
          styles.drawer,
          { width: DRAWER_WIDTH, transform: [{ translateX }] },
        ]}
      >
        <Text style={styles.drawerEyebrow}>Pausa consciente</Text>
        <Text style={styles.drawerTitle}>Tus tres{"\n"}momentos</Text>

        {SCREENS.map((s, i) => (
          <TouchableOpacity
            key={s.key}
            style={[styles.drawerItem, i === activeIndex && styles.drawerItemActive]}
            onPress={() => goToScreen(i)}
            activeOpacity={0.7}
          >
            <Text style={styles.drawerNum}>{s.num}</Text>
            <View style={styles.drawerDot} />
            <Text style={styles.drawerLabel}>{s.label}</Text>
          </TouchableOpacity>
        ))}

        <View style={styles.drawerFooter}>
          <Text style={styles.drawerFooterText}>
            No hay prisa.{"\n"}Un momento a la vez.
          </Text>
        </View>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.panel,
  },
  topbar: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  burger: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.line,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  burgerLine: {
    width: 16,
    height: 2,
    borderRadius: 2,
    backgroundColor: colors.ink,
  },
  brand: {
    fontSize: 19,
    fontWeight: "600",
    color: colors.ink,
  },
  brandAccent: {
    color: colors.teal,
  },
  bottomNav: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 8,
    paddingVertical: spacing.md,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.line,
  },
  dotActive: {
    width: 22,
    backgroundColor: colors.teal,
  },
  scrim: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(43,51,47,0.35)",
  },
  drawer: {
    position: "absolute",
    top: 0,
    left: 0,
    bottom: 0,
    backgroundColor: colors.teal,
    paddingHorizontal: spacing.md,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  drawerEyebrow: {
    fontSize: 11,
    letterSpacing: 1.5,
    textTransform: "uppercase",
    color: "rgba(239,243,239,0.6)",
    marginBottom: 6,
  },
  drawerTitle: {
    fontSize: 24,
    fontWeight: "600",
    color: "#EFF3EF",
    marginBottom: spacing.lg,
  },
  drawerItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 14,
    paddingHorizontal: 10,
    borderRadius: 12,
    marginBottom: 4,
  },
  drawerItemActive: {
    backgroundColor: "rgba(255,255,255,0.14)",
  },
  drawerNum: {
    fontSize: 11,
    color: "rgba(239,243,239,0.55)",
    width: 16,
  },
  drawerDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: colors.sand,
  },
  drawerLabel: {
    fontSize: 15.5,
    color: "#EFF3EF",
  },
  drawerFooter: {
    marginTop: "auto",
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.15)",
  },
  drawerFooterText: {
    fontSize: 11,
    lineHeight: 18,
    color: "rgba(239,243,239,0.5)",
  },
});
