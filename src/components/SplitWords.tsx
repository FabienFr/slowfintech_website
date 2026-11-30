import { Fragment } from "react";
import { cssVars } from "@/lib/style";

export function SplitWords({
  text,
  start = 0,
  delay = 0,
  className = "",
}: {
  text: string;
  start?: number;
  delay?: number;
  className?: string;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="word" style={cssVars({ "--i": start + i, "--d": `${delay}ms` })}>
            {word}
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
