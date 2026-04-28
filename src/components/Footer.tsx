import { Leaf } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-green-950 text-green-300/60 py-12">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-green-700 rounded-full flex items-center justify-center">
              <Leaf className="w-4 h-4 text-green-200" />
            </div>
            <div>
              <p className="text-white text-sm font-semibold">グリーンエンバーミング</p>
              <p className="text-green-400/50 text-xs">Green Embalming Japan</p>
            </div>
          </div>

          <nav className="flex flex-wrap justify-center gap-6 text-xs">
            {[
              { label: '課題と解決策', href: '#problem' },
              { label: '特長', href: '#features' },
              { label: 'チーム', href: '#team' },
              { label: 'お問い合わせ', href: '#contact' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-green-300 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <p className="text-xs text-green-500/40">
            &copy; {new Date().getFullYear()} Green Embalming Japan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
