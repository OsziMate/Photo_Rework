import PSwiper from "./PSwiper";
import ProjectCard from "./ProjectCard";
import projects from "../data/projects.json";

export default function Projektek() {
    return (
        <section  id="projektek" className="font-krona w-full py-20 px-6">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-mainblue">
                Korábbi projektek
            </h2>
            <div className="relative overflow-visible">
                <div className="
                    absolute inset-y-0 -left-5 -right-5
                    bg-[url('/banner.webp')] bg-cover bg-center
                "></div>

                <div className="relative z-10">
                    <PSwiper
                    data={projects}
                    renderItem={(project) => <ProjectCard project={project} />}
                    />
                </div>
            </div>

        </section>
    )
}