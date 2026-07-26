import { motion } from "framer-motion";


const skillGroups = [

  {
    title:"Frontend",
    skills:[
      "React",
      "JavaScript",
      "TypeScript",
      "HTML",
      "CSS",
      "Tailwind CSS"
    ]
  },


  {
    title:"Backend",
    skills:[
      "Node.js",
      "Express.js",
      "REST APIs",
      "Authentication",
      "API Design"
    ]
  },


  {
    title:"Database",
    skills:[
      "MongoDB",
      "PostgreSQL",
      "MySQL",
      "Database Design"
    ]
  },


  {
    title:"Cloud & DevOps",
    skills:[
      "AWS EC2",
      "AWS S3",
      "Docker",
      "GitHub Actions",
      "Nginx",
      "PM2"
    ]
  },


  {
    title:"AI & Automation",
    skills:[
      "LLMs",
      "RAG",
      "OpenAI APIs",
      "Agentic AI",
      "n8n"
    ]
  },


  {
    title:"Programming",
    skills:[
      "C++",
      "Java",
      "Python",
      "SQL",
      "Data Structures"
    ]
  }

];



export default function Skills(){


return(

<section

id="skills"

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

Skills

</motion.h2>



<div

className="
grid
md:grid-cols-3
gap-6
"

>


{
skillGroups.map((group,index)=>(


<motion.div

key={index}

initial={{
opacity:0,
y:40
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
y:-5
}}

className="
border
border-white/10
rounded-xl
p-6
bg-white/5
backdrop-blur
"

>


<h3

className="
text-xl
font-semibold
mb-5
"

>

{group.title}

</h3>



<div

className="
flex
flex-wrap
gap-2
"

>


{
group.skills.map((skill,i)=>(


<span

key={i}

className="
px-3
py-1
rounded-full
bg-white/10
text-sm
text-gray-300
"

>

{skill}

</span>


))

}


</div>


</motion.div>


))

}


</div>


</div>


</section>

)

}