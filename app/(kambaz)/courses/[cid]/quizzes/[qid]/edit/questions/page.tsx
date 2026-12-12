"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import * as client from "../../../../../client";
import type { Quiz, QuizQuestion } from "../../../types";
import { QUESTION_TYPES, newQuestion, questionPoints } from "../../../quizUtils";
import QuestionEditor from "./QuestionEditor";
import { useSetQuizPoints } from "../QuizPointsContext";

export default function QuizQuestionsEditor() {
    const { cid, qid } = useParams<{ cid: string; qid: string }>();
    const router = useRouter();
    const [questions, setQuestions] = useState<QuizQuestion[] | null>(null);
    const [editing, setEditing] = useState<string[]>([]);
    const [brandNew, setBrandNew] = useState<string[]>([]);
    const setPoints = useSetQuizPoints();

    useEffect(() => {
        let ignore = false;
        client.findQuizById(qid).then((found: Quiz) => {
        if (ignore) return;
        const loaded = (found.questions ?? []).map((q) => ({ ...newQuestion(), ...q }));
        setQuestions(loaded);
        setPoints(questionPoints(loaded));
        });
        return () => {
        ignore = true;
        };
    }, [qid, setPoints]);

    if (!questions) return null;

    const changeQuestions = (next: QuizQuestion[]) => {
        setQuestions(next);
        setPoints(questionPoints(next));
    };

    const addQuestion = () => {
        const question = newQuestion();
        changeQuestions([...questions, question]);
        setEditing([...editing, question._id]);
        setBrandNew([...brandNew, question._id]);
    };

    const closeEditor = (id: string) => setEditing(editing.filter((e) => e !== id));

    const updateQuestion = (updated: QuizQuestion) => {
        changeQuestions(questions.map((q) => (q._id === updated._id ? updated : q)));
        setBrandNew(brandNew.filter((id) => id !== updated._id));
        closeEditor(updated._id);
    };

    const cancelQuestion = (id: string) => {
        if (brandNew.includes(id)) {
            changeQuestions(questions.filter((q) => q._id !== id));
            setBrandNew(brandNew.filter((b) => b !== id));
        }
        closeEditor(id);
    };

    const deleteQuestion = (id: string) => {
        if (!window.confirm("Are you sure you want to delete this question?")) {
            return;
        }
        changeQuestions(questions.filter((q) => q._id !== id));
        closeEditor(id);
    };

    const save = async () => {
        await client.updateQuiz({ _id: qid, questions, points: questionPoints(questions) });
        router.push(`/courses/${cid}/quizzes/${qid}`);
    };

    return (
        <div id="wd-quiz-questions-editor">
            {/* <div className="mb-4 text-right font-semibold">
                Points {questionPoints(questions)}
            </div> */}
            <div className="flex flex-col gap-4">
                {questions.map((q) =>
                    editing.includes(q._id) ? (
                        <QuestionEditor
                            key={q._id}
                            question={q}
                            onCancel={() => cancelQuestion(q._id)}
                            onSave={updateQuestion}
                        />
                    ) : (
                        <div id="wd-question-editor-fields" key={q._id} className="rounded border border-neutral-300">
                            <div id="wd-question-header" className="flex items-center gap-2 border-b border-neutral-300 bg-neutral-50 p-3">
                                <span className="font-semibold">{q.title}</span>
                                <span className="text-neutral-600">{QUESTION_TYPES[q.type]}</span>
                                <span className="ml-auto">{q.points} pts</span>
                                <button
                                    id="wd-edit-question-button"
                                    onClick={() => setEditing([...editing, q._id])}
                                    className="rounded border border-neutral-300 bg-neutral-100 px-3 py-1"
                                >
                                Edit
                                </button>
                                <button
                                    id="wd-delete-question-button"
                                    className="rounded bg-red-600 px-3 py-1 text-white"
                                    onClick={() => deleteQuestion(q._id)}
                                >
                                Delete
                                </button>
                            </div>
                            <div id="wd-question-text-qid" className="p-3" dangerouslySetInnerHTML={{ __html: q.question }} />
                        </div>
                    )
                )}
            </div>
            <div className="my-4 text-center">
                <button
                    id="wd-new-question"
                    onClick={addQuestion}
                    className="rounded border border-neutral-300 bg-neutral-100 px-3 py-1"
                >
                + New Question
                </button>
            </div>
            <hr />
            <div className="mt-4 flex justify-end gap-2">
                <Link
                href={`/courses/${cid}/quizzes`}
                className="rounded border border-neutral-300 bg-neutral-100 px-3 py-1 text-neutral-900 no-underline"
                >
                Cancel
                </Link>
                <button onClick={save} className="rounded bg-red-600 px-3 py-1 text-white">
                Save
                </button>
            </div>
        </div>
    );
}