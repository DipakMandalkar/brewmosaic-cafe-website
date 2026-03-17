import { useMutation } from "@tanstack/react-query";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";

// Schema for contact form validation
export const contactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export type ContactFormData = z.infer<typeof contactSchema>;

// Dummy hook to simulate submitting a contact form
export function useSubmitContact() {
  const { toast } = useToast();
  
  return useMutation({
    mutationFn: async (data: ContactFormData) => {
      // Simulate network request
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      // We don't have a real backend, so we just return success
      return { success: true, data };
    },
    onSuccess: () => {
      toast({
        title: "Message sent successfully!",
        description: "We'll get back to you over a fresh cup of coffee soon.",
      });
    },
    onError: () => {
      toast({
        title: "Something went wrong",
        description: "Please try again later or call us directly.",
        variant: "destructive",
      });
    }
  });
}
