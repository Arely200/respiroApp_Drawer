import React from "react";
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from "react-native";
import { colors, spacing } from "../theme";

export default function ReflectionScreen({ eyebrow, title, titleAccent, art, body, tag }) {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.eyebrow}>{eyebrow}</Text>

        <View style={styles.artWrap}>{art}</View>

        <Text style={styles.title}>
          {title}
          {titleAccent ? <Text style={styles.titleAccent}>{titleAccent}</Text> : null}
        </Text>

        <Text style={styles.quoteMark}>“</Text>
        <Text style={styles.body}>{body}</Text>

        {tag ? (
          <View style={styles.tag}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.panel },
  container: {
    flexGrow: 1,
    alignItems: "center",
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.xl,
  },
  eyebrow: {
    fontFamily: "System",
    fontSize: 11,
    letterSpacing: 2,
    textTransform: "uppercase",
    color: colors.inkSoft,
    marginBottom: spacing.sm,
  },
  artWrap: {
    marginVertical: spacing.md,
  },
  title: {
    fontSize: 26,
    fontWeight: "600",
    textAlign: "center",
    color: colors.ink,
    marginBottom: spacing.sm,
    maxWidth: 300,
  },
  titleAccent: {
    color: colors.teal,
    fontStyle: "italic",
  },
  quoteMark: {
    fontSize: 40,
    color: colors.coral,
    marginBottom: spacing.xs,
  },
  body: {
    fontSize: 15.5,
    lineHeight: 24,
    textAlign: "center",
    color: colors.inkSoft,
    maxWidth: 300,
    marginBottom: spacing.sm,
  },
  tag: {
    marginTop: spacing.md,
    backgroundColor: colors.sand,
    paddingVertical: 9,
    paddingHorizontal: 16,
    borderRadius: 999,
  },
  tagText: {
    fontSize: 12.5,
    color: colors.ink,
  },
});
