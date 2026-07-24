import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

async function HomePage() {
  redirect("/notes");
  const count = await prisma.note.count();

  if (count === 0) {
    await prisma.note.create({
      data: {
        title: "Welcome to StudentKB",
        content: "This is my very first note!",
      },
    });
  }

  const notes = await prisma.note.findMany({
    orderBy: {
      updatedAt: "desc",
    },
  });
  console.log(notes);


  return (  
     <div className="p-10">
      <h1 className="text-2xl font-bold">StudentKB</h1>

      <pre>{JSON.stringify(notes, null, 2)}</pre>
    </div>
  );
}

export default HomePage;
