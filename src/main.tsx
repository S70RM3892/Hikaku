import React from "react";
import { createRoot } from "react-dom/client";
import UnivCompare from "./UnivCompare";

const el = document.getElementById("root")!;
const start = (d: any) => createRoot(el).render(<UnivCompare initial={d || {}} />);
const hot = (window as any).claude?.hot;
hot?.ready ? hot.ready(start) : start(hot?.data ?? {});
