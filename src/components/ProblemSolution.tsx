import { TrendingUp, Flame, Clock, Snowflake, AlertTriangle, CheckCircle2 } from 'lucide-react';

const problems = [
  {
    icon: TrendingUp,
    title: '死亡者数の急増',
    desc: '2040年には年間死亡者数が約166万人に達すると推計。現在のインフラでは対応限界が近づいています。',
  },
  {
    icon: Flame,
    title: '火葬場・安置施設の逼迫',
    desc: '都市部を中心に火葬待機が数日〜1週間以上となるケースも増加。安置施設の空き不足が深刻化しています。',
  },
  {
    icon: Clock,
    title: '安置期間の長期化',
    desc: '待機期間の長期化により、遺体の衛生管理と尊厳の維持が困難になっています。ご遺族への精神的負担も増大。',
  },
  {
    icon: Snowflake,
    title: 'ドライアイスの課題',
    desc: '従来のドライアイスによる安置は手間・コスト・CO₂排出量の問題があり、長期間の使用は限界があります。',
  },
  {
    icon: AlertTriangle,
    title: 'ホルムアルデヒドの危険性',
    desc: '従来のエンバーミング剤に含まれるホルムアルデヒドは発がん性があり、作業者・家族・環境への影響が懸念されています。',
  },
];

const solutions = [
  {
    icon: CheckCircle2,
    title: '1回の処置で長期保存',
    desc: '注射式処置1回で遺体の腐敗を長期間抑制。ドライアイスの継続補充が不要になります。',
  },
  {
    icon: CheckCircle2,
    title: '非ホルムアルデヒドで安全',
    desc: 'ホルムアルデヒドを使用しない独自処方。作業者・ご遺族・環境への安全性を確保しています。',
  },
  {
    icon: CheckCircle2,
    title: '注射型で簡便な処置',
    desc: '特別な設備不要。通常の注射処置と同様の手順で施術でき、現場の負担を大幅に軽減します。',
  },
  {
    icon: CheckCircle2,
    title: '国産・環境配慮技術',
    desc: '日本国内で開発・製造。品質管理が徹底されており、環境負荷の少ない成分を採用しています。',
  },
];

export default function ProblemSolution() {
  return (
    <section id="problem" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 rounded-full px-4 py-1.5 mb-5">
            <span className="text-green-700 text-xs font-medium tracking-widest uppercase">
              課題と解決策
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-green-950 font-semibold mb-4">
            日本の「お別れインフラ」が
            <br className="hidden sm:block" />
            直面する課題
          </h2>
          <p className="text-green-800/60 text-base max-w-xl mx-auto">
            超高齢社会が加速する中、従来の安置・衛生管理の限界が見えてきました。
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Problems */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-px bg-red-300" />
              <h3 className="text-red-700 font-semibold text-sm uppercase tracking-widest">
                現状の課題
              </h3>
            </div>
            <div className="space-y-4">
              {problems.map((p) => (
                <div
                  key={p.title}
                  className="flex gap-4 p-5 rounded-2xl bg-red-50/60 border border-red-100 hover:border-red-200 transition-colors"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
                    <p.icon className="w-5 h-5 text-red-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-red-900 text-sm mb-1">{p.title}</h4>
                    <p className="text-red-800/60 text-sm leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Solutions */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-px bg-green-400" />
              <h3 className="text-green-700 font-semibold text-sm uppercase tracking-widest">
                グリーンエンバーミングの解決策
              </h3>
            </div>
            <div className="space-y-4">
              {solutions.map((s) => (
                <div
                  key={s.title}
                  className="flex gap-4 p-5 rounded-2xl bg-green-50 border border-green-100 hover:border-green-300 transition-colors"
                >
                  <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                    <s.icon className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-green-900 text-sm mb-1">{s.title}</h4>
                    <p className="text-green-800/60 text-sm leading-relaxed">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-8 p-6 rounded-2xl bg-gradient-to-br from-green-700 to-green-900 text-white">
              <p className="text-green-100/80 text-sm mb-4">
                葬儀社・病院・介護施設・自治体の皆様へ。導入に関するご相談を受け付けております。
              </p>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-white text-green-800 font-semibold text-sm px-6 py-3 rounded-full hover:bg-green-50 transition-colors"
              >
                導入相談はこちら
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
