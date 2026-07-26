import {
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaReact,
  FaGitAlt,
  FaGithub,
  FaPhp,
} from "react-icons/fa";

import { RiTailwindCssFill } from "react-icons/ri";
import { IoLogoJavascript } from "react-icons/io5";


function Skills() {


  const frontend = [
    {
      name: "HTML5",
      icon: <FaHtml5 />,
      color: "text-orange-600",
    },
    {
      name: "CSS3",
      icon: <FaCss3Alt />,
      color: "text-blue-600",
    },
    {
      name: "JavaScript",
      icon: <IoLogoJavascript />,
      color: "text-yellow-500",
    },
    {
      name: "React",
      icon: <FaReact />,
      color: "text-sky-500",
    },
  ];



  const styling = [
    {
      name: "Bootstrap",
      icon: <FaBootstrap />,
      color: "text-purple-600",
    },
    {
      name: "Tailwind CSS",
      icon: <RiTailwindCssFill />,
      color: "text-cyan-500",
    },
  ];



  const tools = [
    {
      name: "Git",
      icon: <FaGitAlt />,
      color: "text-orange-500",
    },
    {
      name: "GitHub",
      icon: <FaGithub />,
      color: "text-gray-900",
    },
  ];



  const backend = [
    {
      name: "PHP",
      icon: <FaPhp />,
      color: "text-indigo-600",
    },
  ];



  return (

    <section
      id="skills"
      className="bg-slate-50 py-24 px-6"
    >

      <div className="max-w-7xl mx-auto">


        <div className="text-center mb-16">

          <p className="text-cyan-500 font-semibold uppercase tracking-[5px]">
            Skills
          </p>


          <h2 className="text-4xl md:text-5xl font-bold mt-4">
            My Technical Skills
          </h2>


          <p className="text-slate-500 mt-5 max-w-2xl mx-auto leading-7">
            A collection of technologies and tools I use to build
            modern, responsive, and interactive web applications.
          </p>

        </div>



        <SkillCategory
          title="Frontend Development"
          items={frontend}
        />


        <SkillCategory
          title="Styling & UI"
          items={styling}
        />


        <SkillCategory
          title="Tools & Version Control"
          items={tools}
        />


        <SkillCategory
          title="Backend Basics"
          items={backend}
        />


      </div>

    </section>

  );
}





function SkillCategory({ title, items }) {

  return (

    <div className="mb-14">

      <h3 className="text-2xl font-bold mb-6">
        {title}
      </h3>



      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">


        {
          items.map((item,index)=>(

            <div
              key={index}
              className="
                bg-white
                rounded-3xl
                p-8
                text-center
                shadow-md
                hover:shadow-2xl
                hover:-translate-y-3
                transition-all
                duration-300
              "
            >

              <div
                className={`
                  text-6xl
                  flex
                  justify-center
                  mb-5
                  ${item.color}
                `}
              >
                {item.icon}
              </div>


              <h4 className="text-xl font-bold">
                {item.name}
              </h4>


            </div>

          ))
        }


      </div>


    </div>

  );

}



export default Skills;