import React, { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet, View } from "react-native";
import Svg, { Ellipse, Line, Circle } from "react-native-svg";
import { colors } from "../theme";

export default function PlantArt() {
  const rotate = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(rotate, {
          toValue: 1,
          duration: 2500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(rotate, {
          toValue: -1,
          duration: 2500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(rotate, {
          toValue: 0,
          duration: 2500,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [rotate]);

  const rotateDeg = rotate.interpolate({
    inputRange: [-1, 1],
    outputRange: ["-2deg", "2deg"],
  });

  return (
    <View style={styles.wrap}>
      <Animated.View style={[styles.plant, { transform: [{ rotate: rotateDeg }] }]}>
        <Svg viewBox="0 0 240 240" width="100%" height="100%">
          <Line x1="120" y1="220" x2="120" y2="120" stroke={colors.teal} strokeWidth={4} strokeLinecap="round" />
          <Ellipse cx="90" cy="110" rx="26" ry="16" fill={colors.teal} transform="rotate(-25 90 110)" />
          <Ellipse cx="150" cy="105" rx="28" ry="17" fill="#4C6E67" transform="rotate(20 150 105)" />
          <Ellipse cx="120" cy="80" rx="24" ry="30" fill="#5C7F77" />
          <Circle cx="120" cy="60" r="12" fill={colors.coral} />
        </Svg>
      </Animated.View>
      <Svg viewBox="0 0 240 30" width="100%" height={20}>
        <Ellipse cx="120" cy="15" rx="60" ry="8" fill={colors.sand} />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: 220,
    alignItems: "center",
    justifyContent: "center",
  },
  plant: {
    width: 220,
    height: 220,
  },
});
