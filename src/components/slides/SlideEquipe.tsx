import React, { useState, useEffect } from 'react';
import { CampusId } from '../../types';
import { SlideShell } from '../SlideShell';

interface SlideEquipeProps {
  campus: CampusId;
  slideNumber: number;
  totalSlides: number;
}

interface TeamMember {
  name: string;
  role: string;
  pole: string;
  email: string;
  initials: string;
  color: string;
  inkColor: string;
  softColor: string;
}

const TEAM_BY_CAMPUS: Record<'lille' | 'lens' | 'amiens', TeamMember[]> = {
  lille: [
    {
      name: 'M. Frédéric Cordier',
      role: 'Fondateur & Directeur général d’Alésia Formation',
      pole: 'DIRECTION',
      email: 'contact@alesiaformation.fr',
      initials: 'FC',
      color: '#12AEDB',
      inkColor: '#0A8DB9',
      softColor: '#D3F0FA',
    },
    {
      name: 'Valérie Maliet',
      role: 'Responsable des sections BTS SAM, BTS GPME & Bachelor RH',
      pole: 'GESTION & RH',
      email: 'vmaliet@alesiaformation.fr',
      initials: 'VM',
      color: '#2BB3A3',
      inkColor: '#13806F',
      softColor: '#D5F1EE',
    },
    {
      name: 'Priscilla Roye',
      role: 'Responsable des sections BTS MCO, BTS NDRC & Bachelor RDA',
      pole: 'COMMERCE',
      email: 'proye@alesiaformation.fr',
      initials: 'PR',
      color: '#F39200',
      inkColor: '#B35A00',
      softColor: '#FDE5C2',
    },
    {
      name: 'Jean-Charles Pick',
      role: 'Responsable des sections BTS CG, DCG & DSCG',
      pole: 'COMPTABILITÉ',
      email: 'jcpick@alesiaformation.fr',
      initials: 'JP',
      color: '#12AEDB',
      inkColor: '#0A8DB9',
      softColor: '#D3F0FA',
    },
    {
      name: 'Jérôme Dondaine',
      role: 'Responsable de la section Mastère MCM (Commerce & Marketing)',
      pole: 'MASTÈRE MCM',
      email: 'jdondaine@alesiaformation.fr',
      initials: 'JD',
      color: '#2BB3A3',
      inkColor: '#13806F',
      softColor: '#D5F1EE',
    },
    {
      name: 'S. Lecerf',
      role: 'Responsable de la section Mastère MRH (Ressources Humaines)',
      pole: 'MASTÈRE MRH',
      email: 'slecerf@alesiaformation.fr',
      initials: 'SL',
      color: '#F39200',
      inkColor: '#B35A00',
      softColor: '#FDE5C2',
    },
    {
      name: 'Sophie Bauw',
      role: 'Chargée de Relations Entreprises & accompagnement placement',
      pole: 'RELATIONS ENTREPRISES',
      email: 'sbauw@alesiaformation.fr',
      initials: 'SB',
      color: '#12AEDB',
      inkColor: '#0A8DB9',
      softColor: '#D3F0FA',
    },
  ],
  lens: [
    {
      name: 'M. Frédéric Cordier',
      role: 'Fondateur & Directeur du campus de Lens',
      pole: 'DIRECTION',
      email: 'contact@alesiaformation.fr',
      initials: 'FC',
      color: '#12AEDB',
      inkColor: '#0A8DB9',
      softColor: '#D3F0FA',
    },
    {
      name: 'Amaury Ramaut',
      role: 'Responsable des sections BTS MCO & BTS NDRC',
      pole: 'COMMERCE',
      email: 'aramaut@alesiaformation.fr',
      initials: 'AR',
      color: '#2BB3A3',
      inkColor: '#13806F',
      softColor: '#D5F1EE',
    },
    {
      name: 'Mme A. Labonte',
      role: 'Responsable de la section BTS CG (Comptabilité & Gestion)',
      pole: 'COMPTABILITÉ',
      email: 'alabonte@alesiaformation.fr',
      initials: 'AL',
      color: '#F39200',
      inkColor: '#B35A00',
      softColor: '#FDE5C2',
    },
    {
      name: 'Jérôme Dondaine',
      role: 'Responsable de la section BTS GPME (Gestion de la PME)',
      pole: 'GESTION PME',
      email: 'jdondaine@alesiaformation.fr',
      initials: 'JD',
      color: '#12AEDB',
      inkColor: '#0A8DB9',
      softColor: '#D3F0FA',
    },
    {
      name: 'S. Lecerf',
      role: 'Responsable de la section BTS SAM (Support à l’Action Managériale)',
      pole: 'ACTION MANAGÉRIALE',
      email: 'slecerf@alesiaformation.fr',
      initials: 'SL',
      color: '#2BB3A3',
      inkColor: '#13806F',
      softColor: '#D5F1EE',
    },
    {
      name: 'Sophie Bauw',
      role: 'Chargée de Relations Entreprises & accompagnement placement',
      pole: 'RELATIONS ENTREPRISES',
      email: 'sbauw@alesiaformation.fr',
      initials: 'SB',
      color: '#F39200',
      inkColor: '#B35A00',
      softColor: '#FDE5C2',
    },
  ],
  amiens: [
    {
      name: 'M. Frédéric Cordier',
      role: 'Fondateur & Directeur général d’Alésia Formation',
      pole: 'DIRECTION DU CAMPUS',
      email: 'contact@alesiaformation.fr',
      initials: 'FC',
      color: '#12AEDB',
      inkColor: '#0A8DB9',
      softColor: '#D3F0FA',
    },
    {
      name: 'Aurélie Charpentier',
      role: 'Responsable du centre et des sections BTS CG & BTS GPME',
      pole: 'COMPTABILITÉ & GESTION',
      email: 'acharpentier@alesiaformation.fr',
      initials: 'AC',
      color: '#2BB3A3',
      inkColor: '#13806F',
      softColor: '#D5F1EE',
    },
    {
      name: 'Cynthia Boully',
      role: 'Chargée de Relations Entreprises & partenariats',
      pole: 'RELATIONS ENTREPRISES',
      email: 'cboully@alesiaformation.fr',
      initials: 'CB',
      color: '#F39200',
      inkColor: '#B35A00',
      softColor: '#FDE5C2',
    },
    {
      name: 'Julia Legris',
      role: 'Responsable des sections BTS MCO, BTS NDRC & Bachelor RDA',
      pole: 'COMMERCE & MARKETING',
      email: 'amiens@alesiaformation.fr',
      initials: 'JL',
      color: '#12AEDB',
      inkColor: '#0A8DB9',
      softColor: '#D3F0FA',
    },
  ],
};

export const SlideEquipe: React.FC<SlideEquipeProps> = ({
  campus,
  slideNumber,
  totalSlides,
}) => {
  const [selectedCampus, setSelectedCampus] = useState<'lille' | 'lens' | 'amiens'>(
    campus === 'tous' ? 'lille' : campus
  );

  useEffect(() => {
    if (campus !== 'tous') {
      setSelectedCampus(campus);
    }
  }, [campus]);

  const members = TEAM_BY_CAMPUS[selectedCampus];
  const isCompactGrid = members.length > 4;
  const gridColsClass =
    members.length <= 4
      ? 'grid-cols-4 gap-7'
      : members.length <= 6
      ? 'grid-cols-3 gap-6'
      : 'grid-cols-4 gap-5';

  return (
    <SlideShell
      chapter="L’équipe"
      slideNumber={slideNumber}
      totalSlides={totalSlides}
      campus={campus}
    >
      <div className="flex-1 flex flex-col justify-between py-2">
        {/* Top Row: Title + Campus Selector Tabs */}
        <div className="flex items-end justify-between gap-10 cascade-item cascade-delay-1">
          <div className="space-y-2.5">
            <span className="ds-pill ds-pill-cyan">
              VOS INTERLOCUTEURS DÉDIÉS SUR LE CAMPUS
            </span>
            <h1 className="font-spartan text-[108px] leading-[0.86] tracking-[-0.035em] uppercase">
              <span className="text-[#0A8DB9]">NOTRE </span>
              <span className="text-[#B35A00]">ÉQUIPE</span>
            </h1>
            <p className="ds-lead !text-[25px]">
              Une équipe à taille humaine qui te connaît par ton prénom et suit ton évolution.
            </p>
          </div>

          {/* 3 Campus Filter Buttons (aria-pressed for Auto-Play) */}
          <div className="flex items-center gap-3 shrink-0">
            {[
              { id: 'lille' as const, num: '01', label: 'Campus Lille', color: '#12AEDB' },
              { id: 'lens' as const, num: '02', label: 'Campus Lens', color: '#2BB3A3' },
              { id: 'amiens' as const, num: '03', label: 'Campus Amiens', color: '#F39200' },
            ].map((tab) => {
              const isSelected = selectedCampus === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedCampus(tab.id)}
                  className="ds-tab-btn !h-[70px] !px-6"
                  style={
                    isSelected
                      ? { backgroundColor: tab.color, borderColor: tab.color, color: '#0E1A22' }
                      : undefined
                  }
                >
                  <span className="ds-tab-num">{tab.num}</span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Team Member Cards */}
        <div className={`grid ${gridColsClass} my-auto pt-4 cascade-item cascade-delay-2`}>
          {members.map((member, idx) => (
            <div
              key={`${selectedCampus}-${idx}`}
              className={`ds-card border-t-[10px] flex flex-col justify-between ${
                isCompactGrid ? 'min-h-[268px] !p-6' : 'min-h-[450px] !p-8'
              }`}
              style={{ borderTopColor: member.color }}
            >
              <div className={isCompactGrid ? 'space-y-3.5' : 'space-y-6'}>
                {/* Stylized SVG Portrait Frame + Initials Badge */}
                <div className="flex items-center justify-between">
                  <div
                    className={`${
                      isCompactGrid ? 'w-[64px] h-[64px] rounded-[18px]' : 'w-[100px] h-[100px] rounded-[26px]'
                    } flex items-center justify-center relative overflow-hidden border-2`}
                    style={{
                      backgroundColor: member.softColor,
                      borderColor: member.color,
                    }}
                  >
                    <svg
                      width={isCompactGrid ? '38' : '58'}
                      height={isCompactGrid ? '38' : '58'}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#0E1A22"
                      strokeWidth="1.9"
                    >
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                      <circle cx="12" cy="7" r="4" />
                    </svg>
                  </div>

                  <span
                    className={`${
                      isCompactGrid ? 'px-3 py-1 text-[20px]' : 'px-3.5 py-1.5 text-[24px]'
                    } rounded-full font-spartan text-[#0E1A22]`}
                    style={{ backgroundColor: member.color }}
                  >
                    {member.initials}
                  </span>
                </div>

                <div className="space-y-1.5">
                  <span
                    className="ds-kicker !text-[16px] block"
                    style={{ color: member.inkColor }}
                  >
                    {member.pole}
                  </span>
                  <h2
                    className={`font-spartan-700 text-[#0A8DB9] leading-[0.95] ${
                      isCompactGrid ? 'text-[28px]' : 'text-[34px]'
                    }`}
                  >
                    {member.name}
                  </h2>
                </div>

                <p
                  className={`font-outfit leading-[1.35] text-[#2E3F4A] ${
                    isCompactGrid ? 'text-[19px]' : 'text-[23px]'
                  }`}
                >
                  {member.role}
                </p>
              </div>

              <div className="pt-3 mt-3 border-t border-[#DCE6EB] flex items-center justify-between gap-2">
                <span className="font-outfit font-semibold text-[16px] text-[#10222E] truncate">
                  {member.email}
                </span>
                <span className="font-outfit font-semibold text-[16px] uppercase tracking-wider text-[#4E606B] shrink-0">
                  {selectedCampus.toUpperCase()}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SlideShell>
  );
};
