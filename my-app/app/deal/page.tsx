import React from "react";
import { Upload, Palette, Download, CheckCircle } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
        <div className="text-2xl font-bold text-violet-600">AutoSub</div>
        <button className="bg-violet-600 text-white px-5 py-2 rounded-full font-medium hover:bg-violet-700 transition">
          Get Started
        </button>
      </nav>

      {/* Hero Section */}
      <header className="pt-16 pb-20 px-6 text-center max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
          Subtitles that{" "}
          <span className="text-violet-600">stop the scroll.</span>
        </h1>
        <p className="text-xl text-slate-600 mb-10">
          Upload your video and let our AI handle the rest. Professional
          templates, perfect sync, and instant downloads.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-violet-600 text-white text-lg px-8 py-4 rounded-xl font-semibold hover:shadow-lg hover:shadow-violet-200 transition-all">
            Start Free Trial
          </button>
          <button className="border border-slate-200 px-8 py-4 rounded-xl font-semibold hover:bg-slate-50 transition">
            View Templates
          </button>
        </div>
      </header>

      {/* Feature Steps Section */}
      <section className="bg-slate-50 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-16">How it works</h2>

          <div className="grid md:grid-cols-3 gap-12">
            {/* Step 1 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-violet-100 rounded-2xl flex items-center justify-center text-violet-600 mb-6">
                <Upload size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">1. Upload Video</h3>
              <p className="text-slate-600">
                Drop your MP4 or MOV file. Our AI transcribes your audio with
                99% accuracy in seconds.
              </p>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-violet-100 rounded-2xl flex items-center justify-center text-violet-600 mb-6">
                <Palette size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">2. Style it Your Way</h3>
              <p className="text-slate-600">
                Choose from trending presets or create your own brand style with
                custom fonts and colors.
              </p>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-violet-100 rounded-2xl flex items-center justify-center text-violet-600 mb-6">
                <Download size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3">3. Export & Share</h3>
              <p className="text-slate-600">
                Download your video with burnt-in subtitles ready for TikTok,
                Reels, or YouTube Shorts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof / Trust */}
      <section className="py-20 px-6 text-center">
        <div className="max-w-7xl mx-auto">
          <p className="uppercase tracking-widest text-sm font-bold text-slate-400 mb-8">
            Trusted by 10,000+ Creators
          </p>
          <div className="flex flex-wrap justify-center gap-8 opacity-50 grayscale">
            <div className="text-2xl font-bold italic">CreatorStudio</div>
            <div className="text-2xl font-bold italic">ViralFlow</div>
            <div className="text-2xl font-bold italic">ShortsGen</div>
            <div className="text-2xl font-bold italic">MediaPro</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 pb-20">
        <div className="max-w-5xl mx-auto bg-violet-600 rounded-3xl p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to automate your captions?
          </h2>
          <p className="text-violet-100 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of creators who save hours of editing every week. No
            credit card required to start.
          </p>
          <button className="bg-white text-violet-600 px-10 py-4 rounded-xl font-bold hover:bg-violet-50 transition">
            Create Your First Video
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-6 border-t border-slate-100 text-center text-slate-500 text-sm">
        <p>
          &copy; {new Date().getFullYear()} AutoSub AI. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
