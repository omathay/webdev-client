"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import Module from "./Module";
import ModulesControls from "./ModulesControls";
import { useModulesStore, type CourseModule } from "../../../store/modulesStore";
import * as client from "../../client";
import { useRole } from "../../../account/roles";

export default function Modules() {
  const { cid } = useParams();
  const { isFaculty } = useRole();
  const modules = useModulesStore((state) => state.modules);
  const setModules = useModulesStore((state) => state.setModules);
  const deleteModule = useModulesStore((state) => state.deleteModule);
  const updateModule = useModulesStore((state) => state.updateModule);
  const load = async () => {
    setModules(await client.findModulesForCourse(cid as string));
  };
  useEffect(() => {
    load();
  }, [cid]);
  const onRemoveModule = async (moduleId: string) => {
    await client.deleteModule(moduleId);
    deleteModule(moduleId);
  };
  const onUpdateModule = async (module: CourseModule) => {
    const saved = { ...module, editing: false};
    await client.updateModule(saved);
    updateModule(saved);
  };

  return (
    <div className="wd-modules">
      {isFaculty && <ModulesControls /> }
      <ul id="wd-modules" className="m-0 list-none p-0">
        {modules.map((module: CourseModule) => (
          <Module key={module._id} module={module} deleteModule={onRemoveModule} saveModule={onUpdateModule}/>
        ))}
      </ul>
    </div>
  );
}

