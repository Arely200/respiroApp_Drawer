import React, { useEffect, useRef } from "react";
import { Animated, Easing, StyleSheet, View } from "react-native";
import Svg, { Path, Circle } from "react-native-svg";
import { colors } from "../theme";

export default function WavesArt() {
  const shift = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(shift, {
          toValue: 1,
          duration: 2300,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(shift, {
          toValue: 0,
          duration: 2300,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [shift]);

  const translateY = shift.interpolate({ inputRange: [0, 1], outputRange: [0, 5] });

  return (
    <View style={styles.wrap}>
      <Svg viewBox="0 0 240 240" width="100%" height="100%">
        <Circle cx="126" cy="70" r="30" fill={colors.sand} />
        <Circle cx="138" cy="60" r="30" fill={colors.panel} />
        <Path
          d="M20 150 Q60 130 100 150 T180 150 T240 150"
          fill="none"
          stroke={colors.teal}
          strokeWidth={2}
          opacity={0.35}
        />
        <Path
          d="M20 190 Q60 175 100 190 T180 190 T240 190"
          fill="none"
          stroke={colors.coral}
          strokeWidth={2}
          opacity={0.5}
        />
      </Svg>
      <Animated.View style={[styles.mainWave, { transform: [{ translateY }] }]}>
        <Svg viewBox="0 0 240 40" width="100%" height={40}>
          <Path
            d="M20 20 Q60 0 100 20 T180 20 T240 20"
            fill="none"
            stroke={colors.teal}
            strokeWidth={3}
          />
        </Svg>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: 220,
    height: 220,
    justifyContent: "center",
  },
  mainWave: {
    position: "absolute",
    top: 105,
    width: 220,
  },
});
