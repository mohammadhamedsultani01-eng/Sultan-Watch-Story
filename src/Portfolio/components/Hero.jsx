import profile from '../assest/profile.jpg'
import CV from './CV/Sultan Big.pdf'

function Hero() {
  return (
    <section id="home" className="max-w-7xl mx-auto px-6 py-20">

      <div className="grid md:grid-cols-2 items-center gap-10">

        {/* Text Section */}
        <div>

          <p className="text-lg text-slate-500">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-6xl font-bold mt-4">
            Mohammad Hamed Sultani
          </h1>

          <h2 className="text-3xl text-cyan-500 font-semibold mt-4">
            Frontend Developer | React Developer
          </h2>

          <p className="text-slate-600 mt-6 max-w-xl leading-8">
            I build modern, responsive, and user-friendly web applications
            using React, JavaScript, and Tailwind CSS. I focus on creating
            clean interfaces and smooth user experiences.
          </p>


          <div className="flex gap-4 mt-8">

            <a
              href="#projects"
              className="
                bg-cyan-500 
                text-white 
                px-6 
                py-3 
                rounded-lg
                hover:bg-cyan-600
                transition
                duration-300
              "
            >
              View Projects
            </a>

<a
  href={CV}
  download
  className=" border 
                border-cyan-500 
                text-cyan-500 
                px-6 
                py-3 
                rounded-lg
                hover:bg-cyan-500
                hover:text-white
                transition
                duration-300"
>
  Download CV
</a>
           

          </div>

        </div>


        {/* Image Section */}
        <div className="flex justify-center">

          <div
            className="
              w-72 
              h-72 
              rounded-full 
              bg-cyan-100
              flex
              items-center
              justify-center
            "
          >

            <img
              src={profile}
              alt="Mohammad Hamed Sultani"
              className="
                w-64
                h-64
                rounded-full
                object-cover
              "
            />

          </div>

        </div>


      </div>

    </section>
  );
}

export default Hero;