import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Briefcase, Shield, User, Building2 } from "lucide-react";

type Step = "role" | "form";
type Role = "intern" | "admin";

const Login = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("role");
  const [role, setRole] = useState<Role | null>(null);

  const handleRoleSelect = (selected: Role) => {
    setRole(selected);
    setStep("form");
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // placeholder – integrate with backend later
    alert(`Logged in as ${role}`);
  };

  return (
    <div className="min-h-screen bg-[#f5f6f7] flex flex-col">
      <div className="px-4 pt-4">
        <div className="mx-auto w-full max-w-md flex items-center justify-between">
          <button
            onClick={() => navigate("/")}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white border border-gray-200 shadow-sm hover:shadow transition"
            aria-label="Back"
          >
            <ArrowLeft size={20} className="text-gray-700" />
          </button>

          <div className="text-lg font-bold tracking-tight text-gray-800">
            We<span className="text-orange-500">Intern</span>
          </div>

          <div className="w-10" />
        </div>
      </div>

      {/* Role Selection */}
      {step === "role" && (
        <div className="flex-1 px-4 pb-10 pt-6">
          <div className="mx-auto w-full max-w-md md:max-w-3xl">
            <div className="text-center mb-6">
              <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">How would you like to proceed ?</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <button
                onClick={() => handleRoleSelect("intern")}
                className="w-full rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition overflow-hidden"
              >
                <div className="p-6 text-left">
                  <div className="text-xl md:text-2xl font-semibold text-gray-900">Continue as Intern</div>
                  <div className="text-sm md:text-base text-gray-600 mt-1">Explore and apply for internships</div>
                </div>
                <div className="w-full bg-white px-3 pb-6">
                  <div className="w-full aspect-[3/2] rounded-2xl overflow-hidden bg-white flex items-center justify-center">
                    <img
                      src="https://img.freepik.com/premium-vector/male-student-wearing-black-backpack-holding-copybooks-files_917213-249410.jpg"
                      alt="Intern illustration"
                      className="h-full w-full object-contain"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </button>

              <button
                onClick={() => handleRoleSelect("admin")}
                className="w-full rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition overflow-hidden"
              >
                <div className="p-6 text-left">
                  <div className="text-xl md:text-2xl font-semibold text-gray-900">Continue as Admin</div>
                  <div className="text-sm md:text-base text-gray-600 mt-1">Manage and create internships</div>
                </div>
                <div className="w-full bg-white px-3 pb-6">
                  <div className="w-full aspect-[3/2] rounded-2xl overflow-hidden bg-white flex items-center justify-center">
                    <img
                      src="https://img.freepik.com/premium-vector/employee-office-vector-design_833755-19038.jpg"
                      alt="Admin illustration"
                      className="h-full w-full object-contain"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

        {/* Login Form */}
      {step === "form" && (
        <div className="flex-1 px-4 pb-10 pt-6">
          <div className="mx-auto w-full max-w-md">
            <button
              onClick={() => setStep("role")}
              className="inline-flex items-center gap-2 text-sm text-gray-700 hover:text-gray-900 mb-4"
              type="button"
            >
              <ArrowLeft size={16} />
              Back
            </button>

            <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 rounded-xl bg-gray-100 flex items-center justify-center">
                  {role === "intern" ? (
                    <Briefcase className="text-gray-700" size={18} />
                  ) : (
                    <Shield className="text-gray-700" size={18} />
                  )}
                </div>
                <div>
                  <div className="text-lg font-semibold text-gray-900">Login as {role}</div>
                  <div className="text-sm text-gray-600">Enter your credentials to continue</div>
                </div>
              </div>

              <form onSubmit={handleLogin} className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-orange-500/15"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">Password</label>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-orange-500/15"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full mt-2 px-4 py-3 rounded-xl bg-orange-500 text-white font-semibold hover:bg-orange-600 transition"
                >
                  Login
                </button>
              </form>
            </div>

            <div className="mt-5 text-center text-sm text-gray-600">
              Don't have an account?{" "}
              <button
                onClick={() => navigate("/register")}
                className="text-orange-600 font-semibold hover:underline"
                type="button"
              >
                Register
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;
