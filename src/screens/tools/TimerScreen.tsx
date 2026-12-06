import React, { useEffect, useState } from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Screen, Button, Card, Heading } from "../../components/UI";
import { useApp } from "../../context/AppContext";

export default function TimerScreen() {
  const { colors } = useApp();

  const [elapsed, setElapsed] = useState(0);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [now, setNow] = useState(Date.now());
  const [laps, setLaps] = useState<number[]>([]);

  const running = startedAt !== null;

  const total = elapsed + (
    startedAt !== null ? Math.max(0, now - startedAt) : 0
  );

  useEffect(() => {
    if (!running) return;

    const interval = setInterval(() => {
      setNow(Date.now());
    }, 30);

    return () => clearInterval(interval);
  }, [running]);

  const format = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor(ms / 1000) % 60;
    const centiseconds = Math.floor(ms / 10) % 100;

    return [
      minutes,
      seconds,
      centiseconds
    ].map(n => String(n).padStart(2, "0")).join(":");
  };

  const toggle = () => {
    const time = Date.now();

    if (startedAt !== null) {
      setElapsed(old => old + time - startedAt);
      setStartedAt(null);
    } else {
      setNow(time);
      setStartedAt(time);
    }
  };

  return (
    <Screen title="Секундомер" back>
      <LinearGradient
        colors={["#9333EA", "#312E81"]}
        style={{
          borderRadius: 35,
          padding: 25,
          alignItems: "center",
          marginVertical: 25
        }}
      >
        <View style={{
          width: 245,
          height: 245,
          borderRadius: 125,
          borderWidth: 7,
          borderColor: "#C4B5FD",
          alignItems: "center",
          justifyContent: "center"
        }}>
          <Ionicons name="stopwatch-outline"
            size={45} color="#DDD6FE" />

          <Text style={{
            color: "white",
            fontSize: 37,
            fontWeight: "900",
            fontVariant: ["tabular-nums"],
            marginVertical: 15
          }}>{format(total)}</Text>

          <Text style={{
            color: "#DDD6FE"
          }}>{running ? "Жұмыс істеп тұр" : "Тоқтатылды"}</Text>
        </View>
      </LinearGradient>

      <Button
        title={running ? "Тоқтату" : total > 0 ? "Жалғастыру" : "Бастау"}
        onPress={toggle}
      />

      <Button title="Аралық уақыт" secondary
        onPress={() => {
          if (startedAt !== null) {
            setLaps(old => [
              ...old,
              elapsed + Date.now() - startedAt
            ]);
          }
        }}
      />

      <Button title="Нөлдеу" secondary
        onPress={() => {
          setStartedAt(null);
          setElapsed(0);
          setLaps([]);
        }}
      />

      <Heading>Аралық уақыттар</Heading>

      {laps.map((lap, i) => (
        <Card key={i}>
          <View style={{
            flexDirection: "row",
            justifyContent: "space-between"
          }}>
            <Text style={{ color: colors.muted }}>
              Айналым {i + 1}
            </Text>

            <Text style={{
              color: colors.text,
              fontWeight: "800",
              fontSize: 19
            }}>{format(lap)}</Text>
          </View>
        </Card>
      ))}
    </Screen>
  );
}
