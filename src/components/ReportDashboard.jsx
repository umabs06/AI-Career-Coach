import React, { useRef, useState } from "react";
import { 
  User, BrainCircuit, GraduationCap, Award, Compass, Calendar, 
  Sparkles, CheckCircle2, AlertTriangle, Lightbulb, Code2, 
  Briefcase, MessageSquare, FileText, ArrowLeft, Copy, Download, Check, HelpCircle, Flame
} from "lucide-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function ReportDashboard({ reportData, profile, onBack, theme }) {
  const [activeTab, setActiveTab] = useState("profile");
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  
  const reportPrintRef = useRef(null);

  const {
    profileAnalysis,
    skillGap,
    learningRoadmap,
    projects,
    certifications,
    interviewPrep,
    resumeTips,
    actionPlan
  } = reportData;

  const tabs = [
    { id: "profile", label: "Profile Analysis", icon: User },
    { id: "skills", label: "Skill Gap", icon: BrainCircuit },
    { id: "roadmap", label: "Learning Roadmap", icon: GraduationCap },
    { id: "projects", label: "Projects", icon: Code2 },
    { id: "certs", label: "Certifications", icon: Award },
    { id: "interview", label: "Interview Prep", icon: MessageSquare },
    { id: "resume", label: "Resume Tips", icon: FileText },
    { id: "action", label: "30-Day Plan", icon: Flame },
  ];

  // Helper: Copy the entire report text formatted as Markdown
  const handleCopyReport = () => {
    try {
      let markdownText = `# Career Coach Report for ${profile.name}\n\n`;
      markdownText += `Current Role: ${profile.currentRole}\n`;
      markdownText += `Dream Career: ${profile.dreamCareer}\n`;
      markdownText += `Experience: ${profile.experienceYears} years\n\n`;

      markdownText += `## Profile Analysis\n${profileAnalysis.summary}\n\n`;
      markdownText += `### Strengths\n${profileAnalysis.strengths.map(s => `- ${s}`).join("\n")}\n\n`;
      markdownText += `### Areas to Improve\n${profileAnalysis.weaknesses.map(w => `- ${w}`).join("\n")}\n\n`;

      markdownText += `## Skill Gap Analysis\n${skillGap.analysis}\n\n`;
      markdownText += `### Suggested Skills to Learn\n`;
      skillGap.skillsToLearn.forEach(s => {
        markdownText += `- **${s.name}** (Priority: ${s.priority}): ${s.description}\n`;
      });
      markdownText += "\n";

      markdownText += `## Learning Roadmap\n`;
      learningRoadmap.forEach(phase => {
        markdownText += `### ${phase.phase}\nFocus: ${phase.focus}\n`;
        phase.topics.forEach(t => {
          markdownText += `- ${t}\n`;
        });
        markdownText += "\n";
      });

      markdownText += `## Recommended Projects\n`;
      projects.forEach(p => {
        markdownText += `### ${p.title} (${p.difficulty})\n`;
        markdownText += `Description: ${p.description}\n`;
        markdownText += `Tech Stack: ${p.techStack.join(", ")}\n`;
        markdownText += `Value/Impact: ${p.impact}\n\n`;
      });

      markdownText += `## Suggested Certifications\n`;
      certifications.forEach(c => {
        markdownText += `- **${c.name}** by ${c.provider} (${c.cost}): ${c.description}\n`;
      });
      markdownText += "\n";

      markdownText += `## Interview Preparation\n`;
      interviewPrep.forEach((ip, idx) => {
        markdownText += `### Q${idx+1}: ${ip.question}\nCategory: ${ip.category}\nTips: ${ip.tips}\nSample Response: ${ip.sampleResponse}\n\n`;
      });

      markdownText += `## Resume Optimizations\n`;
      markdownText += `### Suggestions\n${resumeTips.originalSummarySuggestionPlaceholder}\n\n`;
      markdownText += `### Recommended Professional Summary\n"${resumeTips.improvedSummary}"\n\n`;
      markdownText += `### Actionable Bullet Tips\n${resumeTips.bulletPoints.map(b => `- ${b}`).join("\n")}\n\n`;

      markdownText += `## 30-Day Action Plan\n${actionPlan.intro}\n\n`;
      actionPlan.weeks.forEach(w => {
        markdownText += `### ${w.week}\n`;
        w.tasks.forEach(t => {
          markdownText += `- ${t}\n`;
        });
        markdownText += "\n";
      });
      markdownText += `Closing Motivation: ${actionPlan.motivation}\n`;

      navigator.clipboard.writeText(markdownText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy report:", err);
    }
  };

  // Helper: Download the entire report formatted in a printable view as PDF
  const handleDownloadPDF = async () => {
    setDownloading(true);
    const element = reportPrintRef.current;
    
    // Temporarily make the printable element visible to DOM capture
    element.style.display = "block";
    element.style.position = "absolute";
    element.style.left = "-9999px";
    element.style.top = "0";

    try {
      const canvas = await html2canvas(element, {
        scale: 2, // higher resolution
        useCORS: true,
        backgroundColor: theme === "dark" ? "#0f172a" : "#ffffff",
        windowWidth: 1000 // force a stable width for rendering
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgWidth = 210; // A4 size width in mm
      const pageHeight = 297; // A4 size height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      // Add to PDF page by page if it overflows
      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`${profile.name.replace(/\s+/g, "_")}_Career_Blueprint.pdf`);
    } catch (error) {
      console.error("Failed to generate PDF:", error);
    } finally {
      element.style.display = "none";
      setDownloading(false);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row gap-6 items-start">
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 shrink-0 glass-card rounded-2xl p-4 md:sticky md:top-24 space-y-4">
        <div className="pb-3 border-b border-slate-100 dark:border-slate-800">
          <button
            onClick={onBack}
            className="flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Profile Form
          </button>
          <div className="mt-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white font-display truncate">
              {profile.name}
            </h3>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
              Targeting: {profile.dreamCareer}
            </p>
          </div>
        </div>

        <nav className="space-y-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  isActive 
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/10" 
                    : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800/60"
                }`}
              >
                <Icon className={`h-4.5 w-4.5 ${isActive ? "text-white" : "text-slate-400"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Action Buttons in Sidebar */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
          <button
            onClick={handleCopyReport}
            className="w-full py-2 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            {copied ? <Check className="h-4 w-4 text-brand-600" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? "Copied!" : "Copy Report Markdown"}</span>
          </button>

          <button
            onClick={handleDownloadPDF}
            disabled={downloading}
            className="w-full py-2 bg-indigo-50 dark:bg-indigo-950/30 hover:bg-indigo-100 dark:hover:bg-indigo-950/50 text-indigo-700 dark:text-indigo-400 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
          >
            {downloading ? (
              <div className="w-3.5 h-3.5 border-2 border-indigo-600 dark:border-indigo-400 border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <Download className="h-4 w-4" />
            )}
            <span>{downloading ? "Preparing PDF..." : "Download Report PDF"}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 w-full min-h-[400px]">
        {/* Profile Analysis */}
        {activeTab === "profile" && (
          <div className="space-y-6 animate-fade-in">
            <div className="glass-card rounded-2xl p-6 md:p-8">
              <h2 className="text-xl font-bold font-display text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                <User className="h-5 w-5 text-indigo-500" />
                Coach Analysis Summary
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                {profileAnalysis.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Strengths */}
              <div className="glass-card rounded-2xl p-6 border-l-4 border-l-brand-500">
                <h3 className="text-md font-bold font-display text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                  <CheckCircle2 className="h-5 w-5 text-brand-600" />
                  Key Strengths
                </h3>
                <ul className="space-y-3">
                  {profileAnalysis.strengths.map((strength, idx) => (
                    <li key={idx} className="text-xs text-slate-600 dark:text-slate-300 flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-brand-500 shrink-0 mt-1.5" />
                      <span>{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Weaknesses */}
              <div className="glass-card rounded-2xl p-6 border-l-4 border-l-amber-500">
                <h3 className="text-md font-bold font-display text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                  <AlertTriangle className="h-5 w-5 text-amber-500" />
                  Areas to Bridge
                </h3>
                <ul className="space-y-3">
                  {profileAnalysis.weaknesses.map((weakness, idx) => (
                    <li key={idx} className="text-xs text-slate-600 dark:text-slate-300 flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0 mt-1.5" />
                      <span>{weakness}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Skill Gap */}
        {activeTab === "skills" && (
          <div className="space-y-6 animate-fade-in">
            <div className="glass-card rounded-2xl p-6 md:p-8">
              <h2 className="text-xl font-bold font-display text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                <BrainCircuit className="h-5 w-5 text-indigo-500" />
                Skill Gap Analysis
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-light mb-6">
                {skillGap.analysis}
              </p>

              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Recommended Skills to Develop</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {skillGap.skillsToLearn.map((skill, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/40 hover:border-indigo-500/20 dark:hover:border-indigo-500/20 transition-colors">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-semibold text-xs text-slate-900 dark:text-white truncate">{skill.name}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        skill.priority === "High" 
                          ? "bg-red-500/10 text-red-600 dark:text-red-400" 
                          : skill.priority === "Medium"
                          ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                          : "bg-slate-500/10 text-slate-600 dark:text-slate-400"
                      }`}>
                        {skill.priority} Priority
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      {skill.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Learning Roadmap */}
        {activeTab === "roadmap" && (
          <div className="space-y-6 animate-fade-in">
            <div className="glass-card rounded-2xl p-6 md:p-8">
              <h2 className="text-xl font-bold font-display text-slate-900 dark:text-white flex items-center gap-2 mb-6">
                <GraduationCap className="h-5 w-5 text-indigo-500" />
                Personalized Learning Roadmap
              </h2>

              <div className="relative pl-8 space-y-8">
                {/* Visual timeline line */}
                <div className="timeline-line"></div>

                {learningRoadmap.map((phase, idx) => (
                  <div key={idx} className="relative group">
                    {/* Timeline Node */}
                    <div className="absolute -left-[2.25rem] top-1 h-6 w-6 rounded-full border-4 border-white dark:border-slate-900 bg-indigo-600 text-white flex items-center justify-center font-bold text-[10px] shadow-sm z-10 group-hover:scale-110 transition-transform">
                      {idx + 1}
                    </div>

                    <div className="p-5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/20">
                      <h3 className="font-bold text-xs text-indigo-600 dark:text-indigo-400 font-display mb-1">{phase.phase}</h3>
                      <p className="text-xs text-slate-700 dark:text-slate-300 font-medium mb-3">{phase.focus}</p>
                      
                      <ul className="space-y-2 pl-1">
                        {phase.topics.map((topic, tIdx) => (
                          <li key={tIdx} className="text-xs text-slate-500 dark:text-slate-400 flex items-start gap-2">
                            <span className="h-1 w-1 rounded-full bg-slate-400 shrink-0 mt-2" />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Projects */}
        {activeTab === "projects" && (
          <div className="space-y-6 animate-fade-in">
            <div className="glass-card rounded-2xl p-6 md:p-8">
              <h2 className="text-xl font-bold font-display text-slate-900 dark:text-white flex items-center gap-2 mb-6">
                <Code2 className="h-5 w-5 text-indigo-500" />
                Suggested Portfolio Projects
              </h2>

              <div className="grid grid-cols-1 gap-6">
                {projects.map((project, idx) => (
                  <div key={idx} className="p-5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/20 hover:border-indigo-500/20 dark:hover:border-indigo-500/20 transition-all">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                      <h3 className="font-bold text-sm text-slate-950 dark:text-white font-display">{project.title}</h3>
                      <span className={`self-start sm:self-auto text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                        project.difficulty === "Advanced" 
                          ? "bg-red-500/10 text-red-600 dark:text-red-400" 
                          : project.difficulty === "Intermediate"
                          ? "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400"
                          : "bg-green-500/10 text-green-600 dark:text-green-400"
                      }`}>
                        {project.difficulty}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-350 leading-relaxed mb-4">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-1.5 mb-4">
                      <span className="text-[10px] text-slate-400 mr-1.5">Tech Stack:</span>
                      {project.techStack.map((tech, tIdx) => (
                        <span key={tIdx} className="text-[10px] px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded font-mono">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="p-3 bg-indigo-500/5 dark:bg-indigo-500/10 border-l-2 border-indigo-500 rounded-r-lg flex items-start gap-2">
                      <Lightbulb className="h-4 w-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                      <div className="text-[11px] text-indigo-900 dark:text-indigo-300">
                        <span className="font-bold">Portfolio Value:</span> {project.impact}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Certifications */}
        {activeTab === "certs" && (
          <div className="space-y-6 animate-fade-in">
            <div className="glass-card rounded-2xl p-6 md:p-8">
              <h2 className="text-xl font-bold font-display text-slate-900 dark:text-white flex items-center gap-2 mb-6">
                <Award className="h-5 w-5 text-indigo-500" />
                Recommended Certifications
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {certifications.map((cert, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/40 hover:border-indigo-500/20 dark:hover:border-indigo-500/20 transition-all flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span className="font-bold text-xs text-slate-950 dark:text-white leading-tight">{cert.name}</span>
                        <span className="text-[9px] font-bold px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-500 rounded shrink-0">
                          {cert.cost}
                        </span>
                      </div>
                      <p className="text-[10px] text-indigo-600 dark:text-indigo-400 font-semibold mb-2">
                        Provider: {cert.provider}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-light">
                        {cert.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Interview Prep */}
        {activeTab === "interview" && (
          <div className="space-y-6 animate-fade-in">
            <div className="glass-card rounded-2xl p-6 md:p-8">
              <h2 className="text-xl font-bold font-display text-slate-900 dark:text-white flex items-center gap-2 mb-6">
                <MessageSquare className="h-5 w-5 text-indigo-500" />
                Targeted Interview Prep
              </h2>

              <div className="space-y-6">
                {interviewPrep.map((ip, idx) => (
                  <div key={idx} className="p-5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/20">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-200/50 dark:border-slate-800/80 pb-3 mb-3">
                      <span className="font-bold text-xs text-slate-900 dark:text-white">Q{idx + 1}: {ip.question}</span>
                      <span className="self-start sm:self-auto text-[9px] font-bold px-2 py-0.5 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-full">
                        {ip.category}
                      </span>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Coach's Prep Tip</h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400 font-light mt-0.5 leading-relaxed">
                          {ip.tips}
                        </p>
                      </div>
                      <div className="p-3 bg-slate-100 dark:bg-slate-950/50 rounded-xl border border-slate-200/40 dark:border-slate-800/40">
                        <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Recommended Response Model</h4>
                        <p className="text-xs text-slate-700 dark:text-slate-350 italic leading-relaxed">
                          "{ip.sampleResponse}"
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Resume Tips */}
        {activeTab === "resume" && (
          <div className="space-y-6 animate-fade-in">
            <div className="glass-card rounded-2xl p-6 md:p-8">
              <h2 className="text-xl font-bold font-display text-slate-900 dark:text-white flex items-center gap-2 mb-6">
                <FileText className="h-5 w-5 text-indigo-500" />
                Resume Optimization Tips
              </h2>

              {/* Improved Summary */}
              <div className="space-y-4 mb-6">
                <div className="p-4 bg-amber-500/5 border-l-2 border-amber-500 rounded-r-xl">
                  <h3 className="text-xs font-bold text-amber-800 dark:text-amber-400 uppercase tracking-wider mb-1">Common Pitfall Suggestions</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-light">
                    {resumeTips.originalSummarySuggestionPlaceholder}
                  </p>
                </div>

                <div className="p-5 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/20 relative group">
                  <h3 className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider mb-2">ATS-Optimized Summary Recommendation</h3>
                  <p className="text-xs text-slate-950 dark:text-white leading-relaxed font-medium font-sans">
                    "{resumeTips.improvedSummary}"
                  </p>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(resumeTips.improvedSummary);
                      alert("Copied to clipboard!");
                    }}
                    className="absolute right-4 top-4 p-1.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-xs"
                    title="Copy Summary"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Bullet tips */}
              <div>
                <h3 className="text-xs font-bold text-slate-900 dark:text-white mb-3">Key Writing Guidelines</h3>
                <ul className="space-y-3">
                  {resumeTips.bulletPoints.map((point, idx) => (
                    <li key={idx} className="text-xs text-slate-650 dark:text-slate-300 flex items-start gap-2.5">
                      <span className="flex-shrink-0 h-5 w-5 bg-indigo-650/5 dark:bg-indigo-950/30 border border-indigo-200/50 dark:border-indigo-850/50 text-indigo-600 dark:text-indigo-400 text-[10px] font-bold rounded-lg flex items-center justify-center">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed mt-0.5">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* 30-Day Action Plan */}
        {activeTab === "action" && (
          <div className="space-y-6 animate-fade-in">
            <div className="glass-card rounded-2xl p-6 md:p-8">
              <h2 className="text-xl font-bold font-display text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                <Flame className="h-5 w-5 text-indigo-500" />
                30-Day Action Plan
              </h2>
              
              <p className="text-sm text-slate-655 dark:text-slate-300 leading-relaxed font-light mb-6">
                {actionPlan.intro}
              </p>

              <div className="space-y-6 mb-6">
                {actionPlan.weeks.map((wk, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40">
                    <h3 className="font-bold text-xs text-indigo-600 dark:text-indigo-400 font-display mb-3">
                      {wk.week}
                    </h3>
                    <ul className="space-y-2">
                      {wk.tasks.map((task, tIdx) => (
                        <li key={tIdx} className="text-xs text-slate-600 dark:text-slate-300 flex items-start gap-2">
                          <input 
                            type="checkbox" 
                            id={`task-${idx}-${tIdx}`}
                            className="h-4 w-4 mt-0.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer"
                          />
                          <label htmlFor={`task-${idx}-${tIdx}`} className="cursor-pointer select-none leading-relaxed">
                            {task}
                          </label>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-indigo-600/5 dark:bg-indigo-950/20 border border-indigo-100/50 dark:border-indigo-900/50 rounded-xl text-center">
                <h4 className="text-xs font-bold text-indigo-650 dark:text-indigo-400 uppercase tracking-wider mb-1">Coach's Motivation</h4>
                <p className="text-xs text-slate-700 dark:text-slate-300 italic leading-relaxed">
                  "{actionPlan.motivation}"
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Hidden printable full-report element used by html2canvas */}
      <div 
        ref={reportPrintRef} 
        style={{ display: "none" }}
        className="w-[800px] p-10 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-150 font-sans"
      >
        <div className="border-b-2 border-indigo-600 pb-5 mb-8">
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white font-display">AI Career Coach Blueprint</h1>
          <p className="text-sm text-indigo-600 mt-1">Generated by Google Gemini AI Coach</p>
          
          <div className="grid grid-cols-2 gap-4 mt-6 text-xs bg-slate-50 dark:bg-slate-950 p-4 rounded-xl">
            <div>
              <p><span className="font-bold text-slate-500">Name:</span> {profile.name}</p>
              <p className="mt-1.5"><span className="font-bold text-slate-500">Current Role:</span> {profile.currentRole}</p>
            </div>
            <div>
              <p><span className="font-bold text-slate-500">Dream Career:</span> {profile.dreamCareer}</p>
              <p className="mt-1.5"><span className="font-bold text-slate-500">Experience:</span> {profile.experienceYears} Years</p>
            </div>
          </div>
        </div>

        {/* Sections for PDF print */}
        <div className="space-y-8">
          {/* Section 1 */}
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2 mb-3">1. Profile Coach Summary</h2>
            <p className="text-xs leading-relaxed text-slate-650 dark:text-slate-300">{profileAnalysis.summary}</p>
            <div className="grid grid-cols-2 gap-4 mt-4 text-xs">
              <div>
                <p className="font-bold text-brand-700 dark:text-brand-400 mb-1.5">Strengths</p>
                <ul className="list-disc list-inside space-y-1 text-slate-500">
                  {profileAnalysis.strengths.map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </div>
              <div>
                <p className="font-bold text-amber-700 dark:text-amber-400 mb-1.5">Areas to Improve</p>
                <ul className="list-disc list-inside space-y-1 text-slate-500">
                  {profileAnalysis.weaknesses.map((w, i) => <li key={i}>{w}</li>)}
                </ul>
              </div>
            </div>
          </div>

          <div className="print-page-break"></div>

          {/* Section 2 */}
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2 mb-3">2. Skill Gap & Recommended Skills</h2>
            <p className="text-xs leading-relaxed text-slate-650 dark:text-slate-300 mb-4">{skillGap.analysis}</p>
            <div className="space-y-3">
              {skillGap.skillsToLearn.map((s, i) => (
                <div key={i} className="text-xs p-3 bg-slate-50 dark:bg-slate-950 rounded-lg border border-slate-100 dark:border-slate-800">
                  <p className="font-bold text-slate-900 dark:text-white">{s.name} <span className="text-[10px] text-indigo-500">({s.priority} Priority)</span></p>
                  <p className="text-slate-500 mt-1">{s.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="print-page-break"></div>

          {/* Section 3 */}
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2 mb-3">3. Learning Roadmap</h2>
            <div className="space-y-4">
              {learningRoadmap.map((phase, i) => (
                <div key={i} className="text-xs p-4 border border-slate-200 rounded-xl">
                  <p className="font-bold text-indigo-650">{phase.phase}</p>
                  <p className="font-semibold text-slate-700 mt-1">Focus: {phase.focus}</p>
                  <ul className="list-disc list-inside space-y-1 mt-2 text-slate-500">
                    {phase.topics.map((t, idx) => <li key={idx}>{t}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="print-page-break"></div>

          {/* Section 4 & 5 */}
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2 mb-3">4. Suggested Projects</h2>
            <div className="space-y-4">
              {projects.map((p, i) => (
                <div key={i} className="text-xs p-4 bg-slate-50 dark:bg-slate-950 border rounded-xl">
                  <p className="font-bold text-slate-900 dark:text-white">{p.title} ({p.difficulty})</p>
                  <p className="text-slate-550 mt-1">{p.description}</p>
                  <p className="text-slate-500 mt-1"><span className="font-bold">Stack:</span> {p.techStack.join(", ")}</p>
                  <p className="text-indigo-600 dark:text-indigo-400 mt-1"><span className="font-bold">Impact:</span> {p.impact}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2 mb-3 mt-6">5. Recommended Certifications</h2>
            <div className="grid grid-cols-2 gap-4">
              {certifications.map((c, i) => (
                <div key={i} className="text-xs p-3 border rounded-xl">
                  <p className="font-bold text-slate-900 dark:text-white">{c.name}</p>
                  <p className="text-[10px] text-indigo-500 mt-0.5">{c.provider} • {c.cost}</p>
                  <p className="text-slate-500 mt-1.5">{c.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="print-page-break"></div>

          {/* Section 6 */}
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2 mb-3">6. Interview Preparation Q&A</h2>
            <div className="space-y-4">
              {interviewPrep.map((ip, i) => (
                <div key={i} className="text-xs p-4 border border-slate-100 rounded-xl bg-slate-50 dark:bg-slate-950">
                  <p className="font-bold text-slate-900 dark:text-white">Question: {ip.question}</p>
                  <p className="text-slate-500 mt-1 italic">Tip: {ip.tips}</p>
                  <p className="text-slate-800 dark:text-slate-300 mt-2 font-medium bg-white dark:bg-slate-900 p-2.5 rounded border">"{ip.sampleResponse}"</p>
                </div>
              ))}
            </div>
          </div>

          {/* Section 7 */}
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2 mb-3 mt-6">7. Resume Improvement Recommendations</h2>
            <div className="text-xs p-4 border rounded-xl bg-indigo-500/5 mb-4">
              <p className="font-bold text-indigo-700">Recommended Professional Summary</p>
              <p className="text-slate-900 dark:text-white mt-2 leading-relaxed">"{resumeTips.improvedSummary}"</p>
            </div>
            <ul className="list-disc list-inside text-xs space-y-1.5 text-slate-500">
              {resumeTips.bulletPoints.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
          </div>

          <div className="print-page-break"></div>

          {/* Section 8 */}
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-2 mb-3">8. 30-Day Action Roadmap</h2>
            <p className="text-xs text-slate-600 mb-4">{actionPlan.intro}</p>
            <div className="space-y-4">
              {actionPlan.weeks.map((w, i) => (
                <div key={i} className="text-xs p-3 border rounded-xl">
                  <p className="font-bold text-indigo-650">{w.week}</p>
                  <ul className="list-disc list-inside space-y-1 mt-2 text-slate-500">
                    {w.tasks.map((t, idx) => <li key={idx}>{t}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <div className="p-4 bg-slate-50 rounded-xl mt-4 text-center">
              <p className="text-xs text-slate-700 italic">"{actionPlan.motivation}"</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
