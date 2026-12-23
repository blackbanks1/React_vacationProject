import Link from "next/link";


function page() {
  return (
    <section className="flex flex-col items-center py-20 text-center" >
      <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-5xl">
        Smart School Learning &amp; Revision
      </h1>
      <p clasName="mt-4 max-w-2xl text-lg text-slate-600">
        Revise core subjects , practice national examinations questions and track your progress all in one place
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link href = "/subjects" className="font-medium py-3 rounded-lg px-6 bg-blue-600 text-white transition hover:bg-blue-500 text-sm">
        Start Learning
        </Link>
        <Link 
        href="/quiz"
        className = "rounded-lg border border-slate-300 px-6 py-3 text-sm text-black bg-white text-slate-600 transition hover:bg-slate-100"> 
             Take a quiz
        </Link>
      </div>
    </section>
  );
}

export default page