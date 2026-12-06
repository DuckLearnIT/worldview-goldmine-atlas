import React from 'react';
import {
  MimeticDesireLab,
  StatusLab,
  MemoryLab,
  SelfDeceptionLab,
  PersuasionLab,
  CultsLab,
  MilgramLab,
  CrowdsLab,
  ExpertiseLab,
  MagicAttentionLab,
} from './BehavioralLabs';
import {
  GameTheoryLab,
  CooperationLab,
  MoneyCreationLab,
  IncentiveLab,
  AttentionLab,
  PowerLawsLab,
  ProspectTheoryLab,
  LuxuryLab,
  TulipLab,
  JapanLab,
  BubbleLab,
  AuctionLab,
} from './EconomicsFinanceLabs';
import {
  Formula1Lab,
  AirportsLab,
  RestaurantLab,
  CitiesLab,
  PropagandaLab,
  AdvertisingLab,
  TasteLab,
  CobraEffectLab,
  CollapseLab,
  MediciLab,
  PatronageLab,
  CoffeehouseLab,
} from './BusinessSocietyLabs';
import {
  MythsLab,
  FamilyHistoryLab,
  FermiLab,
  EspionageLab,
  SilkRoadLab,
  ArtForgeryLab,
  SurnamesLab,
  TimekeepingLab,
  StoicismLab,
  SwearWordsLab,
  LanguagesLab,
  PerfumeLab,
  CartographyLab,
  DuellingLab,
} from './HistoryScienceLangLabs';

const LAB_COMPONENTS: Record<string, React.FC> = {
  'mimetic-desire': MimeticDesireLab,
  'game-theory': GameTheoryLab,
  'psychology-of-status': StatusLab,
  'how-money-is-created': MoneyCreationLab,
  'incentive-design': IncentiveLab,
  'how-cults-gain-followers': CultsLab,
  'evolution-of-cooperation': CooperationLab,
  'economics-of-attention': AttentionLab,
  'power-laws': PowerLawsLab,
  'why-civilizations-collapse': CollapseLab,
  'how-memory-rewrites-itself': MemoryLab,
  'psychology-of-crowds': CrowdsLab,
  'science-of-expertise': ExpertiseLab,
  'how-cities-shape-behaviour': CitiesLab,
  'history-of-propaganda': PropagandaLab,
  'how-advertising-creates-desire': AdvertisingLab,
  'why-people-obey-authority': MilgramLab,
  'psychology-of-risk': ProspectTheoryLab,
  'how-taste-develops': TasteLab,
  'art-of-persuasion': PersuasionLab,
  'law-of-unintended-consequences': CobraEffectLab,
  'how-myths-survive': MythsLab,
  'psychology-of-self-deception': SelfDeceptionLab,
  'history-of-your-own-family': FamilyHistoryLab,
  'medici-family': MediciLab,
  'economics-of-luxury': LuxuryLab,
  'fermi-paradox': FermiLab,
  'history-of-espionage': EspionageLab,
  'renaissance-patronage': PatronageLab,
  'history-of-coffeehouses': CoffeehouseLab,
  'magic-tricks-exploit-attention': MagicAttentionLab,
  'dutch-tulip-bubble': TulipLab,
  'silk-road': SilkRoadLab,
  'famous-art-forgeries': ArtForgeryLab,
  'business-behind-formula-1': Formula1Lab,
  'origins-of-surnames': SurnamesLab,
  'japans-lost-decades': JapanLab,
  'history-of-timekeeping': TimekeepingLab,
  'how-auction-houses-work': AuctionLab,
  'stoicism-beyond-instagram': StoicismLab,
  'anatomy-of-a-financial-bubble': BubbleLab,
  'origins-of-swear-words': SwearWordsLab,
  'how-airports-make-money': AirportsLab,
  'history-of-duelling': DuellingLab,
  'worlds-disappearing-languages': LanguagesLab,
  'how-perfume-is-made': PerfumeLab,
  'economics-of-restaurants': RestaurantLab,
  'history-of-cartography': CartographyLab,
};

export const TopicLab: React.FC<{ topicId: string }> = ({ topicId }) => {
  const LabComp = LAB_COMPONENTS[topicId];
  if (!LabComp) {
    return (
      <div className="p-4 rounded-xl border border-rose-300 bg-rose-50 text-rose-700 text-xs">
        Không tìm thấy phòng thí nghiệm cho mã chủ đề: {topicId}
      </div>
    );
  }
  return <LabComp />;
};
