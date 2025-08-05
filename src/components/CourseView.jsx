import { COURSES } from "../static";

const CourseView = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <h2 className="text-4xl font-bold text-white mb-12 text-center tracking-tight">
         Available Courses
      </h2>

      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {COURSES.slice(0, 10).map((course) => (
          <div
            key={course.id}
            className="bg-slate-800 hover:bg-slate-700 rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 p-6 flex flex-col justify-between group"
          >
            <div className="h-44 rounded-xl bg-slate-700 flex items-center justify-center mb-6 relative overflow-hidden">
              <span className="text-7xl font-black text-white opacity-10 group-hover:opacity-20 transition">
                {course.room}
              </span>
              <span className="absolute bottom-2 right-3 text-sm text-slate-400 group-hover:text-white transition">
                Room
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <h3 className="text-lg font-semibold text-white leading-tight group-hover:text-indigo-300 transition">
                {course.name}
              </h3>
              <p className="text-sm text-gray-400 group-hover:text-gray-300 transition">
                {course.teacher}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseView;
