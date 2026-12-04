"use client";

import { CommunityBoard } from "@/components/CommunityBoard";
import { useStore, useToday } from "@/lib/store";
import { studentState } from "../progress";

export default function CommunityPage() {
  const data = useStore();
  const now = useToday();
  const st = studentState(data, now);
  if (!st.me) return null;
  return (
    <CommunityBoard
      actor={{
        id: st.me.id,
        name: st.me.name,
        role: "student",
        cohorts: [st.me.cohort],
        unit: st.current ? `Week ${st.current.week} · ${st.current.title}` : "",
      }}
    />
  );
}
