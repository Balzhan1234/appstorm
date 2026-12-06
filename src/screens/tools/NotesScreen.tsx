import React, { useState, useEffect } from "react";
import { Text, View, Pressable } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { Screen, Field, Button, Card, Muted } from "../../components/UI";
import { useApp } from "../../context/AppContext";

type Note = {
  id: string;
  title: string;
  body: string;
  date: string;
};

export default function NotesScreen() {
  const { colors, user } = useApp();
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [ready, setReady] = useState(false);

  const key = "nova_notes_" + user?.email;

  useEffect(() => {
    AsyncStorage.getItem(key)
      .then(raw => {
        if (raw) setNotes(JSON.parse(raw));
      })
      .catch(console.warn)
      .finally(() => setReady(true));
  }, [key]);

  useEffect(() => {
    if (ready) {
      AsyncStorage.setItem(
        key, JSON.stringify(notes)
      ).catch(console.warn);
    }
  }, [notes, ready, key]);

  return (
    <Screen title="Жеке жазбалар" back>
      <Muted>Ойларыңыз бен идеяларыңызды сақтаңыз.</Muted>

      <Field
        label="Тақырып"
        value={title}
        onChangeText={setTitle}
      />

      <Field
        label="Жазба мәтіні"
        value={body}
        onChangeText={setBody}
      />

      <Button title="Жазбаны сақтау" onPress={() => {
        if (!ready || !title.trim() || !body.trim()) return;

        setNotes(old => [
          {
            id: Date.now().toString(),
            title: title.trim(),
            body: body.trim(),
            date: new Date().toLocaleDateString()
          },
          ...old
        ]);

        setTitle("");
        setBody("");
      }} />

      {notes.map(note => (
        <Card key={note.id}>
          <View style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 12
          }}>
            <Ionicons
              name="document-text-outline"
              size={28}
              color="#FBBF24"
            />

            <Text style={{
              flex: 1,
              color: colors.text,
              fontSize: 19,
              fontWeight: "800"
            }}>{note.title}</Text>

            <Pressable onPress={() =>
              setNotes(old =>
                old.filter(n => n.id !== note.id)
              )
            }>
              <Ionicons
                name="trash-outline"
                size={23}
                color="#FB7185"
              />
            </Pressable>
          </View>

          <Text style={{
            color: colors.text,
            marginVertical: 15,
            lineHeight: 24
          }}>{note.body}</Text>

          <Muted>{note.date}</Muted>
        </Card>
      ))}
    </Screen>
  );
}
