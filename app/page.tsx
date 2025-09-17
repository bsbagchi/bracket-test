import Image from "next/image";
import SingleEliminationTournament from "./gloot/single/page";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col gap-4">
     <Link href="/gloot/single">Single gloot Elimination Tournament</Link>
     <Link href="/gloot/double">Double gloot Elimination Tournament</Link>
     <Link href="/reactflow/single">Single reactflow Elimination Tournament</Link>
     <Link href="/reactflow/double">Double reactflow Elimination Tournament</Link>
    </div>
  );
}
