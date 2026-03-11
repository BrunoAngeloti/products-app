import { useState } from "react";
import {
  Alert,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";
import { createProduct, updateProduct } from "@/services/productService";

type Props = {
  productId?: string;
  initialValues?: {
    codigo_produto?: string;
    descricao_produto?: string;
    status?: boolean;
  };
};

export default function ProductForm({ productId, initialValues }: Props) {
  const [codigoProduto, setCodigoProduto] = useState(
    initialValues?.codigo_produto || ""
  );
  const [descricaoProduto, setDescricaoProduto] = useState(
    initialValues?.descricao_produto || ""
  );
  const [status, setStatus] = useState(initialValues?.status ?? true);
  const [foto, setFoto] = useState<{
    uri: string;
    name: string;
    type: string;
  } | null>(null);

  async function handlePickImage() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert("Permissão necessária", "Permita acesso à galeria.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      quality: 0.8,
      allowsEditing: true,
    });

    if (result.canceled) return;

    const asset = result.assets[0];
    const fileName = asset.fileName || `produto-${Date.now()}.jpg`;

    setFoto({
      uri: asset.uri,
      name: fileName,
      type: asset.mimeType || "image/jpeg",
    });
  }

  async function handleSubmit() {
    try {
      if (productId) {
        await updateProduct(productId, {
          codigo_produto: codigoProduto,
          descricao_produto: descricaoProduto,
          status,
        });
      } else {
        await createProduct({
          codigo_produto: codigoProduto,
          descricao_produto: descricaoProduto,
          foto,
        });
      }

      router.replace("/products");
    } catch (error) {
      Alert.alert("Erro", "Não foi possível salvar o produto");
    }
  }

  return (
    <View
      style={{
        backgroundColor: "#ffffff",
        borderRadius: 24,
        padding: 20,
        borderWidth: 1,
        borderColor: "#e2e8f0",
      }}
    >
      <Text
        style={{
          fontSize: 26,
          fontWeight: "700",
          color: "#0f172a",
          marginBottom: 8,
        }}
      >
        {productId ? "Editar produto" : "Cadastrar produto"}
      </Text>

      <Text style={{ color: "#64748b", marginBottom: 20 }}>
        Preencha os dados abaixo.
      </Text>

      <TextInput
        placeholder="Código do produto"
        placeholderTextColor="#94a3b8"
        value={codigoProduto}
        onChangeText={setCodigoProduto}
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
        placeholder="Descrição do produto"
        placeholderTextColor="#94a3b8"
        value={descricaoProduto}
        onChangeText={setDescricaoProduto}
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

      {productId && (
        <View style={{ marginBottom: 16 }}>
          <Text
            style={{
              fontSize: 14,
              fontWeight: "700",
              color: "#334155",
              marginBottom: 10,
            }}
          >
            Status
          </Text>

          <View style={{ flexDirection: "row", gap: 10 }}>
            <TouchableOpacity
              onPress={() => setStatus(true)}
              style={{
                flex: 1,
                backgroundColor: status ? "#dcfce7" : "#f8fafc",
                borderWidth: 1,
                borderColor: status ? "#22c55e" : "#cbd5e1",
                borderRadius: 12,
                paddingVertical: 12,
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  fontWeight: "700",
                  color: status ? "#15803d" : "#475569",
                }}
              >
                Ativo
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setStatus(false)}
              style={{
                flex: 1,
                backgroundColor: !status ? "#e2e8f0" : "#f8fafc",
                borderWidth: 1,
                borderColor: !status ? "#64748b" : "#cbd5e1",
                borderRadius: 12,
                paddingVertical: 12,
                alignItems: "center",
              }}
            >
              <Text
                style={{
                  fontWeight: "700",
                  color: !status ? "#334155" : "#475569",
                }}
              >
                Inativo
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}

      {!productId && (
        <View style={{ marginBottom: 16 }}>
          <TouchableOpacity
            onPress={handlePickImage}
            style={{
              borderWidth: 1,
              borderColor: "#cbd5e1",
              borderStyle: "dashed",
              borderRadius: 14,
              paddingVertical: 14,
              alignItems: "center",
              marginBottom: 12,
            }}
          >
            <Text style={{ color: "#2563eb", fontWeight: "700" }}>
              Selecionar imagem
            </Text>
          </TouchableOpacity>

          {foto && (
            <Image
              source={{ uri: foto.uri }}
              style={{
                width: "100%",
                height: 180,
                borderRadius: 16,
              }}
            />
          )}
        </View>
      )}

      <TouchableOpacity
        onPress={handleSubmit}
        style={{
          backgroundColor: "#2563eb",
          borderRadius: 14,
          paddingVertical: 16,
          alignItems: "center",
        }}
      >
        <Text style={{ color: "#ffffff", fontWeight: "700", fontSize: 16 }}>
          {productId ? "Salvar alterações" : "Cadastrar produto"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}