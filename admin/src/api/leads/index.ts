import { useQuery } from "@tanstack/react-query";
import { getToken } from "../../helper/authHelper";

export function getLeads(formId: string) {
  const result = useQuery({
    queryKey: [formId],
    queryFn: async () => {
      const res = await fetch(
        `${import.meta.env.VITE_BASE_URL}/leads/${formId}`,
        {
          headers: {
            Authorization: `Bearer ${getToken()}`,
          },
        }
      );
      return await res.json();
    },
  });
  if (result.isError) {
    throw result.error;
  }
  return result;
}
