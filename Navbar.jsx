import React, { useState } from 'react'
import { Sun, Moon } from 'lucide-react'

export default function Navbar({ theme, setTheme }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#projects', label: 'Projects' },
    { href: '#certificates', label: 'Certificates' }, // Added Certificates link
    { href: '#contact', label: 'Contact' },
  ]

  // Helper function to close menu after clicking a link
  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/70 dark:bg-gray-900/70 border-b border-gray-200 dark:border-gray-800 transition-all duration-300">
      <div className="max-w-6xl mx-auto flex items-center justify-between py-4 px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <a href="#home" className="flex items-center space-x-2">
          <svg className="h-8 w-8 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
            {/* Using a simple, bold shape for the logo */}
            <path d="M12 2l-10 10 10 10 10-10z" />
          </svg>
          <span className="text-xl font-bold tracking-wide text-gray-900 dark:text-gray-100">SEMI</span>
        </a>

        {/* Desktop Links and Theme Toggle (Wrapped in a rounded pill) */}
        <div className="hidden md:flex items-center ssmx-2 space-x-2 bg-gray-200/50 dark:bg-gray-800/50 p-1.5 rounded-full">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-2 rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white transition-all duration-300"
            >
              {link.label}
            </a>
          ))}

          {/* Theme Toggle */}
          <button
            // FIX: Added check to ensure setTheme is a function before calling it
            onClick={() => typeof setTheme === 'function' && setTheme(theme === 'dark' ? 'light' : 'dark')}
            className={`ml-2 p-2 rounded-full transition-colors ${
              theme === 'dark' ? 'bg-gray-800 text-yellow-300' : 'bg-gray-200 text-gray-900'
            }`}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        {/* Mobile Buttons */}
        <div className="flex md:hidden items-center space-x-2">
          {/* Mobile Theme Toggle */}
          <button
            // FIX: Added check to ensure setTheme is a function before calling it
            onClick={() => typeof setTheme === 'function' && setTheme(theme === 'dark' ? 'light' : 'dark')}
            className={`p-2 rounded-full transition-colors ${
              theme === 'dark' ? 'bg-gray-800 text-yellow-300' : 'bg-gray-200 text-gray-900'
            }`}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          
          {/* Mobile Menu Button (Hamburger/X) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            aria-label="Open menu"
          >
            <svg
              className="w-6 h-6 text-gray-900 dark:text-gray-100"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d={mobileMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-white dark:bg-gray-900 px-6 py-6 space-y-4 shadow-lg transition-transform duration-300 ease-in-out transform ${
          mobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0 pointer-events-none'
        }`}
      >
        {navLinks.map(link => (
          <a
            key={link.href}
            href={link.href}
            onClick={handleLinkClick} // Use helper to close menu on click
            className="block text-lg font-medium text-gray-700 dark:text-gray-200 hover:text-blue-500 transition-colors duration-200"
          >
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  )
}
