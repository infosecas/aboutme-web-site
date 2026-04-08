import React from 'react';
import { Mail, Calendar, MapPin, Github } from 'lucide-react';
import { useCurrentTime } from '../hooks/useCurrentTime';

export const Sidebar = ({ accentColor, setAccentColor }) => {
  const currentTime = useCurrentTime();

  const colors = ['#f59e0b', '#3b82f6', '#10b981', '#8b5cf6', '#ec4899'];

  return (
    <aside className="w-full lg:w-[320px] flex-shrink-0 bg-[#0d0d0d]/95 border border-neutral-800 rounded-3xl p-6 flex flex-col relative z-10 backdrop-blur-xl">
      
      {/* Profile */}
      <div className="flex items-center space-x-4 mb-8 pt-2">
        <div className="relative">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-[var(--accent-color)] to-orange-600 p-[3px]">
            <div className="w-full h-full bg-[#0d0d0d]/90 rounded-2xl flex items-center justify-center overflow-hidden border border-neutral-900 backdrop-blur-sm">
              <span className="text-4xl">👨‍💻</span>
            </div>
          </div>
          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-[3px] border-[#0d0d0d] rounded-full animate-pulse" />
        </div>
        <div>
          <h2 className="text-2xl font-bold" style={{ color: accentColor }}>Kyrylo Bahlyk</h2>
          <p className="text-neutral-300 text-[15px]">Junior Front-End Developer</p>
          <div className="flex items-center gap-1.5 mt-1">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-xs font-medium text-green-500">Online</span>
          </div>
        </div>
      </div>

      <div className="w-full h-px bg-neutral-800/70 mb-8" />

      {/* Contact info */}
      <div className="space-y-6 flex-grow">
        {[
          { icon: Mail, label: 'Email', value: 'kyrylobahlyk@gmail.com' },
          { icon: Calendar, label: 'Birthday', value: 'Aug 12, 2007' },
          { icon: MapPin, label: 'Location', value: 'Bergen, Nieder-Sachsen' },
        ].map((item, i) => (
          <div key={i} className="flex items-start gap-4">
            <div className="w-9 h-9 rounded-2xl bg-neutral-900 border border-neutral-700 flex items-center justify-center" style={{ color: accentColor }}>
              <item.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-neutral-500 font-medium tracking-widest uppercase">{item.label}</p>
              <p className="text-neutral-200 text-[15px] leading-tight">{item.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="w-full h-px bg-neutral-800/70 my-8" />

      {/* Socials */}
      <div className="flex flex-col items-center">
        <div className="flex gap-6 mb-6">
          {/* Telegram */}
          <a 
            href="https://t.me/dozapiter" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-neutral-400 hover:text-[#229ED9] transition-colors"
          >
            <svg 
              width="30" 
              height="30" 
              viewBox="0 0 24 24" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path 
                fillRule="evenodd" 
                clipRule="evenodd" 
                d="M21.997 12C21.997 17.5228 17.5198 22 11.997 22C6.47415 22 1.99699 17.5228 1.99699 12C1.99699 6.47715 6.47415 2 11.997 2C17.5198 2 21.997 6.47715 21.997 12ZM12.3553 9.38244C11.3827 9.787 9.43876 10.6243 6.52356 11.8944C6.05018 12.0827 5.8022 12.2669 5.77962 12.4469C5.74147 12.7513 6.12258 12.8711 6.64155 13.0343C6.71214 13.0565 6.78528 13.0795 6.86026 13.1038C7.37085 13.2698 8.05767 13.464 8.41472 13.4717C8.7386 13.4787 9.10009 13.3452 9.49918 13.0711C12.2229 11.2325 13.629 10.3032 13.7172 10.2831C13.7795 10.269 13.8658 10.2512 13.9243 10.3032C13.9828 10.3552 13.977 10.4536 13.9708 10.48C13.9331 10.641 12.4371 12.0318 11.6629 12.7515C11.4216 12.9759 11.2504 13.135 11.2154 13.1714C11.137 13.2528 11.0571 13.3298 10.9803 13.4038C10.506 13.8611 10.1502 14.204 11 14.764C11.4083 15.0331 11.7351 15.2556 12.0611 15.4776C12.4171 15.7201 12.7722 15.9619 13.2317 16.2631C13.3487 16.3398 13.4605 16.4195 13.5694 16.4971C13.9837 16.7925 14.3559 17.0579 14.8158 17.0155C15.083 16.991 15.359 16.7397 15.4992 15.9903C15.8305 14.2193 16.4817 10.382 16.6322 8.80081C16.6454 8.66228 16.6288 8.48498 16.6154 8.40715C16.6021 8.32932 16.5743 8.21842 16.4731 8.13633C16.3533 8.03911 16.1683 8.01861 16.0856 8.02C15.7095 8.0267 15.1324 8.22735 12.3553 9.38244Z" 
                fill="currentColor"
              />
            </svg>
          </a>

          {/* WhatsApp — твоя иконка, уменьшенная и подогнанная */}
          <a 
            href="https://wa.me/4915172475841" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-neutral-400 hover:text-[#25D366] transition-colors"
          >
            <svg 
              width="28" 
              height="28" 
              viewBox="0 0 20 20" 
              version="1.1" 
              xmlns="http://www.w3.org/2000/svg" 
              fill="currentColor"
            >
              <title>whatsapp [#128]</title>
              <g id="Page-1" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
                <g id="Dribbble-Light-Preview" transform="translate(-300.000000, -7599.000000)" fill="currentColor">
                  <g id="icons" transform="translate(56.000000, 160.000000)">
                    <path d="M259.821,7453.12124 C259.58,7453.80344 258.622,7454.36761 257.858,7454.53266 C257.335,7454.64369 256.653,7454.73172 254.355,7453.77943 C251.774,7452.71011 248.19,7448.90097 248.19,7446.36621 C248.19,7445.07582 248.934,7443.57337 250.235,7443.57337 C250.861,7443.57337 250.999,7443.58538 251.205,7444.07952 C251.446,7444.6617 252.034,7446.09613 252.104,7446.24317 C252.393,7446.84635 251.81,7447.19946 251.387,7447.72462 C251.252,7447.88266 251.099,7448.05372 251.27,7448.3478 C251.44,7448.63589 252.028,7449.59418 252.892,7450.36341 C254.008,7451.35771 254.913,7451.6748 255.237,7451.80984 C255.478,7451.90987 255.766,7451.88687 255.942,7451.69881 C256.165,7451.45774 256.442,7451.05762 256.724,7450.6635 C256.923,7450.38141 257.176,7450.3464 257.441,7450.44643 C257.62,7450.50845 259.895,7451.56477 259.991,7451.73382 C260.062,7451.85686 260.062,7452.43903 259.821,7453.12124 M254.002,7439 L253.997,7439 L253.997,7439 C248.484,7439 244,7443.48535 244,7449 C244,7451.18666 244.705,7453.21526 245.904,7454.86076 L244.658,7458.57687 L248.501,7457.3485 C250.082,7458.39482 251.969,7459 254.002,7459 C259.515,7459 264,7454.51465 264,7449 C264,7443.48535 259.515,7439 254.002,7439" id="whatsapp-[#128]">
                    </path>
                  </g>
                </g>
              </g>
            </svg>
          </a>

          {/* GitHub */}
          <a 
            href="https://github.com/infosecas" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-neutral-400 hover:text-white transition-colors"
          >
            <Github className="w-7 h-7" />
          </a>
        </div>

        <div className="font-mono text-sm text-neutral-400 mb-3 tracking-[2px]">
          {currentTime || '05:26:02 PM'}
        </div>


        {/* Цветовой пикер */}
        <div className="flex gap-2">
          {colors.map((color) => (
            <button
              key={color}
              onClick={() => setAccentColor(color)}
              className={`w-5 h-5 rounded-full hover:scale-110 transition-transform shadow-inner ring-2 ${
                accentColor === color ? 'ring-white ring-offset-2 ring-offset-[#0d0d0d]' : 'ring-transparent'
              }`}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </div>
    </aside>
  );
};