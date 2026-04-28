import { useState, useEffect } from 'react';
import { Leaf, Menu, X } from 'lucide-react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: '課題と解決策', href: '#problem' },
    { label: '特長', href: '#features' },
    { label: 'チーム', href: '#team' },
    { label: 'お問い合わせ', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white shadow-sm border-b border-green-100'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
            <Leaf className="w-4 h-4 text-white" />
          </div>
          <span
            className={`text-sm font-semibold tracking-wide transition-colors duration-300 ${
              scrolled ? 'text-green-800' : 'text-white'
            }`}
          >
            グリーンエンバーミング
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm transition-colors duration-300 hover:text-green-500 ${
                scrolled ? 'text-green-900' : 'text-white/90'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="text-sm bg-green-600 text-white px-5 py-2 rounded-full hover:bg-green-700 transition-colors duration-200"
          >
            導入相談はこちら
          </a>
        </nav>

        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="メニュー"
        >
          {menuOpen ? (
            <X className={scrolled ? 'text-green-800' : 'text-white'} />
          ) : (
            <Menu className={scrolled ? 'text-green-800' : 'text-white'} />
          )}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-green-100 px-6 pb-6 pt-2 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="block text-green-900 text-sm py-2 border-b border-green-50"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="block text-center text-sm bg-green-600 text-white px-5 py-3 rounded-full hover:bg-green-700 transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            導入相談はこちら
          </a>
        </div>
      )}
    </header>
  );
}
