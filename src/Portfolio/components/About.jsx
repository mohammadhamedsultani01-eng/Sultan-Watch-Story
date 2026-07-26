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


function About() {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-6 py-24"
    >

      <div className="grid lg:grid-cols-2 gap-16 items-center">


        {/* Left Side */}

        <div>

          <p className="text-cyan-500 font-semibold uppercase tracking-[4px]">
            About Me
          </p>


          <h2 className="text-4xl md:text-5xl font-bold mt-4 leading-tight">
            Frontend Developer with a Software Engineering Background
          </h2>


          <p className="text-slate-600 mt-8 leading-8">

            Hello! I'm{" "}
            <span className="font-semibold">
              Mohammad Hamed Sultani
            </span>
            , a Frontend Developer and Software Engineering student
            passionate about creating modern web applications.

          </p>


          <p className="text-slate-600 mt-5 leading-8">

            I specialize in building responsive and user-friendly
            interfaces using React, JavaScript, and modern frontend
            technologies. I enjoy turning ideas into clean and
            functional digital experiences.

          </p>


          <p className="text-slate-600 mt-5 leading-8">

            I continuously improve my skills by developing real-world
            projects, exploring new technologies, and finding better
            solutions to create high-quality applications.

          </p>


        </div>



        {/* Right Side */}

        <div>


          <h3 className="text-2xl font-bold mb-8">
            My Tech Stack
          </h3>



          {/* Frontend */}

          <h4 className="font-semibold text-cyan-500 mb-4">
            Frontend Technologies
          </h4>


          <div className="grid grid-cols-2 gap-5 mb-8">


            <Skill
              icon={<FaHtml5 />}
              name="HTML5"
              color="text-orange-600"
            />


            <Skill
              icon={<FaCss3Alt />}
              name="CSS3"
              color="text-blue-600"
            />


            <Skill
              icon={<FaBootstrap />}
              name="Bootstrap"
              color="text-violet-600"
            />


            <Skill
              icon={<RiTailwindCssFill />}
              name="Tailwind CSS"
              color="text-cyan-500"
            />


            <Skill
              icon={<IoLogoJavascript />}
              name="JavaScript"
              color="text-yellow-500"
            />


            <Skill
              icon={<FaReact />}
              name="React"
              color="text-sky-500"
            />


          </div>



          {/* Tools */}

          <h4 className="font-semibold text-cyan-500 mb-4">
            Tools
          </h4>


          <div className="grid grid-cols-2 gap-5 mb-8">


            <Skill
              icon={<FaGitAlt />}
              name="Git"
              color="text-orange-500"
            />


            <Skill
              icon={<FaGithub />}
              name="GitHub"
              color="text-gray-900"
            />


          </div>



          {/* Backend */}

          <h4 className="font-semibold text-cyan-500 mb-4">
            Backend Basics
          </h4>


          <div className="grid grid-cols-2 gap-5">


            <Skill
              icon={<FaPhp />}
              name="PHP"
              color="text-indigo-600"
            />


          </div>


        </div>


      </div>

    </section>
  );
}




function Skill({ icon, name, color }) {

  return (

    <div
      className="
        flex
        items-center
        gap-4
        bg-white
        p-5
        rounded-2xl
        shadow-md
        hover:shadow-xl
        hover:-translate-y-2
        transition-all
        duration-300
      "
    >

      <div className={`text-4xl ${color}`}>
        {icon}
      </div>


      <h4 className="font-semibold">
        {name}
      </h4>


    </div>

  );

}


export default About;