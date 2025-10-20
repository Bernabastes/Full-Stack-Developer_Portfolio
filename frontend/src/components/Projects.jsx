// Projects.jsx

// Use the path to navigate UP one level (to /src) then DOWN into /images
import VulnEatsImage from '../images/VulnEats.png'; 
import HassetImage from '../images/Hasset.jpg';
import SIEMImage from '../images/siem.png';
import HydroMobile from '../images/hydro_mobile.jpg';
import HydroWeb from '../images/hydro_web.jpg';
import LearnCyber from '../images/Learn_Cyber.png';
import WeatherImage from '../images/Weather1.png';
import OverSeas from '../images/Overseas.jpg';

// ... import other local images

const projects = [
  {
    image :<img src={HassetImage} alt="Hasset Ecommerce Website" />,
    name: "Project One - MERN Fullstack Ecommerce Website",
    description: "A fullstack ecommerce website built with the MERN stack.",
    stack: ["React", "Node.js", "MongoDB"],
  },
  {
    image :<img src={VulnEatsImage} alt="Project One" />,
    name: "Project Two - VulnEats Vulnerable Website For Education Purpose",
    description: "A vulnerable website designed for educational purposes.",
    stack: ["Next.js", "React", "Tailwind CSS", "Python", "Flask", "FastAPI", "PostgreSQL"],
  },
  {
    image :<img src={WeatherImage} alt="Weather Image" />,
    name: "Project Three - Weather Application",
    description: " A weather application with a Next.js frontend and a Flask backend that fetches real-time data from WeatherAPI.com.",
    stack: ["Next.js", "Flask","WeatherAPI"],
  },
  {
    image :<img src={HydroWeb} alt="Project One" />,
    name: "Project Four - Hydroponic Admin and Mobile Panel",
    description: "Admin panel for hydroponic systems management.",
    stack: ["Next.js", "React", "Tailwind CSS", "MongoDB"],
  },
  {
    image :<img src={OverSeas} alt="Project One" />,
    name: "Project Five - Overseas-Travel Website",
    description: "A travel website built with HTML and JavaScript.",
    stack: ["HTML", "JavaScript"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="w-full bg-white text-gray-800">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-8">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <div key={p.name} className="rounded-xl border shadow-sm p-6 hover:shadow-lg transition">
              {p.image}
              &nbsp;
              <h3 className="text-xl font-semibold mb-2">{p.name}</h3>
              <p className="text-gray-600 mb-4">{p.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {p.stack.map((s) => (
                  <span key={s} className="px-2 py-1 text-sm bg-indigo-50 text-indigo-700 rounded">
                    {s}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                <a className="text-gray-700 hover:underline" href="https://github.com/Bernabas4321" target="_blank" rel="noreferrer">GitHub 1</a>
                <a className="text-gray-700 hover:underline" href="https://github.com/Bernabastes" target="_blank" rel="noreferrer">GitHub 2</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
