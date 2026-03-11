import { useEffect, useState } from "react";
import { Alert, ScrollView, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import ProductForm from "@/components/ProductForm";
import { Product } from "@/types/product";
import { getProductById } from "@/services/productService";
import { getToken } from "@/storage/authStorage";

export default function EditProductScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    async function loadProduct() {
      try {
        const token = await getToken();
        if (!token) {
          Alert.alert("Acesso negado", "Faça login para continuar.");
          router.replace("/login");
          return;
        }

        if (!id) return;

        const data = await getProductById(id);
        setProduct(data);
      } catch (error) {
        Alert.alert("Erro", "Não foi possível carregar o produto");
      }
    }

    loadProduct();
  }, [id]);

  if (!product) {
    return <View style={{ flex: 1, backgroundColor: "#f8fafc" }} />;
  }

  return (
    <ScrollView
      contentContainerStyle={{
        padding: 16,
        backgroundColor: "#f8fafc",
        flexGrow: 1,
      }}
    >
      <View>
        <ProductForm
          productId={product.id}
          initialValues={{
            codigo_produto: product.codigo_produto,
            descricao_produto: product.descricao_produto,
            status: product.status,
          }}
        />
      </View>
    </ScrollView>
  );
}