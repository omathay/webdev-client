import Link from "next/link";

export default function Kambaz() {
  return(
    <div id="wd-landing-page">
      <h1 id="wd-landing-heading" className="text-3xl font-semibold">Web Development Final Project: Kambaz Quizzes Add-On</h1>
      <hr className="my-3" />
      <div id="wd-heading-row" className="flex items-baseline gap-3">
        <h3 id="wd-landing-name-and-section" className="text-normal font-semibold">Owen Mathay, CS4550-01</h3>
        <Link href="mailto:mathay.o@northeastern.edu">(mathay.o@northeastern.edu)</Link>
      </div>
      <div className="max-w-175 text-center">
        <Link
          id="wd-go-to-kambaz" 
          href="/account/signin"
          className="my-3 inline-block rounded bg-red-600 px-4 py-2 text-white no-underline">
            Enter Kambaz
        </Link>
      </div>
      <hr className="my-3 max-w-175 mr-auto ml-0"/>
      <h3>Project Description</h3>
      <p id="wd-landing-proj-desc" className="font-normal text-wrap max-w-prose">
        For my final project for CS4550: Web Development, I have chosen to follow the 
        guidelines for the Quizzes option presented in the course. This project extends 
        the existing Kambaz codebase from the course to include a functional Quizzes section
        of our LMS. This project required additional authentication and authorization
        elements, such that students and faculty have access to different elements of the 
        system. Beyond this, additional pages were added within the existing framework of
        courses. Based on the way that Courses and Assignments were respectively delineated
        to by their [CID] and [AID], Quizzes were added with the same means of separation and
        access control. Quizzes live in the Mongo database as a separate collection to the 
        existing assignments, users, modules, and others datatypes.  As I was working alone, it made the most sense to select an option that built 
        off of the larger codebase that we had developed as a class through the semester.
      </p>
      <hr className="my-3 max-w-175 mr-auto ml-0" />
      <h3>Tech Stack</h3>
      <ul id="wd-landing-stack" className="list-disc pl-6 max-w-prose">
        <li><b>HTML/CSS:</b> page structure and base styles (kambaz.css)</li>
        <li><b>Tailwind CSS:</b> layout and styling of components</li>
        <li><b>Next.js/ React:</b> client app, routing (courses/[cid]/quizzes/[qid]), pages and components</li>
        <li><b>Zustand:</b> client-side stores for courses, modules, assignments, and enrollments</li>
        <li><b>Node/Express:</b> HTTP API with session-based sign-in and role checks</li>
        <li><b>MongoDB/Mongoose:</b> database for users, courses, quizzes, and quiz attempts</li>
        <li><b>Quill:</b> WYSIWYG editor package installed for instructors designing quizzes</li>
      </ul>
      <hr className="my-3 max-w-175 mr-auto ml-0"/>
      <ul id="wd-landing-links" className="m-0 flex list-none flex-col gap-2 p-0">
        <li className="wd-catalog-course flex items-center justify-between gap-4 rounded border border-neutral-300 p-3 max-w-175">
          <p>Live Client API: vercel link</p>
          <Link href="https://webdev-client-fl7c.vercel.app" target="_blank">Vercel</Link>
        </li>
        <li className="wd-catalog-course flex items-center justify-between gap-4 rounded border border-neutral-300 p-3 max-w-175">
          <p>Client Repository: https://github.com/omathay/webdev-client/tree/final-project</p>
          <Link href="https://github.com/omathay/webdev-client/tree/final-project" target="_blank">Github</Link>
        </li>
        <li className="wd-catalog-course flex items-center justify-between gap-4 rounded border border-neutral-300 p-3 max-w-175">
          <p>Server Repository: https://github.com/omathay/webdev-server/tree/final-project</p>
          <Link href="https://github.com/omathay/webdev-server/tree/final-project" target="_blank">Github</Link>
        </li>
        <li className="wd-catalog-course flex items-center justify-between gap-4 rounded border border-neutral-300 p-3 max-w-175">
          <p>Design document</p>
          <Link href="https://docs.google.com/document/d/1J7_jU3babb-WR_2Gtdn9dnkBhLMYTz93L5j7WDG4w4w/edit?usp=sharing" target="_blank">Google Docs</Link>
        </li>
      </ul>
    </div>
  );
}