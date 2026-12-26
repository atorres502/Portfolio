import { useState } from 'react'

function Hero() {
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <section
      id="about"
      className="mx-auto flex max-w-4xl flex-col items-center px-6 py-24 text-center"
    >
      {imageFailed ? (
        <div className="flex h-32 w-32 items-center justify-center rounded-full bg-slate-100 font-display text-3xl font-semibold text-slate-500 ring-[6px] ring-indigo-300 dark:bg-slate-800 dark:text-slate-400 dark:ring-indigo-500/60">
          AT
        </div>
      ) : (
        <img
          src="/Headshot.jpeg"
          alt="Alejandro Torres"
          onError={() => setImageFailed(true)}
          className="h-32 w-32 rounded-full object-cover ring-[6px] ring-indigo-300 shadow-md dark:ring-indigo-500/60"
        />
      )}
      <h1 className="font-display mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl dark:text-slate-100">
        Alejandro Torres
      </h1>
      <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
        Software Engineer | Full Stack Developer | C++ | Django | React | Java | Python
      </p>
      <span className="mt-4 inline-block rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-300">
        Open to Software Engineering internships & new-grad roles
      </span>
      <p className="mt-6 max-w-2xl text-slate-600 dark:text-slate-400">
        I'm a Computer Science graduate from Aurora University passionate about building reliable,
         well-engineered software across the stack. 
         My core projects range from developing a full-stack AI art curriculum platform to 
         architecting a custom C++ compiler from scratch. Outside of formal coursework, 
         I love tinkering with hardware and infrastructure—running a self-hosted Debian home 
         lab just for the fun of solving real-world systems problems.
      </p>
    </section>
  )
}

export default Hero
