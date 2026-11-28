import type { ManufacturingOrder, Resource, ResourceLog } from "@/types/manufacturing";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") ?? "http://localhost:5099";
const API_ROOT = `${API_BASE_URL}/api/manufacturing`;

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_ROOT}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });
  const responseBody = await response.text();

  if (!response.ok) {
    let message = responseBody || `Request failed with status ${response.status}.`;
    try {
      const errorBody = JSON.parse(responseBody) as {
        message?: string;
        detail?: string;
        title?: string;
      };
      message = errorBody.message ?? errorBody.detail ?? errorBody.title ?? message;
    } catch {
      // Keep the response text when the API does not return JSON.
    }
    throw new Error(message);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return JSON.parse(responseBody) as T;
}

export const manufacturingApi = {
  getResources: () => request<Resource[]>("/resources"),
  getOrders: () => request<ManufacturingOrder[]>("/orders"),
  getRecentLogs: () => request<ResourceLog[]>("/logs"),
  createOrder: (patientName: string, productName: string) =>
    request<ManufacturingOrder>("/orders", {
      method: "POST",
      body: JSON.stringify({ patientName, productName }),
    }),
  advanceOrder: (orderId: number) =>
    request<ManufacturingOrder>(`/orders/${orderId}/advance`, { method: "POST" }),
  deleteOrder: (orderId: number) =>
    request<void>(`/orders/${orderId}`, { method: "DELETE" }),
  restockResource: (resourceId: number) =>
    request<Resource>(`/resources/${resourceId}/restock`, { method: "POST" }),
};
