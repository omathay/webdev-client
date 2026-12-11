import type { ReactNode } from "react";
import { FaCheckCircle, FaTrash } from "react-icons/fa";

export default function Lesson({
  title,
  children,
  onDelete,
}: {
  title: string;
  children?: ReactNode;
  onDelete?: () => void;
}) {
  return (
    <li className="wd-lesson border-l-[3px] border-green-600 p-3 pl-1">
      <div className="flex items-center justify-between">
        <span className="wd-title">{title}</span>
                <span className="flex items-center gap-2">
          {onDelete && (
            <FaTrash
              className="wd-delete-lesson cursor-pointer text-red-600"
              onClick={onDelete}
              title="Delete lesson"
            />
          )}
          <FaCheckCircle className="text-green-600" />
        </span>
      </div>
      <ul className="wd-content mt-2 list-disc pl-6">{children}</ul>
    </li>
  );
}