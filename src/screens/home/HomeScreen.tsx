import React, { useEffect, useState } from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Screen, Heading, Card, Muted } from "../../components/UI";
import { useApp } from "../../context/AppContext";
import { getWeather, weatherText } from "../../services/weatherService";

export default function HomeScreen({ navigation }: any) {
  const { user, colors, favorites, activity, dark, setDark } = useApp();
  const [weather, setWeather] = useState<any>(null);

  useEffect(() => {
    let active = true;

    getWeather(0)
      .then(data => {
        if (active) setWeather(data);
      })
      .catch(() => {});

    return () => { active = false; };
  }, []);

  const tools = [
    { title: "Тапсырмалар", icon: "checkbox-outline", route: "Tasks", color: "#A78BFA" },
    { title: "Жазбалар", icon: "document-text-outline", route: "Notes", color: "#FBBF24" },
    { title: "Калькулятор", icon: "calculator-outline", route: "Calculator", color: "#34D399" },
    { title: "Күнтізбе", icon: "calendar-outline", route: "Calendar", color: "#F472B6" },
    { title: "Секундомер", icon: "stopwatch-outline", route: "Timer", color: "#FB923C" },
    { title: "Ауа райы", icon: "partly-sunny-outline", route: "Weather", color: "#60A5FA" },
    { title: "Іздеу", icon: "search-outline", route: "Search", color: "#C084FC" },
    { title: "Санаттар", icon: "apps-outline", route: "Categories", color: "#2DD4BF" },
    { title: "Баптаулар", icon: "settings-outline", route: "Settings", color: "#94A3B8" }
  ];

  return (
    <Screen>
      <View style={{
        flexDirection: "row",
        alignItems: "center",
        marginVertical: 18,
        gap: 10
      }}>
        <View style={{ flex: 1 }}>
          <Text style={{
            color: colors.primary,
            letterSpacing: 4,
            fontSize: 12,
            fontWeight: "900"
          }}>NOVA 2.0</Text>

          <Text style={{
            color: colors.text,
            fontSize: 29,
            fontWeight: "900",
            marginVertical: 8
          }}>Сәлем, {user?.firstName}! 👋</Text>

          <Muted>Жеке цифрлық көмекшің</Muted>
        </View>

        <Pressable onPress={() => setDark(!dark)}
          style={{
            backgroundColor: colors.surface,
            padding: 12,
            borderRadius: 17
          }}>
          <Ionicons
            name={dark ? "sunny-outline" : "moon-outline"}
            color={colors.primary}
            size={24}
          />
        </Pressable>

        <Pressable onPress={() => navigation.navigate("Notifications")}
          style={{
            backgroundColor: colors.surface,
            padding: 12,
            borderRadius: 17
          }}>
          <Ionicons name="notifications-outline"
            size={24} color={colors.primary} />
        </Pressable>
      </View>

      <LinearGradient
        colors={["#A855F7", "#6D28D9", "#312E81"]}
        style={{
          borderRadius: 32,
          padding: 25,
          overflow: "hidden"
        }}
      >
        <View style={{
          position: "absolute",
          width: 210,
          height: 210,
          borderRadius: 110,
          backgroundColor: "#FFFFFF15",
          right: -75,
          top: -60
        }} />

        <Ionicons name="rocket-outline"
          color="white" size={48} />

        <Text style={{
          color: "#DDD6FE",
          letterSpacing: 3,
          fontWeight: "800",
          marginTop: 15,
          fontSize: 11
        }}>NOVA PRODUCTIVITY</Text>

        <Text style={{
          color: "white",
          fontSize: 32,
          fontWeight: "900",
          marginVertical: 10
        }}>Күніңді тиімді өткіз!</Text>

        <Text style={{
          color: "#E9D5FF",
          fontSize: 15
        }}>Барлық қажетті құрал бір жерде.</Text>

        <Pressable
          onPress={() => navigation.navigate("Tasks")}
          style={{
            backgroundColor: "#FFFFFF25",
            padding: 16,
            borderRadius: 18,
            marginTop: 20,
            flexDirection: "row",
            justifyContent: "space-between"
          }}
        >
          <Text style={{
            color: "white",
            fontWeight: "800"
          }}>Жоспарлауды бастау</Text>

          <Ionicons name="arrow-forward"
            color="white" size={22} />
        </Pressable>
      </LinearGradient>

      <Heading>Менің құралдарым</Heading>

      <View style={{
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between"
      }}>
        {tools.map(tool => (
          <Pressable
            key={tool.route}
            onPress={() => navigation.navigate(tool.route)}
            style={({ pressed }) => ({
              width: "31.5%",
              minHeight: 115,
              borderRadius: 22,
              backgroundColor: colors.surface,
              borderWidth: 1,
              borderColor: colors.border,
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 12,
              padding: 8,
              opacity: pressed ? 0.6 : 1
            })}
          >
            <View style={{
              width: 48,
              height: 48,
              borderRadius: 16,
              backgroundColor: tool.color + "25",
              alignItems: "center",
              justifyContent: "center"
            }}>
              <Ionicons
                name={tool.icon as any}
                color={tool.color}
                size={27}
              />
            </View>

            <Text style={{
              color: colors.text,
              fontSize: 11,
              fontWeight: "800",
              textAlign: "center",
              marginTop: 12
            }}>{tool.title}</Text>
          </Pressable>
        ))}
      </View>

      <Card onPress={() => navigation.navigate("Calendar")}>
        <View style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 15
        }}>
          <Ionicons name="calendar-outline"
            size={38} color="#F472B6" />

          <View style={{ flex: 1 }}>
            <Muted>БҮГІНГІ КҮН</Muted>
            <Text style={{
              color: colors.text,
              fontSize: 20,
              fontWeight: "800"
            }}>{new Date().toLocaleDateString("kk-KZ")}</Text>
          </View>
        </View>
      </Card>

      <Card onPress={() => navigation.navigate("Weather")}>
        <View style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 15
        }}>
          <Ionicons name="partly-sunny-outline"
            size={48} color="#60A5FA" />

          <View style={{ flex: 1 }}>
            <Text style={{
              color: colors.text,
              fontSize: 20,
              fontWeight: "800"
            }}>Алматы</Text>

            <Muted>
              {weather ? weatherText(weather.weather_code) : "Ауа райы"}
            </Muted>
          </View>

          <Text style={{
            color: colors.text,
            fontSize: 34,
            fontWeight: "900"
          }}>
            {weather ? Math.round(weather.temperature_2m) + "°" : "--"}
          </Text>
        </View>
      </Card>

      <Heading>Жеке статистика</Heading>

      <View style={{ flexDirection: "row", gap: 12 }}>
        <View style={{ flex: 1 }}>
          <Card onPress={() => navigation.navigate("Favorites")}>
            <Ionicons name="heart-outline"
              size={30} color="#F472B6" />

            <Text style={{
              color: colors.text,
              fontSize: 35,
              fontWeight: "900",
              marginVertical: 10
            }}>{favorites.length}</Text>

            <Muted>Таңдаулылар</Muted>
          </Card>
        </View>

        <View style={{ flex: 1 }}>
          <Card onPress={() => navigation.navigate("Activity")}>
            <Ionicons name="pulse-outline"
              size={30} color="#34D399" />

            <Text style={{
              color: colors.text,
              fontSize: 35,
              fontWeight: "900",
              marginVertical: 10
            }}>{activity.length}</Text>

            <Muted>Белсенділік</Muted>
          </Card>
        </View>
      </View>

      <Text style={{
        textAlign: "center",
        color: colors.muted,
        letterSpacing: 4,
        fontSize: 11,
        marginVertical: 25
      }}>NOVA MOBILE 2.0</Text>
    </Screen>
  );
}
