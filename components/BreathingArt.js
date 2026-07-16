import React, { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet, View } from "react-native";
import Svg, { Circle } from "react-native-svg";
import { colors } from "../theme";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export default function BreathingArt() {
  const scale = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(scale, {
          toValue: 1.12,
          duration: 2200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 1,
          duration: 2200,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [scale]);

  return (
    <View style={styles.wrap}>
      <Svg viewBox="0 0 240 240" width="100%" height="100%">
        <Circle
          cx={120}
          cy={120}
          r={70}
          fill="none"
          stroke={colors.teal}
          strokeWidth={1.5}
          opacity={0.35}
        />
        <Circle cx={120} cy={120} r={58} fill="none" stroke={colors.sand} strokeWidth={1.5} />
        <Circle cx={120} cy={120} r={6} fill={colors.coral} />
      </Svg>
      {/* animated pulse layer, scaled via Animated.View since RN SVG animates props not transforms easily here */}
      <Animated.View
        pointerEvents="none"
        style={[
          styles.pulseWrap,
          { transform: [{ scale }] },
        ]}
      >
        <Svg viewBox="0 0 240 240" width="100%" height="100%">
          <Circle cx={120} cy={120} r={58} fill={colors.teal} opacity={0.9} />
        </Svg>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: 220,
    height: 220,
    alignItems: "center",
    justifyContent: "center",
  },
  pulseWrap: {
    position: "absolute",
    width: 220,
    height: 220,
  },
});
