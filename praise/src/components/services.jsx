import DartImg from '../assets/dart.png'
import FlutterImg from '../assets/flutter.png'
import ReactImg from '../assets/react.png'
import JavaImg from '../assets/Java.png'

function Services() {
  return (
    <div className="bg-indigo-800 m-20 p-10 rounded-2xl shadow-xl">

      <h1 className="text-4xl text-center text-white font-bold mt-5">Services</h1>
      <p className="text-center text-indigo-200 mt-2 max-w-2xl mx-auto">
        I provide modern, scalable, and high-quality solutions across mobile, web, and backend development.
      </p>

      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">

        {/* Dart */}
        <div className="p-6 bg-white rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300">
          <div className="flex items-center gap-4 mb-4">
            <img src={DartImg} alt="Dart" className="w-14 h-14 rounded-full shadow-md" />
            <h2 className="text-xl font-semibold text-indigo-800">Dart</h2>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed">
            I use <b>Dart</b> for mobile frontend development, ensuring 
            high-performance apps with clean architecture. Dart’s flexibility 
            makes it a solid foundation for modern cross-platform solutions.
          </p>
        </div>

        {/* Flutter */}
        <div className="p-6 bg-white rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300">
          <div className="flex items-center gap-4 mb-4">
            <img src={FlutterImg} alt="Flutter" className="w-14 h-14 rounded-full shadow-md" />
            <h2 className="text-xl font-semibold text-indigo-800">Flutter</h2>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed">
            With <b>Flutter</b>, I build stunning, cross-platform applications 
            for iOS and Android. I focus on beautiful UI, smooth animations, 
            and native-level performance.
          </p>
        </div>

        {/* React */}
        <div className="p-6 bg-white rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300">
          <div className="flex items-center gap-4 mb-4">
            <img src={ReactImg} alt="React" className="w-14 h-14 rounded-full shadow-md" />
            <h2 className="text-xl font-semibold text-indigo-800">React</h2>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed">
            Using <b>React</b>, I craft responsive, interactive websites 
            that adapt to all screen sizes. Combined with <b>Tailwind CSS</b>, 
            I deliver sleek, modern UIs with excellent user experiences.
          </p>
        </div>

        {/* Java */}
        <div className="p-6 bg-white rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300">
          <div className="flex items-center gap-4 mb-4">
            <img src={JavaImg} alt="Java" className="w-14 h-14 rounded-full shadow-md" />
            <h2 className="text-xl font-semibold text-indigo-800">Java</h2>
          </div>
          <p className="text-gray-600 text-sm leading-relaxed">
            Our backend services use <b>Java</b> with frameworks like Spring Boot 
            to build scalable APIs and enterprise-grade applications. 
            I ensure security, reliability, and performance in every system.
          </p>
        </div>

      </div>
    </div>
  )
}

export default Services
