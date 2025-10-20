import Profile from "../images/Profile.jpg";

export default function About() {
  return (
    <section id="about" className="w-full bg-white text-gray-800">
      <div className="max-w-5xl mx-auto px-4 py-16 flex flex-col md:flex-row items-center md:items-start gap-8">
        
        {/* Left: Text content */}
        <div className="md:w-2/3">
          <h2 className="text-3xl font-bold mb-4">About Me</h2>
          <p className="text-lg leading-7">
            I’m Bernabas Tesfaye, a Full-Stack Web Developer with a background in
            software and cybersecurity. I build secure, scalable applications with
            a product mindset: clear UX, maintainable code, and reliable delivery.
          </p>
        </div>

        {/* Right: Photo */}
        <div className="md:w-1/3 flex justify-center md:justify-end">
          <img
            src={Profile}
            alt="Bernabas Tesfaye"
            className="w-80 h-80 rounded-2xl object-cover shadow-lg"
          />
        </div>
      </div>
    </section>
  )
}
