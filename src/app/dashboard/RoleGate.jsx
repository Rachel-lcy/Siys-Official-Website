"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/lib/store";
import { MENTOR_PAGES, sessionOf } from "./people";

// Mentors only see pages about their own students. Staff-only pages show a short notice instead.
// The live version must enforce the same rule in the database, not only here.
export function RoleGate({ children }) {
  const path = usePathname();
  const { role } = sessionOf(useStore());
  if (role === "mentor" && !MENTOR_PAGES.includes(path)) {
    return (
      <div className="mx-auto max-w-md space-y-3 rounded-[28px] bg-white p-8 text-center">
        <p className="text-3xl">🔒</p>
        <h1 className="text-xl font-bold">This page is for the SIYS team</h1>
        <p className="text-sm text-ink-soft">
          It has personal details of applicants and volunteers. As a mentor you can see your own students, the journals they
          share with you and the community.
        </p>
        <Link href="/dashboard/my-students" className="inline-block rounded-full bg-purple px-5 py-2.5 text-sm font-bold text-white">
          Go to my students
        </Link>
      </div>
    );
  }
  return children;
}
