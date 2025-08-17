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
import { Select, SelectItem } from "./components/ui/select";

type FormData = z.infer<typeof MailPayloadSchema>;

export default function MailForm() {
  const form = useForm<FormData>({
    resolver: zodResolver(MailPayloadSchema),
    defaultValues: {
      to: "",
      subject: "",
      html: "",
      priority: "medium",
    },
  });

  function onSubmit(data: FormData) {
    console.log(data);
    // handle form submission here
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
                <Input type="text" placeholder="HTML content" {...field} />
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
              <FormControl>
                <Select {...field}>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </Select>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full">
          Send
        </Button>
      </form>
    </Form>
  );
}
