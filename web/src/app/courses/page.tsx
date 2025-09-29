export default function CoursesPage(){
  return (
    <div className="mx-auto max-w-6xl p-4">
      <h1 className="text-xl font-semibold">Courses</h1>
      <p className="text-neutral-300 mt-2">Beginner tracks for C & Java coming soon. Data structures and algorithms next.</p>
      <div className="grid md:grid-cols-2 gap-4 mt-4">
        <div className="rounded-2xl border border-neutral-800 p-4 bg-neutral-900">
          <div className="text-sm font-medium">C Fundamentals</div>
          <p className="text-neutral-400 text-sm mt-1">Variables, control flow, functions, pointers.</p>
        </div>
        <div className="rounded-2xl border border-neutral-800 p-4 bg-neutral-900">
          <div className="text-sm font-medium">Java Basics</div>
          <p className="text-neutral-400 text-sm mt-1">Syntax, classes, methods, arrays, OOP.</p>
        </div>
      </div>
    </div>
  );
}
