export const dynamic = "force-dynamic";
export const revalidate = 0;

import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import EditSnippetForm from "@/components/forms/EditSnippetForm";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditSnippetPage({ params }: PageProps) {
  // ✅ MUST await params in Next.js 15
  const { id } = await params;
  const snippetId = Number(id);

  if (Number.isNaN(snippetId)) {
    notFound();
  }

  const snippet = await prisma.snippet.findUnique({
    where: { id: snippetId },
  });

  if (!snippet) {
    notFound();
  }

  return (
    <div className="max-w-xl mx-auto">
      <div className="flex items-center gap-4 mb-6">
        <Link href={`/snippet/${snippet.id}`}>
          <Button variant="ghost">← Cancel</Button>
        </Link>
        <h1 className="text-3xl font-bold">Edit Snippet</h1>
      </div>

      <EditSnippetForm snippet={snippet} />
    </div>
  );
}
