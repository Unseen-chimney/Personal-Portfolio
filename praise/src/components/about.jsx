import { BsInstagram, BsPinterest, BsGithub, BsEnvelope } from "react-icons/bs";
import HeroPic from '../assets/boy.jpg';


function About() {
    return (
        <section className="flex justify-around items-center p-10 space-x-10 lg:flex-row ssm:flex-col ssm:space-y-10 text-white">
            <div className="lg:w-1/3 ssm:w-fit">
                <p className="text-4xl mb-5 text-slate-300">I'm</p>
                <h1 className="text-6xl">Praise Ayoola</h1>
                <hr />
                <p className="mt-10 text-slate-300 font-sans">
                    A <span className="font-semibold">Junior Software Engineer </span>
                    specializing in <span className="font-semibold"> Software Engineering Technology – Artificial Intelligence</span> at Centennial College.
                    I am passionate about developing intelligent systems, mobile apps, and responsive web applications
                    that solve real-world problems. My academic foundation in Computer Science and project work in
                    AI-driven apps, UI/UX, and full-stack development fuel my drive to innovate.
                </p>
            </div>
            <div className="w-1/3 items-center ssm:w-fit">
                <img src={HeroPic} alt="" width={250} height={250} className="rounded-full w-full border-8 border-white" />
            </div>

            <div className="w-1/3 ssm:w-fit">
                <p className="text-4xl mb-4">About Me</p>
                <p className="text-slate-300">
                    Skilled in <span className="font-semibold">C#, Java, Python, Dart, React, and Flutter</span>, I enjoy working across
                    frontend and backend technologies (MERN/MEAN). With strong problem-solving, debugging,
                    and teamwork skills, I bring both technical expertise and collaboration to every project.
                    Outside of coding, I’m passionate about soccer, which sharpens my teamwork and discipline.
                </p>
                <p></p>
                <a
                    href="/resume.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white text-indigo-600 px-8 py-2 rounded-full font-medium hover:bg-indigo-800 hover:text-white transition mt-6 inline-block">
                    View My Resume (PDF)
                </a>


                <div className="flex mt-6 space-x-4 justify-center lg:justify-start">
                    <a href="https://www.instagram.com/praisewashere/" target="_blank" rel="noopener noreferrer" className="border-4 p-2 hover:border-indigo-800 rounded-full">
                        <BsInstagram size={30} />
                    </a>
                    <a href="https://ca.pinterest.com/praisewashere/" target="_blank" rel="noopener noreferrer" className="border-4 p-2 hover:border-indigo-800 rounded-full">
                        <BsPinterest size={30} />
                    </a>
                    <a href="https://github.com/Unseen-chimney?tab=repositories" target="_blank" rel="noopener noreferrer" className="border-4 p-2 hover:border-indigo-800 rounded-full">
                        <BsGithub size={30} />
                    </a>
                    <a href="mailto:alfredpraise9@gmail.com" className="border-4 p-2 hover:border-indigo-800 rounded-full">
                        <BsEnvelope size={30} />
                    </a>
                </div>
            </div>

        </section>
    )
}


export default About;
