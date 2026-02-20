import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useChat() {
  return useMutation({
    mutationFn: async (message: string) => {
      const res = await fetch(api.chat.generate.path, {
        method: api.chat.generate.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
        credentials: "include",
      });
      if (!res.ok) throw new Error("Failed to generate response");
      return api.chat.generate.responses[200].parse(await res.json());
    },
  });
}
