import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";


export default function ParticleBackground() {


  const particlesInit = async (engine) => {
    await loadFull(engine);
  };


  return (

    <div className="
      fixed
      inset-0
      -z-20
    ">

      <Particles

        id="particles"

        init={particlesInit}

        options={{

          background: {
            color: {
              value: "#050505"
            }
          },


          fpsLimit: 60,


          particles: {

            number: {
              value: 70
            },


            color: {
              value: "#ffffff"
            },


            opacity: {
              value: 0.25
            },


            size: {

              value: {
                min: 1,
                max: 3
              }

            },


            move: {

              enable: true,

              speed: 1

            },


            links: {

              enable: true,

              distance: 150,

              color: "#6366f1",

              opacity: 0.2

            }

          },


          interactivity: {

            events: {

              onHover: {

                enable: true,

                mode: "repulse"

              }

            },


            modes: {

              repulse: {

                distance: 120

              }

            }

          },


          detectRetina: true


        }}

      />


    </div>

  )

}