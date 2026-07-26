import { motion } from "framer-motion";


export default function About(){

return(

<section
id="about"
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

transition={{
duration:0.6
}}

viewport={{
once:true
}}

className="
text-4xl
font-bold
mb-10
"

>

About Me

</motion.h2>



<motion.div

initial={{
opacity:0,
y:30
}}

whileInView={{
opacity:1,
y:0
}}

transition={{
delay:0.2
}}

viewport={{
once:true
}}

className="
text-gray-400
text-lg
leading-relaxed
"

>


I am a Computer Science student passionate about
building scalable software systems, backend
applications and AI-powered solutions.


<br/>
<br/>


My experience includes developing full-stack
applications, designing REST APIs, deploying
services on AWS, and building automation
frameworks using modern technologies.


</motion.div>





<div
className="
grid
md:grid-cols-4
gap-5
mt-12
"
>


{
[
["2027","Graduation"],
["4+","Projects Built"],
["AWS","Cloud Deployment"],
["AI","Automation"]
].map((item,index)=>(


<motion.div

key={index}

initial={{
opacity:0,
scale:0.8
}}

whileInView={{
opacity:1,
scale:1
}}

transition={{
delay:index*0.1
}}

viewport={{
once:true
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


<h3 className="
text-3xl
font-bold
">

{item[0]}

</h3>


<p className="
text-gray-400
mt-2
">

{item[1]}

</p>


</motion.div>


))

}


</div>



</div>


</section>

)

}