import React from "react";

/** Marks a fact Victor still has to supply. Shown on the page for review; none may go to production. */
export function Todo({ children = "TODO" }: { children?: React.ReactNode }) {
  return <span className="todo">[{children}]</span>;
}

/** Renders text, swapping any "[TODO...]" in it for the marker. */
export function WithTodos({ text }: { text: string }) {
  const parts = text.split(/(\[TODO[^\]]*\])/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("[TODO") ? <Todo key={i}>{part.slice(1, -1)}</Todo> : <React.Fragment key={i}>{part}</React.Fragment>
      )}
    </>
  );
}
