import { Linkedin } from 'lucide-react';

const members = [
  {
    name: '田中 誠一',
    role: '代表取締役 / 薬学博士',
    bio: '大手製薬会社での20年以上の研究開発経験を経て起業。非ホルムアルデヒド型保存剤の開発に専念し、国内外で特許を取得。',
    img: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg?auto=compress&cs=tinysrgb&w=400',
    tags: ['薬学', '保存剤開発', '特許取得'],
  },
  {
    name: '佐藤 美奈',
    role: '最高執行責任者 / 葬儀業界出身',
    bio: '葬儀社での15年のキャリアを持ち、現場の課題を熟知。安置・衛生管理の実務経験から、実践的な製品設計に貢献。',
    img: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400',
    tags: ['葬儀実務', 'オペレーション', '顧客教育'],
  },
  {
    name: '山本 健太',
    role: '最高技術責任者 / 医療工学',
    bio: '医療機器メーカーにて注射デバイスの設計・認証を担当。安全で使いやすい処置デバイスの開発をリード。',
    img: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&w=400',
    tags: ['医療機器', 'デバイス設計', '品質管理'],
  },
];

export default function Team() {
  return (
    <section id="team" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-green-50 border border-green-200 rounded-full px-4 py-1.5 mb-5">
            <span className="text-green-700 text-xs font-medium tracking-widest uppercase">
              Team
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-green-950 font-semibold mb-4">
            専門家チームが
            <br className="hidden sm:block" />
            課題に取り組んでいます
          </h2>
          <p className="text-green-800/60 text-base max-w-xl mx-auto">
            薬学・葬儀・医療工学の専門家が集まり、日本のお別れインフラを支える技術を開発しています。
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {members.map((member) => (
            <div
              key={member.name}
              className="group rounded-3xl overflow-hidden bg-green-50 border border-green-100 hover:border-green-300 hover:shadow-xl hover:shadow-green-100 transition-all duration-300"
            >
              {/* Photo */}
              <div className="relative h-64 overflow-hidden">
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-green-950/50 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-green-950 text-lg font-semibold">{member.name}</h3>
                  <p className="text-green-600 text-xs font-medium mt-0.5">{member.role}</p>
                </div>
                <p className="text-green-800/60 text-sm leading-relaxed mb-4">{member.bio}</p>
                <div className="flex flex-wrap gap-1.5">
                  {member.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-green-100 text-green-700 px-2.5 py-1 rounded-full"
                    >
                      {tag}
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
