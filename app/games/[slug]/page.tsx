import { notFound } from "next/navigation";
import { games } from "@/lib/games";
export default async function Game({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = games.find(g => g.slug === slug);
  if (!game) notFound();
  return <><h1>{game.name}</h1><p className="text-silver my-3">{game.summary}.</p><p className="card">This game is still being built.</p></>;
}
