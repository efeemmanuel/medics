function Footer() {
    return (
        <footer className="bg-blue-50 px-10 py-12">
            <div className="flex flex-col md:flex-row justify-between gap-10">

                
                <div className="flex flex-col gap-4 max-w-xs">
                    <div className="flex items-center gap-2">
                       
                        <span className="text-2xl font-semibold">Care<span className="text-blue-500">Plus</span></span>
                    </div>
                    <p className="text-sm text-gray-500">
                        Experience personalized medical <br />
                        care from the comfort of your home.
                    </p>
                </div>

                {/* Support */}
                <div className="flex flex-col gap-3">
                    <h4 className="text-blue-500 font-medium">Support</h4>
                    {["Getting Started", "FAQS", "Help Articles", "Report an issue", "Contact Help Desk"].map((item) => (
                        <a key={item} href="#" className="text-sm text-gray-700 hover:text-blue-500">{item}</a>
                    ))}
                </div>

                {/* Services */}
                <div className="flex flex-col gap-3">
                    <h4 className="text-blue-500 font-medium">Services</h4>
                    {["Booking appointments", "Online consultations", "Prescriptions", "Medicine Refills", "Medical Notes"].map((item) => (
                        <a key={item} href="#" className="text-sm text-gray-700 hover:text-blue-500">{item}</a>
                    ))}
                </div>

                {/* Legal */}
                <div className="flex flex-col gap-3">
                    <h4 className="text-blue-500 font-medium">Legal</h4>
                    {["Terms & Conditions", "Privacy Policy", "Cookie Notice", "Cookie Preferences", "Trust Center"].map((item) => (
                        <a key={item} href="#" className="text-sm text-gray-700 hover:text-blue-500">{item}</a>
                    ))}
                </div>

            </div>

            {/* Divider */}
            <hr className="my-8 border-gray-300" />

            {/* Bottom */}
            <div className="flex flex-col  md:flex-row justify-between items-center">
                <div className="flex flex-row gap-4">
                    {/* Facebook */}
                    <a href="#" className="text-gray-600 hover:text-blue-500">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                        </svg>
                    </a>
                    {/* Instagram */}
                    <a href="#" className="text-gray-600 hover:text-blue-500">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                        </svg>
                    </a>
                    {/* LinkedIn */}
                    <a href="#" className="text-gray-600 hover:text-blue-500">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" /><circle cx="4" cy="4" r="2" />
                        </svg>
                    </a>
                    {/* YouTube */}
                    <a href="#" className="text-gray-600 hover:text-blue-500">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.95C5.12 20 12 20 12 20s6.88 0 8.59-.47a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" /><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" />
                        </svg>
                    </a>
                </div>

                <p className="text-sm text-gray-500 mt-8 md:mt-0">CarePlus 2026 © All Rights Reserved</p>
            </div>
        </footer>
    )
}

export default Footer