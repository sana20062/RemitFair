import React from 'react';
import { ExternalLink, ShieldCheck, Globe, Zap, ArrowUpRight } from 'lucide-react';
import { RemitFairLogo } from './RemitFairLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200 bg-white py-10 text-slate-600">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          
          {/* Col 1: RemitFair Overview */}
          <div className="space-y-3">
            <RemitFairLogo size="md" showSubtitle={false} />
            <p className="text-xs text-slate-600 leading-relaxed">
              Fair, zero-markup global money transfers powered by instant Polygon settlement rails. Designed for families worldwide.
            </p>
            <div className="flex items-center space-x-1.5 text-xs text-emerald-700 font-medium">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              <span>Verified Bank & UPI Remittance Corridor Active</span>
            </div>
          </div>

          {/* Col 2: Supported Corridors */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Supported Corridors</h4>
            <ul className="space-y-1.5 text-xs text-slate-600">
              <li className="flex items-center space-x-1.5 font-medium">
                <span>🇮🇳 India (INR / UPI & All Major Banks)</span>
              </li>
              <li className="flex items-center space-x-1.5 font-medium">
                <span>🇵🇭 Philippines (PHP / GCash & Maya)</span>
              </li>
              <li className="flex items-center space-x-1.5 font-medium">
                <span>🇲🇽 Mexico (MXN / SPEI Bank Transfer)</span>
              </li>
              <li className="flex items-center space-x-1.5 font-medium">
                <span>🇳🇬 Nigeria (NGN / Direct Bank Payout)</span>
              </li>
            </ul>
          </div>

          {/* Col 3: Security & Compliance Guarantee */}
          <div className="space-y-2 rounded-xl bg-slate-50 p-4 border border-slate-200 text-xs">
            <span className="inline-block rounded bg-emerald-100 border border-emerald-200 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
              ZERO-MARKUP GUARANTEE
            </span>
            <p className="text-[11px] text-slate-600 leading-relaxed mt-1">
              Direct peer-to-peer settlement with guaranteed mid-market exchange rates, transparent tracking, and no hidden bank fees.
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-8 border-t border-slate-200 pt-6 text-center text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p>© {new Date().getFullYear()} RemitFair. All rights reserved.</p>
          <div className="flex items-center space-x-1 text-slate-500">
            <span>Fair remittance for families everywhere.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

