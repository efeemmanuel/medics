function Blog() {
    const posts = [
        {
            date: "2nd November 2025",
            title: "When Should You See a Doctor for a Fever?",
            excerpt: "Fever is a common symptom, but knowing when it requires medical attention is important. This article explains common causes of fever, warning signs to watch for, and when you should consult a doctor for proper diagnosis and treatment.",
            image: "/fever.jpg",
        },
        {
            date: "23rd November 2025",
            title: "Understanding Common Cold, Cough, and Flu Symptoms",
            excerpt: "Cold, cough, and flu often share similar symptoms, making them confusing. Learn how to identify the differences, manage symptoms at home, and understand when professional medical care is ...",
            image: "/img2.jpg",
        },
        {
            date: "10th December 2025",
            title: "The Importance of Regular Health Checkups",
            excerpt: "Regular health checkups help detect potential health issues early and maintain long-term well-being. This article highlights why preventive care matters, what tests are commonly included, and how routine checkups support a healthier life.",
            image: "/nurse.png",
        },
    ]

    return (
        <section className="px-10 py-20">
            {/* Header */}
            <div className="flex flex-col  items-center text-center gap-4 mb-12">
                <h2 className="text-4xl font-medium max-w-lg leading-tight">
                    Core features that set us apart from the competition
                </h2>
                <p className="text-gray-500 text-base max-w-md">
                    Explore our standout features designed to deliver exceptional performance
                    and value, distinguishing us from the competition
                </p>
            </div>

            {/* Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {posts.map((post, i) => (
                    <div key={i} className="border border-gray-200 rounded-xl overflow-hidden">
                        <img
                            src={post.image}
                            alt={post.title}
                            className="w-full h-48 object-cover"
                        />
                        <div className="p-5 flex flex-col gap-3">
                            <span className="text-blue-500 text-sm">{post.date}</span>
                            <h3 className="text-base font-semibold leading-snug">{post.title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">{post.excerpt}</p>
                            <a href="#" className="text-blue-500 text-sm font-medium flex items-center gap-1">
                                Learn More
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Blog