function Contact() {
    return (
        <section className="px-4 md:px-10 py-0 md:py-20 mt-6">
            <div className="flex flex-col justify-center items-center text-center gap-5 mb-10">
                <h3 className="text-4xl">Ready To Begin Your CarePlus Journey</h3>
            </div>

            <div className="flex flex-col md:flex-row gap-6 border border-gray-200 rounded-2xl p-3  md:p-10">
                {/* Left */}
                <div className="flex flex-col gap-6 flex-1">
                    <div className="flex flex-col gap-2">
                        <label className="font-medium">Your Name</label>
                        <input
                            type="text"
                            placeholder="Enter your name"
                            className="bg-gray-100 rounded-xl px-4 py-3 outline-none text-gray-500"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="font-medium">Your Email</label>
                        <input
                            type="email"
                            placeholder="Drop your email here"
                            className="bg-gray-100 rounded-xl px-4 py-3 outline-none text-gray-500"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="font-medium">Your message</label>
                        <textarea
                            placeholder="Drop your message here"
                            rows={6}
                            className="bg-gray-100 rounded-xl px-4 py-2 outline-none text-gray-500 resize-none"
                        />
                    </div>

                    <button className="bg-blue-500 text-white rounded-xl py-4 text-base font-medium">
                        Submit Message
                    </button>
                </div>

                
                <div className="flex-1">
                    <img
                        src="/contact.jpg"
                        alt="Doctor with patient"
                        className="rounded-2xl w-auto h-120 object-cover"
                    />
                </div>
            </div>
        </section>
    )
}

export default Contact