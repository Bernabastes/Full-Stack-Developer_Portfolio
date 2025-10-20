const items = [
  {
    role: "Full-Stack Developer",
    org: "New Era Research and Development Company / MERN Fullstack Ecommerce Website",
    period: "2022 – 2024",
    summary: "Developed and deployed a full-stack eCommerce platform using the MERN stack (MongoDB, Express.js, React, Node.js). Implemented secure user authentication, dynamic product management, order tracking, and integrated payment gateways. Designed a responsive, user-friendly UI and optimized backend APIs for performance and scalability. Deployed the application on cloud infrastructure with CI/CD pipelines for seamless updates and maintenance.",
  },
  {
    role: "Admin Dashboard Developer and Sensor Integration",
    org: "ASTU / Hydroponic Admin and Mobile Panel",
    period: "2023 – 2025",
    summary: "Developed an admin and mobile panel for managing hydroponic systems, featuring real-time monitoring, sensor data visualization, and control automation using modern web technologies.",
  },
  {
    role: "Web Developer",
    org: "Personal Client / Weather Application",
    period: "2025",
    summary: "Built a weather application with a Next.js frontend and Flask backend that integrates with WeatherAPI.com to fetch and display real-time weather data with dynamic UI updates and responsive design.",
  },
  
]

export default function Experience() {
  return (
    <section id="experience" className="w-full bg-gray-50 text-gray-800">
      <div className="max-w-5xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-8">Experience</h2>
        <div className="relative border-s pl-6">
          {items.map((it) => (
            <div key={it.role} className="mb-8">
              <div className="absolute -left-1.5 mt-1 h-3 w-3 rounded-full bg-indigo-600" />
              <h3 className="font-semibold text-xl">{it.role}</h3>
              <p className="text-gray-600">{it.org} • {it.period}</p>
              <p className="mt-2">{it.summary}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}



