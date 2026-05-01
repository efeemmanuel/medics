import { Heart, Microscope, Star, ShieldCheck } from "lucide-react"


function About() {
    return (
        <section className="grid px-10 mt-30 mb-40">

            <div className="flex flex-col items-center justify-between gap-4 text-center">

                <div >
                    <h1 className="text-4xl">
                        Excellence in care, every step of the way
                    </h1>
                </div>

                <div className="mb-12">
                    <h6 className="text-xl text-gray-500">
                        Discover healthcare services built around quality treatment, experienced<br />
                        professionals, and patient well-being.
                    </h6>
                </div>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 justify-between">
            {/*left side  */}
            <div className="flex flex-col gap-5">



             



            {/* left side second col */}
                <div className="items-center gap-4 rounded-lg bg-white p-6 shadow-md outline outline-black/5 gray:bg-gray-300">
            <span className="ml-5 inline-flex shrink-0 rounded-full border border-blue-300 bg-blue-100/50 backdrop-blur-sm p-2">
            <Microscope className="size-6 stroke-blue-700" />
        </span>
            <div className="px-5 py-5">
                <h3 className="text-xl font-medium">
                General Consultation

                </h3>
                <p className="mt-1 block text-gray-500">
                    Personalised consultations for
                accurate diagnosis and everyday
                health guidance.
                </p>
            </div>
                </div>





                {/* left side second col */}
                <div className="items-center gap-4 rounded-lg bg-white p-6 shadow-md outline outline-black/5 gray:bg-gray-300">
            <span className="ml-5 inline-flex shrink-0 rounded-full border border-blue-300 bg-blue-100/50 backdrop-blur-sm p-2">
            <Microscope className="size-6 stroke-blue-700" />
        </span>
            <div className="px-5 py-5">
                <h3 className="text-xl font-medium">
                Diagnostics & Test

                </h3>
                <p className="mt-1 block text-gray-500">
                    Modern testing for precise and
                    reliable results.
                </p>
            </div>
                </div>
                


            </div>

            {/* center image */}
            <div className="hidden md:block flex-col">
                <img className="rounded-md w-[500px] h-104 object-cover" src="/about.jpg" alt="Doc" />
            </div>

            {/* right side */}
            <div className="flex flex-col gap-5">
                
                 {/* right side first col */}
                <div className="items-center gap-4 rounded-lg bg-white p-6 shadow-md outline outline-black/5 gray:bg-gray-300">
            <span className="ml-5 inline-flex shrink-0 rounded-full border border-blue-300 bg-blue-100/50 backdrop-blur-sm p-2">
            <Star className="size-6 stroke-blue-700" />
        </span>
            <div className="px-5 py-5">
                <h3 className="text-xl font-medium">
                    Specialist Care
                </h3>
                <p className="mt-1 block text-gray-500">
                    Expert medical support across
                    multiple specialties.
                </p>
            </div>
                </div>

                {/* right side second col */}
                <div className="items-center gap-4 rounded-lg bg-white p-6 shadow-md outline outline-black/5 gray:bg-gray-300">
            <span className=" ml-5 inline-flex shrink-0 rounded-full border border-blue-300 bg-blue-100/50 backdrop-blur-sm p-2">
            <Heart className="size-6 stroke-blue-700" />
        </span>
            <div className="px-5 py-5">
                <h3 className="text-xl font-medium">
                Preventive Care
                </h3>
                <p className="mt-1 block text-gray-500">Health checkups designed for early
                    detection and prevention.
                    </p>
            </div>
                </div>

            </div>
            </div>


            
            <div className="flex flex-col items-center justify-between gap-4 text-center mt-30">

                <div >
                    <h1 className="text-4xl">
                        Why Choose Us?
                    </h1>
                </div>

                <div className="mb-12">
                    <h6 className="text-xl text-gray-500">
                        Your health, our commitment - here's what sets us apart
                    </h6>
                </div>

            </div>


           

<div className="bg-gray-100 rounded-2xl p-10 grid grid-cols-1 md:grid-cols-2 items-center">

    <div className="flex flex-col gap-5">
        <h2 className="text-2xl md:text-4xl font-medium text-center md:text-left">
            Let's Know about our <br /> main goal
        </h2>

        <p className="text-base text-gray-600 text-center md:text-left">
            We aim to offer clear and comprehensive information about our
            services, conditions treated, and treatment options. This ensures
            that patients can make informed decisions about their healthcare
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2 text-center md:text-left">
            {[
                
                "Building Trust",
                "Enhancing Patient Engagement",
                "Community Involvement",
                "Promoting Health Education",
                "Security and Privacy",
                "Providing Information"
            ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                    <span className="inline-flex shrink-0 rounded-full bg-blue-500 p-2">
                        <Heart className="size-4 stroke-white" />
                    </span>
                    <p className="text-base font-medium">{item}</p>
                </div>
            ))}
        </div>
    </div>

    <div className="mt-5 md:mt-0">
        <img className="w-auto h-auto rounded" src="/girl.jpg" alt="Doc" />
    </div>

</div>



        </section>
    )
}

export default About