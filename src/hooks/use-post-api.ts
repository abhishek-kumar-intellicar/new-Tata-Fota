import { useMutation } from "@tanstack/react-query";
import { axiosInstance } from "../clients/axios";

interface UsePostApiOptions<TResponse = unknown> {
  path: string;
  onSuccess?: (data: TResponse) => void;
  onError?: (error: Error) => void;
}

interface UsePostApiReturn<TData = unknown, TResponse = unknown> {
  action: (data?: TData) => void;
  loading: boolean;
  data: TResponse | undefined;
  error: Error | null;
}

export function usePostApi<TData = unknown, TResponse = unknown>({
  path,
  onSuccess,
  onError,
}: UsePostApiOptions<TResponse>): UsePostApiReturn<TData, TResponse> {
  const mutation = useMutation<TResponse, Error, TData | undefined>({
    mutationFn: async (data?: TData) => {
      const isFormData = data instanceof FormData;

      const response = await axiosInstance.post<TResponse>(path, data, {
        // Important: do NOT set Content-Type for FormData.
        // Browser/axios will add the correct multipart boundary.
        headers: isFormData
          ? undefined
          : { "Content-Type": "application/json" },
      });
      return response.data;
    },
    onSuccess: (data) => {
      onSuccess?.(data);
    },
    onError: (error) => {
      onError?.(error);
    },
  });

  return {
    action: (data?: TData) => mutation.mutate(data),
    loading: mutation.isPending,
    data: mutation.data as TResponse | undefined,
    error: mutation.error as Error | null,
  };
}
