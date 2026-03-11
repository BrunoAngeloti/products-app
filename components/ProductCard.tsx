import { Image, Text, TouchableOpacity, View } from "react-native";
import { Product } from "@/types/product";
import { API_URL } from "@/services/api";

type Props = {
  product: Product;
  onEdit?: () => void;
  onDelete?: () => void;
};

export default function ProductCard({ product, onEdit, onDelete }: Props) {
  const imageUrl = product.foto_produto
    ? `${API_URL}/uploads/${product.foto_produto}`
    : null;

  return (
    <View
      style={{
        backgroundColor: "#ffffff",
        borderRadius: 22,
        overflow: "hidden",
        borderWidth: 1,
        borderColor: "#e2e8f0",
      }}
    >
      {imageUrl ? (
        <Image
          source={{ uri: imageUrl }}
          style={{ width: "100%", height: 180 }}
          resizeMode="cover"
        />
      ) : (
        <View
          style={{
            width: "100%",
            height: 180,
            backgroundColor: "#e2e8f0",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text style={{ color: "#64748b", fontWeight: "600" }}>Sem imagem</Text>
        </View>
      )}

      <View style={{ padding: 16 }}>
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
            marginBottom: 10,
          }}
        >
          <View
            style={{
              backgroundColor: product.status ? "#d1fae5" : "#e2e8f0",
              paddingHorizontal: 10,
              paddingVertical: 5,
              borderRadius: 999,
            }}
          >
            <Text
              style={{
                color: product.status ? "#047857" : "#475569",
                fontSize: 12,
                fontWeight: "700",
              }}
            >
              {product.status ? "Ativo" : "Inativo"}
            </Text>
          </View>

          <Text
            style={{
              fontSize: 18,
              fontWeight: "700",
              color: "#0f172a",
              flexShrink: 1,
            }}
          >
            {product.codigo_produto}
          </Text>
        </View>

        <Text
          style={{
            fontSize: 14,
            lineHeight: 20,
            color: "#475569",
            marginBottom: 14,
          }}
        >
          {product.descricao_produto}
        </Text>

        <View style={{ flexDirection: "row", gap: 8 }}>
          <TouchableOpacity
            onPress={onEdit}
            style={{
              flex: 1,
              borderWidth: 1,
              borderColor: "#cbd5e1",
              borderRadius: 12,
              paddingVertical: 12,
              alignItems: "center",
            }}
          >
            <Text style={{ color: "#334155", fontWeight: "700" }}>Editar</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={onDelete}
            style={{
              flex: 1,
              backgroundColor: "#e11d48",
              borderRadius: 12,
              paddingVertical: 12,
              alignItems: "center",
            }}
          >
            <Text style={{ color: "#ffffff", fontWeight: "700" }}>Excluir</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}