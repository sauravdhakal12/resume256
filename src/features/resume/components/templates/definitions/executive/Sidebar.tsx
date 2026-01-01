import { ResumeContent } from '@/lib/types';
import SidebarHeader from './SidebarHeader';
import ContactSection from './ContactSection';
import SkillsSection from './SkillsSection';
import { ExecutiveColors } from './types';

interface SidebarProps {
    contact: ResumeContent['contact'];
    skills: ResumeContent['skills'];
    colors: ExecutiveColors;
}

/**
 * Left sidebar containing profile, contact, and skills
 */
export default function Sidebar({ contact, skills, colors }: SidebarProps) {
    return (
        <aside
            className="w-1/3 text-white p-9"
            style={{
                background: `linear-gradient(to bottom, ${colors.sidebarBgFrom}, ${colors.sidebarBgTo})`
            }}
        >
            <SidebarHeader contact={contact} colors={colors} />
            <ContactSection contact={contact} colors={colors} />
            <SkillsSection skills={skills} colors={colors} />
        </aside>
    );
}
