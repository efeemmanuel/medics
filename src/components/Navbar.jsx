import { useState } from "react"
import Button from "./Button"

function Navbar() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <nav>
            <div className="container flex justify-between items-center px-10 py-5">

              
                <a href="#" className="text-2xl font-bold">
                    Care<span className="text-blue-500">Plus</span>
                </a>

                
                <div className="hidden md:block">
                    <ul className="flex gap-8 text-base font-medium">
                        <li><a href="#">Home</a></li>
                        <li><a href="#">About</a></li>
                        <li><a href="#">Services</a></li>
                        <li><a href="#">Blogs</a></li>
                        <li><a href="#">Contact Us</a></li>
                    </ul>
                </div>

               
                <div className="hidden md:block">
                    <Button label="Get Started" />
                </div>

                
                <button
                    className="md:hidden flex flex-col gap-1.5"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    <span className="w-6 h-0.5 bg-black block"></span>
                    <span className="w-6 h-0.5 bg-black block"></span>
                    <span className="w-6 h-0.5 bg-black block"></span>
                </button>

            </div>

            {/* Mobile Menu — outside the top bar div */}
            {isOpen && (
                <div className="md:hidden px-10 pb-5">
                    <ul className="flex flex-col gap-4 text-base font-medium">
                        <li><a href="#">Home</a></li>
                        <li><a href="#">About</a></li>
                        <li><a href="#">Services</a></li>
                        <li><a href="#">Blogs</a></li>
                        <li><a href="#">Contact Us</a></li>
                    </ul>
                    <div className="mt-4">
                        <Button label="Get Started" />
                    </div>
                </div>
            )}

        </nav>
    )
}

export default Navbar