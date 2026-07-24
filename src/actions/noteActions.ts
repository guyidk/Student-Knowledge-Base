"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

async function createNote(formData: FormData) {
  const title = formData.get("title")?.toString().trim();
  const content = formData.get("content")?.toString().trim() ?? "";
  const tags = (formData.getAll("tags") as string[])
    .map((tag) => tag.trim().toLowerCase())
    .filter(Boolean);

  if (!title) {
    throw new Error("Title is required.");
  }

  const note = await prisma.note.create({
    data: {
      title,
      content,

      tags: {
        connectOrCreate: tags.map((tag) => ({
          where: {
            name: tag,
          },
          create: {
            name: tag,
          },
        })),
      },
    },
  });

  revalidatePath("/notes");

  redirect(`/notes/${note.id}`);
}

async function updateNote(
  id: number,
  formData: FormData,
) {
  const title = formData.get("title")?.toString().trim();
  const content = formData.get("content")?.toString().trim() ?? "";
  const tags = (formData.getAll("tags") as string[])
    .map((tag) => tag.trim().toLowerCase())
    .filter(Boolean);

  if (!title) {
    throw new Error("Title is required.");
  }

  await prisma.note.update({
    where: {
      id,
    },
    data: {
      title,
      content,

      tags: {
        set: [],

        connectOrCreate: tags.map((tag) => ({
          where: {
            name: tag,
          },
          create: {
            name: tag,
          },
        })),
      },
    },
  });

  revalidatePath("/notes");

  redirect(`/notes/${id}`);
}

async function deleteNote(id: number) {
  await prisma.note.delete({
    where: {
      id,
    },
  });

  revalidatePath("/notes");

  redirect("/notes");
}

export { createNote, updateNote, deleteNote };