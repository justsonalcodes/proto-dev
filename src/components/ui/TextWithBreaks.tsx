import { Fragment } from "react";

const LINE_BREAK = /(?:\n|<\/?br\s*\/?>)/gi;

/** Renders a string with `\n` or `<br>`-style markers as line breaks. */
export function TextWithBreaks({ children }: { children: string }) {
  const parts = children.split(LINE_BREAK);

  return (
    <>
      {parts.map((part, index) => (
        <Fragment key={index}>
          {index > 0 ? <br /> : null}
          {part}
        </Fragment>
      ))}
    </>
  );
}
