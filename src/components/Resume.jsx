import { ArrowLeft, Download } from "lucide-react";
import { useNavigate } from "react-router-dom";
export default function Resume() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-navy flex flex-col items-center py-10 px-4 md:px-8">
      <div className="w-full max-w-5xl flex justify-between items-center mb-8">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 px-4 py-2 text-lavender hover:bg-white/5 rounded-full transition-all"
        >
          <ArrowLeft size={20} />
          Back to Home
        </button>
        <a
          href="/resume.pdf"
          download="Dhishwaran_P_Fresher_CV.pdf"
          className="flex items-center gap-2 px-6 py-2 bg-lavender text-navy font-semibold rounded-full hover:bg-white transition-all shadow-lg"
        >
          Download PDF <Download size={18} />
        </a>
      </div>
      <div className="w-full max-w-5xl bg-white/5 backdrop-blur-md rounded-xl p-2 md:p-4 shadow-2xl border border-white/10 overflow-hidden">
        <iframe
          src="/resume.pdf"
          title="Dhinesh Waran Resume PDF"
          className="w-full h-[85vh] min-h-[600px] rounded-lg border-0 bg-white"
        />
      </div>
    </div>
  );
}
