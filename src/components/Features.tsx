import { ShieldCheck, Syringe, Leaf } from 'lucide-react';

const features = [
  {
    icon: ShieldCheck,
    number: '01',
    title: '長期間の衛生維持',
    subtitle: '1回の処置で対応',
    desc: '注射式処置1回で、長期間にわたる衛生状態の維持を実現。ドライアイスの定期補充が不要となり、安置コストと手間を大幅に削減します。火葬待機が長期化しても、ご遺体の状態を適切に保つことができます。',
    img: 'https://images.pexels.com/photos/3938022/pexels-photo-3938022.jpeg?auto=compress&cs=tinysrgb&w=800',
    highlights: ['火葬待機の長期化に対応', 'ドライアイス不要', 'コスト削減'],
  },
  {
    icon: ShieldCheck,
    number: '02',
    title: '安全性の確保',
    subtitle: '非ホルムアルデヒド処方',
    desc: 'ホルムアルデヒドを一切使用しない独自処方を採用。施術する葬儀スタッフ、立ち会うご家族、そして環境への影響を最小限に抑えた、安心して使用できる処置剤です。',
    img: 'https://images.pexels.com/photos/5863391/pexels-photo-5863391.jpeg?auto=compress&cs=tinysrgb&w=800',
    highlights: ['発がん性物質ゼロ', '作業者の安全を守る', '環境負荷が低い'],
  },
  {
    icon: Syringe,
    number: '03',
    title: '簡便な処置',
    subtitle: '注射型で現場の負担を軽減',
    desc: '特別な設備や大掛かりな準備は不要。通常の注射処置と同じ手順で施術できるため、新たな設備投資なしに現場に導入できます。スタッフへの教育コストも最小限に抑えられます。',
    img: 'https://images.pexels.com/photos/3825539/pexels-photo-3825539.jpeg?auto=compress&cs=tinysrgb&w=800',
    highlights: ['特別設備不要', '短時間で処置完了', '教育コストが低い'],
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 bg-green-950">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-green-800/50 border border-green-700/50 rounded-full px-4 py-1.5 mb-5">
            <Leaf className="w-3.5 h-3.5 text-green-400" />
            <span className="text-green-300 text-xs font-medium tracking-widest uppercase">
              3つの特長
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-white font-semibold mb-4">
            グリーンエンバーミングが
            <br className="hidden sm:block" />
            選ばれる理由
          </h2>
          <p className="text-green-300/60 text-base max-w-xl mx-auto">
            現場のニーズに応えた、安全・簡便・効果的な3つの特長
          </p>
        </div>

        <div className="space-y-8">
          {features.map((feature, index) => (
            <div
              key={feature.number}
              className={`flex flex-col ${
                index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'
              } gap-0 rounded-3xl overflow-hidden bg-green-900/40 border border-green-800/50 hover:border-green-700/60 transition-colors`}
            >
              {/* Image */}
              <div className="md:w-2/5 h-56 md:h-auto relative overflow-hidden">
                <img
                  src={feature.img}
                  alt={feature.title}
                  className="w-full h-full object-cover opacity-70 hover:opacity-90 transition-opacity duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-950/60 to-transparent" />
                <div className="absolute top-4 left-4 w-12 h-12 rounded-2xl bg-green-500/20 border border-green-400/30 flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-green-400" />
                </div>
              </div>

              {/* Content */}
              <div className="md:w-3/5 p-8 md:p-10 flex flex-col justify-center">
                <div className="text-green-500/40 font-mono text-5xl font-bold leading-none mb-4 select-none">
                  {feature.number}
                </div>
                <h3 className="text-white text-2xl font-semibold mb-1">{feature.title}</h3>
                <p className="text-green-400 text-sm font-medium mb-4">{feature.subtitle}</p>
                <p className="text-green-200/60 text-sm leading-relaxed mb-6">{feature.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {feature.highlights.map((h) => (
                    <span
                      key={h}
                      className="inline-flex items-center gap-1.5 bg-green-500/10 border border-green-500/20 text-green-300 text-xs px-3 py-1.5 rounded-full"
                    >
                      <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
