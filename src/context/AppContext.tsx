import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";

import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Crypto from "expo-crypto";
import { Account, User, Message } from "../types";
import { lightTheme, darkTheme } from "../styles/theme";

const AppContext = createContext<any>(null);

const hash = (value: string) =>
  Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    value
  );

export function AppProvider({ children }: { children: ReactNode }) {
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [dark, setDark] = useState(true);
  const [ready, setReady] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [activity, setActivity] = useState<string[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    AsyncStorage.getItem("nova_data")
      .then(raw => {
        if (!raw) return;
        const data = JSON.parse(raw);
        setAccounts(data.accounts || []);
        setUser(data.user || null);
        setDark(data.dark ?? true);
        setFavorites(data.favorites || []);
        setActivity(data.activity || []);
        setMessages(data.messages || []);
      })
      .catch(console.warn)
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (!ready) return;

    AsyncStorage.setItem(
      "nova_data",
      JSON.stringify({
        accounts,
        user,
        dark,
        favorites,
        activity,
        messages
      })
    ).catch(console.warn);
  }, [
    accounts, user, dark, favorites,
    activity, messages, ready
  ]);

  const log = (text: string) => {
    setActivity(old => [
      new Date().toLocaleString() + " - " + text,
      ...old
    ]);
  };

  const register = async (data: User, password: string) => {
    const email = data.email.trim().toLowerCase();

    if (accounts.some(a => a.email === email)) {
      throw new Error("Бұл пошта тіркелген");
    }

    const passwordHash = await hash(email + password);

    setAccounts(old => [
      ...old,
      { ...data, email, passwordHash }
    ]);

    log("Жаңа аккаунт тіркелді");
  };

  const login = async (email: string, password: string) => {
    email = email.trim().toLowerCase();

    const passwordHash = await hash(email + password);

    const found = accounts.find(
      a => a.email === email &&
      a.passwordHash === passwordHash
    );

    if (!found) {
      throw new Error("Пошта немесе құпиясөз қате");
    }

    const { passwordHash: _, ...profile } = found;

    setUser(profile);
    log("Жүйеге кірді");
  };

  const logout = () => {
    log("Аккаунттан шықты");
    setUser(null);
  };

  const resetPassword = async (
    email: string,
    password: string
  ) => {
    email = email.trim().toLowerCase();

    if (!accounts.some(a => a.email === email)) {
      throw new Error("Аккаунт табылмады");
    }

    const passwordHash = await hash(email + password);

    setAccounts(old => old.map(a =>
      a.email === email
        ? { ...a, passwordHash }
        : a
    ));

    log("Құпиясөз өзгертілді");
  };

  const updateProfile = (data: Partial<User>) => {
    if (!user) return;

    const updated = {
      ...user,
      ...data,
      email: user.email
    };

    setUser(updated);

    setAccounts(old => old.map(a =>
      a.email === user.email
        ? { ...a, ...updated }
        : a
    ));

    log("Профиль жаңартылды");
  };

  const toggleFavorite = (id: string) => {
    setFavorites(old =>
      old.includes(id)
        ? old.filter(x => x !== id)
        : [...old, id]
    );
  };

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    setMessages(old => [
      ...old,
      {
        id: Date.now().toString(),
        text,
        mine: true
      },
      {
        id: Date.now().toString() + "-reply",
        text: "Хабарламаңыз қабылданды!",
        mine: false
      }
    ]);
  };

  return (
    <AppContext.Provider value={{
      accounts,
      user,
      ready,
      dark,
      setDark,
      colors: dark ? darkTheme : lightTheme,
      favorites,
      toggleFavorite,
      activity,
      messages,
      sendMessage,
      register,
      login,
      logout,
      resetPassword,
      updateProfile
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);

