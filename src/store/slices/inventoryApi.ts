import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { InventoryResponse } from "@/types/inventory";

export const inventoryApi = createApi({
  reducerPath: "inventoryApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api" }),
  endpoints: (builder) => ({
    getInventory: builder.query<InventoryResponse, void>({
      query: () => "products",
    }),
  }),
});

export const { useGetInventoryQuery } = inventoryApi;
