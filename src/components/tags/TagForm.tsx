"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Tag } from "@prisma/client";
import { toast } from "sonner";

import { createTag, updateTag } from "@/actions/tagActions";

import { Button } from "../ui/button";
import { Input } from "../ui/input";

type Props = {
  tag?: Tag;
};

function TagForm({ tag }: Props) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      const result = tag
        ? await updateTag(tag.id, formData)
        : await createTag(formData);

      if (!result.success) {
        toast.error(result.message);
        return;
      }

      toast.success(result.message);

      router.push("/notes/tags");
      router.refresh();
    });
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto flex w-full max-w-xl flex-col gap-6"
    >
      <div>
        <label className="mb-2 block font-medium">
          Tag Name
        </label>

        <Input
          name="name"
          defaultValue={tag?.name}
          placeholder="e.g. React"
          required
        />
      </div>

      <div>
        <label className="mb-2 block font-medium">
          Color
        </label>

        <input
          type="color"
          name="color"
          defaultValue={tag?.color ?? "#3B82F6"}
          className="h-12 w-24 cursor-pointer rounded border"
        />
      </div>

      <Button
        type="submit"
        disabled={pending}
      >
        {pending
          ? "Saving..."
          : tag
          ? "Save Changes"
          : "Create Tag"}
      </Button>
    </form>
  );
}

export default TagForm;