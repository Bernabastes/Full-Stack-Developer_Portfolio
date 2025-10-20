const education = [
  { title: "B.Sc. in Computer Science and Engineering", org: "Adama Science and Technology University", period: "2021 – 2025" },
  { title: "Advent of Cyber 2024", org: "TryHackMe.LTD", period: "2024" },
]

export default function Education() {
  return (
    <section id="education" className="w-full bg-white text-gray-800">
      <div className="max-w-5xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold mb-8">Education & Certifications</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {education.map((e) => (
            <div key={e.title} className="rounded-xl border p-6">
              <h3 className="font-semibold text-xl">{e.title}</h3>
              <p className="text-gray-600">{e.org}</p>
              <p className="text-gray-500">{e.period}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}



