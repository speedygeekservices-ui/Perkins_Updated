import { useMutation } from "@tanstack/react-query";
import type { ContactSubmission } from "@/lib/schemas";
import { useToast } from "@/hooks/use-toast";
import { trackEvent } from "@/lib/analytics";

export function useSubmitContact() {
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (data: ContactSubmission & { turnstileToken?: string }) => {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, website: "" }) });
      if (!response.ok) { const result = await response.json().catch(() => ({})) as { message?: string }; throw new Error(result.message ?? "Unable to send your message."); }
      return data;
    },
    onSuccess: () => {
      trackEvent("contact_form_submitted");
      toast({
        title: "Message Sent Successfully!",
        description: "We'll get back to you as soon as possible.",
        variant: "default",
      });
    },
    onError: (error) => {
      toast({
        title: "Error Sending Message",
        description: error.message,
        variant: "destructive",
      });
    },
  });
}
