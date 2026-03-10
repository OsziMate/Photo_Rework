export default function ProjectCard({ project }) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden flex flex-col 
    transition-all duration-300 hover:shadow-xl  mx-auto">

      {/* KÉP */}
      <div className="w-full aspect-[4/3] bg-gray-100 flex items-center justify-center max-w-[450px]">
        <img
          src={project.picture}
          alt={project.title}
          loading="eager"
          className="max-w-full max-h-full object-contain p-5"
        />
      </div>

      {/* CÍM */}
      <div className="p-5 text-center font-krona text-mainblue text-lg">
        {project.title}
      </div>

    </div>
  );
}