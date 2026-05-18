"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useTransition } from "react";
import { useForm } from "react-hook-form";

import { toFormData } from "@/lib/forms/form-data";
import {
  contactSchema,
  type ContactFormValues,
} from "@/lib/validation/contact";

export function ContactForm({
  action,
}: {
  action: (formData: FormData) => Promise<void>;
}) {
  const [isPending, startTransition] = useTransition();
  const {
    formState: { errors },
    handleSubmit,
    register,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      company: "",
      email: "",
      message: "",
      name: "",
      subject: "",
      website: "",
    },
  });

  function onSubmit(values: ContactFormValues) {
    startTransition(() => {
      void action(toFormData(values));
    });
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <input className="hidden" tabIndex={-1} {...register("website")} />
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="text-sm font-medium text-zinc-800" htmlFor="name">
            Name
          </label>
          <input
            className="mt-1 h-10 w-full rounded-md border border-zinc-300 px-3 text-sm outline-none focus:border-zinc-950"
            id="name"
            type="text"
            {...register("name")}
          />
          {errors.name ? (
            <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
          ) : null}
        </div>
        <div>
          <label className="text-sm font-medium text-zinc-800" htmlFor="email">
            Email
          </label>
          <input
            className="mt-1 h-10 w-full rounded-md border border-zinc-300 px-3 text-sm outline-none focus:border-zinc-950"
            id="email"
            type="email"
            {...register("email")}
          />
          {errors.email ? (
            <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
          ) : null}
        </div>
      </div>

      <div>
        <label className="text-sm font-medium text-zinc-800" htmlFor="company">
          Company
        </label>
        <input
          className="mt-1 h-10 w-full rounded-md border border-zinc-300 px-3 text-sm outline-none focus:border-zinc-950"
          id="company"
          type="text"
          {...register("company")}
        />
      </div>

      <div>
        <label className="text-sm font-medium text-zinc-800" htmlFor="subject">
          Subject
        </label>
        <input
          className="mt-1 h-10 w-full rounded-md border border-zinc-300 px-3 text-sm outline-none focus:border-zinc-950"
          id="subject"
          type="text"
          {...register("subject")}
        />
        {errors.subject ? (
          <p className="mt-1 text-sm text-red-600">{errors.subject.message}</p>
        ) : null}
      </div>

      <div>
        <label className="text-sm font-medium text-zinc-800" htmlFor="message">
          Message
        </label>
        <textarea
          className="mt-1 min-h-36 w-full rounded-md border border-zinc-300 px-3 py-2 text-sm outline-none focus:border-zinc-950"
          id="message"
          {...register("message")}
        />
        {errors.message ? (
          <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>
        ) : null}
      </div>

      <button
        className="h-11 w-full rounded-md bg-zinc-950 px-5 text-sm font-medium text-white hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-500"
        disabled={isPending}
        type="submit"
      >
        {isPending ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
