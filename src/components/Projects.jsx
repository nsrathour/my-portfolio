import { motion } from "framer-motion";


const projects = [

  {
    title: "Discussion App",
    description:
      "A full-stack discussion platform with authentication, questions, answers, upvotes and cloud deployment.",

    tech:[
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "AWS",
      "Nginx"
    ],

    github:"https://github.com/nsrathour/Discussion-App",
    live:"http://13.48.44.230/"
  },


  {
    title: "AI SaaS Platform",

    description:
      "An AI-powered SaaS application with modern frontend architecture, authentication and database integration.",

    tech:[
      "React",
      "Node.js",
      "PostgreSQL",
      "AI",
      "Clerk"
    ],

    github:"https://github.com/nsrathour/AI-SaaS",
    live:"https://quick-ai-eight-nu.vercel.app/"
  },


  {
    title:"Scalable Email Service",

    description:
      "A backend email service designed with scalable APIs and reliable processing architecture.",

    tech:[
      "Node.js",
      "TypeScript",
      "REST API",
      "Cloud"
    ],

    github:"#",
    live:"#"
  },


  {
    title:"University Assignment Approval System",

    description:
      "A workflow management system for university assignment approvals with role-based operations.",

    tech:[
      "Express",
      "MongoDB",
      "EJS",
      "Tailwind"
    ],

    github:"#",
    live:"#"
  }

];



export default function Projects(){


return(

<section
id="projects"
className="
relative
z-10
py-24
px-5
"
>


<div
className="
max-w-6xl
mx-auto
"
>


<motion.h2

initial={{
opacity:0,
y:30
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true
}}

className="
text-4xl
font-bold
mb-12
"

>

Projects

</motion.h2>



<div
className="
grid
md:grid-cols-2
gap-8
"
>


{
projects.map((project,index)=>(


<motion.div

key={index}

initial={{
opacity:0,
y:50
}}

whileInView={{
opacity:1,
y:0
}}

transition={{
delay:index*0.1
}}

viewport={{
once:true
}}

whileHover={{
y:-8
}}

className="
border
border-white/10
rounded-2xl
p-7
bg-white/5
backdrop-blur-md
hover:border-purple-400/50
transition
"

>


<h3
className="
text-2xl
font-semibold
"
>

{project.title}

</h3>



<p
className="
mt-4
text-gray-400
leading-relaxed
"
>

{project.description}

</p>



<div
className="
flex
flex-wrap
gap-2
mt-5
"
>


{
project.tech.map((item,i)=>(

<span

key={i}

className="
px-3
py-1
rounded-full
text-sm
bg-white/10
text-gray-300
"

>

{item}

</span>

))

}


</div>




<div
className="
flex
gap-4
mt-7
"
>


<a

href={project.github}

className="
px-5
py-2
rounded-lg
border
border-white/20
hover:bg-white/10
transition
"

>

GitHub

</a>



<a

href={project.live}

className="
px-5
py-2
rounded-lg
bg-white
text-black
hover:scale-105
transition
"

>

Live Demo

</a>



</div>


</motion.div>


))

}


</div>


</div>


</section>


)

}