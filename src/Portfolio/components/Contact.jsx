import { FaGithub, FaEnvelope, FaWhatsapp } from "react-icons/fa";


function Contact() {


  return (

    <section
      id="contact"
      className="bg-slate-50 py-24 px-6"
    >

      <div className="max-w-7xl mx-auto">


        {/* Header */}

        <div className="text-center mb-16">


          <p className="
            text-cyan-500
            font-semibold
            uppercase
            tracking-[5px]
          ">
            Contact
          </p>


          <h2 className="
            text-4xl
            md:text-5xl
            font-bold
            mt-4
          ">
            Let's Work Together
          </h2>


          <p className="
            text-slate-600
            mt-5
            max-w-2xl
            mx-auto
            leading-7
          ">
            Have a project idea or want to discuss an opportunity?
            Feel free to contact me. I would be happy to connect with you.
          </p>


        </div>





        {/* Contact Cards */}

        <div className="
          grid
          md:grid-cols-3
          gap-8
        ">



          {/* Email */}

          <a
            href="mailto:mohammadhamedsultani01@gmail.com"
            className="
              bg-white
              rounded-3xl
              p-8
              text-center
              shadow-md
              hover:shadow-xl
              hover:-translate-y-2
              transition-all
              duration-300
              no-underline
            "
          >

            <FaEnvelope
              className="
                text-5xl
                text-cyan-500
                mx-auto
                mb-5
              "
            />


            <h3 className="
              text-xl
              font-bold
              text-slate-800
            ">
              Email
            </h3>


            <p className="text-slate-500 mt-2 break-all">
              mohammadhamedsultani01@gmail.com
            </p>


          </a>







          {/* GitHub */}

          <a
            href="https://github.com/mohammadhamedsultani01-eng"
            target="_blank"
            rel="noopener noreferrer"
            className="
              bg-white
              rounded-3xl
              p-8
              text-center
              shadow-md
              hover:shadow-xl
              hover:-translate-y-2
              transition-all
              duration-300
              no-underline
            "
          >

            <FaGithub
              className="
                text-5xl
                text-slate-900
                mx-auto
                mb-5
              "
            />


            <h3 className="
              text-xl
              font-bold
              text-slate-800
            ">
              GitHub
            </h3>


            <p className="text-slate-500 mt-2">
              View my projects
            </p>


          </a>








          {/* WhatsApp */}

          <a
            href="https://wa.me/93701032301"
            target="_blank"
            rel="noopener noreferrer"
            className="
              bg-white
              rounded-3xl
              p-8
              text-center
              shadow-md
              hover:shadow-xl
              hover:-translate-y-2
              transition-all
              duration-300
              no-underline
            "
          >

            <FaWhatsapp
              className="
                text-5xl
                text-green-500
                mx-auto
                mb-5
              "
            />


            <h3 className="
              text-xl
              font-bold
              text-slate-800
            ">
              WhatsApp
            </h3>


            <p className="text-slate-500 mt-2">
              +93 70 103 2301
            </p>


          </a>




        </div>


      </div>


    </section>

  );

}


export default Contact;