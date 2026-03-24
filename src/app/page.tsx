import { MonitorPlay, MessageSquare, Mail, ExternalLink, ArrowRight, Paintbrush } from 'lucide-react';

export default function DemoSite() {
  return (
    <div className="w-full bg-black font-sans overflow-x-hidden text-gray-100">
      
      {/* 🟢 ヘッダー (サイバーシステム風) */}
      <header className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-cyan-500/50 shadow-[0_0_15px_rgba(34,211,238,0.15)]">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between font-mono">
          {/* 左側：システムロゴ */}
          <div className="flex items-center gap-3 text-cyan-400 font-bold tracking-widest drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">
            <span className="text-xl">SYS_DEMO</span>
            <span className="text-xs border border-cyan-400/50 px-1 py-0.5 rounded-sm opacity-80">v1.0</span>
          </div>

          {/* 中央：ナビゲーション（PCのみ表示） */}
          <nav className="hidden md:flex gap-8 text-xs tracking-widest text-cyan-100/60">
            <a href="#" className="hover:text-cyan-400 hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] transition-all">&gt; 01.HERO</a>
            <a href="#" className="hover:text-cyan-400 hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] transition-all">&gt; 02.ABOUT</a>
            <a href="#" className="hover:text-cyan-400 hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] transition-all">&gt; 03.LINKS</a>
            <a href="#" className="hover:text-cyan-400 hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] transition-all">&gt; 04.WORKS</a>
          </nav>

          {/* 右側：ステータスインジケーター */}
          <div className="text-cyan-400 text-xs border border-cyan-500/50 px-3 py-1.5 bg-cyan-950/30 flex items-center gap-2">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,211,238,1)]"></div>
            ONLINE
          </div>
        </div>
      </header>

      <main>
        {/* 1. Hero Section (かっこいい系 / 赤黒) */}
        <section className="relative w-full min-h-screen flex items-center justify-center bg-black text-white overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-30">
            <img 
              src="https://via.placeholder.com/1920x1080/111111/dc2626?text=Cool+Dark+Background" 
              alt="Hero Background" 
              className="w-full h-full object-cover" 
            />
          </div>
          <div className="relative z-10 flex flex-col items-center justify-center px-4 text-center max-w-5xl">
            <div className="border-l-4 border-red-600 pl-6 text-left mb-8">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-4 text-white drop-shadow-[0_0_10px_rgba(220,38,38,0.8)]">
                DEMO<span className="text-red-600">SITE</span>
              </h1>
              <p className="text-xl md:text-2xl font-bold text-gray-300 tracking-widest uppercase">
                クリエイターの数だけ、世界がある。
              </p>
            </div>
            <p className="text-md md:text-lg text-gray-400 mb-12 max-w-2xl text-left">
              ここは、Webサイト制作の可能性を示すデモンストレーション空間。
              あなたの思い描く「かっこいい」「かわいい」「美しい」を、最新のWeb技術で形にします。
            </p>
            <div className="flex flex-col sm:flex-row gap-6 w-full justify-start">
              <a href="#contact" className="px-10 py-4 bg-red-700 hover:bg-red-600 text-white font-bold tracking-widest transition-all duration-300 border border-red-500 flex items-center justify-center gap-2">
                <Paintbrush size={20} />
                制作を依頼する
              </a>
            </div>
          </div>
        </section>

        {/* 2. About Section (かわいい系 / ピンク紫) */}
        <section className="w-full min-h-screen flex items-center py-16 bg-pink-50 text-purple-900 relative">
          <div className="w-full max-w-5xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-extrabold text-pink-500 tracking-wider drop-shadow-sm mb-4">
                🎀 About Me 🎀
              </h2>
              <p className="text-lg text-purple-400 font-bold">あなただけの「かわいい」を詰め込んで</p>
            </div>
            <div className="flex flex-col md:flex-row items-center justify-center gap-12">
              <div className="w-full md:w-1/2 flex justify-center">
                <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-8 border-pink-200 shadow-[0_0_30px_rgba(244,114,182,0.3)] bg-white">
                  <img 
                    src="https://via.placeholder.com/600x600/fbcfe8/9333ea?text=Cute+Profile" 
                    alt="Profile" 
                    className="w-full h-full object-cover" 
                  />
                </div>
              </div>
              <div className="w-full md:w-1/2 bg-white/80 backdrop-blur-sm p-8 md:p-10 rounded-3xl shadow-xl border-2 border-purple-100 border-dashed">
                <h3 className="text-2xl font-bold mb-6 text-purple-600 border-b-2 border-pink-200 pb-2">
                  クリエイター特化のWeb制作
                </h3>
                <p className="text-purple-800 leading-relaxed mb-4 font-medium">
                  VTuberさんやイラストレーターさんなど、個人で活動するクリエイター様を対象に、名刺代わりとなるポートフォリオサイトを制作しています！
                </p>
                <p className="text-purple-800 leading-relaxed font-medium">
                  ふんわりパステルなデザインから、ポップで元気なデザインまで、あなたのキャラクター性にぴったりのサイトをお仕立てします✨
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Links Section (和風 / 黄色青) */}
        <section className="w-full min-h-screen flex items-center py-16 bg-blue-950 text-yellow-100 relative border-y-4 border-yellow-600">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at center, #eab308 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
          <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-yellow-500 mb-2 tracking-[0.3em]">
                御案内
              </h2>
              <div className="w-12 h-1 bg-yellow-600 mx-auto mt-4 mb-2"></div>
              <p className="text-yellow-200/70 font-serif tracking-widest text-sm">OFFICIAL LINKS</p>
            </div>
            <div className="flex flex-col gap-6">
              <a href="#" className="group">
                <div className="flex items-center justify-between p-6 bg-blue-900/50 border border-yellow-600/50 hover:bg-blue-900 hover:border-yellow-400 transition-all duration-300 relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-2 bg-yellow-500 scale-y-0 group-hover:scale-y-100 transition-transform origin-bottom"></div>
                  <div className="flex items-center gap-6 pl-4">
                    <MonitorPlay className="text-yellow-500 w-8 h-8" />
                    <span className="text-xl md:text-2xl font-serif tracking-widest text-yellow-50">活動絵巻 (YouTube)</span>
                  </div>
                  <ArrowRight className="text-yellow-600 group-hover:text-yellow-400 group-hover:translate-x-2 transition-all w-6 h-6" />
                </div>
              </a>
              <a href="#" className="group">
                <div className="flex items-center justify-between p-6 bg-blue-900/50 border border-yellow-600/50 hover:bg-blue-900 hover:border-yellow-400 transition-all duration-300 relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-2 bg-yellow-500 scale-y-0 group-hover:scale-y-100 transition-transform origin-bottom"></div>
                  <div className="flex items-center gap-6 pl-4">
                    <MessageSquare className="text-yellow-500 w-8 h-8" />
                    <span className="text-xl md:text-2xl font-serif tracking-widest text-yellow-50">瓦版 (X / Twitter)</span>
                  </div>
                  <ArrowRight className="text-yellow-600 group-hover:text-yellow-400 group-hover:translate-x-2 transition-all w-6 h-6" />
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* 4. Gallery Section (中華風 / 赤白) */}
        <section className="w-full min-h-screen flex items-center py-16 bg-white text-red-900 relative">
          <div className="w-full max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col items-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black text-red-700 tracking-widest mb-4 border-4 border-red-700 p-4 relative">
                <span className="absolute -top-2 -left-2 w-4 h-4 bg-red-700"></span>
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-red-700"></span>
                <span className="absolute -bottom-2 -left-2 w-4 h-4 bg-red-700"></span>
                <span className="absolute -bottom-2 -right-2 w-4 h-4 bg-red-700"></span>
                制作実績
              </h2>
              <p className="text-red-500 font-bold tracking-widest">GALLERY & WORKS</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div key={item} className="group cursor-pointer">
                  <div className="relative w-full aspect-video overflow-hidden border-2 border-red-800 mb-4 bg-red-50 p-2">
                    <div className="w-full h-full overflow-hidden relative">
                      <img 
                        src={`https://via.placeholder.com/800x450/fee2e2/b91c1c?text=Work+${item}`} 
                        alt={`制作実績 ${item}`} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                      />
                      <div className="absolute inset-0 bg-red-900/0 group-hover:bg-red-900/30 transition-colors duration-300 flex items-center justify-center">
                        <ExternalLink className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-10 h-10 drop-shadow-md" />
                      </div>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-red-800 text-center">プロジェクト {item}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Contact Section (ネオン系 / 黄緑オレンジ) */}
        <section id="contact" className="w-full min-h-screen flex items-center py-16 bg-zinc-950 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-lime-500/20 rounded-full blur-[120px] pointer-events-none"></div>
          <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-orange-500/20 rounded-full blur-[120px] pointer-events-none"></div>
          <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 relative z-10 text-center">
            <h2 className="text-5xl md:text-6xl font-black mb-6 text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-lime-200 drop-shadow-[0_0_15px_rgba(163,230,53,0.5)] uppercase italic tracking-wider">
              Access Point
            </h2>
            <p className="text-lg text-lime-100/70 mb-12 font-mono">
              &gt; STATUS: ONLINE <br/>
              &gt; 依頼・見積もりのご相談はこちらから
            </p>
            <div className="p-1 bg-gradient-to-r from-lime-500 to-orange-500 rounded-xl mb-8">
              <div className="bg-zinc-900 p-8 md:p-12 rounded-lg flex flex-col items-center">
                <Mail className="text-orange-400 w-16 h-16 mb-6 drop-shadow-[0_0_10px_rgba(251,146,60,0.8)]" />
                <h3 className="text-2xl font-bold text-white mb-4">お問い合わせフォーム</h3>
                <p className="text-gray-400 mb-8 max-w-md">
                  「こんなサイト作れる？」「料金はどれくらい？」など、まずはお気軽にご相談ください。
                </p>
                <a 
                  href="#" 
                  className="w-full md:w-auto px-12 py-4 bg-orange-500 hover:bg-orange-400 text-zinc-950 font-black text-lg tracking-widest rounded transition-all duration-300 shadow-[0_0_20px_rgba(249,115,22,0.4)] hover:shadow-[0_0_30px_rgba(249,115,22,0.8)]"
                >
                  MESSAGE SEND
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 🟢 フッター (サイバーコンソール風) */}
      <footer className="w-full bg-black border-t border-cyan-500/30 py-8 font-mono relative overflow-hidden">
        {/* 背景のドット装飾 */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at center, #06b6d4 1px, transparent 1px)', backgroundSize: '16px 16px' }}></div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 text-cyan-600 text-xs tracking-widest">
          <div className="flex items-center gap-4">
            <span className="w-2 h-2 bg-cyan-600 block"></span>
            <p>&copy; 2026 SYS_DEMO. ALL RIGHTS RESERVED.</p>
          </div>
          <div className="flex gap-6 border border-cyan-800 bg-cyan-950/20 px-4 py-2">
            <span>[ SYSTEM_CORE: OK ]</span>
            <span>[ NETWORK: STABLE ]</span>
          </div>
        </div>
      </footer>

    </div>
  );
}