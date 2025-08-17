import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./components/ui/form";
import { Input } from "./components/ui/input";
import { Button } from "./components/ui/button";
import { MailPayloadSchema } from "@mailq/utils/zod";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./components/ui/select";
import { Textarea } from "./components/ui/textarea";
import axios, { AxiosError } from "axios";
import { toast } from "sonner";

type FormData = z.infer<typeof MailPayloadSchema>;

export default function App() {
  const form = useForm<FormData>({
    resolver: zodResolver(MailPayloadSchema),
    defaultValues: {
      to: "user@google.com",
      subject: "Welcome to Our App 🎉",
      html: `<div style="font-family: Arial, sans-serif; line-height:1.5">
        <h1>Welcome!</h1>
        <p>Hi there,</p>
        <p>Thank you for signing up. We're excited to have you on board 🚀</p>
        <p>– The Team</p>
      </div>`,
      priority: "medium",
    },
  });

  async function onSubmit(data: FormData) {
    try {
      const res = await axios.post<{ message: string }>(
        `${import.meta.env.VITE_MEDIATR_SERVER_LOCATION}/api/v1/mail/send`,
        data
      );

      toast("Success", {
        description: res.data.message,
      });
    } catch (error) {
      if (error instanceof AxiosError) {
        toast("Failed", {
          description: error.message,
        });
      }
    }
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-6 p-10 bg-white dark:bg-zinc-900 rounded-xl shadow-lg max-w-md mx-auto"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">Send Mail</h2>
        <FormField
          control={form.control}
          name="to"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email To</FormLabel>
              <FormControl>
                <Input type="email" placeholder="Recipient email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="subject"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Subject</FormLabel>
              <FormControl>
                <Input type="text" placeholder="Subject" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="html"
          render={({ field }) => (
            <FormItem>
              <FormLabel>HTML Content</FormLabel>
              <FormControl>
                <Textarea placeholder="HTML content" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="priority"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Priority</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select priority" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent className="w-full">
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button
          type="submit"
          className="w-full"
          disabled={form.formState.isSubmitting}
        >
          Send
        </Button>
      </form>
    </Form>
  );
}
