const skills = {
  Frontend: ["HTML", "CSS", "JavaScript", "React", "TailwindCSS"],
  Backend: ["Node.js", "Express", "MongoDB", "SQL"],
  Other: ["Git/GitHub", "REST APIs", "Security-aware coding"],
}

export default function Skills() {
  return (
    <section id="skills" className="w-full bg-gray-50 text-gray-800">
      <div className="max-w-5xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-8">Core Competencies</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="bg-white rounded-xl shadow p-6">
              <h3 className="font-semibold text-xl mb-4">{category}</h3>
              <ul className="space-y-2">
                {items.map((it) => (
                  <li key={it} className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-indigo-500" />
                    <span>{it}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}



