
import React from 'react';
import { NavItem, Achievement, Milestone } from './types';
import { Trophy, Users, Calendar, Award } from 'lucide-react';

export const COLORS = {
  primary: '#0A3D1E', // Forest Green
  gold: '#D4AF37',    // Rich Gold
  offWhite: '#F8F5F2',
  accentRed: '#8B0000'
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'The Frontier', path: '/' },
  { label: 'The Legacy', path: '/about' },
  { label: 'The Corps Life', path: '/cadet-life' },
  { label: 'The Academy', path: '/academics' },
  { label: 'Admissions', path: '/admissions' },
  { label: 'Campus', path: '/campus' },
];

export const ACHIEVEMENTS: Achievement[] = [
  { label: 'Years of Excellence', value: '50', suffix: '+' },
  { label: 'Successful Alumni', value: '5000', suffix: '+' },
  { label: 'Distinguished Faculty', value: '120', suffix: '' },
  { label: 'National Awards', value: '75', suffix: '+' },
];

export const HISTORY_TIMELINE: Milestone[] = [
  { year: '1974', title: 'Founding Stone', description: 'Karachi Cadet School was established with a vision to nurture future leaders of Pakistan.' },
  { year: '1985', title: 'Senior Wing Expansion', description: 'The Academy expanded to include the Higher Secondary College Wing with state-of-the-art labs.' },
  { year: '2005', title: 'Golden Jubilee', description: 'Celebrated 30 years of academic and discipline excellence with international recognition.' },
  { year: '2018', title: 'Digital Transformation', description: 'Introduced smart classrooms and advanced STEM integration across all curriculum wings.' },
  { year: '2024', title: 'Imperial Modernization', description: 'Renovation of the historic Messing Hall and construction of the new Equestrian Center in Karachi.' },
];
