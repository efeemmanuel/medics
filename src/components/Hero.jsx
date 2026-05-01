import Button from "./Button"

function Hero() {
    return (
        <section className="flex justify-center mt-10 ">

            <div className="flex flex-col  text-center gap-10 mb-8">

                <div>
                    <h1 className="text-3xl  xl:text-6xl  font-normal mt-10">
                        
                        Discover Our Mission and Values in <br />
                        Patient -Centered Healthcare
                    </h1>
                </div>

                <div>
                    <h6 className="text-xl xl:text-2xl  text-gray-500">
                        we are dedicated to providing exceptional healthcare through a compassionate <br />
                        patient-centered approach
                    </h6>
                </div>

                <div>
                    <Button label="Get Started" />
                </div>

            </div>

        </section>
    )
}

export default Hero