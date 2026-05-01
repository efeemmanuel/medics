function Newsletter() {
    return (
        <section className="px-4 md:px-10 py-20">
            <div className="flex flex-col md:flex-row items-center justify-between bg-gray-100 rounded-2xl px-6 md:px-12 py-10 md:mx-60 gap-10 md:gap-0">
                
                {/* Left */}
                <div className="flex flex-col gap-3 max-w-sm text-center md:text-left">
                    <h2 className="text-2xl font-medium leading-snug">
                        Join our newsletter <br /> for the latest updates
                    </h2>
                    <p className="text-gray-500 text-sm leading-relaxed">
                        Stay informed with the latest health insights, updates, and
                        announcements from our clinic. For any questions or
                        support, feel free to reach out to our care team.
                    </p>
                </div>

                {/* Right */}
                <div className="flex flex-col gap-3 w-full md:w-80">
                    <p className="text-xl text-gray-600">Get Started for Free</p>
                    <input
                        type="email"
                        placeholder="Email Address"
                        className="bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none"
                    />
                    <button className="bg-blue-500 text-white rounded-lg py-3 text-sm font-medium">
                        Get Started
                    </button>
                </div>

            </div>
        </section>
    )
}

export default Newsletter