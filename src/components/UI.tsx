import React, { ReactNode } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useApp } from "../context/AppContext";

export function Screen({
  children,
  title,
  subtitle,
  back = false
}: {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  back?: boolean;
}) {
  const { colors } = useApp();
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={{
      flex: 1,
      backgroundColor: colors.background
    }}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          padding: 22,
          paddingBottom: 36
        }}
      >
        {back && (
          <Pressable
            onPress={() => navigation.goBack()}
            style={{ marginBottom: 18 }}
          >
            <Ionicons
              name="arrow-back"
              size={26}
              color={colors.text}
            />
          </Pressable>
        )}

        {title && (
          <Text style={{
            color: colors.text,
            fontSize: 30,
            fontWeight: "800",
            marginBottom: 8
          }}>{title}</Text>
        )}

        {subtitle && <Muted>{subtitle}</Muted>}

        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export function Muted({ children }: { children: ReactNode }) {
  const { colors } = useApp();

  return (
    <Text style={{
      color: colors.muted,
      fontSize: 14,
      lineHeight: 22,
      marginBottom: 10
    }}>{children}</Text>
  );
}

export function Heading({ children }: { children: ReactNode }) {
  const { colors } = useApp();

  return (
    <Text style={{
      fontSize: 20,
      fontWeight: "800",
      color: colors.text,
      marginVertical: 14
    }}>{children}</Text>
  );
}

export function Logo() {
  return (
    <View style={{
      alignItems: "center",
      marginVertical: 30
    }}>
      <LinearGradient
        colors={["#A78BFA", "#5424CF"]}
        style={{
          width: 88,
          height: 88,
          borderRadius: 28,
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        <Ionicons
          name="diamond"
          color="white"
          size={44}
        />
      </LinearGradient>

      <Text style={{
        color: "#8B5CF6",
        fontSize: 28,
        fontWeight: "900",
        letterSpacing: 8,
        marginTop: 14
      }}>NOVA</Text>

      <Muted>MOBILE EXPERIENCE</Muted>
    </View>
  );
}

export function Field({
  label,
  value,
  onChangeText,
  secure = false
}: {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  secure?: boolean;
}) {
  const { colors } = useApp();
  const [visible, setVisible] = React.useState(false);

  return (
    <View style={{ marginBottom: 14 }}>
      <Text style={{
        color: colors.text,
        fontWeight: "600",
        marginBottom: 8
      }}>{label}</Text>

      <View style={{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.surface,
        borderColor: colors.border,
        borderWidth: 1,
        borderRadius: 16
      }}>
        <TextInput
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secure && !visible}
          autoCapitalize="none"
          placeholder={label}
          placeholderTextColor={colors.muted}
          style={{
            flex: 1,
            padding: 16,
            fontSize: 15,
            color: colors.text
          }}
        />

        {secure && (
          <Pressable
            onPress={() => setVisible(!visible)}
            style={{ padding: 15 }}
          >
            <Ionicons
              name={visible ? "eye-off-outline" : "eye-outline"}
              size={23}
              color={colors.muted}
            />
          </Pressable>
        )}
      </View>
    </View>
  );
}

export function Button({
  title,
  onPress,
  secondary = false
}: {
  title: string;
  onPress: () => void;
  secondary?: boolean;
}) {
  const { colors } = useApp();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => ({
        marginVertical: 7,
        opacity: pressed ? 0.7 : 1
      })}
    >
      <LinearGradient
        colors={secondary
          ? [colors.surface, colors.surface]
          : ["#8959FF", "#6035DC"]}
        style={{
          padding: 17,
          borderRadius: 16,
          alignItems: "center"
        }}
      >
        <Text style={{
          color: secondary ? colors.text : "white",
          fontWeight: "800",
          fontSize: 16
        }}>{title}</Text>
      </LinearGradient>
    </Pressable>
  );
}

export function Card({
  children,
  onPress
}: {
  children: ReactNode;
  onPress?: () => void;
}) {
  const { colors } = useApp();

  const style = {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 22,
    padding: 18,
    marginVertical: 7
  };

  if (!onPress) {
    return <View style={style}>{children}</View>;
  }

  return (
    <Pressable onPress={onPress} style={style}>
      {children}
    </Pressable>
  );
}

export function Menu({
  title,
  icon = "grid-outline",
  onPress
}: {
  title: string;
  icon?: string;
  onPress: () => void;
}) {
  const { colors } = useApp();

  return (
    <Card onPress={onPress}>
      <View style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 14
      }}>
        <View style={{
          backgroundColor: "#9367FF20",
          borderRadius: 13,
          padding: 11
        }}>
          <Ionicons
            name={icon as any}
            size={23}
            color="#9367FF"
          />
        </View>

        <Text style={{
          color: colors.text,
          flex: 1,
          fontWeight: "700",
          fontSize: 15
        }}>{title}</Text>

        <Ionicons
          name="chevron-forward"
          color={colors.muted}
          size={18}
        />
      </View>
    </Card>
  );
}
