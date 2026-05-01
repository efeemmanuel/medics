function Team() {
    return (
        <section>
            <div className="flex flex-col justify-center items-center text-center gap-5">
                <div>
                    <h3 className="text-4xl">Meet Our Team</h3>
                </div>
                <div>
                    <h6 className="text-xl text-gray-500">
                        Meet our exceptional team at CarePlus comprising diverse talents and expertise, we <br />
                        are a dedicated group committed to delivering excellence in every project
                    </h6>
                </div>
            </div>

            <div className="flex flex-col  md:flex-row gap-5 mt-12 px-2">
                <div>
                     <img className="rounded-md w-[500px] h-[300px] object-cover" src="/doc1.jpg" alt="Doc" />
                     <span className="text-xl font-medium ">Cynthia</span> <br />
                     <span className="text-gray-500">Dermatology</span>
                </div>
                <div>
                     <img className="rounded-md w-[500px] h-[300px] object-cover" src="/doc2.jpg" alt="Doc" />
                     <span className="text-xl font-medium ">John</span> <br />
                     <span className="text-gray-500">Cardiology</span>
                </div>
                <div>
                     <img className="rounded-md w-[500px] h-[300px] object-cover" src="/docr.jpg" alt="Doc" />
                     <span className="text-xl font-medium ">Aurora</span> <br />
                     <span className="text-gray-500">Dentist</span>
                </div>
                <div>
                     <img className="rounded-md w-[500px] h-[300px] object-cover" src="/docx.jpg" alt="Doc" />
                     <span className="text-xl font-medium ">Mattew</span> <br />
                     <span className="text-gray-500">Dermatology</span>
                </div>
            </div>

        </section>
    )
}

export default Team