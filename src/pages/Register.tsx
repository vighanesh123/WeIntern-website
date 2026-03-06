import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import logo from "@/assets/weintern-logo.png";

const Register = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    mobile: "",
    age: "",
    gender: "",
    dob: "",
    city: "",
    state: "",
    country: "",
    nationality: "",

    college: "",
    degree: "",
    branch: "",
    yearOrSem: "",
    graduationYear: "",
    cgpa: "",

    primarySkills: "",
    secondarySkills: "",
    toolsKnown: "",
    projectsCompleted: "",

    internshipDomain: "",
    internshipType: "",
    internshipDuration: "",
    availabilityStartDate: "",

    resume: null as File | null,
    portfolio: "",
    github: "",
    linkedin: "",

    whyInternship: "",
    priorExperience: "no",
    priorExperienceDetails: "",
    hearAboutUs: "",

    declaration: false,
  });

  const setField = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const stepTitles = [
    "Personal Details",
    "Educational Details",
    "Skills & Technical Info",
    "Internship Preferences",
    "Documents & Links",
    "Additional Information",
    "Declaration & Submit",
  ] as const;

  const isStepValid = () => {
    switch (step) {
      case 0:
        return Boolean(
          form.fullName &&
            form.email &&
            form.mobile &&
            form.age &&
            form.dob &&
            form.city &&
            form.state &&
            form.country &&
            form.nationality
        );
      case 1:
        return Boolean(
          form.college &&
            form.degree &&
            form.branch &&
            form.yearOrSem &&
            form.graduationYear &&
            form.cgpa
        );
      case 2:
        return Boolean(form.primarySkills && form.toolsKnown && form.projectsCompleted);
      case 3:
        return Boolean(
          form.internshipDomain &&
            form.internshipType &&
            form.internshipDuration &&
            form.availabilityStartDate
        );
      case 4:
        return Boolean(form.resume && form.github && form.linkedin);
      case 5:
        return Boolean(
          form.whyInternship &&
            form.hearAboutUs &&
            (form.priorExperience === "no" || form.priorExperienceDetails)
        );
      case 6:
        return Boolean(form.declaration);
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (!isStepValid()) return;
    setStep((s) => Math.min(s + 1, stepTitles.length - 1));
  };

  const handleBack = () => {
    setStep((s) => Math.max(s - 1, 0));
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isStepValid()) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-blue-50 px-4 py-10">
      <div className="mx-auto w-full max-w-3xl">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-gray-700 hover:text-gray-900"
            type="button"
          >
            <ArrowLeft size={18} />
            Back
          </button>
          <img
            src={logo}
            alt="WeIntern"
            className="h-10 cursor-pointer"
            onClick={() => navigate("/")}
          />
          <div className="w-16" />
        </div>

        <div className="bg-white/80 backdrop-blur-sm border border-gray-200 shadow-xl rounded-3xl overflow-hidden">
          <div className="px-6 py-6 border-b border-gray-200">
            <h1 className="text-2xl font-bold text-gray-900">Internship Registration</h1>
            <p className="text-sm text-gray-600 mt-1">
              Step {step + 1} of {stepTitles.length} • {stepTitles[step]}
            </p>
            <div className="mt-4 h-2 w-full rounded-full bg-gray-100 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-yellow-500 to-yellow-400"
                style={{ width: `${((step + 1) / stepTitles.length) * 100}%` }}
              />
            </div>
          </div>

          <form onSubmit={handleRegister} className="p-6">
            {step === 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-800 mb-1">Full Name</label>
                  <input
                    value={form.fullName}
                    onChange={(e) => setField("fullName", e.target.value)}
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-4 focus:ring-yellow-500/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">Email Address</label>
                  <input
                    value={form.email}
                    onChange={(e) => setField("email", e.target.value)}
                    type="email"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-4 focus:ring-yellow-500/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">Mobile Number</label>
                  <input
                    value={form.mobile}
                    onChange={(e) => setField("mobile", e.target.value)}
                    type="tel"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-4 focus:ring-yellow-500/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">Age</label>
                  <input
                    value={form.age}
                    onChange={(e) => setField("age", e.target.value)}
                    type="number"
                    min={1}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-4 focus:ring-yellow-500/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">Gender</label>
                  <select
                    value={form.gender}
                    onChange={(e) => setField("gender", e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-4 focus:ring-yellow-500/20"
                  >
                    <option value="">Select</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                    <option value="prefer_not">Prefer not to say</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">Date of Birth</label>
                  <input
                    value={form.dob}
                    onChange={(e) => setField("dob", e.target.value)}
                    type="date"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-4 focus:ring-yellow-500/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">City</label>
                  <input
                    value={form.city}
                    onChange={(e) => setField("city", e.target.value)}
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-4 focus:ring-yellow-500/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">State</label>
                  <input
                    value={form.state}
                    onChange={(e) => setField("state", e.target.value)}
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-4 focus:ring-yellow-500/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">Country</label>
                  <input
                    value={form.country}
                    onChange={(e) => setField("country", e.target.value)}
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-4 focus:ring-yellow-500/20"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-800 mb-1">Nationality</label>
                  <input
                    value={form.nationality}
                    onChange={(e) => setField("nationality", e.target.value)}
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-4 focus:ring-yellow-500/20"
                  />
                </div>
              </div>
            )}

            {step === 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-800 mb-1">College / University Name</label>
                  <input
                    value={form.college}
                    onChange={(e) => setField("college", e.target.value)}
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-4 focus:ring-yellow-500/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">Degree</label>
                  <input
                    value={form.degree}
                    onChange={(e) => setField("degree", e.target.value)}
                    type="text"
                    placeholder="B.Tech / BCA / MCA / Diploma"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-4 focus:ring-yellow-500/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">Branch / Specialization</label>
                  <input
                    value={form.branch}
                    onChange={(e) => setField("branch", e.target.value)}
                    type="text"
                    placeholder="CSE / IT / ECE / AI"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-4 focus:ring-yellow-500/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">Current Year / Semester</label>
                  <input
                    value={form.yearOrSem}
                    onChange={(e) => setField("yearOrSem", e.target.value)}
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-4 focus:ring-yellow-500/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">Graduation Year</label>
                  <input
                    value={form.graduationYear}
                    onChange={(e) => setField("graduationYear", e.target.value)}
                    type="number"
                    min={2000}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-4 focus:ring-yellow-500/20"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-800 mb-1">Current CGPA / Percentage</label>
                  <input
                    value={form.cgpa}
                    onChange={(e) => setField("cgpa", e.target.value)}
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-4 focus:ring-yellow-500/20"
                  />
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-800 mb-1">Primary Skills</label>
                  <input
                    value={form.primarySkills}
                    onChange={(e) => setField("primarySkills", e.target.value)}
                    type="text"
                    placeholder="HTML, CSS, JavaScript, React, Python..."
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-4 focus:ring-yellow-500/20"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-800 mb-1">Secondary Skills (Optional)</label>
                  <input
                    value={form.secondarySkills}
                    onChange={(e) => setField("secondarySkills", e.target.value)}
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-4 focus:ring-yellow-500/20"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-800 mb-1">Tools Known</label>
                  <input
                    value={form.toolsKnown}
                    onChange={(e) => setField("toolsKnown", e.target.value)}
                    type="text"
                    placeholder="Git, GitHub, VS Code, Figma..."
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-4 focus:ring-yellow-500/20"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-800 mb-1">Projects Completed</label>
                  <textarea
                    value={form.projectsCompleted}
                    onChange={(e) => setField("projectsCompleted", e.target.value)}
                    rows={4}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-4 focus:ring-yellow-500/20"
                  />
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-800 mb-1">Internship Domain</label>
                  <select
                    value={form.internshipDomain}
                    onChange={(e) => setField("internshipDomain", e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-4 focus:ring-yellow-500/20"
                  >
                    <option value="">Select domain</option>
                    <option value="web">Web Development</option>
                    <option value="app">App Development</option>
                    <option value="data_science">Data Science</option>
                    <option value="ml">Machine Learning</option>
                    <option value="iot">IoT</option>
                    <option value="cyber">Cyber Security</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">Internship Type</label>
                  <select
                    value={form.internshipType}
                    onChange={(e) => setField("internshipType", e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-4 focus:ring-yellow-500/20"
                  >
                    <option value="">Select type</option>
                    <option value="wfh">Work From Home</option>
                    <option value="wfo">Work From Office</option>
                    <option value="hybrid">Hybrid</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">Internship Duration</label>
                  <select
                    value={form.internshipDuration}
                    onChange={(e) => setField("internshipDuration", e.target.value)}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-4 focus:ring-yellow-500/20"
                  >
                    <option value="">Select duration</option>
                    <option value="1">1 Month</option>
                    <option value="3">3 Months</option>
                    <option value="6">6 Months</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-800 mb-1">Availability Start Date</label>
                  <input
                    value={form.availabilityStartDate}
                    onChange={(e) => setField("availabilityStartDate", e.target.value)}
                    type="date"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-4 focus:ring-yellow-500/20"
                  />
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-800 mb-1">Resume Upload (PDF only)</label>
                  <input
                    type="file"
                    accept="application/pdf"
                    required
                    onChange={(e) => {
                      const f = e.target.files?.[0] ?? null;
                      if (f && f.type !== "application/pdf") {
                        e.target.value = "";
                        setField("resume", null);
                        return;
                      }
                      setField("resume", f);
                    }}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-800 mb-1">Portfolio Website (Optional)</label>
                  <input
                    value={form.portfolio}
                    onChange={(e) => setField("portfolio", e.target.value)}
                    type="url"
                    placeholder="https://"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-4 focus:ring-yellow-500/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">GitHub Profile Link</label>
                  <input
                    value={form.github}
                    onChange={(e) => setField("github", e.target.value)}
                    type="url"
                    placeholder="https://github.com/username"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-4 focus:ring-yellow-500/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">LinkedIn Profile Link</label>
                  <input
                    value={form.linkedin}
                    onChange={(e) => setField("linkedin", e.target.value)}
                    type="url"
                    placeholder="https://linkedin.com/in/username"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-4 focus:ring-yellow-500/20"
                  />
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">Why do you want this internship?</label>
                  <textarea
                    value={form.whyInternship}
                    onChange={(e) => setField("whyInternship", e.target.value)}
                    rows={5}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-4 focus:ring-yellow-500/20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">Any prior internship experience?</label>
                  <select
                    value={form.priorExperience}
                    onChange={(e) => setField("priorExperience", e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-4 focus:ring-yellow-500/20"
                  >
                    <option value="no">No</option>
                    <option value="yes">Yes</option>
                  </select>
                </div>
                {form.priorExperience === "yes" && (
                  <div>
                    <label className="block text-sm font-medium text-gray-800 mb-1">Experience Details</label>
                    <textarea
                      value={form.priorExperienceDetails}
                      onChange={(e) => setField("priorExperienceDetails", e.target.value)}
                      rows={4}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-4 focus:ring-yellow-500/20"
                    />
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium text-gray-800 mb-1">How did you hear about us?</label>
                  <input
                    value={form.hearAboutUs}
                    onChange={(e) => setField("hearAboutUs", e.target.value)}
                    type="text"
                    required
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-4 focus:ring-yellow-500/20"
                  />
                </div>
              </div>
            )}

            {step === 6 && (
              <div className="space-y-4">
                <div className="rounded-2xl border border-gray-200 bg-white p-4">
                  <h3 className="font-semibold text-gray-900 mb-1">Review</h3>
                  <p className="text-sm text-gray-600">Please confirm your details before submitting.</p>
                </div>

                <label className="flex items-start gap-3 rounded-2xl border border-gray-200 bg-white p-4">
                  <input
                    type="checkbox"
                    checked={form.declaration}
                    onChange={(e) => setField("declaration", e.target.checked)}
                    className="mt-1"
                    required
                  />
                  <span className="text-sm text-gray-800">I confirm that the above information is true.</span>
                </label>
              </div>
            )}

            {!isStepValid() && (
              <div className="mt-6 text-sm text-red-600">Please fill all required fields to continue.</div>
            )}

            <div className="mt-8 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={handleBack}
                disabled={step === 0}
                className="px-5 py-3 rounded-xl border border-gray-200 bg-white text-gray-800 disabled:opacity-50"
              >
                Back
              </button>

              {step < stepTitles.length - 1 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={!isStepValid()}
                  className="px-6 py-3 rounded-xl bg-yellow-500 text-white font-semibold disabled:opacity-50"
                >
                  Next
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!isStepValid()}
                  className="px-6 py-3 rounded-xl bg-yellow-500 text-white font-semibold disabled:opacity-50"
                >
                  {submitted ? "Applied ✓" : "Register / Apply"}
                </button>
              )}
            </div>

            <div className="mt-6 text-center text-sm text-gray-600">
              Already have an account?{" "}
              <button
                onClick={() => navigate("/login")}
                type="button"
                className="text-yellow-600 font-semibold hover:underline"
              >
                Login
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
