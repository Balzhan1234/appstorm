import React, { useState } from "react";
import { View, Text, Pressable } from "react-native";
import { Screen } from "../../components/UI";
import { useApp } from "../../context/AppContext";

export default function CalculatorScreen() {
  const { colors } = useApp();

  const [display, setDisplay] = useState("0");
  const [previous, setPrevious] = useState<number | null>(null);
  const [operator, setOperator] = useState("");
  const [fresh, setFresh] = useState(false);

  const keys = [
    "AC", "DEL", "%", "÷",
    "7", "8", "9", "×",
    "4", "5", "6", "−",
    "1", "2", "3", "+",
    "+/-", "0", ".", "="
  ];

  const calculate = (a: number, b: number, op: string) => {
    switch (op) {
      case "+": return a + b;
      case "−": return a - b;
      case "×": return a * b;
      case "÷": return b === 0 ? NaN : a / b;
      default: return b;
    }
  };

  const format = (n: number) =>
    Number.isFinite(n)
      ? String(Number(n.toPrecision(12)))
      : "Қате";

  const press = (key: string) => {
    if (key === "AC") {
      setDisplay("0");
      setPrevious(null);
      setOperator("");
      setFresh(false);
      return;
    }

    if (key === "DEL") {
      setDisplay(
        display.length > 1 && display !== "Қате"
          ? display.slice(0, -1) : "0"
      );
      return;
    }

    if (key === "%") {
      setDisplay(format(Number(display) / 100));
      return;
    }

    if (key === "+/-") {
      setDisplay(format(-Number(display)));
      return;
    }

    if (["+", "−", "×", "÷"].includes(key)) {
      const result = previous !== null && operator && !fresh
        ? calculate(previous, Number(display), operator)
        : Number(display);

      setPrevious(result);
      setDisplay(format(result));
      setOperator(key);
      setFresh(true);
      return;
    }

    if (key === "=") {
      if (previous !== null && operator) {
        setDisplay(format(
          calculate(previous, Number(display), operator)
        ));
        setPrevious(null);
        setOperator("");
        setFresh(true);
      }
      return;
    }

    if (fresh || display === "Қате") {
      setDisplay(key === "." ? "0." : key);
      setFresh(false);
      return;
    }

    if (key === "." && display.includes(".")) return;

    if (display.length >= 14) return;

    setDisplay(
      display === "0" && key !== "."
        ? key : display + key
    );
  };

  return (
    <Screen title="Калькулятор" back>
      <View style={{
        backgroundColor: colors.surface,
        padding: 25,
        borderRadius: 28,
        minHeight: 180,
        justifyContent: "flex-end",
        marginVertical: 20
      }}>
        <Text style={{
          color: colors.muted,
          textAlign: "right",
          fontSize: 22
        }}>{previous} {operator}</Text>

        <Text
          numberOfLines={1}
          adjustsFontSizeToFit
          style={{
            color: colors.text,
            fontSize: 52,
            fontWeight: "900",
            textAlign: "right"
          }}
        >{display}</Text>
      </View>

      <View style={{
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between"
      }}>
        {keys.map(key => {
          const special = ["÷", "×", "−", "+", "="].includes(key);

          return (
            <Pressable
              key={key}
              onPress={() => press(key)}
              style={({ pressed }) => ({
                width: "23%",
                height: 75,
                marginBottom: 10,
                borderRadius: 22,
                backgroundColor: special
                  ? "#7C3AED" : colors.surface,
                alignItems: "center",
                justifyContent: "center",
                opacity: pressed ? 0.6 : 1
              })}
            >
              <Text style={{
                color: special ? "white" : colors.text,
                fontSize: 25,
                fontWeight: "800"
              }}>{key}</Text>
            </Pressable>
          );
        })}
      </View>
    </Screen>
  );
}
