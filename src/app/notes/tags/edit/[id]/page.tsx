import TagForm from "@/components/tags/TagForm";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

type Props = {
    params: Promise<{
        id: string;
    }>;
};

async function EditTagPage({ params }: Props) {
    const { id } = await params;

    const tag = await prisma.tag.findUnique({
        where: {
            id: Number(id),
        },
    });

    if (!tag) {
        notFound();
    }

    return (
        <div className="mx-auto w-full max-w-3xl p-8">
            <h1 className="mb-8 text-3xl font-bold">
                Edit Tag
            </h1>

            <TagForm tag={tag} />
        </div>
    )
}

export default EditTagPage