import React, { useState } from "react";
import { User, Briefcase, GraduationCap, Award, Compass, Calendar, Sparkles, Key, AlertTriangle } from "lucide-react";

export default function ProfileForm({ onSubmit, loading, hasApiKey, mockMode, onOpenApiKeyModal }) {
  const [formData, setFormData] = useState({
    name: "",
    currentRole: "",
    skills: "",
    dreamCareer: "",
    experienceYears: "0",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.currentRole.trim()) newErrors.currentRole = "Current education or job is required";
    if (!formData.skills.trim()) newErrors.skills = "Please list at least a few skills";
    if (!formData.dreamCareer.trim()) newErrors.dreamCareer = "Dream career is required";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  const loadExample = () => {
    setFormData({
      name: "Alex Carter",
      currentRole: "Business Analyst",
      skills: "Data Analysis, Excel, SQL, Project Management, Client Communication",
      dreamCareer: "Data Scientist",
      experienceYears: "3",
    });
    setErrors({});
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* API Key warning if not configured and not in mock mode */}
      {!hasApiKey && !mockMode && (
        <div className="mb-6 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-800 dark:text-amber-300 flex items-start gap-3 text-sm animate-pulse-slow">
          <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
          <div className="flex-1">
            <p className="font-semibold">Gemini API Key is not set</p>
            <p className="text-xs text-amber-700/80 dark:text-amber-400/80 mt-0.5">
              Please click the "API Key" button above to configure your key, or toggle "Mock Mode" to generate a preview report instantly.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenApiKeyModal}
            className="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 text-white rounded-xl text-xs font-semibold cursor-pointer shrink-0"
          >
            Configure
          </button>
        </div>
      )}

      <div className="glass-card rounded-3xl p-6 md:p-8 relative overflow-hidden">
        {/* Decorative corner glows */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold font-display text-slate-900 dark:text-white">Start Your Career Analysis</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Provide your details below to generate a tailored career blueprint.
            </p>
          </div>
          <button
            type="button"
            onClick={loadExample}
            disabled={loading}
            className="text-xs font-semibold px-3 py-1.5 border border-slate-200 dark:border-slate-800 rounded-xl text-indigo-600 dark:text-indigo-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 disabled:opacity-50 cursor-pointer transition-colors"
          >
            Load Example
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Grid Layout for name & education */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Name */}
            <div className="space-y-1.5">
              <label htmlFor="name" className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                <User className="h-3.5 w-3.5 text-slate-400" />
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Jane Doe"
                disabled={loading}
                className={`w-full px-4 py-2.5 bg-slate-50/50 dark:bg-slate-950/40 border ${errors.name ? 'border-red-500 focus:ring-red-500/20' : 'border-slate-200 dark:border-slate-800 focus:ring-indigo-500/20'} rounded-xl text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-4 text-sm transition-all`}
              />
              {errors.name && <p className="text-[11px] text-red-500 font-medium">{errors.name}</p>}
            </div>

            {/* Current Education or Job */}
            <div className="space-y-1.5">
              <label htmlFor="currentRole" className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                <Briefcase className="h-3.5 w-3.5 text-slate-400" />
                Current Role / Education
              </label>
              <input
                type="text"
                id="currentRole"
                name="currentRole"
                value={formData.currentRole}
                onChange={handleChange}
                placeholder="e.g. Marketing Specialist, CS Student"
                disabled={loading}
                className={`w-full px-4 py-2.5 bg-slate-50/50 dark:bg-slate-950/40 border ${errors.currentRole ? 'border-red-500 focus:ring-red-500/20' : 'border-slate-200 dark:border-slate-800 focus:ring-indigo-500/20'} rounded-xl text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-4 text-sm transition-all`}
              />
              {errors.currentRole && <p className="text-[11px] text-red-500 font-medium">{errors.currentRole}</p>}
            </div>
          </div>

          {/* Grid Layout for dream career & experience */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Dream Career */}
            <div className="space-y-1.5">
              <label htmlFor="dreamCareer" className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                <Compass className="h-3.5 w-3.5 text-slate-400" />
                Dream Career
              </label>
              <input
                type="text"
                id="dreamCareer"
                name="dreamCareer"
                value={formData.dreamCareer}
                onChange={handleChange}
                placeholder="e.g. AI Product Manager, DevOps Engineer"
                disabled={loading}
                className={`w-full px-4 py-2.5 bg-slate-50/50 dark:bg-slate-950/40 border ${errors.dreamCareer ? 'border-red-500 focus:ring-red-500/20' : 'border-slate-200 dark:border-slate-800 focus:ring-indigo-500/20'} rounded-xl text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-4 text-sm transition-all`}
              />
              {errors.dreamCareer && <p className="text-[11px] text-red-500 font-medium">{errors.dreamCareer}</p>}
            </div>

            {/* Years of Experience */}
            <div className="space-y-1.5">
              <label htmlFor="experienceYears" className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-slate-400" />
                Years of Professional Experience
              </label>
              <select
                id="experienceYears"
                name="experienceYears"
                value={formData.experienceYears}
                onChange={handleChange}
                disabled={loading}
                className="w-full px-4 py-2.5 bg-slate-50/50 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800 rounded-xl text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-4 focus:ring-indigo-500/20 text-sm transition-all cursor-pointer"
              >
                <option value="0">Entry Level / Student (0 years)</option>
                <option value="1">1 year</option>
                <option value="2">2 years</option>
                <option value="3">3 years</option>
                <option value="4">4 years</option>
                <option value="5">5 years</option>
                <option value="7">6-9 years</option>
                <option value="10">10+ years</option>
              </select>
            </div>
          </div>

          {/* Skills */}
          <div className="space-y-1.5">
            <label htmlFor="skills" className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
              <Award className="h-3.5 w-3.5 text-slate-400" />
              Your Key Skills
            </label>
            <textarea
              id="skills"
              name="skills"
              rows="3"
              value={formData.skills}
              onChange={handleChange}
              placeholder="e.g. JavaScript, HTML, CSS, Customer Support, Graphic Design (separated by commas)"
              disabled={loading}
              className={`w-full px-4 py-3 bg-slate-50/50 dark:bg-slate-950/40 border ${errors.skills ? 'border-red-500 focus:ring-red-500/20' : 'border-slate-200 dark:border-slate-800 focus:ring-indigo-500/20'} rounded-xl text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-4 text-sm transition-all resize-none`}
            />
            {errors.skills && <p className="text-[11px] text-red-500 font-medium">{errors.skills}</p>}
            <p className="text-[10px] text-slate-400 mt-1">
              Add technical skills, business methodologies, soft skills, or design tools.
            </p>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={loading || (!hasApiKey && !mockMode)}
              className="w-full py-3.5 bg-gradient-to-r from-indigo-600 via-indigo-600 to-purple-600 hover:opacity-95 text-white font-semibold rounded-xl shadow-lg shadow-indigo-500/20 dark:shadow-none flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed group focus:outline-none focus:ring-4 focus:ring-indigo-500/30"
            >
              {loading ? (
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>AI Career Coach is analyzing...</span>
                </div>
              ) : (
                <>
                  <Sparkles className="h-4.5 w-4.5 group-hover:scale-110 transition-transform" />
                  <span>Generate Career Blueprint</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
