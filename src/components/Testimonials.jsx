function Testimonials() {
    const testimonials = [
        {
            quote: "After my first consultation with Dr. Williams, I knew I was in good hands. His expertise and approachable manner made me feel comfortable and informed. The results have been outstanding, and I couldn't be happier.",
            name: "Amanda Lawre",
            role: "Single Mom",
            image: "/tes1.jpg"
        },
        {
            quote: "Dr. Smith's consultation was truly enlightening. She took the time to listen to all my concerns and provided a comprehensive plan tailored to my needs. I feel more confident about my health than ever before. Highly recommend!",
            name: "Mikeal Smith",
            role: "UI Designer",
            image: "/tes2.jpg"
        },
        {
            quote: "I had an amazing experience with Dr. Johnson. The treatment I received exceeded my expectations. The entire process was smooth, and I felt well cared for from start to finish. Thank you for your excellent service!",
            name: "Emma Lestari",
            role: "Banker",
            image: "/tes3.jpg"
        },
    ]

    return (
        <section className="mb-10 px-5">
            <div className="flex flex-col justify-center items-center text-center gap-5 mt-30">
                <h3 className="text-4xl">Customer Testimonials</h3>
                <h6 className="text-xl text-gray-500">
                    Discover the experiences of those who have trusted us with their health and well-being. <br />
                    Read testimonials from our satisfied patients
                </h6>
            </div>

            <div className="flex flex-col md:flex-row px-4 gap-15 mt-10">
                {testimonials.map((t) => (
                    <div key={t.name} className="border-2 border-solid px-5 py-10 rounded-xl border-gray-100">
                        <p>"{t.quote}"</p>
                        <div className="flex items-center gap-4 pt-6">
                            <img className="w-10 h-10 rounded-full object-cover" src={t.image} alt={t.name} />
                            <div>
                                <p className="font-medium">{t.name}</p>
                                <span className="mt-1 block text-gray-500 text-sm">{t.role}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Testimonials