import React, { useEffect, useState } from "react";
import { View, Text, Pressable } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Screen, Field, Button, Card, Muted } from "../../components/UI";
import { useApp } from "../../context/AppContext";

type Task = {
  id: string;
  title: string;
  done: boolean;
};

export default function TasksScreen() {
  const { colors, user } = useApp();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [value, setValue] = useState("");
  const [ready, setReady] = useState(false);

  const key = "nova_tasks_" + user?.email;

  useEffect(() => {
    AsyncStorage.getItem(key)
      .then(raw => {
        if (raw) setTasks(JSON.parse(raw));
      })
      .catch(console.warn)
      .finally(() => setReady(true));
  }, [key]);

  useEffect(() => {
    if (ready) {
      AsyncStorage.setItem(
        key, JSON.stringify(tasks)
      ).catch(console.warn);
    }
  }, [tasks, ready, key]);

  const completed = tasks.filter(t => t.done).length;

  const progress = tasks.length
    ? Math.round(completed / tasks.length * 100)
    : 0;

  const add = () => {
    if (!ready || !value.trim()) return;

    setTasks(old => [
      ...old,
      {
        id: Date.now().toString(),
        title: value.trim(),
        done: false
      }
    ]);

    setValue("");
  };

  return (
    <Screen title="Тапсырмалар" back>
      <LinearGradient
        colors={["#9333EA", "#312E81"]}
        style={{
          padding: 25,
          borderRadius: 28,
          marginBottom: 25
        }}
      >
        <Ionicons
          name="checkbox-outline"
          size={40}
          color="white"
        />

        <Text style={{
          color: "white",
          fontSize: 45,
          fontWeight: "900",
          marginTop: 15
        }}>{progress}%</Text>

        <Text style={{ color: "#DDD6FE" }}>
          {completed} / {tasks.length} орындалды
        </Text>

        <View style={{
          height: 9,
          backgroundColor: "#FFFFFF30",
          borderRadius: 10,
          marginTop: 20
        }}>
          <View style={{
            width: `${progress}%`,
            height: 9,
            backgroundColor: "#34D399",
            borderRadius: 10
          }} />
        </View>
      </LinearGradient>

      <Field
        label="Жаңа тапсырма"
        value={value}
        onChangeText={setValue}
      />

      <Button title="Тапсырма қосу" onPress={add} />

      {tasks.map(task => (
        <Card key={task.id}>
          <View style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 14
          }}>
            <Pressable onPress={() =>
              setTasks(old => old.map(t =>
                t.id === task.id
                  ? { ...t, done: !t.done }
                  : t
              ))
            }>
              <Ionicons
                name={task.done
                  ? "checkmark-circle"
                  : "ellipse-outline"}
                color={task.done
                  ? "#34D399"
                  : colors.primary}
                size={30}
              />
            </Pressable>

            <Text style={{
              flex: 1,
              color: colors.text,
              fontSize: 16,
              textDecorationLine: task.done
                ? "line-through" : "none"
            }}>{task.title}</Text>

            <Pressable onPress={() =>
              setTasks(old =>
                old.filter(t => t.id !== task.id)
              )
            }>
              <Ionicons
                name="trash-outline"
                color="#FB7185"
                size={23}
              />
            </Pressable>
          </View>
        </Card>
      ))}

      {tasks.length === 0 && (
        <Muted>Әзірге тапсырмалар жоқ.</Muted>
      )}
    </Screen>
  );
}
