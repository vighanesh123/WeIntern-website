import { useNavigate } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <img
        src={heroBg}
        alt="Modern office"
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900/80 via-gray-800/70 to-gray-900/80" />

      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 animate-fade-up">
          Welcome To{" "}
          <span className="text-orange-400">WeIntern</span>
        </h1>
        <p
          className="text-lg md:text-xl text-white/90 mb-4 animate-fade-up"
          style={{ animationDelay: "0.15s" }}
        >
          Professional internship programs that launch careers
        </p>
        <p
          className="text-base md:text-lg text-white/70 mb-8 animate-fade-up"
          style={{ animationDelay: "0.2s" }}
        >
          We partner with companies to deliver structured, mentor-led internships with real projects, clear learning paths, and verified certificates.
        </p>
        <div
          className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up"
          style={{ animationDelay: "0.3s" }}
        >
          <button
            onClick={() => navigate("/login")}
            className="inline-block bg-orange-500 text-white font-semibold px-8 py-3 rounded-lg hover:bg-orange-600 transition-colors shadow-lg"
          >
            Login
          </button>
          <button
            onClick={() => navigate("/register")}
            className="inline-block border-2 border-white/30 text-white font-semibold px-8 py-3 rounded-lg hover:bg-white/10 transition-colors"
          >
            Register
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
