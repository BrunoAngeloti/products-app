import { api } from "./api";
import { getToken } from "@/storage/authStorage";
import { Product } from "@/types/product";

type UpdateProductPayload = {
  codigo_produto: string;
  descricao_produto: string;
  status: boolean;
};

export async function getProducts() {
  const response = await api.get<Product[]>("/products");
  return response.data;
}

export async function getProductById(id: string) {
  const response = await api.get<Product>(`/products/${id}`);
  return response.data;
}

export async function createProduct(data: {
  codigo_produto: string;
  descricao_produto: string;
  foto?: {
    uri: string;
    name: string;
    type: string;
  } | null;
}) {
  const token = await getToken();

  if (!token) {
    throw new Error("Você precisa estar autenticado");
  }

  const formData = new FormData();
  formData.append("codigo_produto", data.codigo_produto);
  formData.append("descricao_produto", data.descricao_produto);

  if (data.foto) {
    formData.append("foto", {
      uri: data.foto.uri,
      name: data.foto.name,
      type: data.foto.type,
    } as any);
  }

  const response = await api.post("/products", formData, {
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
}

export async function updateProduct(id: string, data: UpdateProductPayload) {
  const token = await getToken();

  if (!token) {
    throw new Error("Você precisa estar autenticado");
  }

  const response = await api.put(`/products/${id}`, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
}

export async function deleteProduct(id: string) {
  const token = await getToken();

  if (!token) {
    throw new Error("Você precisa estar autenticado");
  }

  const response = await api.delete(`/products/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
}