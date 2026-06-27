import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const GeneralApi = createApi({
    reducerPath: "GeneralApi",
    baseQuery: fetchBaseQuery({
        // baseUrl: 'https://fakestoreapi.com/'
    }),
    endpoints: (builder) => ({
        getProducts: builder.query({
            query: () => ({
                url: 'https://fakestoreapi.com',
                method: 'GET'
            })
        })
    })
})

export const {useGetProductsQuery} = GeneralApi