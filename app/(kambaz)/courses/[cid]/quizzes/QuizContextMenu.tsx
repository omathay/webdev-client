import { IoEllipsisVertical } from "react-icons/io5";
import type { SortKey } from "./quizUtils";

const ITEM = "block w-full px-3 py-1.5 text-left text-sm hover:bg-neutral-100";

export default function QuizContextMenu({
  open,
  published,
  onToggle,
  onEdit,
  onDelete,
  onPublish,
  onSort,
}: {
  open: boolean;
  published: boolean;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onPublish: () => void;
  onSort: (key: SortKey) => void;
}) {
  return (
    <div className="relative">
      <button
        type="button"
        className="wd-quiz-menu-toggle"
        onClick={onToggle}
        title="Quiz options"
      >
        <IoEllipsisVertical className="text-xl" />
      </button>
      {open && (
        <div className="wd-quiz-context-menu absolute end-0 z-10 mt-1 w-48 rounded border border-neutral-300 bg-white py-1 shadow">
          <button type="button" className={`wd-quiz-edit ${ITEM}`} onClick={onEdit}>
            Edit
          </button>
          <button type="button" className={`wd-quiz-delete ${ITEM}`} onClick={onDelete}>
            Delete
          </button>
          <button type="button" className={`wd-quiz-publish-toggle ${ITEM}`} onClick={onPublish}>
            {published ? "Unpublish" : "Publish"}
          </button>
          <hr className="my-1" />
          <div className="px-3 py-1 text-xs text-neutral-500 uppercase">Sort by</div>
          <button type="button" className={ITEM} onClick={() => onSort("name")}>
            Name
          </button>
          <button type="button" className={ITEM} onClick={() => onSort("dueDate")}>
            Due date
          </button>
          <button type="button" className={ITEM} onClick={() => onSort("availableDate")}>
            Available date
          </button>
        </div>
      )}
    </div>
  );
}