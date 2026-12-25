import Link from "next/link";
import {notFound} from "next/navigation";
import {subjects} from "@/data/subjects";

export function generateStaticParams() {
  return subjects.map((subject) => ({
    slug: subject.slug,
  }));
}
export default async function subjectdetailpage({params}){
    
    const {slug} = await params ;

    const subject = subjects.find((s)=>s.slug === slug);

    if(!subject){
        notFound();
    }

    return(
        <div className=" space-y-8  ">
            <Link href="/subjects" className=" text-md font-medium text-blue items-center p-3">&larr; Back to Subjects</Link>
            <header className=" flex flex-col items-center space-y-2   ">
                <span className="f rounded-full bg-blue-50 text-xs font-medium text-blue-700   ">{subject.level}</span>
                <h1 className="text-2xl font-bold text-slate-900 ">{subject.name}</h1>
                <p className=" max-w-2xl text-slate-600 ">{subject.description}</p>
            </header>
            <section className="space-y-2">
                <h2 className="text-xl font-semibold text-slate-900 px-8">Core Topics</h2>
                <div className="flex gap-6 m-6">
                    {subject.topics.map((topic,index)=>(
                        <div
                           key={topic.title}
                           className="rounded-xl border border-slate-500 bg-white p-5 shadow-sm"
                           >
                            <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                                Topic{index + 1}
                            </span>
                            <h3 className="mt-1 text-lg font-semibold text-slate-900">{topic.title}</h3>
                            <p className="mt-2 text-sm text-slate-600">{topic.summary}</p>
                                               
                        <Link href = {`/practice?subject=${subject.slug}`} className="inline-block mt-6 px-4 py-2 mt-6 inline-block rounded-lg bg-blue-800 px-4 py-2 text-center text-sm font-medium text-white transition hover:bg-blue-600">
                        Practice {topic.title} Questions &rarr;
                        </Link>
                    
                           </div>
                           
                    ))}
                    </div>

                
            </section>
        </div>
    )
}