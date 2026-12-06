import React, { useEffect, useState } from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  Screen, Logo, Field, Button,
  Card, Muted, Heading
} from "../../components/UI";
import { useApp } from "../../context/AppContext";

export function AuthScreen({ navigation, route, kind }: any) {
  const app = useApp();
  const { colors } = app;

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState(route?.params?.email || "");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [code, setCode] = useState("");
  const [page, setPage] = useState(0);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const run = async (fn: () => Promise<void>) => {
    if (busy) return;
    setBusy(true);
    setError("");

    try {
      await fn();
    } catch (e: any) {
      setError(e.message || "Қате пайда болды");
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    if (kind !== "Splash") return;

    const timer = setTimeout(() => {
      navigation.replace("Welcome");
    }, 1500);

    return () => clearTimeout(timer);
  }, [kind, navigation]);

  const pages = [
    {
      title: "Жаңа мүмкіндіктер",
      description: "Барлық қызмет бір қосымшада.",
      icon: "rocket-outline"
    },
    {
      title: "Жеке кеңістік",
      description: "Таңдаулылар мен профильді басқарыңыз.",
      icon: "person-circle-outline"
    },
    {
      title: "Қауіпсіздік",
      description: "Жеке аккаунтыңызбен жұмыс жасаңыз.",
      icon: "shield-checkmark-outline"
    }
  ];

  const errorText = error ? (
    <Text style={{
      color: colors.danger,
      marginVertical: 12,
      fontWeight: "600"
    }}>{error}</Text>
  ) : null;

  if (kind === "Splash") {
    return (
      <Screen>
        <View style={{ paddingTop: 150 }}>
          <Logo />
          <Text style={{
            textAlign: "center",
            color: colors.muted
          }}>Жүктелуде...</Text>
        </View>
      </Screen>
    );
  }

  if (kind === "Welcome") {
    return (
      <Screen>
        <View style={{ paddingTop: 60 }}>
          <Logo />
        </View>

        <Text style={{
          color: colors.text,
          fontSize: 36,
          fontWeight: "900",
          textAlign: "center",
          marginBottom: 15
        }}>NOVA әлеміне қош келдіңіз!</Text>

        <Muted>
          Сіздің заманауи цифрлық кеңістігіңіз.
          Жаңа мүмкіндіктерді бізбен бірге ашыңыз.
        </Muted>

        <View style={{ marginTop: 30 }}>
          <Button
            title="Бастау"
            onPress={() => navigation.navigate("Onboarding")}
          />

          <Button
            title="Аккаунтым бар"
            secondary
            onPress={() => navigation.navigate("Login")}
          />
        </View>
      </Screen>
    );
  }

  if (kind === "Onboarding") {
    return (
      <Screen back>
        <View style={{
          alignItems: "center",
          marginVertical: 55
        }}>
          <View style={{
            backgroundColor: colors.primary,
            width: 170,
            height: 170,
            borderRadius: 55,
            justifyContent: "center",
            alignItems: "center"
          }}>
            <Ionicons
              name={pages[page].icon as any}
              size={85}
              color="white"
            />
          </View>
        </View>

        <Heading>{pages[page].title}</Heading>
        <Muted>{pages[page].description}</Muted>

        <View style={{
          flexDirection: "row",
          justifyContent: "center",
          gap: 8,
          marginVertical: 25
        }}>
          {pages.map((_, i) => (
            <View key={i} style={{
              width: page === i ? 30 : 10,
              height: 10,
              borderRadius: 10,
              backgroundColor: page === i
                ? colors.primary : colors.border
            }} />
          ))}
        </View>

        <Button
          title={page === 2 ? "Тіркелу" : "Келесі"}
          onPress={() => page === 2
            ? navigation.navigate("Register")
            : setPage(page + 1)}
        />

        <Button
          title="Өткізіп жіберу"
          secondary
          onPress={() => navigation.navigate("Login")}
        />
      </Screen>
    );
  }

  if (kind === "Register") {
    return (
      <Screen
        title="Тіркелу"
        subtitle="Жаңа NOVA аккаунтын жасаңыз"
        back
      >
        <Field label="Аты"
          value={firstName}
          onChangeText={setFirstName} />

        <Field label="Тегі"
          value={lastName}
          onChangeText={setLastName} />

        <Field label="Электрондық пошта"
          value={email}
          onChangeText={setEmail} />

        <Field label="Телефон нөмірі"
          value={phone}
          onChangeText={setPhone} />

        <Field label="Құпиясөз"
          value={password}
          onChangeText={setPassword}
          secure />

        <Field label="Құпиясөзді қайталау"
          value={confirm}
          onChangeText={setConfirm}
          secure />

        {errorText}

        <Button
          title={busy ? "Күте тұрыңыз..." : "Тіркелу"}
          onPress={() => run(async () => {
            if (!firstName.trim() || !lastName.trim()) {
              throw new Error("Аты мен тегін енгізіңіз");
            }

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
              throw new Error("Электрондық пошта қате");
            }

            if (phone.replace(/\D/g, "").length < 10) {
              throw new Error("Телефон нөмірін дұрыс енгізіңіз");
            }

            if (password.length < 6) {
              throw new Error("Құпиясөз кемінде 6 таңба болсын");
            }

            if (password !== confirm) {
              throw new Error("Құпиясөздер сәйкес емес");
            }

            await app.register({
              firstName: firstName.trim(),
              lastName: lastName.trim(),
              email: email.trim(),
              phone: phone.trim()
            }, password);

            navigation.replace("Login", { email });
          })}
        />

        <Button
          title="Аккаунтым бар"
          secondary
          onPress={() => navigation.navigate("Login")}
        />
      </Screen>
    );
  }

  if (kind === "Login") {
    return (
      <Screen back>
        <Logo />

        <Heading>Қайта қош келдіңіз!</Heading>
        <Muted>Аккаунтыңызға кіріңіз</Muted>

        <Field label="Электрондық пошта"
          value={email}
          onChangeText={setEmail} />

        <Field label="Құпиясөз"
          value={password}
          onChangeText={setPassword}
          secure />

        {errorText}

        <Button
          title={busy ? "Кіруде..." : "Жүйеге кіру"}
          onPress={() => run(async () => {
            if (!email.trim() || !password) {
              throw new Error("Пошта мен құпиясөзді енгізіңіз");
            }

            await app.login(email, password);
          })}
        />

        <Button
          title="Құпиясөзді ұмыттыңыз ба?"
          secondary
          onPress={() => navigation.navigate("ForgotPassword")}
        />

        <Button
          title="Жаңа аккаунт ашу"
          secondary
          onPress={() => navigation.navigate("Register")}
        />
      </Screen>
    );
  }

  if (kind === "ForgotPassword") {
    return (
      <Screen title="Құпиясөзді ұмыттым" back>
        <View style={{
          alignItems: "center",
          marginVertical: 30
        }}>
          <Ionicons
            name="lock-closed-outline"
            size={90}
            color={colors.primary}
          />
        </View>

        <Muted>
          Аккаунтыңызға тіркелген электрондық
          поштаңызды енгізіңіз.
        </Muted>

        <Field label="Электрондық пошта"
          value={email}
          onChangeText={setEmail} />

        {errorText}

        <Button title="Растау кодын алу" onPress={() => {
          const normalized = email.trim().toLowerCase();

          if (!app.accounts.some(
            (a: any) => a.email === normalized
          )) {
            setError("Аккаунт табылмады");
            return;
          }

          navigation.navigate("VerifyCode", {
            email: normalized
          });
        }} />
      </Screen>
    );
  }

  if (kind === "VerifyCode") {
    return (
      <Screen title="Растау коды" back>
        <View style={{
          alignItems: "center",
          marginVertical: 30
        }}>
          <Ionicons
            name="mail-unread-outline"
            size={90}
            color={colors.primary}
          />
        </View>

        <Muted>{email}</Muted>

        <Card>
          <Heading>DEMO код: 123456</Heading>
          <Muted>Оқу жобасына арналған растау коды</Muted>
        </Card>

        <Field label="6 таңбалы код"
          value={code}
          onChangeText={setCode} />

        {errorText}

        <Button title="Растау" onPress={() => {
          if (code !== "123456") {
            setError("Растау коды дұрыс емес");
            return;
          }

          navigation.navigate("ResetPassword", { email });
        }} />
      </Screen>
    );
  }

  if (kind === "ResetPassword") {
    return (
      <Screen title="Жаңа құпиясөз" back>
        <Muted>Жаңа құпиясөз ойлап табыңыз.</Muted>

        <Field label="Жаңа құпиясөз"
          value={password}
          onChangeText={setPassword}
          secure />

        <Field label="Құпиясөзді қайталау"
          value={confirm}
          onChangeText={setConfirm}
          secure />

        {errorText}

        <Button title="Сақтау" onPress={() => run(async () => {
          if (password.length < 6) {
            throw new Error("Кемінде 6 таңба енгізіңіз");
          }

          if (password !== confirm) {
            throw new Error("Құпиясөздер сәйкес емес");
          }

          await app.resetPassword(email, password);

          navigation.replace("PasswordSuccess");
        })} />
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={{
        alignItems: "center",
        marginTop: 100,
        marginBottom: 35
      }}>
        <Ionicons
          name="checkmark-circle"
          size={120}
          color={colors.success}
        />
      </View>

      <Heading>Құпиясөз сәтті өзгертілді!</Heading>

      <Muted>
        Енді жаңа құпиясөзіңізбен аккаунтқа кіре аласыз.
      </Muted>

      <Button title="Жүйеге кіру" onPress={() =>
        navigation.reset({
          index: 0,
          routes: [{ name: "Login" }]
        })
      } />
    </Screen>
  );
}
