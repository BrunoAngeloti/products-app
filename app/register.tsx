import { useState } from "react";
import {
  Alert,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { router } from "expo-router";
import { register } from "@/services/authService";

export default function RegisterScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleRegister() {
    try {
      await register(name, email, password);
      Alert.alert("Sucesso", "Usuário cadastrado com sucesso");
      router.replace("/login");
    } catch (error) {
      Alert.alert("Erro", "Não foi possível cadastrar");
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
        Cadastro
      </Text>

      <Text
        style={{
          fontSize: 16,
          color: "#64748b",
          marginBottom: 24,
        }}
      >
        Crie sua conta
      </Text>

      <TextInput
        placeholder="Nome"
        placeholderTextColor="#94a3b8"
        value={name}
        onChangeText={setName}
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
        onPress={handleRegister}
        style={{
          backgroundColor: "#059669",
          borderRadius: 14,
          paddingVertical: 16,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#ffffff", fontSize: 16, fontWeight: "700" }}>
          Cadastrar
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.push("/login")}
        style={{ marginTop: 16, alignItems: "center" }}
      >
        <Text style={{ color: "#059669", fontWeight: "600" }}>
          Já tenho conta
        </Text>
      </TouchableOpacity>
    </View>
  );
}