import { useMemo } from "react";

export default function Memo() {
  // only re-calculate a value when the values it depends on changes

  return (
    <section className="memo">
      <div></div>
    </section>
  );
}
