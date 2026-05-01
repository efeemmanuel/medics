function Gallery() {
    return (
        <section className="flex mt-10">


            <div className="flex flex-col md:flex-row gap-5 justify-between">

                <div>
                    <img className="rounded-md w-full md:w-[500px] h-80 object-cover" src="/her.jpg" alt="Doc" />
                </div>

                <div>
                    <img className="rounded-md w-full md:w-[500px] h-80 object-cover" src="img1.jpeg" alt="Doc" />
                </div>

                <div>
                    <img className="rounded-md w-full md:w-[500px] h-80 object-cover" src="her3.jpg" alt="doctor" />
                </div>



            </div>



        </section>
    )
}


export default Gallery