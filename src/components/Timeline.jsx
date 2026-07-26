import { motion } from "framer-motion";


const timeline = [

  {
    year:"2024",
    title:"Started Full Stack Development",
    description:
      "Built strong foundations in frontend development, backend APIs, databases and software engineering concepts."
  },


  {
    year:"2025",
    title:"Built Scalable Backend Systems",
    description:
      "Developed backend services using Node.js, Express and databases. Worked on REST APIs, authentication and deployment."
  },


  {
    year:"2025",
    title:"Cloud Deployment Experience",
    description:
      "Deployed applications on AWS EC2 using Nginx, PM2 and CI/CD workflows."
  },


  {
    year:"2026",
    title:"AI & Modern Web Applications",
    description:
      "Exploring AI-powered applications, LLM workflows, RAG systems and intelligent automation."
  },


  {
    year:"2027",
    title:"Software Engineering Journey",
    description:
      "Continuing to build scalable systems and contribute as a software engineer."
  }

];



export default function Timeline(){


return(

<section

id="timeline"

className="
relative
z-10
py-24
px-5
"

>


<div

className="
max-w-5xl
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
mb-14
"

>

Journey

</motion.h2>




<div className="
relative
border-l
border-white/20
ml-4
space-y-12
">


{
timeline.map((item,index)=>(


<motion.div

key={index}

initial={{
opacity:0,
x:-40
}}

whileInView={{
opacity:1,
x:0
}}

transition={{
delay:index*0.1
}}

viewport={{
once:true
}}

className="
relative
pl-8
"

>


{/* Timeline dot */}

<div

className="
absolute
-left-[9px]
top-2
w-4
h-4
rounded-full
bg-purple-400
"

/>



<h3 className="
text-purple-400
font-semibold
text-lg
">

{item.year}

</h3>



<h4 className="
text-2xl
font-semibold
mt-2
">

{item.title}

</h4>



<p className="
text-gray-400
mt-3
leading-relaxed
max-w-2xl
">

{item.description}

</p>



</motion.div>


))

}


</div>



</div>


</section>

)

}