import { baseApi } from "./baseApi";

export interface TrackingEvent {
  status: string;
  description: string;
  location: string;
  time: string;
}

export interface TrackingData {
  trackingNumber: string;
  status: string;
  progress: number;
  estimatedDelivery?: string;
  
  // Sidebar Detailed Info
  lastMileTrackingNumber?: string;
  originCountry?: string;
  destinationCountry?: string;
  shippingCarriers?: string[];
  timeInTransit?: string;
  shippingDate?: string;
  deliveryDate?: string;

  events: TrackingEvent[];
}

export interface TrackingResponse {
  success: boolean;
  message?: string;
  data?: TrackingData;
}

export const trackingApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getTrackingInfo: builder.query<TrackingResponse, string>({
      query: (trackingNumber) => ({
        url: `/track?trackingNumber=${encodeURIComponent(trackingNumber)}`,
        method: "GET",
      }),
      providesTags: (result, error, id) => [{ type: "Tracking", id }],
    }),
  }),
});

export const { useGetTrackingInfoQuery, useLazyGetTrackingInfoQuery } = trackingApi;
