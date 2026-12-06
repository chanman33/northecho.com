import type { ReactNode } from "react";

export function Headline({
  pre,
  emphasis,
  post,
}: {
  pre?: ReactNode;
  emphasis?: ReactNode;
  post?: ReactNode;
}) {
  return (
    <h1>
      {pre && <span>{pre}</span>}
      {emphasis && <span>{emphasis}</span>}
      {post && <span> {post}</span>}
    </h1>
  );
}
