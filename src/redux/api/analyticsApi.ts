import { baseApi } from "./baseApi";

export const analyticsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAnalytics: builder.query<{ success: boolean; activeUsers: number; totalVisits: number; todayVisits: number }, void>({
      query: () => "/analytics",
      providesTags: ["Analytics"],
    }),
    pingAnalytics: builder.mutation<{ success: boolean }, { visitorId: string }>({
      query: (data) => ({
        url: "/analytics",
        method: "POST",
        body: { action: "ping", ...data },
      }),
    }),
    visitAnalytics: builder.mutation<{ success: boolean }, { visitorId: string }>({
      query: (data) => ({
        url: "/analytics",
        method: "POST",
        body: { action: "visit", ...data },
      }),
      invalidatesTags: ["Analytics"],
    }),
  }),
  overrideExisting: false,
});

export const { useGetAnalyticsQuery, usePingAnalyticsMutation, useVisitAnalyticsMutation } = analyticsApi;
