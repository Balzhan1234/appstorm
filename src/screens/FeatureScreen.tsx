import React, { useEffect, useState } from "react";
import {
  View, Text, Pressable, Switch, ActivityIndicator
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import {
  Screen, Card, Field, Button,
  Heading, Muted, Menu, Logo
} from "../components/UI";
import { useApp } from "../context/AppContext";
import { articles, categories } from "../data/content";
import {
  cities, getWeather, weatherText
} from "../services/weatherService";

export function FeatureScreen({
  navigation, route, kind
}: any) {
  const app = useApp();
  const { colors, user } = app;

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Барлығы");
  const [firstName, setFirstName] = useState(user?.firstName || "");
  const [lastName, setLastName] = useState(user?.lastName || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [city, setCity] = useState(0);
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const [read, setRead] = useState(false);
  const [language, setLanguage] = useState("Қазақша");

  const open = (name: string, params?: any) =>
    navigation.navigate(name, params);

  const text = (value: string) => (
    <Text style={{
      color: colors.text,
      fontSize: 16,
      lineHeight: 24
    }}>{value}</Text>
  );

  const menu = (
    title: string,
    icon: string,
    target: string
  ) => (
    <Menu key={target}
      title={title}
      icon={icon}
      onPress={() => open(target)}
    />
  );

  const articleCard = (article: any) => (
    <Card key={article.id}>
      <View style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 12
      }}>
        <Pressable
          onPress={() => open("Details", { id: article.id })}
          style={{
            flex: 1,
            flexDirection: "row",
            alignItems: "center",
            gap: 12
          }}
        >
          <View style={{
            padding: 15,
            borderRadius: 17,
            backgroundColor: "#9367FF20"
          }}>
            <Ionicons
              name={article.icon as any}
              size={28}
              color={colors.primary}
            />
          </View>

          <View style={{ flex: 1 }}>
            {text(article.title)}
            <Muted>{article.category}</Muted>
          </View>
        </Pressable>

        <Pressable
          onPress={() => app.toggleFavorite(article.id)}
          style={{ padding: 8 }}
        >
          <Ionicons
            name={app.favorites.includes(article.id)
              ? "heart" : "heart-outline"}
            size={26}
            color={colors.primary}
          />
        </Pressable>
      </View>
    </Card>
  );

  useEffect(() => {
    if (kind !== "Weather") return;

    let active = true;
    setLoading(true);
    setWeather(null);
    setError("");

    getWeather(city)
      .then(data => {
        if (active) setWeather(data);
      })
      .catch(() => {
        if (active) setError("Интернет байланысын тексеріңіз");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [kind, city, read]);

  if (kind === "Search") {
    const filtered = articles.filter(a =>
      (a.title + a.category + a.description)
        .toLowerCase()
        .includes(query.toLowerCase())
    );

    return (
      <Screen title="Іздеу" back>
        <Field label="Не іздейсіз?"
          value={query}
          onChangeText={setQuery} />

        <Muted>{filtered.length} нәтиже табылды</Muted>

        {filtered.map(articleCard)}

        {filtered.length === 0 && (
          <Card>
            <Heading>Нәтиже табылмады</Heading>
            <Muted>Басқа сөз жазып көріңіз.</Muted>
          </Card>
        )}
      </Screen>
    );
  }

  if (kind === "Explore") {
    return (
      <Screen title="Шолу" subtitle="Жаңа дүниелерді ашыңыз">
        <LinearGradient
          colors={["#8959FF", "#35208A"]}
          style={{ padding: 25, borderRadius: 25 }}
        >
          <Ionicons name="compass-outline"
            size={45} color="white" />
          <Text style={{
            color: "white",
            fontSize: 28,
            fontWeight: "900",
            marginTop: 15
          }}>Жаңа білім. Жаңа мүмкіндік.</Text>
        </LinearGradient>

        {menu("Іздеу", "search-outline", "Search")}
        {menu("Санаттар", "apps-outline", "Categories")}

        <Heading>Ұсынылған материалдар</Heading>
        {articles.map(articleCard)}
      </Screen>
    );
  }

  if (kind === "Categories") {
    return (
      <Screen title="Санаттар" back>
        <View style={{
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 8,
          marginVertical: 15
        }}>
          {categories.map(item => (
            <Pressable key={item}
              onPress={() => setCategory(item)}
              style={{
                padding: 13,
                borderRadius: 16,
                backgroundColor: category === item
                  ? colors.primary : colors.surface
              }}
            >
              <Text style={{
                color: category === item
                  ? "white" : colors.text
              }}>{item}</Text>
            </Pressable>
          ))}
        </View>

        {articles.filter(a =>
          category === "Барлығы" ||
          a.category === category
        ).map(articleCard)}
      </Screen>
    );
  }

  if (kind === "Details") {
    const item = articles.find(
      a => a.id === route?.params?.id
    ) || articles[0];

    return (
      <Screen title={item.title} back>
        <LinearGradient
          colors={["#A78BFA", "#6035DC"]}
          style={{
            padding: 40,
            borderRadius: 25,
            alignItems: "center"
          }}
        >
          <Ionicons name={item.icon as any}
            size={100} color="white" />
        </LinearGradient>

        <Heading>{item.category}</Heading>
        <Card>{text(item.description)}</Card>

        <Button
          title={app.favorites.includes(item.id)
            ? "Таңдаулыдан алып тастау"
            : "Таңдаулыға қосу"}
          onPress={() => app.toggleFavorite(item.id)}
        />
      </Screen>
    );
  }

  if (kind === "Favorites") {
    const items = articles.filter(a =>
      app.favorites.includes(a.id)
    );

    return (
      <Screen title="Таңдаулылар">
        <Muted>Сақталған материалдар: {items.length}</Muted>

        {items.length === 0 && (
          <Card>
            <View style={{ alignItems: "center" }}>
              <Ionicons name="heart-outline"
                size={80} color={colors.secondary} />
              <Heading>Әзірге бос</Heading>
            </View>
            <Muted>Ұнаған материалдарыңызды сақтаңыз.</Muted>
            <Button title="Материалдарды қарау"
              onPress={() => open("Explore")} />
          </Card>
        )}

        {items.map(articleCard)}
      </Screen>
    );
  }

  if (kind === "Messages") {
    return (
      <Screen title="Хабарламалар">
        <Muted>Сіздің сөйлесулеріңіз</Muted>

        <Card onPress={() => open("Chat")}>
          <View style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 15
          }}>
            <Ionicons name="chatbubbles"
              size={45} color={colors.primary} />
            <View style={{ flex: 1 }}>
              <Heading>NOVA Assistant</Heading>
              <Muted>Қолдау қызметі</Muted>
            </View>
            <Ionicons name="chevron-forward"
              size={22} color={colors.muted} />
          </View>
        </Card>
      </Screen>
    );
  }

  if (kind === "Chat") {
    return (
      <Screen title="NOVA Assistant" back>
        <Muted>Демонстрациялық қолдау чаты</Muted>

        <Card>
          {text("Сәлем! Сізге қалай көмектесе аламын?")}
        </Card>

        {app.messages.map((m: any) => (
          <View key={m.id} style={{
            alignSelf: m.mine ? "flex-end" : "flex-start",
            backgroundColor: m.mine
              ? colors.primary : colors.surface,
            padding: 15,
            borderRadius: 18,
            marginVertical: 6,
            maxWidth: "85%"
          }}>
            <Text style={{
              color: m.mine ? "white" : colors.text
            }}>{m.text}</Text>
          </View>
        ))}

        <Field label="Хабарлама жазыңыз"
          value={query}
          onChangeText={setQuery} />

        <Button title="Жіберу" onPress={() => {
          app.sendMessage(query);
          setQuery("");
        }} />
      </Screen>
    );
  }

  if (kind === "Notifications") {
    return (
      <Screen title="Хабарландырулар" back>
        <Card>
          <Ionicons name="notifications"
            size={32} color={colors.primary} />
          <Heading>NOVA-ға қош келдіңіз!</Heading>
          <Muted>Аккаунтыңыз пайдалануға дайын.</Muted>
          <Muted>{read ? "Оқылды" : "Жаңа хабарлама"}</Muted>
        </Card>

        <Button title="Барлығын оқылды деп белгілеу"
          onPress={() => setRead(true)} />
      </Screen>
    );
  }

  if (kind === "Profile") {
    return (
      <Screen title="Жеке профиль">
        <LinearGradient
          colors={["#8959FF", "#35208A"]}
          style={{
            padding: 30,
            borderRadius: 28,
            alignItems: "center"
          }}
        >
          <View style={{
            width: 95,
            height: 95,
            borderRadius: 48,
            backgroundColor: "#FFFFFF30",
            alignItems: "center",
            justifyContent: "center"
          }}>
            <Text style={{
              color: "white",
              fontSize: 40,
              fontWeight: "900"
            }}>
              {user?.firstName?.charAt(0).toUpperCase()}
            </Text>
          </View>

          <Text style={{
            color: "white",
            fontSize: 25,
            fontWeight: "900",
            marginTop: 15
          }}>{user?.firstName} {user?.lastName}</Text>

          <Text style={{
            color: "#E9DFFF",
            marginTop: 8
          }}>{user?.email}</Text>

          <Text style={{
            color: "#E9DFFF",
            marginTop: 5
          }}>{user?.phone}</Text>
        </LinearGradient>

        <Heading>Менің аккаунтым</Heading>

        {menu("Профильді өңдеу", "create-outline", "EditProfile")}
        {menu("Белсенділік тарихы", "time-outline", "Activity")}
        {menu("Баптаулар", "settings-outline", "Settings")}
        {menu("Көмек орталығы", "help-circle-outline", "Help")}

        <Button title="Аккаунттан шығу"
          onPress={app.logout} />
      </Screen>
    );
  }

  if (kind === "EditProfile") {
    return (
      <Screen title="Профильді өңдеу" back>
        <Field label="Аты" value={firstName}
          onChangeText={setFirstName} />
        <Field label="Тегі" value={lastName}
          onChangeText={setLastName} />
        <Field label="Телефон" value={phone}
          onChangeText={setPhone} />

        <Muted>{user?.email}</Muted>

        <Button title="Сақтау" onPress={() => {
          if (!firstName.trim() || !lastName.trim()) {
            setStatus("Аты мен тегін енгізіңіз");
            return;
          }

          app.updateProfile({
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            phone
          });

          navigation.goBack();
        }} />

        <Muted>{status}</Muted>
      </Screen>
    );
  }

  if (kind === "Activity") {
    return (
      <Screen title="Белсенділік тарихы" back>
        {app.activity.length === 0 && (
          <Muted>Тарих әзірге бос</Muted>
        )}

        {app.activity.map((item: string, i: number) => (
          <Card key={i}>
            <Ionicons name="time-outline"
              size={24} color={colors.primary} />
            {text(item)}
          </Card>
        ))}
      </Screen>
    );
  }

  if (kind === "Settings") {
    return (
      <Screen title="Баптаулар" back>
        <Heading>Аккаунт</Heading>
        {menu("Қауіпсіздік", "shield-outline", "Security")}
        {menu("Интерфейс тілі", "language-outline", "Language")}
        {menu("Дизайн тақырыбы", "moon-outline", "Appearance")}

        <Heading>Қосымша</Heading>
        {menu("Көмек орталығы", "help-circle-outline", "Help")}
        {menu("Құпиялылық", "lock-closed-outline", "Privacy")}
        {menu("Қосымша туралы", "information-circle-outline", "About")}
      </Screen>
    );
  }

  if (kind === "Security") {
    return (
      <Screen title="Қауіпсіздік" back>
        <Card>
          <Ionicons name="shield-checkmark-outline"
            size={65} color={colors.success} />
          <Heading>Аккаунт қауіпсіздігі</Heading>
          <Muted>Құпиясөзіңізді басқарыңыз.</Muted>
        </Card>

        {menu("Құпиясөзді өзгерту", "key-outline", "ChangePassword")}
      </Screen>
    );
  }

  if (kind === "ChangePassword") {
    return (
      <Screen title="Құпиясөзді өзгерту" back>
        <Field label="Қазіргі құпиясөз"
          value={oldPassword}
          onChangeText={setOldPassword} secure />

        <Field label="Жаңа құпиясөз"
          value={password}
          onChangeText={setPassword} secure />

        <Field label="Құпиясөзді қайталау"
          value={confirm}
          onChangeText={setConfirm} secure />

        <Button title="Өзгерту" onPress={async () => {
          try {
            if (password.length < 6 || password !== confirm) {
              throw new Error("Жаңа құпиясөзді тексеріңіз");
            }

            await app.login(user.email, oldPassword);
            await app.resetPassword(user.email, password);

            setStatus("Құпиясөз сәтті өзгертілді");
            setOldPassword("");
            setPassword("");
            setConfirm("");
          } catch (e: any) {
            setStatus(e.message);
          }
        }} />

        <Muted>{status}</Muted>
      </Screen>
    );
  }

  if (kind === "Language") {
    return (
      <Screen title="Интерфейс тілі" back>
        {["Қазақша", "Русский", "English"].map(item => (
          <Card key={item}
            onPress={() => setLanguage(item)}>
            <View style={{
              flexDirection: "row",
              justifyContent: "space-between"
            }}>
              {text(item)}
              {language === item && (
                <Ionicons name="checkmark-circle"
                  color={colors.primary} size={25} />
              )}
            </View>
          </Card>
        ))}

        <Muted>
          Қазіргі интерфейс қазақ тілінде.
          Басқа тілдер прототип ретінде көрсетілген.
        </Muted>
      </Screen>
    );
  }

  if (kind === "Appearance") {
    return (
      <Screen title="Дизайн тақырыбы" back>
        <Card>
          <View style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between"
          }}>
            <Ionicons
              name={app.dark ? "moon" : "sunny"}
              size={35}
              color={colors.primary}
            />
            {text("Қараңғы режим")}
            <Switch
              value={app.dark}
              onValueChange={app.setDark}
              trackColor={{ true: "#7047EB" }}
            />
          </View>
        </Card>

        <Button title="Ашық тақырып"
          onPress={() => app.setDark(false)} />

        <Button title="Қараңғы тақырып"
          onPress={() => app.setDark(true)} />
      </Screen>
    );
  }

  if (kind === "Weather") {
    return (
      <Screen title="Ауа райы"
        subtitle="Open-Meteo API" back>

        <View style={{
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 8,
          marginBottom: 20
        }}>
          {cities.map((c, i) => (
            <Pressable key={c.name}
              onPress={() => setCity(i)}
              style={{
                padding: 13,
                borderRadius: 15,
                backgroundColor: city === i
                  ? colors.primary : colors.surface
              }}
            >
              <Text style={{
                color: city === i ? "white" : colors.text
              }}>{c.name}</Text>
            </Pressable>
          ))}
        </View>

        {loading && (
          <ActivityIndicator
            size="large"
            color={colors.primary}
          />
        )}

        {weather && (
          <LinearGradient
            colors={["#6366F1", "#312E81"]}
            style={{
              padding: 30,
              borderRadius: 30,
              alignItems: "center"
            }}
          >
            <Text style={{
              color: "white",
              fontSize: 25,
              fontWeight: "800"
            }}>{cities[city].name}</Text>

            <Ionicons
              name={weather.weather_code === 0
                ? "sunny-outline" : "cloud-outline"}
              size={100}
              color="#FFFFFF"
            />

            <Text style={{
              color: "white",
              fontSize: 75,
              fontWeight: "900"
            }}>{Math.round(weather.temperature_2m)}°</Text>

            <Text style={{
              color: "white",
              fontSize: 20
            }}>{weatherText(weather.weather_code)}</Text>

            <Text style={{
              color: "#E9DFFF",
              marginTop: 20
            }}>Ылғалдылық: {weather.relative_humidity_2m}%</Text>

            <Text style={{
              color: "#E9DFFF",
              marginTop: 10
            }}>Жел: {weather.wind_speed_10m} км/сағ</Text>
          </LinearGradient>
        )}

        {error !== "" && <Muted>{error}</Muted>}

        <Button title="Жаңарту"
          onPress={() => setRead(old => !old)} />
      </Screen>
    );
  }

  if (kind === "Help") {
    return (
      <Screen title="Көмек орталығы" back>
        <Card>
          <Ionicons name="headset-outline"
            size={60} color={colors.primary} />
          <Heading>Қалай көмектесе аламыз?</Heading>
          <Muted>NOVA қолдау қызметі</Muted>
        </Card>

        {menu("Қолдау чаты", "chatbubble-outline", "Chat")}

        <Card>
          <Heading>Құпиясөзді қалай өзгертемін?</Heading>
          <Muted>Баптаулар - Қауіпсіздік - Құпиясөзді өзгерту</Muted>
        </Card>

        <Card>
          <Heading>Профильді қалай өзгертемін?</Heading>
          <Muted>Профиль - Профильді өңдеу</Muted>
        </Card>
      </Screen>
    );
  }

  if (kind === "Privacy") {
    return (
      <Screen title="Құпиялылық саясаты" back>
        <Card>
          <Heading>Жеке мәліметтер</Heading>
          <Muted>
            NOVA оқу жобасы. Аккаунт мәліметтері
            құрылғының жергілікті жадында сақталады.
          </Muted>
          <Muted>
            Ауа райын алу үшін таңдалған қаланың
            координаттары Open-Meteo қызметіне жіберіледі.
          </Muted>
        </Card>
      </Screen>
    );
  }

  return (
    <Screen title="Қосымша туралы" back>
      <Logo />
      <Card>
        <Heading>NOVA Mobile</Heading>
        <Muted>Нұсқа: 1.0.0</Muted>
        <Muted>React Native + TypeScript + Expo</Muted>
        <Muted>Mobile Apps - Prototyping Kit</Muted>
        <Muted>30 экраннан тұратын мобильді оқу жобасы.</Muted>
      </Card>
    </Screen>
  );
}
