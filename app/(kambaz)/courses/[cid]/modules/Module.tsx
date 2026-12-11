import { useState } from "react";
import ModuleControlButtons from "./ModuleControlButtons";
import Lesson from "./Lesson";
import { useModulesStore, type CourseModule } from "../../../store/modulesStore";
import { useRole } from "../../../account/roles";

export default function Module({
  module,
  deleteModule,
  saveModule,
}: {
  module: CourseModule;
  deleteModule: (moduleId: string) => void;
  saveModule: (module: CourseModule) => Promise<void>;
}) {
  const updateModule = useModulesStore((state) => state.updateModule);
  const { isFaculty } = useRole();
  const [addingLesson, setAddingLesson] = useState(false);
  const [lessonName, setLessonName] = useState("");

  const saveName = () => saveModule({ ...module, editing: false });

  const addLesson = async () => {
    const name = lessonName.trim();
    if (!name) return;
    const newLesson = {
      _id: crypto.randomUUID(),
      name,
      description: "",
      module: module._id,
    };
    await saveModule({ ...module, lessons: [...(module.lessons ?? []), newLesson] });
    setLessonName("");
    setAddingLesson(false);
  };

  const deleteLesson = async (lessonId: string, name: string) => {
    if (!window.confirm(`Are you sure you want to remove "${name}"?`)) return;
    await saveModule({
      ...module,
      lessons: (module.lessons ?? []).filter((l) => l._id !== lessonId),
    });
  };

  return (
    <li className="wd-module mb-5 overflow-hidden border border-neutral-400 p-0 text-xl">
      <div className="wd-title flex items-center justify-between bg-neutral-200 p-3 ps-2">
        <span className="min-w-0 flex-1">
          {module.editing ? (
            <span className="flex items-center gap-2">
              <input
                className="w-1/2 rounded border border-neutral-300 px-2 py-1 text-base"
                value={module.name}
                onChange={(e) =>
                  updateModule({ ...module, name: e.target.value })
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") void saveName();
                }}
              />
              <button
                type="button"
                className="wd-save-module rounded bg-green-600 px-3 py-1 text-sm text-white"
                onClick={() => void saveName()}
              >
                Save
              </button>
            </span>
          ) : (
            module.name
          )}
        </span>
        <span className="ms-2 flex items-center gap-2">
          {isFaculty && (
            <ModuleControlButtons
              moduleId={module._id}
              deleteModule={deleteModule}
              addLesson={() => setAddingLesson(true)}
            />
          )}
        </span>
      </div>
      <ul className="wd-lessons m-0 list-none p-0">
        {module.lessons?.map((lesson) => (
          <Lesson 
            key={lesson._id} 
            title={lesson.name}
            onDelete={isFaculty ? () => 
              void deleteLesson(lesson._id, lesson.name) : undefined}
            />
        ))}
      </ul>
      {addingLesson && (
        <div className="wd-new-lesson flex items-center gap-2 border-l-[3px] border-green-600 p-3 pl-2">
          <input
            className="w-1/2 rounded border border-neutral-300 px-2 py-1 text-base"
            placeholder="New lesson name"
            value={lessonName}
            onChange={(e) => setLessonName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") void addLesson();
            }}
          />
          <button
            type="button"
            className="wd-add-lesson rounded bg-green-600 px-3 py-1 text-sm text-white"
            onClick={() => void addLesson()}
          >
            Add
          </button>
          <button
            type="button"
            className="wd-cancel-lesson rounded bg-neutral-200 px-3 py-1 text-sm"
            onClick={() => {
              setLessonName("");
              setAddingLesson(false);
            }}
          >
            Cancel
          </button>
        </div>
      )}
    </li>
  );
}