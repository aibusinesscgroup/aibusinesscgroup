export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/707915/pexels-photo-707915.jpeg?auto=compress&cs=tinysrgb&w=1600"
          alt="静かな自然"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-green-950/85 via-green-900/75 to-green-800/60" />
      </div>

      {/* Decorative leaf pattern */}
      <div className="absolute top-0 right-0 w-96 h-96 opacity-10">
        <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M200 20 C300 20 380 100 380 200 C380 300 300 380 200 380 C100 380 20 300 20 200 C20 100 100 20 200 20Z" fill="white"/>
          <path d="M200 60 C280 60 340 120 340 200 C340 280 280 340 200 340 C120 340 60 280 60 200 C60 120 120 60 200 60Z" fill="none" stroke="white" strokeWidth="2"/>
        </svg>
      </div>

      <div className="relative max-w-6xl mx-auto px-6 pt-24 pb-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-green-500/20 border border-green-400/30 rounded-full px-4 py-1.5 mb-8">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-green-200 text-xs font-medium tracking-widest uppercase">
              Green Embalming
            </span>
          </div>

          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-white font-semibold leading-tight mb-6">
            急がされない
            <br />
            <span className="text-green-300">お別れ</span>を支える、
            <br />
            新しいインフラ
          </h1>

          <p className="text-green-100/80 text-lg md:text-xl leading-relaxed mb-10 max-w-xl">
            高齢化が進む日本で、火葬場・安置施設の逼迫が深刻化しています。
            国産・非ホルムアルデヒド型の注射式グリーンエンバーミングが、
            遺体の尊厳と衛生を長期にわたって守ります。
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center bg-green-500 hover:bg-green-400 text-white font-medium px-8 py-4 rounded-full transition-all duration-200 shadow-lg shadow-green-900/30 hover:shadow-green-900/50 hover:-translate-y-0.5"
            >
              導入相談はこちら
            </a>
            <a
              href="#problem"
              className="inline-flex items-center justify-center border border-white/30 hover:border-white/60 text-white font-medium px-8 py-4 rounded-full transition-all duration-200 hover:bg-white/10"
            >
              詳しく見る
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl">
          {[
            { value: '2040年', label: '死亡者数', sub: '約166万人に達する見込み' },
            { value: '非ホルムアルデヒド', label: '安全な処置剤', sub: '国産技術で開発' },
            { value: '1回', label: '処置で長期保存', sub: 'ドライアイス不要' },
          ].map((stat) => (
            <div
              key={stat.value}
              className="bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-5"
            >
              <div className="text-green-300 font-semibold text-lg mb-1">{stat.value}</div>
              <div className="text-white text-sm font-medium">{stat.label}</div>
              <div className="text-green-200/60 text-xs mt-1">{stat.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60">
        <span className="text-white/60 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/60 to-transparent" />
      </div>
    </section>
  );
}
