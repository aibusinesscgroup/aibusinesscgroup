import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { supabase, type InquiryInsert } from '../lib/supabase';

const orgTypes = ['葬儀社', '病院・クリニック', '介護施設', '自治体', 'その他'];

type FormData = InquiryInsert;

const initialForm: FormData = {
  organization_name: '',
  organization_type: '',
  contact_name: '',
  email: '',
  phone: '',
  message: '',
};

export default function ContactForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    const { error } = await supabase.from('inquiries').insert([form]);

    if (error) {
      setStatus('error');
      setErrorMsg('送信に失敗しました。しばらくしてから再度お試しください。');
    } else {
      setStatus('success');
      setForm(initialForm);
    }
  };

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-4xl mx-auto px-6">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-green-100 border border-green-200 rounded-full px-4 py-1.5 mb-5">
            <span className="text-green-700 text-xs font-medium tracking-widest uppercase">
              Contact
            </span>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl text-green-950 font-semibold mb-4">
            導入相談・お問い合わせ
          </h2>
          <p className="text-green-800/60 text-base max-w-xl mx-auto">
            葬儀社・病院・介護施設・自治体の担当者様からのご相談をお待ちしております。
            お気軽にフォームよりお問い合わせください。
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl shadow-green-100 border border-green-100 overflow-hidden">
          <div className="grid md:grid-cols-5">
            {/* Sidebar */}
            <div className="md:col-span-2 bg-green-800 p-8 md:p-10 flex flex-col justify-between">
              <div>
                <h3 className="text-white font-semibold text-lg mb-3">お問い合わせの流れ</h3>
                <div className="space-y-6 mt-8">
                  {[
                    { step: '01', label: 'フォーム送信', desc: '必要事項をご記入の上送信ください' },
                    { step: '02', label: '担当者よりご連絡', desc: '2営業日以内にご連絡いたします' },
                    { step: '03', label: '無料相談・デモ', desc: '現場に合わせたご提案をします' },
                    { step: '04', label: '導入・サポート', desc: 'スタッフ研修まで丁寧にサポート' },
                  ].map((item) => (
                    <div key={item.step} className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-600 flex items-center justify-center">
                        <span className="text-green-200 text-xs font-mono font-bold">{item.step}</span>
                      </div>
                      <div>
                        <p className="text-white text-sm font-medium">{item.label}</p>
                        <p className="text-green-300/60 text-xs mt-0.5">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-10 pt-8 border-t border-green-700">
                <p className="text-green-300/60 text-xs leading-relaxed">
                  いただいた個人情報は、お問い合わせへの回答および弊社サービスに関する情報提供のみに使用します。
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="md:col-span-3 p-8 md:p-10">
              {status === 'success' ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-5">
                    <CheckCircle2 className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="text-green-900 text-xl font-semibold mb-2">
                    お問い合わせを受け付けました
                  </h3>
                  <p className="text-green-700/60 text-sm leading-relaxed max-w-xs">
                    2営業日以内に担当者よりご連絡いたします。しばらくお待ちください。
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-8 text-green-600 text-sm underline hover:text-green-800 transition-colors"
                  >
                    別のお問い合わせをする
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-green-900 text-sm font-medium mb-1.5">
                        組織・会社名 <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="organization_name"
                        required
                        value={form.organization_name}
                        onChange={handleChange}
                        placeholder="例：〇〇葬儀社"
                        className="w-full border border-green-200 rounded-xl px-4 py-3 text-sm text-green-950 placeholder-green-300 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition"
                      />
                    </div>
                    <div>
                      <label className="block text-green-900 text-sm font-medium mb-1.5">
                        組織種別 <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="organization_type"
                        required
                        value={form.organization_type}
                        onChange={handleChange}
                        className="w-full border border-green-200 rounded-xl px-4 py-3 text-sm text-green-950 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition bg-white"
                      >
                        <option value="">選択してください</option>
                        {orgTypes.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-green-900 text-sm font-medium mb-1.5">
                        担当者名 <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="contact_name"
                        required
                        value={form.contact_name}
                        onChange={handleChange}
                        placeholder="例：山田 太郎"
                        className="w-full border border-green-200 rounded-xl px-4 py-3 text-sm text-green-950 placeholder-green-300 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition"
                      />
                    </div>
                    <div>
                      <label className="block text-green-900 text-sm font-medium mb-1.5">
                        電話番号
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="例：03-XXXX-XXXX"
                        className="w-full border border-green-200 rounded-xl px-4 py-3 text-sm text-green-950 placeholder-green-300 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-green-900 text-sm font-medium mb-1.5">
                      メールアドレス <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="例：info@example.co.jp"
                      className="w-full border border-green-200 rounded-xl px-4 py-3 text-sm text-green-950 placeholder-green-300 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition"
                    />
                  </div>

                  <div>
                    <label className="block text-green-900 text-sm font-medium mb-1.5">
                      お問い合わせ内容
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="導入のご検討、価格のご相談、デモのご依頼など、お気軽にご記入ください。"
                      className="w-full border border-green-200 rounded-xl px-4 py-3 text-sm text-green-950 placeholder-green-300 focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-transparent transition resize-none"
                    />
                  </div>

                  {status === 'error' && (
                    <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                      <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                      <p className="text-red-700 text-sm">{errorMsg}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-green-300 text-white font-semibold py-4 rounded-xl transition-colors duration-200"
                  >
                    {status === 'loading' ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        送信中...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        送信する
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
