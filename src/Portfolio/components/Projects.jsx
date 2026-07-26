import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

import watchImage from "../assest/watch.png";
import shopImage from "../assest/shop.png";
import TodoImage from "../assest/Todo.png";
import weatherImage from "../assest/weather.png";


function Projects() {


  const projects = [

    {
      title: "Watch Store",

      description:
        "A modern e-commerce application built with React featuring product browsing, shopping cart functionality, React Router navigation, and LocalStorage data management.",

      technologies: [
        "HTML",
        "CSS",
        "Bootstrap",
        "React",
        "React Router",
        "LocalStorage"
      ],

      image: watchImage,

      github:
        "https://github.com/mohammadhamedsultani01-eng/Sultan-Watch-Story.git",

      demo:
        "https://m-hamed-sultani-6zquhtvcu-sultan-big.vercel.app",
    },



    {
      title: "Multi-Category E-Commerce Store",

      description:
        "A responsive online shopping platform with multiple categories including cars, jackets, shoes, and mobile products with a clean and user-friendly interface.",

      technologies: [
        "HTML",
        "CSS",
        "Bootstrap",
        "React",
        "React Router",
        "LocalStorage"
      ],

      image: shopImage,

      github:
        "https://github.com/mohammadhamedsultani01-eng/Shop-Online.git",

      demo:
        "https://m-hamed-sultani-gsc4zb9xl-sultan-big.vercel.app",
    },



    {
      title: "Weather Application",

      description:
        "A responsive weather application that fetches real-time weather information from an external API and displays current weather conditions.",

      technologies: [
        "React",
        "API",
        "JavaScript"
      ],

      image: weatherImage,

      github:
        "https://github.com/mohammadhamedsultani01-eng/Weather.git",

      demo:
        "https://m-hamed-sultani-jjcsq1x4g-sultan-big.vercel.app",
    },



    {
      title: "Todo Application",

      description:
        "A task management application built with React that allows users to manage tasks efficiently with LocalStorage data persistence.",

      technologies: [
        "React",
        "LocalStorage",
        "JavaScript"
      ],

      image: TodoImage,

      github:
        "https://github.com/mohammadhamedsultani01-eng/M_Hamed-Sultani.git",

      demo:
        "https://m-hamed-sultani-ddnfc8p5y-sultan-big.vercel.app",
    },

  ];



  return (

    <section
      id="projects"
      className="max-w-7xl mx-auto px-6 py-24"
    >


      <div className="text-center mb-16">


        <p className="
          text-cyan-500
          font-semibold
          uppercase
          tracking-[5px]
        ">
          Portfolio
        </p>



        <h2 className="
          text-4xl
          md:text-5xl
          font-bold
          mt-4
        ">
          Featured Projects
        </h2>



        <p className="
          text-slate-500
          max-w-2xl
          mx-auto
          mt-5
          leading-7
        ">
          A collection of projects that demonstrate my experience
          in building modern, responsive, and functional web applications.
        </p>


      </div>




      <div className="
        grid
        md:grid-cols-2
        gap-10
      ">


        {
          projects.map((project, index) => (


            <div
              key={index}
              className="
                bg-white
                rounded-3xl
                overflow-hidden
                shadow-lg
                hover:shadow-2xl
                hover:-translate-y-2
                transition-all
                duration-300
              "
            >



              <img

                src={project.image}

                alt={project.title}

                className="
                  w-full
                  h-64
                  object-cover
                  transition-transform
                  duration-500
                  hover:scale-105
                "

              />




              <div className="p-8">



                <h3 className="
                  text-2xl
                  font-bold
                ">

                  {project.title}

                </h3>





                <p className="
                  text-slate-600
                  mt-4
                  leading-7
                ">

                  {project.description}

                </p>





                <div className="
                  flex
                  flex-wrap
                  gap-2
                  mt-5
                ">


                  {
                    project.technologies.map((tech, i)=>(

                      <span
                        key={i}

                        className="
                          bg-cyan-100
                          text-cyan-700
                          px-3
                          py-1
                          rounded-full
                          text-sm
                          font-medium
                        "
                      >

                        {tech}

                      </span>

                    ))
                  }


                </div>





                <div className="
                  flex
                  gap-4
                  mt-8
                ">



                  <a

                    href={project.github}

                    target="_blank"

                    rel="noopener noreferrer"

                    className="
                      flex
                      items-center
                      gap-2
                      bg-slate-900
                      text-white
                      px-5
                      py-3
                      rounded-xl
                      hover:bg-slate-700
                      no-underline
                      transition-all
                      duration-300
                      hover:scale-105
                    "
                  >

                    <FaGithub />

                    GitHub

                  </a>






                  <a

                    href={project.demo}

                    target="_blank"

                    rel="noopener noreferrer"

                    className="
                      flex
                      items-center
                      gap-2
                      border
                      border-cyan-500
                      text-cyan-500
                      px-5
                      py-3
                      rounded-xl
                      hover:bg-cyan-500
                      hover:text-white
                      no-underline
                      transition-all
                      duration-300
                      hover:scale-105
                    "
                  >

                    <FaExternalLinkAlt />

                    Demo

                  </a>




                </div>


              </div>


            </div>


          ))
        }



      </div>


    </section>

  );

}


export default Projects;