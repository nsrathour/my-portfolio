import { motion } from "framer-motion";

export default function Navbar(){

return(
<motion.nav
initial={{y:-100}}
animate={{y:0}}
transition={{duration:0.8}}
className="fixed top-5 left-1/2 -translate-x-1/2 
bg-white/10 backdrop-blur-lg border border-white/20
rounded-full px-8 py-4 z-50"
>

<div className="flex gap-8">

<a href="#">Home</a>
<a href="#about">About</a>
<a href="#projects">Projects</a>
<a href="#contact">Contact</a>

</div>

</motion.nav>
)

}