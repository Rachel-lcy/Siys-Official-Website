import { StudentNav } from "./StudentNav";

export const metadata = { title: "My learning | SIYS", robots: { index: false } };

export default function StudentLayout({ children }) {
  return (
    <div className="m-3 min-h-[calc(100vh-1.5rem)] rounded-[28px] bg-mist md:m-6 md:min-h-[calc(100vh-3rem)]">
      <StudentNav />
      <main className="px-4 pb-28 md:px-10 md:pb-10">{children}</main>
    </div>
  );
}
