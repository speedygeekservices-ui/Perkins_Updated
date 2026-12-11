import { useQuery } from "@tanstack/react-query";
import { getGoogleReviews } from "@/lib/google-reviews";

export function useGoogleReviews() {
  const query = useQuery({
    queryKey: ["google-reviews"],
    queryFn: getGoogleReviews,
    staleTime: 5 * 60 * 1000,
    refetchInterval: 5 * 60 * 1000,
    refetchOnWindowFocus: true,
    retry: 1,
  });
  return { data: query.data ?? null, status: query.data ? "ready" as const : query.isPending ? "loading" as const : "unavailable" as const };
}
