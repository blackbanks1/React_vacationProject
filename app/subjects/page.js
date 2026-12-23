import SubjectCard from '@/components/SubjectCard';
import { subjects } from '@/data/subjects';



function subjectpage() {
  return (
    <div className='space-y-8'>
        <div className='items-center'>
            <h1 className="text-3xl font-bold text-slate-900 mt-3">Subjects</h1>
            <p className="font-medium mt-2 text-slate-600">
                Choose a subject to review its core topics and exam notes
            </p>
        </div>
        <div className="flex items-center gap-6 px-2">
            {subjects.map((subject)=>(
                <SubjectCard key={subject.slug} subject = {subject}></SubjectCard>
            ))}
        </div>
    </div>
  )
}

export default subjectpage;
