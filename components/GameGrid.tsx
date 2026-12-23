import Link from "next/link";
import { games } from "@/lib/games";
export default function GameGrid({ limit }: { limit?: number }) {
  return <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{games.slice(0, limit).map(g =>
    <li key={g.slug}><Link href={`/games/${g.slug}`} className="card">
      <strong>{g.name}</strong><p className="text-silver text-sm">{g.summary}</p>
      <span className="text-gold text-xs">{g.slug === "puzzle-master" ? "▶ Play now" : "Coming soon"}</span></Link></li>)}</ul>;
}
