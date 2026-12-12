"use client";

import { type ReactNode, useState } from "react";
import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { QuizPointsContext } from "./QuizPointsContext";

export default function QuizEditorLayout({ children }: { children: ReactNode }) {
  const { cid, qid } = useParams<{ cid: string; qid: string }>();
  const [points, setPoints] = useState<number | null>(null);
  const pathname = usePathname() ?? "";
  const base = `/courses/${cid}/quizzes/${qid}/edit`;
  const onQuestions = pathname.endsWith("/questions");
  const tabs = [
    { label: "Details", href: base, active: !onQuestions },
    { label: "Questions", href: `${base}/questions`, active: onQuestions },
  ];

  return (
    <QuizPointsContext.Provider value={setPoints}>
        <div id="wd-quiz-editor">
            <div id="wd-quiz-editor-points" className="mb-2 text-right font-semibold">
                {points !== null && `Points: ${points}`}
            </div>
            <div id="wd-quiz-ediot-tabs" className="mb-4 flex border-b border-neutral-300">
                {tabs.map((tab) => (
                <Link
                    key={tab.label}
                    href={tab.href}
                    id={`wd-quiz-editor-${tab.label.toLowerCase()}-tab`}
                    className={
                    tab.active
                        ? "-mb-px rounded-t border border-neutral-300 border-b-white bg-white px-4 py-2 text-neutral-900 no-underline"
                        : "px-4 py-2 text-red-600 no-underline"
                    }
                >
                    {tab.label}
                </Link>
                ))}
            </div>
            {children}
        </div>
    </QuizPointsContext.Provider>
  );
}