import { ClipboardList, Users, Rocket, Award } from "lucide-react";
import { useNavigate } from "react-router-dom";

const steps = [
  { icon: ClipboardList, step: "01", title: "Apply Online", desc: "Submit your resume and cover letter through our careers portal." },
  { icon: Users, step: "02", title: "Interview", desc: "Meet our team for a technical and culture-fit interview." },
  { icon: Rocket, step: "03", title: "Onboard & Learn", desc: "Get paired with a mentor and start working on real projects." },
  { icon: Award, step: "04", title: "Grow & Excel", desc: "Build your portfolio, earn certifications, and explore full-time roles." },
];

const Careers = () => {
  const navigate = useNavigate();

  return (
    <section id="careers" className="py-20 px-4 md:px-8 lg:px-16 bg-white">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
          Internships & <span className="text-orange-500">Careers</span>
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-12">
          Kickstart your career with hands-on experience working alongside industry experts on real-world projects.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((s, index) => (
            <div
              key={s.step}
              onClick={index === 0 ? () => navigate("/register") : undefined}
              className={`bg-gray-50 rounded-xl p-8 border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 text-left ${
                index === 0 ? "cursor-pointer hover:bg-orange-50" : ""
              }`}
            >
              <span className="text-3xl font-extrabold text-orange-200 mb-4 block">{s.step}</span>
              <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center mb-4">
                <s.icon className="text-orange-500" size={20} />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{s.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Careers;
