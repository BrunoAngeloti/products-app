import { useCallback, useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  RefreshControl,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { router, useFocusEffect } from "expo-router";
import ProductCard from "@/components/ProductCard";
import { Product } from "@/types/product";
import { deleteProduct, getProducts } from "@/services/productService";
import { getToken, removeToken } from "@/storage/authStorage";

export default function ProductsScreen() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  async function loadProducts() {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      Alert.alert("Erro", "Não foi possível carregar os produtos");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }

  async function handleDelete(id: string) {
    Alert.alert("Confirmar", "Deseja remover este produto?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: async () => {
          try {
            await deleteProduct(id);
            loadProducts();
          } catch (error) {
            Alert.alert("Erro", "Não foi possível excluir o produto");
          }
        },
      },
    ]);
  }

  async function handleLogout() {
    await removeToken();
    router.replace("/login");
  }

  useEffect(() => {
    async function checkAuth() {
      const token = await getToken();
      if (!token) {
        router.replace("/login");
        return;
      }
      loadProducts();
    }

    checkAuth();
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadProducts();
    }, [])
  );

  const ativos = products.filter((p) => p.status).length;
  const inativos = products.filter((p) => !p.status).length;

  return (
    <View style={{ flex: 1, backgroundColor: "#f8fafc", padding: 16 }}>
      <View
        style={{
          backgroundColor: "#2563eb",
          borderRadius: 24,
          padding: 20,
          marginBottom: 16,
        }}
      >
        <Text style={{ color: "#dbeafe", fontSize: 14 }}>Painel de produtos</Text>
        <Text
          style={{
            color: "#ffffff",
            fontSize: 28,
            fontWeight: "700",
            marginTop: 4,
          }}
        >
          Produtos cadastrados
        </Text>

        <View style={{ flexDirection: "row", gap: 10, marginTop: 16 }}>
          <View
            style={{
              flex: 1,
              backgroundColor: "rgba(255,255,255,0.15)",
              borderRadius: 16,
              padding: 12,
            }}
          >
            <Text style={{ color: "#dbeafe", fontSize: 12 }}>Total</Text>
            <Text style={{ color: "#ffffff", fontSize: 22, fontWeight: "700" }}>
              {products.length}
            </Text>
          </View>

          <View
            style={{
              flex: 1,
              backgroundColor: "rgba(255,255,255,0.15)",
              borderRadius: 16,
              padding: 12,
            }}
          >
            <Text style={{ color: "#dbeafe", fontSize: 12 }}>Ativos</Text>
            <Text style={{ color: "#ffffff", fontSize: 22, fontWeight: "700" }}>
              {ativos}
            </Text>
          </View>

          <View
            style={{
              flex: 1,
              backgroundColor: "rgba(255,255,255,0.15)",
              borderRadius: 16,
              padding: 12,
            }}
          >
            <Text style={{ color: "#dbeafe", fontSize: 12 }}>Inativos</Text>
            <Text style={{ color: "#ffffff", fontSize: 22, fontWeight: "700" }}>
              {inativos}
            </Text>
          </View>
        </View>
      </View>

      <View style={{ flexDirection: "row", gap: 10, marginBottom: 16 }}>
        <TouchableOpacity
          onPress={() => router.push("/products/new")}
          style={{
            flex: 1,
            backgroundColor: "#0f172a",
            borderRadius: 14,
            paddingVertical: 14,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#ffffff", fontWeight: "700" }}>Novo produto</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleLogout}
          style={{
            backgroundColor: "#ffffff",
            borderWidth: 1,
            borderColor: "#cbd5e1",
            borderRadius: 14,
            paddingHorizontal: 18,
            justifyContent: "center",
          }}
        >
          <Text style={{ color: "#334155", fontWeight: "700" }}>Sair</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ marginBottom: 14 }}>
            <ProductCard
              product={item}
              onEdit={() => router.push(`/products/${item.id}`)}
              onDelete={() => handleDelete(item.id)}
            />
          </View>
        )}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              loadProducts();
            }}
          />
        }
        ListEmptyComponent={
          !loading ? (
            <View
              style={{
                backgroundColor: "#ffffff",
                borderRadius: 20,
                borderWidth: 1,
                borderColor: "#e2e8f0",
                padding: 24,
                alignItems: "center",
              }}
            >
              <Text style={{ fontSize: 18, fontWeight: "700", color: "#0f172a" }}>
                Nenhum produto cadastrado
              </Text>
              <Text style={{ marginTop: 8, color: "#64748b" }}>
                Cadastre um produto para começar.
              </Text>
            </View>
          ) : null
        }
      />
    </View>
  );
}