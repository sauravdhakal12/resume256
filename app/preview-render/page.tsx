'use client';

import { useEffect, useState } from 'react';
import { ResumeContent } from '@/lib/types';
import ProfessionalTemplate from '@/components/resume-templates/ProfessionalTemplate';
import ModernTemplate from '@/components/resume-templates/ModernTemplate';
import MinimalTemplate from '@/components/resume-templates/MinimalTemplate';
import CreativeTemplate from '@/components/resume-templates/CreativeTemplate';
import ExecutiveTemplate from '@/components/resume-templates/ExecutiveTemplate';
import TechnicalTemplate from '@/components/resume-templates/TechnicalTemplate';
import CompactTemplate from '@/components/resume-templates/CompactTemplate';
import CyberpunkTemplate from '@/components/resume-templates/CyberpunkTemplate';
import AnimeTemplate from '@/components/resume-templates/AnimeTemplate';
import RetroTemplate from '@/components/resume-templates/RetroTemplate';
import NeonTemplate from '@/components/resume-templates/NeonTemplate';
import CorporateTemplate from '@/components/resume-templates/CorporateTemplate';
import ConsultingTemplate from '@/components/resume-templates/ConsultingTemplate';
import AcademicTemplate from '@/components/resume-templates/AcademicTemplate';
import StartupTemplate from '@/components/resume-templates/StartupTemplate';
import ClassicATSTemplate from '@/components/resume-templates/ClassicATSTemplate';
import SidebarProTemplate from '@/components/resume-templates/SidebarProTemplate';
import LeadershipFocusedTemplate from '@/components/resume-templates/LeadershipFocusedTemplate';
import FAANGSWETemplate from '@/components/resume-templates/FAANGSWETemplate';
import ATSOptimizedTemplate from '@/components/resume-templates/ATSOptimizedTemplate';
import HybridATSTemplate from '@/components/resume-templates/HybridATSTemplate';
import MetricsTemplate from '@/components/resume-templates/MetricsTemplate';
import SimpleATSTemplate from '@/components/resume-templates/SimpleATSTemplate';

const templates = {
  professional: ProfessionalTemplate,
  modern: ModernTemplate,
  minimal: MinimalTemplate,
  creative: CreativeTemplate,
  executive: ExecutiveTemplate,
  technical: TechnicalTemplate,
  compact: CompactTemplate,
  cyberpunk: CyberpunkTemplate,
  anime: AnimeTemplate,
  retro: RetroTemplate,
  neon: NeonTemplate,
  corporate: CorporateTemplate,
  consulting: ConsultingTemplate,
  academic: AcademicTemplate,
  startup: StartupTemplate,
  classicats: ClassicATSTemplate,
  sidebarpro: SidebarProTemplate,
  amazonlp: LeadershipFocusedTemplate,
  googleswe: FAANGSWETemplate,
  atsoptimized: ATSOptimizedTemplate,
  hybridats: HybridATSTemplate,
  metrics: MetricsTemplate,
  simpleats: SimpleATSTemplate,
};

const PAGE_WIDTH_PX = 794; // ~210mm at 96dpi

export default function PreviewRenderPage() {
  const [resumeData, setResumeData] = useState<ResumeContent | null>(null);
  const [theme, setTheme] = useState<string>('professional');
  const [scale, setScale] = useState(1);

  useEffect(() => {
    // Listen for messages from parent window
    const handleMessage = (event: MessageEvent) => {
      // SECURITY: Validate origin to prevent malicious sites from sending data
      const allowedOrigins = [
        window.location.origin, // Same origin (most common case)
        process.env.NEXT_PUBLIC_APP_URL, // Production URL if different
      ].filter(Boolean); // Remove undefined values

      if (!allowedOrigins.includes(event.origin)) {
        console.warn('Rejected postMessage from unauthorized origin:', event.origin);
        return;
      }

      if (event.data.type === 'SET_RESUME') {
        setResumeData(event.data.payload.content);
        setTheme(event.data.payload.theme || 'professional');
      }
    };

    window.addEventListener('message', handleMessage);

    // Notify parent that iframe is ready (only if we have a parent)
    if (window.parent !== window) {
      // SECURITY: Send to same origin only, not wildcard
      window.parent.postMessage({ type: 'PREVIEW_READY' }, window.location.origin);
    }

    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  useEffect(() => {
    const recompute = () => {
      // Use iframe viewport width to compute scale exactly; no extra padding
      const w = document.documentElement.clientWidth || window.innerWidth;
      const target = Math.min(1, w / PAGE_WIDTH_PX);
      setScale(Number.isFinite(target) && target > 0 ? target : 1);
    };
    recompute();
    window.addEventListener('resize', recompute);
    return () => window.removeEventListener('resize', recompute);
  }, []);

  if (!resumeData) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-transparent" style={{ background: 'transparent' }}>
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading preview...</p>
        </div>
      </div>
    );
  }

  const TemplateComponent = templates[theme as keyof typeof templates] || ProfessionalTemplate;

  return (
    <div className="min-h-screen bg-transparent" style={{ background: 'transparent' }}>
      <style jsx global>{`
        html, body, #__next { background: transparent !important; margin: 0; height: 100%; }
      `}</style>
      <div className="w-full flex justify-center">
        {/* Outer wrapper uses the scaled width so layout matches the visual size (prevents clipping) */}
        <div style={{ width: PAGE_WIDTH_PX * scale }}>
          <div
            style={{
              width: PAGE_WIDTH_PX,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
          >
            <TemplateComponent content={resumeData} />
          </div>
        </div>
      </div>
    </div>
  );
}

