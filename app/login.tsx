import { useState } from "react";
import {
  Alert,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { router } from "expo-router";
import { login } from "@/services/authService";
import { saveToken } from "@/storage/authStorage";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin() {
    try {
      const data = await login(email, password);
      await saveToken(data.token);
      router.replace("/products");
    } catch (error) {
      Alert.alert("Erro", "Login inválido");
    }
  }

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#f8fafc",
        padding: 24,
        justifyContent: "center",
      }}
    >
      <Text
        style={{
          fontSize: 32,
          fontWeight: "700",
          color: "#0f172a",
          marginBottom: 8,
        }}
      >
        Login
      </Text>

      <Text
        style={{
          fontSize: 16,
          color: "#64748b",
          marginBottom: 24,
        }}
      >
        Entre para acessar seus produtos
      </Text>

      <TextInput
        placeholder="E-mail"
        placeholderTextColor="#94a3b8"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        style={{
          backgroundColor: "#ffffff",
          borderWidth: 1,
          borderColor: "#cbd5e1",
          borderRadius: 14,
          paddingHorizontal: 16,
          paddingVertical: 14,
          marginBottom: 12,
          fontSize: 16,
          color: "#0f172a",
        }}
      />

      <TextInput
        placeholder="Senha"
        placeholderTextColor="#94a3b8"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{
          backgroundColor: "#ffffff",
          borderWidth: 1,
          borderColor: "#cbd5e1",
          borderRadius: 14,
          paddingHorizontal: 16,
          paddingVertical: 14,
          marginBottom: 18,
          fontSize: 16,
          color: "#0f172a",
        }}
      />

      <TouchableOpacity
        onPress={handleLogin}
        style={{
          backgroundColor: "#2563eb",
          borderRadius: 14,
          paddingVertical: 16,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#ffffff", fontSize: 16, fontWeight: "700" }}>
          Entrar
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.push("/register")}
        style={{ marginTop: 16, alignItems: "center" }}
      >
        <Text style={{ color: "#2563eb", fontWeight: "600" }}>
          Criar conta
        </Text>
      </TouchableOpacity>
    </View>
  );
}