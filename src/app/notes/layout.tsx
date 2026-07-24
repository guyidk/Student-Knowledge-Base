import Header from "@/components/Header";
import NotesSidebar from "@/components/notes/NotesSidebar";
import { prisma } from "@/lib/prisma";

export default async function NotesLayout({ children }: { children: React.ReactNode; }) {
  const notes = await prisma.note.findMany({
    include: {
      tags: true,
    },
    orderBy: {
      updatedAt: "desc",
    },
  });

  const tags = await prisma.tag.findMany({
    include: {
      _count: {
        select: {
          notes: true,
        },
      },
    },
    orderBy: {
      notes: {
        _count: "desc",
      },
    },
  });

  return (
    <div className="flex h-screen overflow-hidden">
      <NotesSidebar notes={notes} tags={tags} />

      <div className="flex min-h-0 flex-1 flex-col">
        <Header />

        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}