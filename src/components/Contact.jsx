import { motion } from "framer-motion";
import resume from "../assets/fullstack-v1.pdf";

export default function Contact(){

return(

<section

id="contact"

className="
relative
z-10
py-24
px-5
"

>


<div

className="
max-w-4xl
mx-auto
text-center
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
md:text-5xl
font-bold
"

>

Let's build something together

</motion.h2>




<motion.p

initial={{
opacity:0
}}

whileInView={{
opacity:1
}}

transition={{
delay:0.3
}}

viewport={{
once:true
}}

className="
mt-5
text-gray-400
text-lg
"

>

Have an opportunity, project idea, or want to connect?
<br/>
Feel free to reach out.

</motion.p>




<motion.a

initial={{
opacity:0,
y:20
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true
}}

href="mailto:rathournavdityasingh@gmail.com"

className="
inline-block
mt-10
px-8
py-3
rounded-lg
bg-white
text-black
font-medium
hover:scale-105
transition
"

>

Email Me

</motion.a>




<div

className="
flex
justify-center
gap-8
mt-10
"

>


<a

href="https://github.com/nsrathour"

target="_blank"

className="
text-gray-400
hover:text-white
transition
"

>

GitHub

</a>




<a

href="https://www.linkedin.com/in/navditya-singh-rathour-7268a7288"

target="_blank"

className="
text-gray-400
hover:text-white
transition
"

>

LinkedIn

</a>




<a

href={resume}

className="
text-gray-400
hover:text-white
transition
"

>

Resume

</a>


</div>



</div>


</section>

)

}