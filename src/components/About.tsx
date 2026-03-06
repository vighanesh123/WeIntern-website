import { Target, Eye, Heart } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Our Mission",
    text: "To bridge the gap between education and industry by connecting aspiring professionals with meaningful internship opportunities at top companies.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    text: "To become the most trusted internship platform globally, empowering every student to launch their career with confidence and real-world experience.",
  },
  {
    icon: Heart,
    title: "Our Values",
    text: "Transparency, mentorship, equal opportunity, and growth — we believe every intern deserves a fair chance to learn, contribute, and excel.",
  },
];

const About = () => (
  <section id="about" className="py-20 px-4 md:px-8 lg:px-16 bg-gray-50">
    <div className="container mx-auto text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
        About <span className="text-yellow-500">WeIntern</span>
      </h2>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-12">
        We connect talented students with companies that offer hands-on internship experiences, building the workforce of tomorrow.
      </p>

      <div className="grid md:grid-cols-3 gap-8">
        {values.map((v) => (
          <div
            key={v.title}
            className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 text-left"
          >
            <div className="w-12 h-12 rounded-lg bg-yellow-100 flex items-center justify-center mb-5">
              <v.icon className="text-yellow-500" size={24} />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-3">{v.title}</h3>
            <p className="text-gray-600 leading-relaxed">{v.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default About;
