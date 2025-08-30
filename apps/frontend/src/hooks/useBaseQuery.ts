import { useQuery, useMutation, UseQueryOptions, UseMutationOptions } from "@tanstack/react-query";
import { apiClient } from "@/lib/baseFetcher";
 
// Generic GET hook
export function useApiGet<TData>(
  key: string[],
  url: string,
  options?: Omit<UseQueryOptions<TData>, "queryKey" | "queryFn">
) {
  return useQuery<TData>({
    queryKey: key,
    queryFn: () => apiClient<TData>(url),
    ...options,
  });
}
 
// Generic POST hook
export function useApiPost<TData, TVariables>(
  url: string,
  options?: Omit<UseMutationOptions<TData, unknown, TVariables>, "mutationFn">
) {
  return useMutation<TData, unknown, TVariables>({
    mutationFn: (variables: TVariables) =>
      apiClient<TData>(url, {
        method: "POST",
        body: JSON.stringify(variables),
      }),
    ...options,
  });
}