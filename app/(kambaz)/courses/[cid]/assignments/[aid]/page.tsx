"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useAssignmentsStore } from "../../../../store/assignmentsStore";
import * as client from "../../../client";
import { useRole } from "../../../../account/roles";

export default function AssignmentEditor() {
  const { cid, aid } = useParams<{ cid: string; aid: string }>();
  const router = useRouter();
  const { isFaculty } = useRole();
  const findAssignment = useAssignmentsStore((s) => s.findAssignment);
  const addAssignment = useAssignmentsStore((s) => s.addAssignment);
  const updateAssignment = useAssignmentsStore((s) => s.updateAssignment);
  const found = aid === "new" ? undefined : findAssignment(aid);
  const existing = found?.course === cid ? found : undefined;

  const [form, setForm] = useState({
    title: existing?.title ?? "",
    description: existing?.description ?? "",
    points: existing?.points ?? 100,
    due: existing?.due ?? "",
    available: existing?.available ?? "",
    availableUntil: existing?.availableUntil ?? "",
  });

  const save = async () => {
    if (existing) {
      const updated = { ...existing, ...form };
      await client.updateAssignment(updated);
      updateAssignment(updated);
    } else {
      const created = await client.createAssignmentForCourse(cid, form);
      addAssignment(created);
    }
    router.push(`/courses/${cid}/assignments`);
  };

  return (
    <div id="wd-assignments-editor">
      <fieldset disabled={!isFaculty} className="m-0 border p-0">
        <label htmlFor="wd-name">Assignment Name</label>
              <input
          id="wd-name"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />{" "}
        <br />
        <p id="wd-assignment-id">Assignment id: {aid}</p>
        <textarea
          id="wd-description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          rows={8}
          className="w-full"
        /> <br />
        <table>
          <tbody>
            <tr>
              <td align="right" valign="top">
                <label htmlFor="wd-points">Points</label>
              </td>
              <td>
                <input
                  id="wd-points"
                  type="number"
                  value={form.points}
                  onChange={(e) =>
                    setForm({ ...form, points: Number(e.target.value) })
                  }
                />
              </td>
            </tr>
            <tr>
              <td align="right" valign="top">
                <label htmlFor="wd-due-date">Due</label>
              </td>
              <td>
                <input
                  type="date"
                  id="wd-due-date"
                  value={form.due}
                  onChange={(e) => setForm({ ...form, due: e.target.value })}
                />
              </td>
            </tr>
            <tr>
              <td align="right" valign="top">
                <label htmlFor="wd-available-from">Available from</label>
              </td>
              <td>
                <input
                  type="date"
                  id="wd-available-from"
                  value={form.available}
                  onChange={(e) =>
                    setForm({ ...form, available: e.target.value })
                  }
                />
              </td>
            </tr>
                      <tr>
              <td align="right" valign="top">
                <label htmlFor="wd-available-until">Available until</label>
              </td>
              <td>
                <input
                  type="date"
                  id="wd-available-until"
                  value={form.availableUntil}
                  onChange={(e) =>
                    setForm({ ...form, availableUntil: e.target.value })
                  }
                />
              </td>
            </tr>
          </tbody>
        </table>
      </fieldset>
      <br />
      <Link href={`/courses/${cid}/assignments`} id="wd-cancel">
        Cancel
      </Link>{" "}
      {isFaculty && (
        <button type="button" id="wd-save" onClick={save}>
          Save
        </button>
      )}
    </div>
  );
}