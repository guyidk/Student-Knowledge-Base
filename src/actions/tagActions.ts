"use server";

import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";

export type ActionResult = {
  success: boolean;
  message: string;
};

export async function createTag(
  formData: FormData,
): Promise<ActionResult> {
  const name = formData.get("name")?.toString().trim().toLowerCase();
  const color =
    formData.get("color")?.toString() ?? "#3B82F6";

  if (!name) {
    return {
      success: false,
      message: "Tag name is required.",
    };
  }

  try {
    await prisma.tag.create({
      data: {
        name,
        color,
      },
    });

    revalidatePath("/notes");
    revalidatePath("/notes/tags");

    return {
      success: true,
      message: "Tag created successfully.",
    };
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return {
        success: false,
        message: "A tag with this name already exists.",
      };
    }

    console.error(error);

    return {
      success: false,
      message: "Something went wrong.",
    };
  }
}

export async function updateTag(
  id: number,
  formData: FormData,
): Promise<ActionResult> {
  const name = formData.get("name")?.toString().trim().toLowerCase();
  const color =
    formData.get("color")?.toString() ?? "#3B82F6";

  if (!name) {
    return {
      success: false,
      message: "Tag name is required.",
    };
  }

  try {
    await prisma.tag.update({
      where: {
        id,
      },
      data: {
        name,
        color,
      },
    });

    revalidatePath("/notes");
    revalidatePath("/notes/tags");

    return {
      success: true,
      message: "Tag updated successfully.",
    };
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return {
        success: false,
        message: "A tag with this name already exists.",
      };
    }

    console.error(error);

    return {
      success: false,
      message: "Something went wrong.",
    };
  }
}

export async function deleteTag(id: number): Promise<ActionResult> {
  try {
    await prisma.tag.delete({
      where: {
        id,
      },
    });

    revalidatePath("/notes");
    revalidatePath("/notes/tags");

    return {
      success: true,
      message: "Tag deleted successfully.",
    };
  } catch (error) {
    console.error(error);

    return {
      success: false,
      message: "Unable to delete tag.",
    };
  }
}