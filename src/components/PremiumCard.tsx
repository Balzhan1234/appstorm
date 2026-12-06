import React, { useRef } from "react";
import {
  Animated,
  Pressable,
  Text,
  View,
  StyleSheet
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";

export default function PremiumCard({
  title,
  subtitle,
  icon = "diamond-outline",
  onPress
}: {
  title: string;
  subtitle: string;
  icon?: string;
  onPress?: () => void;
}) {
  const scale = useRef(new Animated.Value(1)).current;

  const animate = (value: number) => {
    Animated.spring(scale, {
      toValue: value,
      useNativeDriver: false,
      friction: 5
    }).start();
  };

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => animate(0.96)}
      onPressOut={() => animate(1)}
    >
      <Animated.View style={{
        transform: [{ scale }],
        marginVertical: 12
      }}>
        <LinearGradient
          colors={["#A855F7", "#7C3AED", "#312E81"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.card}
        >
          <View style={styles.circleOne} />
          <View style={styles.circleTwo} />

          <View style={styles.iconBox}>
            <Ionicons
              name={icon as any}
              size={32}
              color="#FFFFFF"
            />
          </View>

          <Text style={styles.brand}>NOVA PREMIUM</Text>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>

          <View style={styles.footer}>
            <Text style={styles.link}>Толығырақ</Text>
            <Ionicons
              name="arrow-forward"
              size={22}
              color="white"
            />
          </View>
        </LinearGradient>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 26,
    borderRadius: 32,
    minHeight: 260,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#FFFFFF35",
    elevation: 12,
    shadowColor: "#7C3AED",
    shadowOpacity: 0.35,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 }
  },
  circleOne: {
    position: "absolute",
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: "#FFFFFF15",
    right: -80,
    top: -90
  },
  circleTwo: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "#FFFFFF10",
    right: -30,
    bottom: -70
  },
  iconBox: {
    width: 62,
    height: 62,
    borderRadius: 21,
    backgroundColor: "#FFFFFF25",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#FFFFFF30"
  },
  brand: {
    color: "#E9D5FF",
    letterSpacing: 5,
    fontSize: 11,
    fontWeight: "800",
    marginTop: 20
  },
  title: {
    color: "white",
    fontSize: 32,
    fontWeight: "900",
    marginVertical: 10
  },
  subtitle: {
    color: "#E9D5FF",
    fontSize: 15,
    lineHeight: 23
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginTop: 20
  },
  link: {
    color: "white",
    fontWeight: "800"
  }
});

