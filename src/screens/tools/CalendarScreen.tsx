import React, { useState } from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Screen, Card, Button } from "../../components/UI";
import { useApp } from "../../context/AppContext";

const months = [
  "Қаңтар", "Ақпан", "Наурыз",
  "Сәуір", "Мамыр", "Маусым",
  "Шілде", "Тамыз", "Қыркүйек",
  "Қазан", "Қараша", "Желтоқсан"
];

export default function CalendarScreen() {
  const { colors } = useApp();
  const today = new Date();

  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [selected, setSelected] = useState(today.getDate());

  const days = new Date(year, month + 1, 0).getDate();
  const offset = (new Date(year, month, 1).getDay() + 6) % 7;

  const cells = Array.from(
    { length: Math.ceil((offset + days) / 7) * 7 },
    (_, i) => {
      const day = i - offset + 1;
      return day > 0 && day <= days ? day : null;
    }
  );

  const move = (amount: number) => {
    const date = new Date(year, month + amount, 1);
    setYear(date.getFullYear());
    setMonth(date.getMonth());
    setSelected(1);
  };

  return (
    <Screen title="Күнтізбе" back>
      <Card>
        <View style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 25
        }}>
          <Pressable onPress={() => move(-1)}>
            <Ionicons name="chevron-back-circle"
              size={35} color={colors.primary} />
          </Pressable>

          <Text style={{
            color: colors.text,
            fontSize: 22,
            fontWeight: "900"
          }}>{months[month]} {year}</Text>

          <Pressable onPress={() => move(1)}>
            <Ionicons name="chevron-forward-circle"
              size={35} color={colors.primary} />
          </Pressable>
        </View>

        <View style={{ flexDirection: "row" }}>
          {["Дс", "Сс", "Ср", "Бс", "Жм", "Сб", "Жс"].map(d => (
            <Text key={d} style={{
              width: "14.2857%",
              textAlign: "center",
              color: colors.muted,
              fontWeight: "700",
              marginBottom: 15
            }}>{d}</Text>
          ))}
        </View>

        <View style={{
          flexDirection: "row",
          flexWrap: "wrap"
        }}>
          {cells.map((day, i) => (
            <View key={i} style={{
              width: "14.2857%",
              padding: 3
            }}>
              <Pressable
                disabled={day === null}
                onPress={() => day !== null && setSelected(day)}
                style={{
                  height: 43,
                  borderRadius: 14,
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: day === selected
                    ? "#7C3AED" : "transparent"
                }}
              >
                <Text style={{
                  color: day === selected
                    ? "white" : colors.text,
                  fontWeight: "700"
                }}>{day ?? ""}</Text>
              </Pressable>
            </View>
          ))}
        </View>
      </Card>

      <Card>
        <Ionicons name="calendar-outline"
          size={40} color={colors.primary} />

        <Text style={{
          color: colors.text,
          fontSize: 25,
          fontWeight: "900",
          marginTop: 15
        }}>{selected} {months[month]} {year}</Text>

        <Text style={{
          color: colors.muted,
          marginTop: 8
        }}>Таңдалған күн</Text>
      </Card>

      <Button title="Бүгінгі күн" onPress={() => {
        const now = new Date();
        setYear(now.getFullYear());
        setMonth(now.getMonth());
        setSelected(now.getDate());
      }} />
    </Screen>
  );
}
