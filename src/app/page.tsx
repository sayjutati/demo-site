// src/app/page.tsx
import { MonitorPlay, MessageSquare, Mail, ExternalLink, ArrowRight, Paintbrush, Gamepad2, Camera } from 'lucide-react';

export default function DemoSite() {
  return (
    // 🟢 基本フォントをfont-notoに設定、全体の質感を向上
    <div className="w-full bg-black font-noto overflow-x-hidden text-gray-100 antialiased tracking-wide">
      
      {/* 🟢 ヘッダー (サイバーシステム風 / 完全日本語化) */}
      <header className="fixed top-0 left-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-cyan-500/50 shadow-[0_0_15px_rgba(34,211,238,0.2)]">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* 左側：システムロゴ */}
          <div className="flex items-center gap-3 text-cyan-400 font-cyber font-bold tracking-widest drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">
            <span className="text-xl">デモサイト基盤</span>
            <span className="text-xs border border-cyan-400/50 px-1 py-0.5 rounded-sm opacity-80 font-cyber">v1.0</span>
          </div>

          {/* 中央：ナビゲーション（各セクションへリンク） */}
          <nav className="hidden md:flex gap-8 text-xs tracking-widest text-cyan-100/70 font-cyber">
            <a href="#hero" className="hover:text-cyan-400 hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] transition-all">&gt; 01.導入</a>
            <a href="#about" className="hover:text-cyan-400 hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] transition-all">&gt; 02.自己紹介</a>
            <a href="#links" className="hover:text-cyan-400 hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] transition-all">&gt; 03.リンク</a>
            <a href="#works" className="hover:text-cyan-400 hover:drop-shadow-[0_0_8px_rgba(34,211,238,0.8)] transition-all">&gt; 04.実績</a>
          </nav>

          {/* 右側：ステータスインジケーター */}
          <div className="text-cyan-400 text-xs border border-cyan-500/50 px-3 py-1.5 bg-cyan-950/30 flex items-center gap-2 font-cyber">
            <div className="w-2.5 h-2.5 bg-cyan-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,211,238,1)]"></div>
            稼働中
          </div>
        </div>
      </header>

      <main className="pt-16"> {/* ヘッダー分の余白 */}
        
        {/* 1. 導入 */}
        <section id="hero" className="relative w-full min-h-screen flex items-center justify-center bg-black text-white overflow-hidden">
          <div className="absolute inset-0 z-0 opacity-40">
            {/* テキストを空文字に変更して無地に */}
            <img 
              src="https://via.placeholder.com/1920x1080/111111/dc2626?text=+" 
              alt="導入背景" 
              className="w-full h-full object-cover" 
            />
          </div>
          
          <div className="relative z-10 flex flex-col items-center justify-center px-4 text-center max-w-5xl animate-glitch-in">
            <div className="border-l-4 border-red-600 pl-6 text-left mb-8">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-4 text-white drop-shadow-[0_0_10px_rgba(220,38,38,0.8)]">
                <span className="font-cyber">表現の最前線</span><span className="text-red-600 font-cyber">へ</span>
              </h1>
              <p className="text-xl md:text-2xl font-bold text-gray-200 tracking-widest uppercase font-cyber">
                あなたの魅力を、Webで形にする。
              </p>
            </div>
            <p className="text-md md:text-lg text-gray-300 mb-12 max-w-2xl text-left leading-relaxed">
              ここは、クリエイター特化型Webサイト制作の可能性を示すデモンストレーション空間。
              あなたの思い描く「かっこいい」「かわいい」「美しい」世界観を、最新のWeb技術で形にします。
            </p>
            <div className="flex flex-col sm:flex-row gap-6 w-full justify-start">
              <a href="#contact" className="px-10 py-4 bg-red-700 hover:bg-red-600 text-white font-bold tracking-widest transition-all duration-300 border border-red-500 flex items-center justify-center gap-2 group hover:scale-105 hover:shadow-[0_0_30px_rgba(220,38,38,0.6)]">
                <Paintbrush size={20} className="group-hover:rotate-12 transition-transform" />
                制作を依頼する
              </a>
            </div>
          </div>
        </section>

        {/* 2. 自己紹介 */}
        <section id="about" className="w-full min-h-screen flex items-center py-20 bg-pink-50 text-purple-900 relative">
          <div className="w-full max-w-5xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-extrabold text-pink-500 tracking-wider drop-shadow-sm mb-4">
                🎀 私について Me 🎀
              </h2>
              <p className="text-lg text-purple-400 font-bold">あなただけの「かわいい」を詰め込んで</p>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-center gap-12">
              <div className="w-full md:w-1/2 flex justify-center hover:rotate-2 transition-transform">
                <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-8 border-pink-200 shadow-[0_0_30px_rgba(244,114,182,0.4)] bg-white transition-shadow duration-500 hover:shadow-[0_0_50px_rgba(244,114,182,0.7)]">
                  <img 
                    src="https://via.placeholder.com/600x600/fbcfe8/9333ea?text=あ" 
                    alt="a" 
                    className="w-full h-full object-cover" 
                  />
                </div>
              </div>
              <div className="w-full md:w-1/2 bg-white p-10 md:p-12 rounded-3xl shadow-lg border-2 border-purple-100 border-dashed hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <h3 className="text-2xl font-bold mb-6 text-purple-600 border-b-2 border-pink-200 pb-3 flex items-center gap-3">
                  <span className="text-pink-400">✨</span> クリエイター特化のWeb制作
                </h3>
                <p className="text-purple-800 leading-relaxed mb-4 font-medium">
                  VTuberさんやイラストレーターさんなど、個人で活動するクリエイター様を対象に、名刺代わりとなるポートフォリオサイトを制作しています！
                </p>
                <p className="text-purple-800 leading-relaxed font-medium">
                  ふんわりパステルなデザインから、ポップで元気なデザインまで、あなたのキャラクター性にぴったりのサイトをお仕立てします。
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. 公式リンク */}
        <section id="links" className="w-full min-h-screen flex items-center py-20 bg-blue-950 text-yellow-100 relative border-y-4 border-yellow-600">
          <div className="absolute inset-0 opacity-15" style={{ backgroundImage: 'radial-gradient(circle at center, #eab308 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }}></div>
          
          <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="text-center mb-16 flex flex-col items-center">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-yellow-500 mb-3 tracking-[0.4em]">
                御案内
              </h2>
              <div className="w-16 h-1 bg-yellow-600 mt-4 mb-3"></div>
              <p className="text-yellow-200/70 font-serif tracking-widest text-sm uppercase">Official Links</p>
            </div>

            {/* ボタンを2列配置(PC時)にしてスッキリ見せる */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {/* YouTube */}
              <a href="#" className="group">
                <div className="flex items-center justify-between p-7 bg-blue-900/50 border border-yellow-700/50 group-hover:bg-yellow-600 group-hover:border-yellow-400 transition-all duration-300 relative overflow-hidden shadow-lg group-hover:shadow-[0_0_20px_rgba(234,179,8,0.5)] h-full">
                  <div className="absolute left-0 top-0 bottom-0 w-2 bg-yellow-500 scale-y-0 group-hover:scale-y-100 transition-transform origin-bottom duration-300"></div>
                  <div className="flex items-center gap-4 pl-4">
                    <MonitorPlay className="text-yellow-500 w-8 h-8 transition-colors group-hover:text-blue-950" />
                    <span className="text-lg md:text-xl font-serif tracking-widest text-yellow-50 group-hover:text-blue-950 transition-colors">活動絵巻 (YouTube)</span>
                  </div>
                  <ArrowRight className="text-yellow-700 group-hover:text-blue-950 group-hover:translate-x-2 transition-all w-6 h-6" />
                </div>
              </a>
              
              {/* X / Twitter */}
              <a href="#" className="group">
                <div className="flex items-center justify-between p-7 bg-blue-900/50 border border-yellow-700/50 group-hover:bg-yellow-600 group-hover:border-yellow-400 transition-all duration-300 relative overflow-hidden shadow-lg group-hover:shadow-[0_0_20px_rgba(234,179,8,0.5)] h-full">
                  <div className="absolute left-0 top-0 bottom-0 w-2 bg-yellow-500 scale-y-0 group-hover:scale-y-100 transition-transform origin-bottom duration-300"></div>
                  <div className="flex items-center gap-4 pl-4">
                    <MessageSquare className="text-yellow-500 w-8 h-8 transition-colors group-hover:text-blue-950" />
                    <span className="text-lg md:text-xl font-serif tracking-widest text-yellow-50 group-hover:text-blue-950 transition-colors">瓦版 (X / Twitter)</span>
                  </div>
                  <ArrowRight className="text-yellow-700 group-hover:text-blue-950 group-hover:translate-x-2 transition-all w-6 h-6" />
                </div>
              </a>

              {/* Twitch (Gamepad2で代用) */}
              <a href="#" className="group">
                <div className="flex items-center justify-between p-7 bg-blue-900/50 border border-yellow-700/50 group-hover:bg-yellow-600 group-hover:border-yellow-400 transition-all duration-300 relative overflow-hidden shadow-lg group-hover:shadow-[0_0_20px_rgba(234,179,8,0.5)] h-full">
                  <div className="absolute left-0 top-0 bottom-0 w-2 bg-yellow-500 scale-y-0 group-hover:scale-y-100 transition-transform origin-bottom duration-300"></div>
                  <div className="flex items-center gap-4 pl-4">
                    <Gamepad2 className="text-yellow-500 w-8 h-8 transition-colors group-hover:text-blue-950" />
                    <span className="text-lg md:text-xl font-serif tracking-widest text-yellow-50 group-hover:text-blue-950 transition-colors">生配信 (Twitch)</span>
                  </div>
                  <ArrowRight className="text-yellow-700 group-hover:text-blue-950 group-hover:translate-x-2 transition-all w-6 h-6" />
                </div>
              </a>

              {/* Instagram (Cameraで代用) */}
              <a href="#" className="group">
                <div className="flex items-center justify-between p-7 bg-blue-900/50 border border-yellow-700/50 group-hover:bg-yellow-600 group-hover:border-yellow-400 transition-all duration-300 relative overflow-hidden shadow-lg group-hover:shadow-[0_0_20px_rgba(234,179,8,0.5)] h-full">
                  <div className="absolute left-0 top-0 bottom-0 w-2 bg-yellow-500 scale-y-0 group-hover:scale-y-100 transition-transform origin-bottom duration-300"></div>
                  <div className="flex items-center gap-4 pl-4">
                    <Camera className="text-yellow-500 w-8 h-8 transition-colors group-hover:text-blue-950" />
                    <span className="text-lg md:text-xl font-serif tracking-widest text-yellow-50 group-hover:text-blue-950 transition-colors">寫眞館 (Instagram)</span>
                  </div>
                  <ArrowRight className="text-yellow-700 group-hover:text-blue-950 group-hover:translate-x-2 transition-all w-6 h-6" />
                </div>
              </a>
            </div>
          </div>
        </section>

        {/* 4. 実績集 */}
        <section id="works" className="w-full min-h-screen flex items-center py-20 bg-white text-red-900 relative">
          <div className="w-full max-w-6xl mx-auto px-4 sm:px-6">
            <div className="flex flex-col items-center mb-20">
              <h2 className="text-4xl md:text-5xl font-black text-red-700 tracking-widest mb-5 border-4 border-red-700 p-5 relative">
                <span className="absolute -top-3 -left-3 w-6 h-6 bg-red-700 rounded-full"></span>
                <span className="absolute -top-3 -right-3 w-6 h-6 bg-red-700 rounded-full"></span>
                <span className="absolute -bottom-3 -left-3 w-6 h-6 bg-red-700 rounded-full"></span>
                <span className="absolute -bottom-3 -right-3 w-6 h-6 bg-red-700 rounded-full"></span>
                制作実績
              </h2>
              <p className="text-red-500 font-bold tracking-widest uppercase text-sm">Gallery & Works</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div key={item} className="group cursor-pointer transform hover:-translate-y-2 hover:rotate-1 transition-all duration-300">
                  <div className="relative w-full aspect-video overflow-hidden border-2 border-red-800 mb-5 bg-red-50 p-2.5 shadow-md transition-shadow group-hover:shadow-xl group-hover:border-red-600">
                    <div className="w-full h-full overflow-hidden relative">
                      {/* テキストを空文字に変更して無地に */}
                      <img 
                        src={`https://via.placeholder.com/800x450/fee2e2/b91c1c?text=+`} 
                        alt={`制作実績 ${item}`} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                      />
                      <div className="absolute inset-0 bg-red-900/0 group-hover:bg-red-900/30 transition-colors duration-300 flex items-center justify-center">
                        <ExternalLink className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-12 h-12 drop-shadow-lg" />
                      </div>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-red-950 text-center tracking-wide">プロジェクト集 {item}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. お問い合わせ */}
        <section id="contact" className="w-full min-h-screen flex items-center py-20 bg-zinc-950 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-lime-500/15 rounded-full blur-[140px] pointer-events-none"></div>
          <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-orange-500/15 rounded-full blur-[140px] pointer-events-none"></div>

          <div className="w-full max-w-3xl mx-auto px-4 sm:px-6 relative z-10 text-center">
            <h2 className="text-5xl md:text-6xl font-black mb-8 text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-lime-200 drop-shadow-[0_0_15px_rgba(163,230,53,0.7)] uppercase italic tracking-wider font-cyber">
              接続拠点
            </h2>
            <p className="text-lg md:text-xl text-lime-100/80 mb-14 font-cyber tracking-wide leading-relaxed">
              &gt; STATUS: 正常稼働中 <br/>
              &gt; あなたのプロジェクトに、最高の拡張機能を実装します。
            </p>

            <div className="p-1.5 bg-gradient-to-r from-lime-500 to-orange-500 rounded-2xl mb-8 group hover:animate-neon-pulse transition-all duration-300">
              <div className="bg-zinc-900 p-10 md:p-14 rounded-xl flex flex-col items-center border border-lime-500/20 group-hover:border-lime-400 transition-colors">
                <Mail className="text-orange-400 w-16 h-16 mb-7 drop-shadow-[0_0_12px_rgba(251,146,60,0.9)] animate-pulse" />
                <h3 className="text-2xl font-bold text-white mb-5 tracking-wide">お問い合わせフォーム</h3>
                <p className="text-gray-400 mb-10 max-w-md leading-relaxed font-medium">
                  「こんなサイト作れる？」「ライトプランで何ができる？」など、まずはお気軽にご相談ください。
                </p>
                <a 
                  href="#" 
                  className="w-full md:w-auto px-12 py-5 bg-orange-500 hover:bg-orange-400 text-zinc-950 font-black text-xl tracking-widest rounded transition-all duration-300 shadow-[0_0_20px_rgba(249,115,22,0.5)] hover:shadow-[0_0_40px_rgba(249,115,22,1)] hover:scale-105"
                >
                  メッセージ送信
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 🟢 フッター */}
      <footer className="w-full bg-black border-t border-cyan-500/30 py-10 font-cyber relative overflow-hidden">
        <div className="absolute inset-0 opacity-15" style={{ backgroundImage: 'radial-gradient(circle at center, #06b6d4 1.2px, transparent 1.2px)', backgroundSize: '18px 18px' }}></div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center justify-between gap-7 text-cyan-600 text-xs tracking-widest font-cyber">
          <div className="flex items-center gap-4 border border-cyan-800/50 bg-cyan-950/20 px-4 py-2 rounded-sm">
            <span className="w-2.5 h-2.5 bg-cyan-600 block rounded-full animate-pulse shadow-[0_0_8px_rgba(6,182,212,0.7)]"></span>
            <p>&copy; 2026 クリエイターWeb制作所. システム基盤 稼働中.</p>
          </div>
          <div className="flex gap-6 border border-cyan-800 bg-cyan-950/40 px-5 py-2.5 rounded-sm">
            <span>[ コアシステム: 正常 ]</span>
            <span>[ ネットワーク: 安定 ]</span>
          </div>
        </div>
      </footer>

    </div>
  );
}