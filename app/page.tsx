import Image from "next/image";
import Link from "next/link";
import GameGrid from "@/components/GameGrid";
const faq = [["Does it cost anything?","No. Registration and practice are free. There are no deposits, tokens or paid entries."],
 ["Are there prizes?","Not yet. No prize competition will open until it has had legal review."]];
export default function Home() {
  return <>
    <section className="text-center">
      <Image src="/logo.webp" alt="Skill Arena" width={900} height={600} priority className="mx-auto w-full max-w-xl rounded-2xl" />
      <h1 className="mt-4">Compete with skill. <span className="text-gold">Win with merit.</span></h1>
      <p className="text-silver my-3">A South African arena for original skill games. Practise, improve and climb.</p>
      <div className="flex justify-center gap-3"><Link href="/register" className="btn btn-primary">Register</Link><Link href="/games" className="btn btn-ghost">Play</Link></div>
    </section>
    <h2>Featured games</h2><GameGrid limit={3} />
    <h2>How it works</h2><ol className="card list-decimal list-inside"><li>Register free.</li><li>Practise the games.</li><li>Enter competitions when they open.</li></ol>
    <h2>Competitions and leaderboards</h2><p className="card">No competitions are running yet. Rankings and winners will show only real, verified results.</p>
    <h2>Questions</h2>{faq.map(([q,a]) => <details key={q} className="card mb-2"><summary className="font-bold">{q}</summary><p className="text-silver mt-2">{a}</p></details>)}
  </>;
}
