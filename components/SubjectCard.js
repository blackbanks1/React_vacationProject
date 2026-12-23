import Link from "next/link";



function SubjectCard({subject}) {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-slate-300 bg-white p-6 shadow-sm transition hover:shadow-md">
        <div>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                {subject.level}
            </span>
            <h2 className="mt-3 text-xl font-semibold text-slate-900">
                {subject.name}
            </h2>
            <p className="mt-2 text-sm text-slate-600">
                {subject.description}
            </p>
            <p className="mt-4 text-sm font-medium text-slate-500">
                {subject.topics.length} core topics included
            </p>
        </div>
        <Link 
        href={`/subjects/${subject.slug}`}
        className="mt-6 inline-block rounded-lg bg-blue-800 px-4 py-2 text-center text-sm font-medium text-white transition hover:bg-blue-600"
        >open subject &rarr;</Link>
    </div>
  )
}

export default SubjectCard;