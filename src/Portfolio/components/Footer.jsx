import { 
  FaGithub, 
  FaEnvelope, 
  FaWhatsapp 
} from "react-icons/fa";


function Footer() {


  return (

    <footer className="
      bg-slate-900
      text-white
      py-12
      px-6
    ">


      <div className="
        max-w-7xl
        mx-auto
      ">



        <div className="
          grid
          md:grid-cols-2
          gap-10
          items-center
        ">



          {/* Brand */}

          <div>


            <h2 className="
              text-3xl
              font-bold
            ">
              Sultan Big
            </h2>



            <p className="
              text-cyan-400
              mt-3
              font-semibold
            ">
              Frontend Developer
            </p>



            <p className="
              text-slate-400
              mt-4
              max-w-md
              leading-7
            ">
              Building modern, responsive, and user-friendly
              web applications with React and modern frontend
              technologies.
            </p>


          </div>







          {/* Links */}

          <div
            className="
              md:text-right
            "
          >


            <h3 className="
              text-xl
              font-bold
              mb-5
            ">
              Quick Links
            </h3>



            <div className="
              flex
              md:justify-end
              flex-wrap
              gap-5
              text-slate-400
            ">


              <a
                href="#home"
                className="
                  hover:text-cyan-400
                  no-underline
                  transition
                "
              >
                Home
              </a>


              <a
                href="#about"
                className="
                  hover:text-cyan-400
                  no-underline
                  transition
                "
              >
                About
              </a>


              <a
                href="#skills"
                className="
                  hover:text-cyan-400
                  no-underline
                  transition
                "
              >
                Skills
              </a>


              <a
                href="#projects"
                className="
                  hover:text-cyan-400
                  no-underline
                  transition
                "
              >
                Projects
              </a>


              <a
                href="#contact"
                className="
                  hover:text-cyan-400
                  no-underline
                  transition
                "
              >
                Contact
              </a>


            </div>




            <div className="
              flex
              md:justify-end
              gap-5
              mt-7
            ">


              <a
                href="https://github.com/mohammadhamedsultani01-eng"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  text-2xl
                  text-slate-400
                  hover:text-white
                  transition
                "
              >
                <FaGithub />
              </a>




              <a
                href="mailto:mohammadhamedsultani01@gmail.com"
                className="
                  text-2xl
                  text-slate-400
                  hover:text-white
                  transition
                "
              >
                <FaEnvelope />
              </a>




              <a
                href="https://wa.me/93701032301"
                target="_blank"
                rel="noopener noreferrer"
                className="
                  text-2xl
                  text-slate-400
                  hover:text-white
                  transition
                "
              >
                <FaWhatsapp />
              </a>


            </div>


          </div>


        </div>





        {/* Copyright */}

        <div className="
          border-t
          border-slate-700
          mt-10
          pt-6
          text-center
          text-slate-500
          text-sm
        ">

          © 2026 Mohammad Hamed Sultani. All rights reserved.

        </div>



      </div>


    </footer>

  );

}


export default Footer;