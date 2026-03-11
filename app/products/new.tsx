import { useEffect } from "react";
import { Alert, ScrollView, View } from "react-native";
import { router } from "expo-router";
import ProductForm from "@/components/ProductForm";
import { getToken } from "@/storage/authStorage";

export default function NewProductScreen() {
  useEffect(() => {
    async function checkAuth() {
      const token = await getToken();
      if (!token) {
        Alert.alert("Acesso negado", "Faça login para continuar.");
        router.replace("/login");
      }
    }

    checkAuth();
  }, []);

  return (
    <ScrollView
      contentContainerStyle={{
        padding: 16,
        backgroundColor: "#f8fafc",
        flexGrow: 1,
      }}
    >
      <View>
        <ProductForm />
      </View>
    </ScrollView>
  );
}