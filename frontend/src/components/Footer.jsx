import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="bg-gray-900 text-gray-300 mt-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-6 md:px-8 py-10 text-center md:text-left">
                <div>
                    <h2 className="text-white text-xl font-bold">INTERNSHIP HIRING</h2>
                    <p className="mt-3">Helping students find their first internship.</p>
                </div>

                <div>
                    <h3 className="text-white font-semibold">Quick Links</h3>
                    <div className="flex flex-col gap-2 mt-3">
                        <Link to="/home" className="hover:text-blue-400">Home</Link>
                        <Link to="/internship" className="hover:text-blue-400">Internships</Link>
                        <Link to="/how_it_work" className="hover:text-blue-400">How It Works</Link>
                    </div>
                </div>

                <div>
                    <h3 className="text-white font-semibold">Contact</h3>
                    <p className="mt-3 break-words">Mughal@gmail.com</p>
                    <p className="mt-2">Pakistan</p>
                </div>
            </div>

            <p className="border-t border-gray-700 text-center py-4 px-4 text-sm">
                © {new Date().getFullYear()} Internship Hiring. All rights reserved.
            </p>
        </footer>
    );
}

export default Footer;