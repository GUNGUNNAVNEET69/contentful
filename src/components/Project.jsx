import React from "react";
import useFetchProjects from "./FetchProjects";

const Project = () => {
  const { isLoading, projects } = useFetchProjects();

  if (isLoading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-gray-50">
        <h1 className="text-2xl font-semibold text-gray-700">Loading...</h1>
      </main>
    );
  }

  return (
    <main className="bg-gray-50 min-h-screen flex flex-col items-center justify-center px-6">
      {/* Heading */}
      <h1 className="text-4xl font-bold text-gray-800 mb-12 text-center">
        Projects
      </h1>

      {/* Projects Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 place-items-center">
        {projects.map((item) => {
          const { title, id, img, url } = item;
          return (
            <a
              href={url}
              key={id}
              target="_blank"
              rel="noreferrer"
              className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition duration-300 flex flex-col w-72"
            >
              <img
                src={img}
                alt={title}
                className="w-full h-56 object-cover"
              />
              <div className="p-5 flex flex-col flex-grow text-center">
                <h5 className="text-lg font-semibold text-gray-800 mb-3 flex-grow">
                  {title}
                </h5>
                <span className="text-indigo-600 font-medium hover:underline">
                  View Project →
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </main>
  );
};

export default Project;
