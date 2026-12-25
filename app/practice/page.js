"use client";

import {useState} from 'react';

import{subjects,questions} from '@/data/subjects';

import React from 'react'

function practicepage() {

  const [searchQuery,setSearchQuery] = useState("");
  const [selectedSubject , setSelectedSubject] = useState("all");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");
  const [RevealedIds,setRevealedIds] = useState([]);


  function toggleAnswer(questionId){
    setRevealedIds((prev)=>prev.includes(questionId) ? prev.filter((id)=>id !== questionId )
  :[...prev,questionId]);
  }

  const filteredQuestions = questions.filter((q)=>{

    const matchesSubject = selectedSubject === "all" || q.subject == selectedSubject;
    const matchesDifficulty = selectedDifficulty === "all" || 
    (q.difficulty || "").toLowerCase() == selectedDifficulty;

    const query = searchQuery.trim().toLowerCase();
    const matchesSearch = query === "" || q.question.toLowerCase().includes(query) ||
     (q.topic || "").toLowerCase().includes(query);
     
     return matchesSubject && matchesDifficulty && matchesSearch;
  });
  return (
    <div className='space-y-4 '>
      <h1 className='text-3xl font-bold text-slate-900'>Practice Questions</h1>
       <div className='grid gap-4 rounded-xl border border-slate-500 bg-white p-4 sm:grid-cols-3 '>
        <div>
          <label htmlFor='search' className='mb-1  text-xs font-semibold capitalize text-slate-500'>
            Search
          </label>
          <input 
          id='search' 
          type='text' 
          value={searchQuery}
          onChange={(e)=>setSearchQuery(e.target.value)}
          placeholder='search...'
          className='w-full rounded-lg border border-slate-500 px-3 py-2 text-sm text-slate-900'></input>
        </div>
        <div>
          <label 
          htmlFor='subject'
          className='mb-1 block text-xs font-semibold capitalize text-slate-500' >
            subject
          </label>
          <select id='select'
          type='select'
          value={selectedSubject}
          onChange={(e)=>{setSelectedSubject(e.target.value)}}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900">
            <option value="all">All subjects</option>
            {subjects.map((subject)=>(
              <option key={subject.slug} value={subject}>{subject.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label
          htmlFor="Difficulty"
          className='mb-1 block text-xs font-semibold capitalize text-slate-500'>Difficulty</label>
          <select id='difficulty'
          value={selectedDifficulty}
          onChange={(e)=>setSelectedDifficulty(e.target.value)}
          className='w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900'>
            <option value = "all">All Levels</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div>
       </div>
       <p className='text-slate-900'>Found{filteredQuestions.length} of {questions.length} questions. </p>
       <div className='space-y-4 flex gap-4'>
        {filteredQuestions.map((q,index)=>{
          const isRevealed = RevealedIds.includes(q.id);
          return(
            <article key={q.id} className='rounded-xl border border-slate-500 bg-white p-5 shadow-md'>
              <div className='gap-2 text-xs font-medium' >
                <span className='rounded-full bg-blue-50 px-2.5 py-1 text-blue-700'>
                  {q.subject}
                </span>
                {q.difficulty && (<span className='rounded-full bg-blue-50 px-2.5 py-1 capitalize text-slate-600'>
                  {q.difficulty}
                </span>
              )}
              </div>
              <h2 className='mt-3 text-lg font-semibold text-slate-900'>{index + 1}. {q.question}</h2>
              {Array.isArray(q.options) && (
                <ul className='mt-3 space-y-2'>
                  {q.options.map((option)=>(
                    <li key={option} className={`rounded-lg border px-3 py-2 text-sm ${
                      isRevealed && option === q.answer ? "border-emerald-50 font-medium text-emerald-900" : "border-slate-200 bg-slate-50 text-slate-700"
                    }`}>{option}</li>
                  ))}
                </ul>
              )}
              <button 
              type='button'
              onClick={()=>toggleAnswer(q.id)}
              className='mt-4 bg-blue-600 text-sm px-4 py-1.5 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-100'>
                {isRevealed ? "Hide Answer" : "Show Answer"}
              </button>
              {isRevealed && (
                <div className='mt-3 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900'>
                  <p className='font-semibold'>Correct Answer :{q.CorrectAnswer}</p>
                  {q.explaination && <p className='mt-1'>{q.explaination}</p>}
                </div>
              )}
            </article>
          )
        })}

       </div>
      </div>
         
  )
}

export default practicepage