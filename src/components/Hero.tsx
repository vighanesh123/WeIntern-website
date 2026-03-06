import { useNavigate } from "react-router-dom";
import heroBg from "@/assets/home.svg";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <img
        src={heroBg}
        alt="WeIntern hero"
        className="absolute inset-0 w-full h-full object-cover"
        loading="eager"
      />
 
 
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto -mt-16">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-8 animate-fade-up">
          <span className="text-gray-900">Welcome To</span>{" "}
          <span className="text-yellow-500">WeIntern</span>
        </h1>
        <div
          className="flex flex-col sm:flex-row gap-6 justify-center animate-fade-up"
          style={{ animationDelay: "0.3s" }}
        >
          <button
            onClick={() => navigate("/login")}
            className="inline-block bg-yellow-500 text-white font-bold px-10 py-4 rounded-xl hover:bg-yellow-600 transition-all transform hover:scale-105 shadow-xl"
          >
            Login
          </button>
          <button
            onClick={() => navigate("/register")}
            className="inline-block border-2 border-yellow-500 text-yellow-600 font-bold px-10 py-4 rounded-xl hover:bg-yellow-50 transition-all transform hover:scale-105 shadow-xl"
          >
            Register
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
