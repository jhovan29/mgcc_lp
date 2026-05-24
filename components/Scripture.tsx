type ScriptureProps = {
  text: string;
  reference: string;
  emphasis?: boolean;
  centered?: boolean;
};

export function Scripture({ text, reference, emphasis, centered }: ScriptureProps) {
  const className = [
    "scripture",
    emphasis ? "scripture--emphasis" : "",
    centered ? "scripture--center" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <blockquote className={className}>
      <p>{text}</p>
      <cite>— {reference} (KJV)</cite>
    </blockquote>
  );
}
