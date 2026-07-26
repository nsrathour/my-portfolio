import { motion } from "framer-motion";
import resume from "../assets/fullstack-v1.pdf";

export default function Hero() {

  return (

    <section
      className="
        relative
        z-10
        min-h-screen
        flex
        items-center
        justify-center
        px-5
      "
    >

      <div className="
        max-w-4xl
        text-center
      ">


        <motion.p

          initial={{opacity:0,y:20}}

          animate={{opacity:1,y:0}}

          transition={{duration:0.6}}

          className="
            text-purple-400
            text-lg
            mb-4
          "

        >

          Hello, I'm

        </motion.p>



        <motion.h1

          initial={{opacity:0,y:30}}

          animate={{opacity:1,y:0}}

          transition={{duration:0.8}}

          className="
            text-5xl
            md:text-7xl
            font-bold
          "

        >

          Navditya Singh Rathour

        </motion.h1>



        <motion.h2

          initial={{opacity:0}}

          animate={{opacity:1}}

          transition={{
            delay:0.5
          }}

          className="
            mt-6
            text-xl
            md:text-2xl
            text-gray-400
          "

        >

          Full Stack Developer
          <br/>

          Building scalable backend systems & AI applications

        </motion.h2>



        <motion.div

          initial={{
            opacity:0,
            y:20
          }}

          animate={{
            opacity:1,
            y:0
          }}

          transition={{
            delay:0.8
          }}

          className="
            mt-10
            flex
            justify-center
            gap-5
          "

        >

         <a

href="#projects"

className="
px-7
py-3
rounded-lg
bg-white
text-black
font-medium
hover:scale-105
transition
"

>

View Projects

</a>



          <a

href={resume}

target="_blank"

rel="noopener noreferrer"

className="
px-7
py-3
rounded-lg
border
border-white/30
hover:bg-white/10
transition
"

>

Resume

</a>


        </motion.div>



        <motion.p

          initial={{
            opacity:0
          }}

          animate={{
            opacity:1
          }}

          transition={{
            delay:1
          }}

          className="
            mt-8
            text-sm
            text-gray-500
          "

        >

          React • Node.js • AWS • PostgreSQL • AI • Automation

        </motion.p>


      </div>


    </section>

  )

}