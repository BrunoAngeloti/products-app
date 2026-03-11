import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { router } from "expo-router";
import { getToken } from "@/storage/authStorage";

export default function HomeScreen() {
  useEffect(() => {
    async function checkAuth() {
      const token = await getToken();

      if (token) {
        router.replace("/products");
      } else {
        router.replace("/login");
      }
    }

    checkAuth();
  }, []);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#f8fafc",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <ActivityIndicator size="large" color="#2563eb" />
    </View>
  );
}