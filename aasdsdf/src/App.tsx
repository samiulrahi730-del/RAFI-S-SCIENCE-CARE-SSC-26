import { useState } from 'react';
import { 
  Play, Phone, Clock, CheckCircle2, 
  ChevronRight, Download, X, Calendar, MapPin, Video, ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plyr } from 'plyr-react';
import "plyr-react/plyr.css";

const App = () => {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  const sscChapters = [
    {
      title: "Cell Division",
      chapter: "Chapter: 3",
      img: "https://lh3.googleusercontent.com/d/1xcNlh5Eafr2FzI9Lg9E28PzpfXZpTW9o",
      videoId: "wkrUcBGNNlo", 
      noteUrl: "https://drive.google.com/uc?export=download&id=1e90_Jzk9ecz_FlKwGp1Zub3-rtkihAkJ",
      duration: "2h",
      topics: ["Mitosis", "Meiosis", "Cancer & Tumor"]
    },
    {
      title: "Bioenergetics",
      chapter: "Chapter: 4",
      img: "https://lh3.googleusercontent.com/d/1vf8oAEx2x9BqbqrsFChZ_B01NWx9yV6O",
      videoId: "o4WhZL2C1Bc",
      noteUrl: "https://drive.google.com/uc?export=download&id=1HBtYnjHPsY-VN9FpZZlkbRVKBYjIdW8X",
      duration: "1h 34min",
      topics: ["Photosynthesis", "Respiration", "ATP"]
    },
    {
      title: "Reproduction in Organism",
      chapter: "Chapter: 11",
      img: "https://lh3.googleusercontent.com/d/1Bxi9oiYk--U_sFFBFeiu3XZkYSFZDqz5",
      videoId: "U8tXTqAxg68",
      noteUrl: "https://drive.google.com/uc?export=download&id=1L4eShg2aqEqJT1bcqREAzy_4BXh7bXGy",
      duration: "1h 27min",
      topics: ["Plant Reproduction"]
    }
  ];

  const bookingUrl = "https://docs.google.com/forms/d/e/1FAIpQLScaiONBXG4T3ViYUAkNAyoqjANYhrPI9nO1V7N0R-dRP6t-2A/viewform?usp=sharing&ouid=106500987367239551512";
  const logoUrl = "https://lh3.googleusercontent.com/d/19DjW59HQwAsnv__t1MlntddyaH0UsLxG";

  return (
    <div className="min-h-screen bg-[#0a0f18] text-gray-100 font-sans">
      
      {/* Custom CSS for Clean Video Interface */}
      <style>{`
        .plyr--full-ui input[type=range] { color: #2563eb; }
        .plyr__control--overlaid { background: rgba(37, 99, 235, .8); }
        .plyr__video-embed iframe { top: -50%; height: 200%; }
      `}</style>

      {/* --- Navigation --- */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a0f18]/90 backdrop-blur-md border-b border-white/10">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <img src={logoUrl} alt="Logo" className="w-16 h-16 md:w-20 md:h-20 object-contain rounded-full" />
            <div>
              <h1 className="text-xl md:text-2xl font-black text-white leading-none">Dr. Rafi <span className="text-[10px] md:text-xs font-bold text-blue-400 align-top">MBBS</span></h1>
              <p className="text-[9px] md:text-[10px] text-blue-400 font-black tracking-widest uppercase mt-1">RAFI'S SCIENCE CARE</p>
            </div>
          </div>
          <a href="tel:01798416968" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 transition-colors px-4 py-2 rounded-full text-sm font-semibold">
            <Phone size={14} /> 01798416968
          </a>
        </div>
      </nav>

      {/* --- Hero Section --- */}
      <section className="pt-40 pb-24 text-center relative px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-block bg-blue-500/10 border border-blue-500/20 text-blue-400 px-4 py-1.5 rounded-full text-sm font-bold mb-6">SSC Biology Special Support</motion.div>
        <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">Ensure <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">A+ in Biology</span> <br/> During This Exam Gap!</h1>
        <p className="max-w-2xl mx-auto text-gray-400 text-lg mb-10">No need to worry! We have selected 3 high-yield chapters to boost your preparation. Watch the free classes and take your performance to the next level.</p>
        <div className="flex flex-wrap justify-center gap-6 mt-10">
          <a href="#free-classes" className="bg-blue-600 hover:scale-105 px-10 py-5 rounded-2xl font-black text-xl flex items-center gap-2 transition-all shadow-lg shadow-blue-900/20">Start Learning Now <ChevronRight size={24} /></a>
          <div className="px-10 py-5 rounded-2xl border border-white/10 bg-white/5 font-bold text-xl backdrop-blur-md flex items-center gap-3">
             <span className="text-gray-500 line-through">৳1000</span> <span className="text-green-400">FREE Access</span>
          </div>
        </div>
      </section>

      {/* --- SSC Free Classes --- */}
      <section id="free-classes" className="py-24 container mx-auto px-4">
        <h2 className="text-4xl md:text-6xl font-black mb-12 uppercase tracking-tighter text-center">SSC Final <span className="text-blue-400">Boost</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {sscChapters.map((chapter, idx) => (
            <motion.div key={idx} whileHover={{ y: -10 }} className="bg-[#111827] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <div className="relative aspect-video group cursor-pointer overflow-hidden" onClick={() => setActiveVideo(chapter.videoId)}>
                <img src={chapter.img} alt={chapter.title} className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 flex items-center justify-center transition-all">
                  <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg transform group-hover:scale-110 transition-transform"><Play fill="currentColor" size={28} className="ml-1" /></div>
                </div>
              </div>
              <div className="p-7">
                <h3 className="text-2xl font-black mb-3">{chapter.title}</h3>
                <div className="flex flex-wrap gap-2 mb-6">
                  {chapter.topics.map((t, i) => <span key={i} className="text-[11px] bg-blue-500/10 px-3 py-1 rounded-full text-blue-300 border border-blue-500/20 font-semibold">{t}</span>)}
                </div>
                <div className="flex items-center justify-between pt-6 border-t border-white/10">
                   <div className="flex items-center gap-2 text-sm text-gray-400"><Clock size={16} /> {chapter.duration}</div>
                   <button onClick={() => setActiveVideo(chapter.videoId)} className="bg-blue-600 px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-blue-500 transition-all">Play Class <Play size={12} /></button>
                </div>
                <a href={chapter.noteUrl} className="mt-4 w-full flex items-center justify-center gap-2 py-3 bg-white/5 rounded-xl text-cyan-400 text-xs font-bold border border-cyan-500/20 hover:bg-white/10 transition-all">
                  <Download size={14} /> Download Lecture Note (PDF)
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* --- HSC Offline Batch Promo --- */}
      <section className="py-24 px-4 container mx-auto">
        <div className="bg-[#111827] rounded-[2rem] border border-white/10 overflow-hidden grid grid-cols-1 lg:grid-cols-2 shadow-2xl">
          <img src="https://lh3.googleusercontent.com/d/1JKGVpvC4xK92qywO-jkeEtBt_aA5Uu0x" alt="HSC Biology" className="w-full h-full object-cover" />
          <div className="p-8 md:p-16 flex flex-col justify-center">
            <div className="inline-block bg-orange-600 text-white text-[10px] font-black px-3 py-1 rounded-full mb-6 uppercase tracking-wider self-start">Admission Going On</div>
            <h2 className="text-3xl md:text-5xl font-black mb-2 text-gray-200">HSC 28 (SSC 26)</h2>
            <h2 className="text-4xl md:text-6xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">Biology Offline Batch</h2>
            <p className="text-gray-400 mb-8 text-lg">Academic & Admission Standard Preparation. The most informative and well-structured biology program in Bogura.</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                {["Weekly Exam", "Monthly Exam", "Hand Notes", "Smart Board Class", "Mnemonics", "Creative Shortcut"].map((f, i) => (
                    <div key={i} className="flex items-center gap-3 bg-[#0a0f18] border border-white/5 p-3 rounded-xl">
                        <CheckCircle2 className="text-green-500" size={16} /> <span className="font-bold text-sm text-gray-200">{f}</span>
                    </div>
                ))}
            </div>

            <div className="bg-gradient-to-r from-blue-900/40 to-indigo-900/40 border border-blue-500/30 rounded-2xl p-5 flex flex-col sm:flex-row justify-between items-center gap-4 mb-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-3xl -mr-16 -mt-16"></div>
                <div className="text-center sm:text-left relative z-10">
                    <p className="text-blue-400 text-[10px] font-bold uppercase tracking-widest mb-1">Class Starts</p>
                    <p className="text-2xl font-black text-white">7 June <span className="text-sm text-gray-400 font-medium">2026</span></p>
                </div>
                <div className="text-center sm:text-right relative z-10">
                    <p className="text-pink-500 text-[10px] font-bold uppercase tracking-widest mb-1">Limited Discount</p>
                    <p className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-orange-400">20% OFF</p>
                </div>
            </div>

            <a href={bookingUrl} target="_blank" rel="noreferrer" className="w-full bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-center text-lg flex items-center justify-center gap-2 transition-all shadow-lg shadow-blue-900/20">
                <CheckCircle2 size={20} /> Book Your Seat Now
            </a>
          </div>
        </div>
      </section>

      {/* --- Info Cards Section --- */}
      <section className="py-12 px-4 container mx-auto mb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="bg-[#111827] border border-white/5 p-6 rounded-2xl hover:border-blue-500/20 transition-colors">
                <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center mb-4 text-blue-500">
                    <Calendar size={20} />
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">Schedule</h3>
                <p className="text-gray-300 font-medium">Sun - Tues - Thurs</p>
                <p className="text-blue-400 font-bold">3:00 P.M.</p>
            </div>
            <div className="bg-[#111827] border border-white/5 p-6 rounded-2xl hover:border-green-500/20 transition-colors">
                <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center mb-4 text-green-500">
                    <MapPin size={20} />
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">Location</h3>
                <p className="text-gray-300 text-sm leading-relaxed">Khan House, Halima Mahal, Noor Masjid Lane, Jaleswaritola, Bogura.</p>
                <p className="text-gray-500 text-xs mt-2">(100 yards north of Goni Tower)</p>
            </div>
            <div className="bg-[#111827] border border-white/5 p-6 rounded-2xl hover:border-purple-500/20 transition-colors">
                <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center mb-4 text-purple-500">
                    <Video size={20} />
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">Online Facilities</h3>
                <p className="text-gray-400 text-sm mb-4">Backup recordings for every class and dedicated solving group.</p>
                <a href="#" className="text-blue-500 text-sm font-bold flex items-center gap-1 hover:underline">Free Resources <ExternalLink size={12} /></a>
            </div>
        </div>
      </section>

      {/* --- Footer (New Design) --- */}
      <footer className="py-20 text-center border-t border-white/5 bg-[#05080f]">
        <div className="relative inline-block mb-6">
            <div className="absolute inset-0 bg-blue-500/20 blur-xl rounded-full"></div>
            <img src={logoUrl} alt="Logo" className="relative w-28 h-28 md:w-36 md:h-36 mx-auto rounded-full border-2 border-white/10 bg-white p-2 object-contain" />
        </div>
        <h2 className="text-4xl md:text-5xl font-black text-white mb-2 tracking-tight">DR. RAFI <span className="text-blue-500 text-2xl md:text-3xl">MBBS</span></h2>
        <p className="text-blue-400 text-xl md:text-2xl font-black tracking-widest uppercase mb-8">RAFI'S SCIENCE CARE</p>
        <p className="text-gray-500 text-sm max-w-md mx-auto mb-10">Providing premium quality biology education for SSC and HSC students with a focus on conceptual clarity and exam performance.</p>
        
        <div className="flex justify-center gap-4 mb-12">
            <a href="tel:01798416968" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-all text-gray-400 hover:text-white border border-white/10 hover:border-blue-500">
                <Phone size={20} />
            </a>
            <a href={bookingUrl} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center hover:bg-blue-600 transition-all text-gray-400 hover:text-white border border-white/10 hover:border-blue-500">
                <ExternalLink size={20} />
            </a>
        </div>

        <p className="text-gray-600 text-xs">© 2024 Dr. Rafi's Science Care. All rights reserved.</p>
      </footer>

      {/* --- Video Modal --- */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm">
            <div className="relative w-full max-w-4xl bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              <button onClick={() => setActiveVideo(null)} className="absolute top-4 right-4 z-[110] bg-black/50 hover:bg-red-600 text-white p-2 rounded-full transition-colors border border-white/10">
                <X size={24} />
              </button>
              <Plyr
                source={{
                  type: 'video',
                  sources: [{ src: activeVideo, provider: 'youtube' }],
                }}
                options={{
                  autoplay: true,
                  youtube: { noCookie: true, rel: 0, showinfo: 0, modestbranding: 1, iv_load_policy: 3 }
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
