"use client";

import React, { useState, useEffect, useRef } from 'react';
import { 
  Home, Globe, Calendar, MessageSquare, Rocket, TrendingUp, 
  Users, Briefcase, DollarSign, Building2, UserPlus, GraduationCap, 
  Wrench, Package, LayoutDashboard, Bell, User, ChevronLeft, 
  ChevronRight, Search, Sparkles, X, Send, Paperclip, Smile,
  MoreVertical, MapPin, CheckCircle2, Clock, ArrowRight, Plus,
  Filter, Share2, Heart, MessageCircle, Repeat2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// --- Utility ---
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Design Tokens ---
const TOKENS = {
  coral: '#D97757',
  coralLight: '#F5E6DF',
  coralDark: '#C4623E',
  bg: '#FFFFFF',
  surface: '#F9F8F7',
  tertiaryBg: '#F1EFEC',
  textPrimary: '#1A1A1A',
  textSecondary: '#6B6B6B',
  textMuted: '#9E9E9E',
  border: '#E8E5E1',
  success: '#3DAA6E',
  warning: '#F5A623',
  error: '#E5534B',
  info: '#4A90D9',
};

// --- Types ---
type TabId = 
  | 'home' | 'hubs' | 'meetups' | 'chats' | 'build' | 'growth' 
  | 'network' | 'hiring' | 'fundraising' | 'services' | 'communities' 
  | 'learn' | 'tools' | 'marketplace' | 'dashboard' | 'notifications' | 'profile';

interface NavItem {
  id: TabId;
  label: string;
  icon: React.ElementType;
  subTabs?: string[];
}

const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'hubs', label: 'Hubs', icon: Globe, subTabs: ['Hub Feed', 'Founders Nearby', 'Events', 'Opportunities', 'Investors', 'Startup Map'] },
  { id: 'meetups', label: 'Meetups', icon: Calendar, subTabs: ['All Events', 'Virtual', 'IRL', 'Hybrid', 'Micro Meetups', 'Masterminds', 'Speed Networking', 'Async'] },
  { id: 'chats', label: 'Chats', icon: MessageSquare, subTabs: ['All Chats', 'Direct Messages', 'Groups', 'Startup Teams', 'Voice Rooms'] },
  { id: 'build', label: 'Build', icon: Rocket, subTabs: ['Updates', 'Launches', 'Progress Logs', 'Feedback Requests'] },
  { id: 'growth', label: 'Growth', icon: TrendingUp, subTabs: ['Experiments', 'Case Studies', 'Funnels', 'Playbooks'] },
  { id: 'network', label: 'Network', icon: Users, subTabs: ['Founders', 'Co-founder Match', 'Talent', 'Mentors'] },
  { id: 'hiring', label: 'Hiring', icon: Briefcase, subTabs: ['Job Board', 'Freelancers', 'Equity Roles', 'Applications'] },
  { id: 'fundraising', label: 'Fundraising', icon: DollarSign, subTabs: ['Investors', 'Pitch Decks', 'Demo Days', 'Deal Room'] },
  { id: 'services', label: 'Services', icon: Building2, subTabs: ['Company Registration', 'CA Services', 'Legal', 'Insurance', 'Agencies', 'Compliance'] },
  { id: 'communities', label: 'Communities', icon: UserPlus, subTabs: ['Discover', 'My Communities', 'Private Circles', 'Masterminds'] },
  { id: 'learn', label: 'Learn', icon: GraduationCap, subTabs: ['Playbooks', 'Courses', 'Case Studies', 'Founder Stories'] },
  { id: 'tools', label: 'Tools', icon: Wrench, subTabs: ['Templates', 'AI Tools', 'Integrations', 'Resources'] },
  { id: 'marketplace', label: 'Marketplace', icon: Package, subTabs: ['Services', 'SaaS Tools', 'Deals', 'Providers'] },
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, subTabs: ['Metrics', 'Tasks', 'Goals', 'Hiring Pipeline', 'Fundraising Tracker'] },
  { id: 'notifications', label: 'Notifications', icon: Bell, subTabs: ['All', 'Mentions', 'Messages', 'Events', 'Opportunities'] },
  { id: 'profile', label: 'Profile', icon: User, subTabs: ['Overview', 'Startup Info', 'Activity', 'Achievements', 'Settings'] },
];

// --- Components ---

const SidebarItem = ({ item, isActive, isCollapsed, onClick }: any) => {
  const Icon = item.icon;
  return (
    <div className="relative group px-2 py-0.5">
      <button
        onClick={onClick}
        className={cn(
          "w-full h-10 flex items-center gap-3 rounded-lg transition-all duration-150 relative overflow-hidden",
          isActive 
            ? "bg-[#F5E6DF] text-[#1A1A1A]" 
            : "text-[#6B6B6B] hover:bg-[#F1EFEC]",
          isCollapsed ? "justify-center" : "px-3"
        )}
      >
        {isActive && <div className="absolute left-0 top-0 bottom-0 w-[3px]" style={{ backgroundColor: TOKENS.coral }} />}
        <Icon size={20} className={cn(isActive ? "text-[#D97757]" : "text-[#6B6B6B]")} />
        {!isCollapsed && <span className="text-13 font-medium">{item.label}</span>}
      </button>
      {isCollapsed && (
        <div className="absolute left-full ml-2 px-2 py-1 bg-[#1A1A1A] text-white text-[10px] rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50 whitespace-nowrap">
          {item.label}
        </div>
      )}
    </div>
  );
};

const StatCard = ({ label, value, trend }: { label: string, value: string, trend: string }) => (
  <div className="p-3 bg-[#F9F8F7] border border-[#E8E5E1] rounded-lg">
    <p className="text-11 text-[#6B6B6B] mb-1">{label}</p>
    <div className="flex items-end justify-between">
      <p className="text-18 font-mono font-bold">{value}</p>
      <p className="text-11 font-bold text-[#3DAA6E]">{trend}</p>
    </div>
  </div>
);

const ActionItem = ({ icon: Icon, label }: { icon: React.ElementType, label: string }) => (
  <button className="w-full flex items-center gap-3 p-2 hover:bg-[#F1EFEC] rounded-lg transition-colors text-left">
    <div className="w-8 h-8 rounded-full bg-white border border-[#E8E5E1] flex items-center justify-center text-[#D97757]">
      <Icon size={14} />
    </div>
    <span className="text-13 font-medium text-[#1A1A1A]">{label}</span>
  </button>
);

const PersonRow = ({ name, role, initials }: { name: string, role: string, initials: string }) => (
  <div className="flex items-center gap-3">
    <Avatar initials={initials} size={32} />
    <div className="flex-1 min-w-0">
      <p className="text-13 font-bold truncate">{name}</p>
      <p className="text-11 text-[#9E9E9E] truncate">{role}</p>
    </div>
    <button className="text-[#D97757] hover:bg-[#F5E6DF] p-1.5 rounded-full transition-colors">
      <Plus size={14} />
    </button>
  </div>
);

const Avatar = ({ initials, color = TOKENS.coral, size = 32 }: { initials: string, color?: string, size?: number }) => (
  <div 
    className="flex items-center justify-center rounded-full text-white font-bold shrink-0"
    style={{ backgroundColor: color, width: size, height: size, fontSize: size * 0.4 }}
  >
    {initials}
  </div>
);

const Badge = ({ children, variant = 'info' }: { children: React.ReactNode, variant?: 'success' | 'warning' | 'error' | 'info' | 'coral' }) => {
  const colors = {
    success: { bg: '#E8F5EE', text: TOKENS.success },
    warning: { bg: '#FEF6E7', text: TOKENS.warning },
    error: { bg: '#FDEEEE', text: TOKENS.error },
    info: { bg: '#EDF4FB', text: TOKENS.info },
    coral: { bg: TOKENS.coralLight, text: TOKENS.coral },
  };
  return (
    <span 
      className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider"
      style={{ backgroundColor: colors[variant].bg, color: colors[variant].text }}
    >
      {children}
    </span>
  );
};

// --- Tabs Content ---

const HomeTab = ({ onOpenInsights }: { onOpenInsights: () => void }) => (
  <div className="p-8 space-y-10 max-w-5xl mx-auto">
    {/* Hero */}
    <section 
      className="relative p-8 rounded-xl border border-[#E8E5E1] overflow-hidden"
      style={{ 
        background: `radial-gradient(circle at top right, #F5E6DF 0%, #F9F8F7 100%)`,
      }}
    >
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: `radial-gradient(${TOKENS.border} 1px, transparent 1px)`, backgroundSize: '20px 20px' }} />
      <div className="relative z-10">
        <p className="text-11 text-[#9E9E9E] font-medium mb-1">Sunday, 29 March 2026</p>
        <h2 className="text-26 font-extrabold text-[#1A1A1A] mb-1">Good morning, Arjun 👋</h2>
        <p className="text-14 text-[#6B6B6B] mb-8">What are you building today?</p>
        
        <div className="relative max-w-2xl">
          <div className="flex items-center bg-white border border-[#E8E5E1] rounded-lg h-11 px-4 shadow-sm focus-within:ring-4 focus-within:ring-[#F5E6DF] focus-within:border-[#D97757] transition-all">
            <input 
              type="text" 
              placeholder="Ask AI ✨"
              className="flex-1 bg-transparent border-none outline-none text-14"
            />
            <button className="ml-2 px-4 h-8 bg-[#D97757] text-white rounded-md text-13 font-bold hover:bg-[#C4623E] transition-colors">
              Ask AI
            </button>
          </div>
        </div>
      </div>
    </section>

    {/* Suggestion Chips */}
    <section className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-2">
      {[
        "Find a co-founder 🤝", "Upcoming meetups 📅", "Raise seed funding 💰", 
        "Legal help ⚖️", "Hire engineers 💼", "Growth playbooks 📈", 
        "Find a mentor 🎓", "Register your company 🏢"
      ].map(chip => (
        <button 
          key={chip}
          className="px-4 py-2 bg-[#F9F8F7] border border-[#E8E5E1] rounded-full text-13 font-medium whitespace-nowrap hover:bg-[#F5E6DF] hover:text-[#D97757] hover:border-[#D97757] transition-all"
        >
          {chip}
        </button>
      ))}
    </section>

    {/* Quick Actions */}
    <section>
      <h3 className="text-11 font-bold text-[#9E9E9E] uppercase tracking-wider mb-4">Quick Actions</h3>
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Post an Update", icon: "✍️" },
          { label: "Join a Meetup", icon: "📅" },
          { label: "Browse Investors", icon: "💰" },
          { label: "Find Talent", icon: "🧑" },
          { label: "Explore Services", icon: "🏢" },
          { label: "Track Goals", icon: "🎯" }
        ].map(action => (
          <button 
            key={action.label}
            className="group flex items-center justify-between p-4 bg-white border border-[#E8E5E1] rounded-lg hover:bg-[#F5E6DF] hover:border-l-[3px] hover:border-l-[#D97757] transition-all text-left"
          >
            <span className="text-14 font-bold">{action.icon} {action.label}</span>
            <ArrowRight size={16} className="text-[#E8E5E1] group-hover:text-[#D97757] transition-colors" />
          </button>
        ))}
      </div>
    </section>

    {/* Featured Hubs */}
    <section>
      <h3 className="text-11 font-bold text-[#9E9E9E] uppercase tracking-wider mb-4">Featured Hubs</h3>
      <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4">
        {[
          { name: "Bangalore", members: "2840", events: "12", emoji: "🏙️" },
          { name: "Mumbai", members: "1920", events: "8", emoji: "🌊" },
          { name: "Delhi NCR", members: "1540", events: "15", emoji: "🏛️" },
          { name: "Hyderabad", members: "980", events: "6", emoji: "🏰" },
          { name: "Chennai", members: "720", events: "4", emoji: "🏖️" },
          { name: "Pune", members: "610", events: "5", emoji: "⛰️" }
        ].map(hub => (
          <div key={hub.name} className="w-40 shrink-0 bg-white border border-[#E8E5E1] rounded-xl overflow-hidden group hover:border-[#D97757] transition-all">
            <div className="h-24 bg-gradient-to-br from-[#D97757] to-[#C4623E] flex items-center justify-center text-32 relative">
              {hub.emoji}
              <div className="absolute top-2 right-2">
                <Badge variant="success">Active</Badge>
              </div>
            </div>
            <div className="p-3">
              <p className="text-14 font-bold mb-1">{hub.name}</p>
              <p className="text-11 text-[#6B6B6B] mb-3">{hub.members} members · {hub.events} events</p>
              <button className="w-full py-1.5 border border-[#E8E5E1] rounded-md text-11 font-bold hover:bg-[#F5E6DF] hover:text-[#D97757] hover:border-[#D97757] transition-all">Join Hub</button>
            </div>
          </div>
        ))}
      </div>
    </section>

    {/* Activity Feed */}
    <section>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-11 font-bold text-[#9E9E9E] uppercase tracking-wider">Activity Feed</h3>
        <button 
          onClick={onOpenInsights}
          className="text-11 font-bold text-[#D97757] hover:underline"
        >
          View Insights →
        </button>
      </div>
      <div className="border border-[#E8E5E1] rounded-xl overflow-hidden divide-y divide-[#E8E5E1]">
        {[
          { name: "Priya Menon", action: "launched BuildBot v2.0 🚀", time: "5m ago", initials: "PM" },
          { name: "Rahul Joshi", action: "posted a funding update 💰", time: "22m ago", initials: "RJ" },
          { name: "Neha Sharma", action: "is looking for a CTO 🤝", time: "1h ago", initials: "NS" },
          { name: "Arjun Kapoor", action: "shared a growth playbook 📈", time: "2h ago", initials: "AK" },
          { name: "Divya Nair", action: "RSVP'd to Speed Networking Night", time: "3h ago", initials: "DN" },
          { name: "Vikram Singh", action: "joined Bangalore Founders hub 🌍", time: "5h ago", initials: "VS" }
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-4 p-4 hover:bg-[#F1EFEC] transition-colors cursor-pointer group">
            <Avatar initials={item.initials} size={36} />
            <div className="flex-1">
              <p className="text-13">
                <span className="font-bold">{item.name}</span> <span className="text-[#6B6B6B]">{item.action}</span>
              </p>
              <p className="text-11 text-[#9E9E9E]">{item.time}</p>
            </div>
            <MoreVertical size={16} className="text-[#E8E5E1] group-hover:text-[#6B6B6B]" />
          </div>
        ))}
      </div>
    </section>
  </div>
);

const HubsTab = ({ activeSubTab }: { activeSubTab: string }) => {
  if (activeSubTab === 'Hub Feed') {
    return (
      <div className="p-8 max-w-3xl mx-auto space-y-6">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
          {['All', 'Bangalore', 'Mumbai', 'Delhi', 'Hyderabad'].map(city => (
            <button key={city} className="px-4 py-1.5 bg-[#F9F8F7] border border-[#E8E5E1] rounded-full text-13 font-medium hover:bg-[#F5E6DF] hover:text-[#D97757] transition-all">
              {city}
            </button>
          ))}
        </div>
        {[1, 2, 3].map(i => (
          <div key={i} className="bg-white border border-[#E8E5E1] rounded-xl p-5 space-y-4">
            <div className="flex items-center gap-3">
              <Avatar initials={i === 1 ? "PM" : i === 2 ? "RJ" : "NS"} />
              <div>
                <p className="text-14 font-bold">{i === 1 ? "Priya Menon" : i === 2 ? "Rahul Joshi" : "Neha Sharma"}</p>
                <p className="text-11 text-[#9E9E9E]">{i === 1 ? "BuildBot AI" : i === 2 ? "FinFlow" : "EduStack"} · 2h ago</p>
              </div>
            </div>
            <p className="text-14 leading-relaxed text-[#1A1A1A]">
              {i === 1 
                ? "Just hit 1,000 active users on BuildBot! The feedback from this community has been instrumental. Next stop: 10k. 🚀" 
                : "Looking for recommendations for a good CA firm in Mumbai that understands startup equity and ESOPs. Any leads?"}
            </p>
            <div className="flex items-center gap-6 pt-2 border-t border-[#F1EFEC]">
              <button className="flex items-center gap-2 text-13 text-[#6B6B6B] hover:text-[#D97757] transition-colors">
                <Heart size={18} /> 24
              </button>
              <button className="flex items-center gap-2 text-13 text-[#6B6B6B] hover:text-[#D97757] transition-colors">
                <MessageCircle size={18} /> 8
              </button>
              <button className="flex items-center gap-2 text-13 text-[#6B6B6B] hover:text-[#D97757] transition-colors">
                <Repeat2 size={18} /> 3
              </button>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (activeSubTab === 'Founders Nearby') {
    return (
      <div className="p-8 grid grid-cols-3 gap-6">
        {[
          { name: "Priya Menon", startup: "BuildBot AI", role: "CEO", city: "Bangalore", stage: "Seed", raised: "₹2.4Cr", initials: "PM" },
          { name: "Rahul Joshi", startup: "FinFlow", role: "Founder", city: "Mumbai", stage: "Pre-Seed", raised: "-", initials: "RJ" },
          { name: "Neha Sharma", startup: "EduStack", role: "CTO", city: "Delhi", stage: "Series A", raised: "₹12Cr", initials: "NS" },
          { name: "Arjun Kapoor", startup: "LogiTrack", role: "Founder", city: "Hyderabad", stage: "Seed", raised: "₹1.8Cr", initials: "AK" },
          { name: "Divya Nair", startup: "HealthPulse", role: "CEO", city: "Chennai", stage: "Pre-Seed", raised: "-", initials: "DN" },
          { name: "Vikram Singh", startup: "AgriSmart", role: "Founder & CTO", city: "Pune", stage: "Series A", raised: "₹8Cr", initials: "VS" }
        ].map((founder, i) => (
          <div key={i} className="bg-white border border-[#E8E5E1] rounded-xl p-5 space-y-4 hover:border-[#D97757] transition-all group">
            <div className="flex items-center gap-4">
              <Avatar initials={founder.initials} size={42} />
              <div className="flex-1 min-w-0">
                <p className="text-15 font-bold truncate">{founder.name}</p>
                <p className="text-13 text-[#D97757] font-medium truncate">{founder.startup}</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="coral">{founder.stage}</Badge>
              <Badge variant="info">{founder.city}</Badge>
            </div>
            <p className="text-11 text-[#9E9E9E]">{founder.role} · {founder.raised !== '-' ? `${founder.raised} raised` : 'Bootstrapped'}</p>
            <button className="w-full py-2 bg-[#D97757] text-white rounded-lg text-13 font-bold hover:bg-[#C4623E] transition-colors">Connect</button>
          </div>
        ))}
      </div>
    );
  }

  return <PlaceholderTab title="Hubs" subTab={activeSubTab} />;
};

const MeetupsTab = ({ activeSubTab }: { activeSubTab: string }) => (
  <div className="p-8 space-y-8">
    <div className="flex items-center justify-between">
      <h2 className="text-22 font-extrabold">Upcoming Meetups</h2>
      <div className="flex items-center gap-3">
        <div className="flex bg-[#F9F8F7] border border-[#E8E5E1] rounded-lg p-1">
          {['All', 'IRL', 'Virtual'].map(f => (
            <button key={f} className="px-3 py-1 text-11 font-bold rounded-md hover:bg-white transition-all">{f}</button>
          ))}
        </div>
        <button className="px-4 py-2 bg-[#D97757] text-white rounded-lg text-13 font-bold hover:bg-[#C4623E] transition-colors flex items-center gap-2">
          <Plus size={16} /> Create Meetup
        </button>
      </div>
    </div>

    <div className="grid grid-cols-3 gap-6">
      {[
        { title: "Founder Breakfast — Bangalore", format: "IRL", date: "24 Mar", venue: "Koramangala Social", attending: 34, host: "Priya Menon" },
        { title: "SaaS Growth Masterclass", format: "Virtual", date: "28 Mar", venue: "Zoom", attending: 120, host: "Rahul Joshi" },
        { title: "Speed Networking Night", format: "Hybrid", date: "1 Apr", venue: "91springboard Mumbai", attending: 56, host: "Neha Sharma" },
        { title: "Micro-SaaS Mastermind", format: "Virtual", date: "5 Apr", venue: "Google Meet", attending: 18, host: "Vikram Singh" },
        { title: "Pitch Practice Session", format: "IRL", date: "8 Apr", venue: "NASSCOM Hyderabad", attending: 25, host: "Arjun Kapoor" },
        { title: "Women Founders Circle", format: "Hybrid", date: "12 Apr", venue: "WeWork Delhi", attending: 42, host: "Divya Nair" }
      ].map((event, i) => (
        <div key={i} className="bg-white border border-[#E8E5E1] rounded-xl overflow-hidden hover:border-[#D97757] transition-all group flex flex-col">
          <div className="p-5 space-y-4 flex-1">
            <div className="flex justify-between items-start">
              <div className="w-12 h-12 rounded-lg bg-[#D97757] text-white flex flex-col items-center justify-center font-bold">
                <span className="text-15">{event.date.split(' ')[0]}</span>
                <span className="text-[10px] uppercase">{event.date.split(' ')[1]}</span>
              </div>
              <Badge variant={event.format === 'IRL' ? 'success' : event.format === 'Virtual' ? 'info' : 'warning'}>
                {event.format}
              </Badge>
            </div>
            <h3 className="text-15 font-bold leading-tight">{event.title}</h3>
            <div className="flex items-center gap-2 text-11 text-[#6B6B6B]">
              <MapPin size={14} /> {event.venue}
            </div>
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2">
                <Avatar initials={event.host.split(' ').map(n => n[0]).join('')} size={24} />
                <span className="text-11 text-[#9E9E9E]">Hosted by {event.host}</span>
              </div>
              <div className="flex -space-x-2">
                {[1, 2, 3].map(j => <div key={j} className="w-6 h-6 rounded-full border-2 border-white bg-[#E8E5E1]" />)}
                <div className="w-6 h-6 rounded-full border-2 border-white bg-[#F1EFEC] flex items-center justify-center text-[8px] font-bold">+{event.attending - 3}</div>
              </div>
            </div>
          </div>
          <button className="w-full py-3 bg-[#F9F8F7] border-t border-[#E8E5E1] text-13 font-bold text-[#D97757] hover:bg-[#D97757] hover:text-white transition-all">
            RSVP →
          </button>
        </div>
      ))}
    </div>
  </div>
);

const ChatsTab = ({ activeSubTab }: { activeSubTab: string }) => (
  <div className="flex h-full">
    {/* Chat List */}
    <div className="w-[300px] border-r border-[#E8E5E1] flex flex-col bg-white">
      <div className="p-4 border-b border-[#E8E5E1]">
        <div className="flex items-center gap-2 px-3 bg-[#F9F8F7] border border-[#E8E5E1] rounded-lg h-9">
          <Search size={14} className="text-[#9E9E9E]" />
          <input type="text" placeholder="Search chats..." className="bg-transparent border-none outline-none text-13 w-full" />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto no-scrollbar divide-y divide-[#F1EFEC]">
        {[
          { name: "Priya Menon", msg: "Just closed our seed round! 🎉", time: "2m", unread: 3, online: true, initials: "PM" },
          { name: "Founder Community", msg: "Rahul: Anyone hiring for growth?", time: "15m", unread: 12, initials: "FC" },
          { name: "Rahul Joshi", msg: "Let's sync this week", time: "1h", unread: 0, online: true, initials: "RJ" },
          { name: "Bangalore Founders", msg: "Neha: Next meetup confirmed ✅", time: "3h", unread: 7, initials: "BF" },
          { name: "Neha Sharma", msg: "Sent you the deck", time: "5h", unread: 0, initials: "NS" },
          { name: "Vikram Singh", msg: "Let me know if you need intros", time: "1d", unread: 0, online: true, initials: "VS" }
        ].map((chat, i) => (
          <div key={i} className={cn("flex items-center gap-3 p-4 hover:bg-[#F1EFEC] cursor-pointer transition-colors", i === 0 && "bg-[#F5E6DF]")}>
            <div className="relative">
              <Avatar initials={chat.initials} size={40} />
              {chat.online && <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white bg-[#3DAA6E]" />}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-baseline mb-0.5">
                <p className="text-13 font-bold truncate">{chat.name}</p>
                <p className="text-11 text-[#9E9E9E]">{chat.time}</p>
              </div>
              <p className="text-11 text-[#6B6B6B] truncate">{chat.msg}</p>
            </div>
            {chat.unread > 0 && (
              <div className="px-1.5 py-0.5 bg-[#D97757] text-white text-[10px] font-bold rounded-full">{chat.unread}</div>
            )}
          </div>
        ))}
      </div>
    </div>

    {/* Chat Window */}
    <div className="flex-1 flex flex-col bg-white">
      <div className="h-14 border-b border-[#E8E5E1] flex items-center px-6 justify-between">
        <div className="flex items-center gap-3">
          <Avatar initials="PM" size={32} />
          <div>
            <p className="text-14 font-bold">Priya Menon</p>
            <p className="text-11 text-[#3DAA6E] font-medium">● Online</p>
          </div>
        </div>
        <div className="flex items-center gap-4 text-[#6B6B6B]">
          <button className="hover:text-[#D97757]"><Rocket size={18} /></button>
          <button className="hover:text-[#D97757]"><MoreVertical size={18} /></button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
        <Message received text="Hey! Just closed our seed round! 🎉" time="10:02 AM" />
        <Message sent text="Congrats!! That's huge. Who led the round?" time="10:04 AM" />
        <Message received text="Blume Ventures led, with Titan Capital participating!" time="10:05 AM" />
        <Message sent text="Amazing. Would love to grab coffee and hear more 🙌" time="10:07 AM" />
        <Message received text="Absolutely! Free this Friday evening?" time="10:08 AM" />
      </div>

      <div className="p-4 border-t border-[#E8E5E1]">
        <div className="flex items-center gap-3 bg-[#F9F8F7] border border-[#E8E5E1] rounded-xl px-4 h-12">
          <button className="text-[#9E9E9E] hover:text-[#D97757]"><Smile size={20} /></button>
          <button className="text-[#9E9E9E] hover:text-[#D97757]"><Paperclip size={20} /></button>
          <input type="text" placeholder="Type a message..." className="flex-1 bg-transparent border-none outline-none text-13" />
          <button className="w-8 h-8 rounded-lg bg-[#D97757] text-white flex items-center justify-center hover:bg-[#C4623E] transition-colors">
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  </div>
);

const Message = ({ text, time, received, sent }: { text: string, time: string, received?: boolean, sent?: boolean }) => (
  <div className={cn("flex flex-col max-w-[70%]", sent ? "ml-auto items-end" : "items-start")}>
    <div className={cn(
      "px-4 py-2 text-14 leading-relaxed",
      sent ? "bg-[#D97757] text-white rounded-l-xl rounded-tr-xl" : "bg-[#F1EFEC] text-[#1A1A1A] rounded-r-xl rounded-tl-xl"
    )}>
      {text}
    </div>
    <span className="text-[10px] text-[#9E9E9E] mt-1">{time}</span>
  </div>
);

const HiringTab = ({ activeSubTab }: { activeSubTab: string }) => (
  <div className="p-8 space-y-8">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-4">
        {['All Roles', 'Engineering', 'Product', 'Growth'].map(f => (
          <button key={f} className="px-4 py-1.5 bg-[#F9F8F7] border border-[#E8E5E1] rounded-full text-13 font-medium hover:bg-[#F5E6DF] hover:text-[#D97757] transition-all">{f}</button>
        ))}
      </div>
      <button className="px-4 py-2 bg-[#D97757] text-white rounded-lg text-13 font-bold hover:bg-[#C4623E] transition-colors">Post a Role</button>
    </div>

    <div className="grid grid-cols-2 gap-6">
      {[
        { title: "Senior Frontend Engineer", startup: "BuildBot AI", type: "Full-time", equity: "0.5-1%", salary: "₹25-35L", city: "Bangalore" },
        { title: "Growth Lead", startup: "FinFlow", type: "Equity Role", equity: "1-2%", salary: "₹18-24L", city: "Remote" },
        { title: "Product Designer", startup: "EduStack", type: "Full-time", equity: "0.25-0.5%", salary: "₹20-28L", city: "Delhi" },
        { title: "Backend Engineer (Go)", startup: "LogiTrack", type: "Freelance", equity: "-", salary: "₹4-6K/hr", city: "Remote" },
        { title: "Data Scientist", startup: "HealthPulse", type: "Full-time", equity: "0.5%", salary: "₹22-30L", city: "Chennai" },
        { title: "Founding Engineer", startup: "AgriSmart", type: "Equity Role", equity: "2-4%", salary: "₹20-32L", city: "Pune" }
      ].map((job, i) => (
        <div key={i} className="bg-white border border-[#E8E5E1] rounded-xl p-6 space-y-4 hover:border-[#D97757] transition-all group">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-15 font-bold mb-1">{job.title}</h3>
              <p className="text-13 text-[#D97757] font-medium">{job.startup}</p>
            </div>
            <Badge variant={job.type === 'Equity Role' ? 'coral' : job.type === 'Full-time' ? 'info' : 'warning'}>{job.type}</Badge>
          </div>
          <div className="flex items-center gap-6 text-11 text-[#6B6B6B]">
            <div className="flex items-center gap-1.5"><DollarSign size={14} /> {job.salary}</div>
            <div className="flex items-center gap-1.5"><Rocket size={14} /> {job.equity} equity</div>
            <div className="flex items-center gap-1.5"><MapPin size={14} /> {job.city}</div>
          </div>
          <div className="flex gap-3 pt-2">
            <button className="flex-1 py-2 bg-[#D97757] text-white rounded-lg text-13 font-bold hover:bg-[#C4623E] transition-colors">Apply Now</button>
            <button className="px-4 py-2 border border-[#E8E5E1] rounded-lg text-[#6B6B6B] hover:bg-[#F1EFEC] transition-colors"><Heart size={18} /></button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const FundraisingTab = ({ activeSubTab }: { activeSubTab: string }) => {
  if (activeSubTab === 'Deal Room') {
    return (
      <div className="p-8">
        <div className="bg-white border border-[#E8E5E1] rounded-xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F9F8F7] border-b border-[#E8E5E1]">
                <th className="px-6 py-4 text-11 font-bold text-[#9E9E9E] uppercase">Investor</th>
                <th className="px-6 py-4 text-11 font-bold text-[#9E9E9E] uppercase">Stage</th>
                <th className="px-6 py-4 text-11 font-bold text-[#9E9E9E] uppercase">Last Contact</th>
                <th className="px-6 py-4 text-11 font-bold text-[#9E9E9E] uppercase">Next Step</th>
                <th className="px-6 py-4 text-11 font-bold text-[#9E9E9E] uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E5E1]">
              {[
                { name: "Blume Ventures", stage: "Seed", last: "2 days ago", next: "Partner Meeting", status: "In Talks", variant: 'warning' },
                { name: "Titan Capital", stage: "Seed", last: "5 days ago", next: "Term Sheet Review", status: "Interested", variant: 'success' },
                { name: "Sequoia Surge", stage: "Pre-Seed", last: "1 week ago", next: "-", status: "Cold", variant: 'info' },
                { name: "Kae Capital", stage: "Seed", last: "Yesterday", next: "Closing Call", status: "Closed", variant: 'coral' }
              ].map((deal, i) => (
                <tr key={i} className="hover:bg-[#F1EFEC] transition-colors cursor-pointer">
                  <td className="px-6 py-4 font-bold text-13">{deal.name}</td>
                  <td className="px-6 py-4 text-13 text-[#6B6B6B]">{deal.stage}</td>
                  <td className="px-6 py-4 text-13 text-[#6B6B6B]">{deal.last}</td>
                  <td className="px-6 py-4 text-13 text-[#6B6B6B]">{deal.next}</td>
                  <td className="px-6 py-4"><Badge variant={deal.variant as any}>{deal.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }
  return <PlaceholderTab title="Fundraising" subTab={activeSubTab} />;
};

const DashboardTab = ({ activeSubTab }: { activeSubTab: string }) => (
  <div className="p-8 space-y-8">
    <div className="grid grid-cols-4 gap-6">
      <StatCard label="MRR" value="₹4.2L" trend="+18%" />
      <StatCard label="Active Users" value="1,240" trend="+12%" />
      <StatCard label="Runway" value="14 mo" trend="Stable" />
      <StatCard label="Open Roles" value="3" trend="+1" />
    </div>

    <div className="grid grid-cols-2 gap-8">
      <div className="space-y-6">
        <h3 className="text-15 font-bold">Goals Progress</h3>
        <div className="space-y-6">
          <GoalItem label="Close Seed Round" progress={75} />
          <GoalItem label="Hire 3 Engineers" progress={33} />
          <GoalItem label="Launch v2" progress={90} />
        </div>
      </div>
      <div className="space-y-6">
        <h3 className="text-15 font-bold">Tasks</h3>
        <div className="space-y-3">
          <TaskItem label="Update pitch deck" date="Today" />
          <TaskItem label="Review hiring pipeline" date="Tomorrow" />
          <TaskItem label="Sync with co-founder" date="31 Mar" />
          <TaskItem label="Submit compliance docs" date="2 Apr" />
        </div>
      </div>
    </div>
  </div>
);

const GoalItem = ({ label, progress }: { label: string, progress: number }) => (
  <div className="space-y-2">
    <div className="flex justify-between text-13">
      <span className="font-medium">{label}</span>
      <span className="font-bold text-[#D97757]">{progress}%</span>
    </div>
    <div className="h-2 bg-[#F1EFEC] rounded-full overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        className="h-full"
        style={{ backgroundColor: TOKENS.coral }}
      />
    </div>
  </div>
);

const TaskItem = ({ label, date }: { label: string, date: string }) => (
  <div className="flex items-center gap-3 p-3 bg-[#F9F8F7] border border-[#E8E5E1] rounded-lg">
    <input type="checkbox" className="w-4 h-4 accent-[#D97757] rounded border-[#E8E5E1]" />
    <span className="flex-1 text-13 font-medium">{label}</span>
    <span className="text-11 text-[#9E9E9E]">{date}</span>
  </div>
);

const NotificationsTab = ({ activeSubTab }: { activeSubTab: string }) => (
  <div className="divide-y divide-[#E8E5E1]">
    <div className="px-8 py-4 bg-[#F9F8F7] text-11 font-bold text-[#9E9E9E] uppercase tracking-wider">Today</div>
    {[
      { text: "Priya Menon sent you a message", time: "2m ago", unread: true },
      { text: "You have 3 new connection requests", time: "15m ago", unread: true },
      { text: "Founder Breakfast is tomorrow — RSVP confirmed ✅", time: "1h ago", unread: true },
      { text: "Rahul Joshi mentioned you in Bangalore Founders", time: "3h ago", unread: false },
      { text: "New investor match: Titan Capital 💰", time: "5h ago", unread: false }
    ].map((notif, i) => (
      <div key={i} className={cn(
        "px-8 py-5 flex items-center justify-between transition-colors cursor-pointer",
        notif.unread ? "bg-[#FDFAF8] border-l-[3px] border-l-[#D97757]" : "bg-white hover:bg-[#F1EFEC]"
      )}>
        <div className="flex items-center gap-4">
          <div className={cn("w-2 h-2 rounded-full", notif.unread ? "bg-[#4A90D9]" : "bg-transparent")} />
          <div>
            <p className="text-14 font-medium">{notif.text}</p>
            <p className="text-11 text-[#9E9E9E]">{notif.time}</p>
          </div>
        </div>
        <MoreVertical size={16} className="text-[#E8E5E1]" />
      </div>
    ))}
  </div>
);

const ProfileTab = ({ activeSubTab }: { activeSubTab: string }) => (
  <div className="space-y-0">
    <div className="h-32 bg-gradient-to-r from-[#D97757] to-[#C4623E] relative" />
    <div className="px-8 -mt-10 relative z-10">
      <div className="flex items-end justify-between mb-6">
        <div className="flex items-end gap-6">
          <div className="p-1 bg-white rounded-full">
            <Avatar initials="AK" size={80} />
          </div>
          <div className="pb-2">
            <h2 className="text-22 font-extrabold">Arjun Kapoor</h2>
            <p className="text-14 text-[#6B6B6B]">Founder @ LogiTrack</p>
          </div>
        </div>
        <button className="px-6 py-2 border border-[#E8E5E1] rounded-lg text-13 font-bold hover:bg-[#F1EFEC] transition-colors">Edit Profile</button>
      </div>

      <div className="flex items-center gap-8 py-4 border-y border-[#E8E5E1] mb-8">
        <ProfileStat label="Connections" value="128" />
        <ProfileStat label="Posts" value="14" />
        <ProfileStat label="Events" value="6" />
        <ProfileStat label="Stage" value="Seed" />
      </div>

      <div className="grid grid-cols-3 gap-8">
        <div className="col-span-2 space-y-8">
          <section>
            <h3 className="text-15 font-bold mb-3">Bio</h3>
            <p className="text-14 text-[#6B6B6B] leading-relaxed">
              Building LogiTrack — AI-powered logistics for Bharat 🚛. Previously at Flipkart and Delhivery. Passionate about solving supply chain inefficiencies using deep tech.
            </p>
          </section>
          <section>
            <h3 className="text-15 font-bold mb-3">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {['Product', 'Growth', 'Fundraising', 'Operations', 'Supply Chain', 'AI/ML'].map(s => (
                <span key={s} className="px-3 py-1 bg-[#F9F8F7] border border-[#E8E5E1] rounded-full text-11 font-bold text-[#6B6B6B]">{s}</span>
              ))}
            </div>
          </section>
        </div>
        <div className="space-y-6">
          <div className="p-5 bg-[#F9F8F7] border border-[#E8E5E1] rounded-xl space-y-4">
            <h3 className="text-13 font-bold">Startup Info</h3>
            <div className="space-y-3">
              <InfoRow label="Company" value="LogiTrack" />
              <InfoRow label="Founded" value="Jan 2024" />
              <InfoRow label="Team Size" value="12" />
              <InfoRow label="Website" value="logitrack.ai" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const ProfileStat = ({ label, value }: { label: string, value: string }) => (
  <div>
    <p className="text-18 font-bold text-[#1A1A1A]">{value}</p>
    <p className="text-11 text-[#9E9E9E] font-medium">{label}</p>
  </div>
);

const BuildTab = ({ activeSubTab }: { activeSubTab: string }) => (
  <div className="p-8 space-y-8">
    <div className="flex items-center justify-between">
      <h2 className="text-22 font-extrabold">Build Progress</h2>
      <button className="px-4 py-2 bg-[#D97757] text-white rounded-lg text-13 font-bold hover:bg-[#C4623E] transition-colors flex items-center gap-2">
        <Plus size={16} /> Log Update
      </button>
    </div>
    <div className="grid grid-cols-2 gap-6">
      {[
        { title: "BuildBot v2.0 Launch", startup: "BuildBot AI", date: "29 Mar", status: "Launched", variant: 'success' },
        { title: "FinFlow Beta Testing", startup: "FinFlow", date: "25 Mar", status: "In Progress", variant: 'warning' },
        { title: "EduStack Content Engine", startup: "EduStack", date: "22 Mar", status: "Planning", variant: 'info' },
        { title: "LogiTrack Route Optimizer", startup: "LogiTrack", date: "20 Mar", status: "Testing", variant: 'coral' }
      ].map((item, i) => (
        <div key={i} className="bg-white border border-[#E8E5E1] rounded-xl p-6 space-y-4 hover:border-[#D97757] transition-all">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-15 font-bold mb-1">{item.title}</h3>
              <p className="text-13 text-[#D97757] font-medium">{item.startup}</p>
            </div>
            <Badge variant={item.variant as any}>{item.status}</Badge>
          </div>
          <div className="h-2 bg-[#F1EFEC] rounded-full overflow-hidden">
            <div className="h-full bg-[#D97757]" style={{ width: i === 0 ? '100%' : i === 1 ? '65%' : i === 2 ? '20%' : '85%' }} />
          </div>
          <div className="flex items-center justify-between text-11 text-[#9E9E9E]">
            <span>Last update: {item.date}</span>
            <span>{i === 0 ? '100%' : i === 1 ? '65%' : i === 2 ? '20%' : '85%'} Complete</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const GrowthTab = ({ activeSubTab }: { activeSubTab: string }) => (
  <div className="p-8 space-y-8">
    <div className="flex items-center justify-between">
      <h2 className="text-22 font-extrabold">Growth Experiments</h2>
      <button className="px-4 py-2 bg-[#D97757] text-white rounded-lg text-13 font-bold hover:bg-[#C4623E] transition-colors">New Experiment</button>
    </div>
    <div className="grid grid-cols-3 gap-6">
      {[
        { title: "Referral Program v1", metric: "CAC", impact: "-15%", status: "Running", variant: 'success' },
        { title: "LinkedIn Ad Campaign", metric: "CTR", impact: "+2.4%", status: "Paused", variant: 'warning' },
        { title: "Onboarding Redesign", metric: "Activation", impact: "+8%", status: "Completed", variant: 'info' },
        { title: "Email Drip Series", metric: "Retention", impact: "+5%", status: "Running", variant: 'success' },
        { title: "Pricing Page A/B", metric: "Conversion", impact: "+12%", status: "Analyzing", variant: 'coral' },
        { title: "Influencer Outreach", metric: "Traffic", impact: "+40%", status: "Running", variant: 'success' }
      ].map((exp, i) => (
        <div key={i} className="bg-white border border-[#E8E5E1] rounded-xl p-5 space-y-4 hover:border-[#D97757] transition-all">
          <div className="flex justify-between items-start">
            <h3 className="text-14 font-bold">{exp.title}</h3>
            <Badge variant={exp.variant as any}>{exp.status}</Badge>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-11 text-[#9E9E9E] uppercase font-bold">Metric</p>
              <p className="text-13 font-bold">{exp.metric}</p>
            </div>
            <div className="text-right">
              <p className="text-11 text-[#9E9E9E] uppercase font-bold">Impact</p>
              <p className={cn("text-13 font-bold", exp.impact.startsWith('+') ? "text-[#3DAA6E]" : "text-[#E5534B]")}>{exp.impact}</p>
            </div>
          </div>
          <button className="w-full py-2 border border-[#E8E5E1] rounded-lg text-11 font-bold hover:bg-[#F1EFEC] transition-colors">View Details</button>
        </div>
      ))}
    </div>
  </div>
);

const NetworkTab = ({ activeSubTab }: { activeSubTab: string }) => (
  <div className="p-8 space-y-8">
    <div className="flex items-center justify-between">
      <h2 className="text-22 font-extrabold">Founder Network</h2>
      <div className="flex items-center gap-3">
        <div className="flex bg-[#F9F8F7] border border-[#E8E5E1] rounded-lg p-1">
          {['All', 'Founders', 'Mentors', 'Investors'].map(f => (
            <button key={f} className="px-3 py-1 text-11 font-bold rounded-md hover:bg-white transition-all">{f}</button>
          ))}
        </div>
      </div>
    </div>
    <div className="grid grid-cols-3 gap-6">
      {[
        { name: "Priya Menon", role: "CEO, BuildBot", city: "Bangalore", initials: "PM" },
        { name: "Rahul Joshi", role: "Founder, FinFlow", city: "Mumbai", initials: "RJ" },
        { name: "Neha Sharma", role: "CTO, EduStack", city: "Delhi", initials: "NS" },
        { name: "Arjun Kapoor", role: "Founder, LogiTrack", city: "Hyderabad", initials: "AK" },
        { name: "Divya Nair", role: "CEO, HealthPulse", city: "Chennai", initials: "DN" },
        { name: "Vikram Singh", role: "Founder, AgriSmart", city: "Pune", initials: "VS" }
      ].map((person, i) => (
        <div key={i} className="bg-white border border-[#E8E5E1] rounded-xl p-5 flex flex-col items-center text-center space-y-4 hover:border-[#D97757] transition-all">
          <Avatar initials={person.initials} size={56} />
          <div>
            <h3 className="text-15 font-bold">{person.name}</h3>
            <p className="text-13 text-[#6B6B6B]">{person.role}</p>
            <p className="text-11 text-[#9E9E9E]">{person.city}</p>
          </div>
          <div className="flex gap-2 w-full">
            <button className="flex-1 py-2 bg-[#D97757] text-white rounded-lg text-11 font-bold hover:bg-[#C4623E] transition-colors">Message</button>
            <button className="px-3 py-2 border border-[#E8E5E1] rounded-lg text-[#6B6B6B] hover:bg-[#F1EFEC] transition-colors"><Users size={16} /></button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ServicesTab = ({ activeSubTab }: { activeSubTab: string }) => (
  <div className="p-8 space-y-8">
    <div className="flex items-center justify-between">
      <h2 className="text-22 font-extrabold">Founder Services</h2>
      <div className="flex items-center gap-3">
        <div className="flex bg-[#F9F8F7] border border-[#E8E5E1] rounded-lg p-1">
          {['All', 'Legal', 'CA', 'Registration'].map(f => (
            <button key={f} className="px-3 py-1 text-11 font-bold rounded-md hover:bg-white transition-all">{f}</button>
          ))}
        </div>
      </div>
    </div>
    <div className="grid grid-cols-2 gap-6">
      {[
        { title: "Company Registration", provider: "LegalKart", price: "₹4,999", time: "5-7 days", icon: Building2 },
        { title: "GST Filing & Compliance", provider: "ClearTax", price: "₹1,999/mo", time: "Monthly", icon: CheckCircle2 },
        { title: "Founder Agreement", provider: "Vakilsearch", price: "₹2,499", time: "2 days", icon: Briefcase },
        { title: "Startup India DIPP", provider: "IndiaFilings", price: "₹3,500", time: "10 days", icon: Rocket }
      ].map((service, i) => (
        <div key={i} className="bg-white border border-[#E8E5E1] rounded-xl p-6 flex items-start gap-5 hover:border-[#D97757] transition-all group">
          <div className="w-12 h-12 rounded-xl bg-[#F9F8F7] flex items-center justify-center text-[#D97757] group-hover:bg-[#F5E6DF]">
            <service.icon size={24} />
          </div>
          <div className="flex-1 space-y-2">
            <div className="flex justify-between items-start">
              <h3 className="text-15 font-bold">{service.title}</h3>
              <span className="text-14 font-bold text-[#D97757]">{service.price}</span>
            </div>
            <p className="text-13 text-[#6B6B6B]">Provided by {service.provider}</p>
            <div className="flex items-center gap-4 pt-2">
              <span className="text-11 text-[#9E9E9E] flex items-center gap-1"><Clock size={12} /> {service.time}</span>
              <button className="text-11 font-bold text-[#D97757] hover:underline">Book Now →</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const CommunitiesTab = ({ activeSubTab }: { activeSubTab: string }) => (
  <div className="p-8 space-y-8">
    <div className="flex items-center justify-between">
      <h2 className="text-22 font-extrabold">Founder Communities</h2>
      <button className="px-4 py-2 bg-[#D97757] text-white rounded-lg text-13 font-bold hover:bg-[#C4623E] transition-colors">Discover More</button>
    </div>
    <div className="grid grid-cols-3 gap-6">
      {[
        { name: "SaaS Founders India", members: "12.4k", type: "Public", initials: "SF" },
        { name: "D2C Mastermind", members: "3.2k", type: "Private", initials: "DM" },
        { name: "Fintech Circle", members: "5.8k", type: "Public", initials: "FC" },
        { name: "Women in Tech", members: "8.1k", type: "Public", initials: "WT" },
        { name: "Seed Stage Founders", members: "1.5k", type: "Private", initials: "SS" },
        { name: "AI/ML Builders", members: "9.4k", type: "Public", initials: "AI" }
      ].map((comm, i) => (
        <div key={i} className="bg-white border border-[#E8E5E1] rounded-xl p-5 space-y-4 hover:border-[#D97757] transition-all">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#F1EFEC] flex items-center justify-center text-15 font-bold text-[#D97757]">{comm.initials}</div>
            <div>
              <h3 className="text-14 font-bold">{comm.name}</h3>
              <p className="text-11 text-[#9E9E9E]">{comm.members} members · {comm.type}</p>
            </div>
          </div>
          <button className="w-full py-2 border border-[#E8E5E1] rounded-lg text-11 font-bold hover:bg-[#F5E6DF] hover:text-[#D97757] hover:border-[#D97757] transition-all">Join Community</button>
        </div>
      ))}
    </div>
  </div>
);

const LearnTab = ({ activeSubTab }: { activeSubTab: string }) => (
  <div className="p-8 space-y-8">
    <div className="flex items-center justify-between">
      <h2 className="text-22 font-extrabold">Founder Academy</h2>
      <div className="flex items-center gap-3">
        {['All', 'Courses', 'Playbooks', 'Stories'].map(f => (
          <button key={f} className="px-4 py-1.5 bg-[#F9F8F7] border border-[#E8E5E1] rounded-full text-13 font-medium hover:bg-[#F5E6DF] hover:text-[#D97757] transition-all">{f}</button>
        ))}
      </div>
    </div>
    <div className="grid grid-cols-3 gap-6">
      {[
        { title: "Zero to One: SaaS", type: "Course", duration: "12 hours", lessons: 24, icon: GraduationCap },
        { title: "Fundraising Playbook", type: "Playbook", duration: "45 mins read", lessons: 12, icon: DollarSign },
        { title: "Growth Hacking 101", type: "Course", duration: "8 hours", lessons: 18, icon: TrendingUp },
        { title: "Legal for Founders", type: "Playbook", duration: "30 mins read", lessons: 8, icon: Building2 },
        { title: "Hiring Your First 10", type: "Course", duration: "5 hours", lessons: 10, icon: Users },
        { title: "Product-Market Fit", type: "Playbook", duration: "1 hour read", lessons: 15, icon: Rocket }
      ].map((item, i) => (
        <div key={i} className="bg-white border border-[#E8E5E1] rounded-xl overflow-hidden hover:border-[#D97757] transition-all group">
          <div className="h-32 bg-[#F9F8F7] flex items-center justify-center text-[#D97757] group-hover:bg-[#F5E6DF]">
            <item.icon size={40} />
          </div>
          <div className="p-5 space-y-3">
            <div className="flex justify-between items-center">
              <Badge variant={item.type === 'Course' ? 'info' : 'coral'}>{item.type}</Badge>
              <span className="text-11 text-[#9E9E9E]">{item.duration}</span>
            </div>
            <h3 className="text-15 font-bold">{item.title}</h3>
            <p className="text-11 text-[#6B6B6B]">{item.lessons} modules included</p>
            <button className="w-full py-2 bg-[#F1EFEC] rounded-lg text-11 font-bold hover:bg-[#D97757] hover:text-white transition-all">Start Learning</button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ToolsTab = ({ activeSubTab }: { activeSubTab: string }) => (
  <div className="p-8 space-y-8">
    <div className="flex items-center justify-between">
      <h2 className="text-22 font-extrabold">Founder Toolbox</h2>
      <div className="flex items-center gap-3">
        {['All', 'AI Tools', 'Templates', 'Integrations'].map(f => (
          <button key={f} className="px-4 py-1.5 bg-[#F9F8F7] border border-[#E8E5E1] rounded-full text-13 font-medium hover:bg-[#F5E6DF] hover:text-[#D97757] transition-all">{f}</button>
        ))}
      </div>
    </div>
    <div className="grid grid-cols-3 gap-6">
      {[
        { title: "AI Pitch Deck Gen", type: "AI Tool", desc: "Generate decks in seconds", icon: Sparkles },
        { title: "Equity Calculator", type: "Template", desc: "Plan your cap table", icon: DollarSign },
        { title: "CRM Integration", type: "Integration", desc: "Sync with HubSpot/Salesforce", icon: Share2 },
        { title: "Legal Doc Templates", type: "Template", desc: "Standard startup contracts", icon: Building2 },
        { title: "Hiring Pipeline", type: "Template", desc: "Track candidates efficiently", icon: Users },
        { title: "AI Market Research", type: "AI Tool", desc: "Analyze competitors with AI", icon: Search }
      ].map((tool, i) => (
        <div key={i} className="bg-white border border-[#E8E5E1] rounded-xl p-6 space-y-4 hover:border-[#D97757] transition-all group">
          <div className="w-10 h-10 rounded-lg bg-[#F1EFEC] flex items-center justify-center text-[#D97757] group-hover:bg-[#F5E6DF]">
            <tool.icon size={20} />
          </div>
          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <h3 className="text-15 font-bold">{tool.title}</h3>
              <Badge variant={tool.type === 'AI Tool' ? 'coral' : 'info'}>{tool.type}</Badge>
            </div>
            <p className="text-13 text-[#6B6B6B]">{tool.desc}</p>
          </div>
          <button className="w-full py-2 border border-[#E8E5E1] rounded-lg text-11 font-bold hover:bg-[#F5E6DF] hover:text-[#D97757] hover:border-[#D97757] transition-all">Use Tool</button>
        </div>
      ))}
    </div>
  </div>
);

const MarketplaceTab = ({ activeSubTab }: { activeSubTab: string }) => (
  <div className="p-8 space-y-8">
    <div className="flex items-center justify-between">
      <h2 className="text-22 font-extrabold">Marketplace Deals</h2>
      <button className="px-4 py-2 bg-[#D97757] text-white rounded-lg text-13 font-bold hover:bg-[#C4623E] transition-colors">Submit Deal</button>
    </div>
    <div className="grid grid-cols-2 gap-6">
      {[
        { title: "AWS Activate", provider: "Amazon Web Services", deal: "$5,000 Credits", icon: Building2 },
        { title: "Stripe Atlas", provider: "Stripe", deal: "50% off registration", icon: DollarSign },
        { title: "HubSpot for Startups", provider: "HubSpot", deal: "90% off first year", icon: Users },
        { title: "Notion for Startups", provider: "Notion", deal: "6 months free", icon: Briefcase },
        { title: "Google Cloud Credits", provider: "Google", deal: "$2,000 Credits", icon: Globe },
        { title: "Zendesk for Startups", provider: "Zendesk", deal: "6 months free", icon: MessageSquare }
      ].map((deal, i) => (
        <div key={i} className="bg-white border border-[#E8E5E1] rounded-xl p-6 flex items-center gap-5 hover:border-[#D97757] transition-all group">
          <div className="w-14 h-14 rounded-xl bg-[#F9F8F7] flex items-center justify-center text-[#D97757] group-hover:bg-[#F5E6DF]">
            <deal.icon size={28} />
          </div>
          <div className="flex-1">
            <h3 className="text-15 font-bold">{deal.title}</h3>
            <p className="text-13 text-[#6B6B6B]">{deal.provider}</p>
            <p className="text-14 font-bold text-[#3DAA6E] mt-1">{deal.deal}</p>
          </div>
          <button className="px-4 py-2 bg-[#F1EFEC] rounded-lg text-11 font-bold hover:bg-[#D97757] hover:text-white transition-all">Claim Deal</button>
        </div>
      ))}
    </div>
  </div>
);

const InfoRow = ({ label, value }: { label: string, value: string }) => (
  <div className="flex justify-between text-11">
    <span className="text-[#9E9E9E]">{label}</span>
    <span className="font-bold text-[#1A1A1A]">{value}</span>
  </div>
);

const PlaceholderTab = ({ title, subTab }: { title: string, subTab: string }) => (
  <div className="p-8 space-y-8">
    <div className="flex items-center justify-between">
      <h2 className="text-22 font-extrabold">{title} {subTab && `· ${subTab}`}</h2>
      <button className="px-4 py-2 bg-[#D97757] text-white rounded-lg text-13 font-bold hover:bg-[#C4623E] transition-colors">Action</button>
    </div>
    <div className="grid grid-cols-3 gap-6">
      {[1, 2, 3, 4, 5, 6].map(i => (
        <div key={i} className="bg-white border border-[#E8E5E1] rounded-xl p-6 space-y-4 hover:border-[#D97757] hover:bg-[#F5E6DF]/10 transition-all group">
          <div className="w-10 h-10 rounded-lg bg-[#F1EFEC] flex items-center justify-center text-[#D97757]">
            <Rocket size={20} />
          </div>
          <h3 className="text-15 font-bold">Sample Item {i}</h3>
          <p className="text-13 text-[#6B6B6B]">This is a placeholder for the {title} content. Real data will be populated here.</p>
          <button className="text-11 font-bold text-[#D97757] hover:underline">Learn more →</button>
        </div>
      ))}
    </div>
  </div>
);

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [activeSubTab, setActiveSubTab] = useState<string>('');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isRightPanelOpen, setIsRightPanelOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  useEffect(() => {
    const tab = NAV_ITEMS.find(t => t.id === activeTab);
    if (tab?.subTabs) {
      setActiveSubTab(tab.subTabs[0]);
    } else {
      setActiveSubTab('');
    }
  }, [activeTab]);

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <HomeTab onOpenInsights={() => setIsRightPanelOpen(true)} />;
      case 'hubs': return <HubsTab activeSubTab={activeSubTab} />;
      case 'meetups': return <MeetupsTab activeSubTab={activeSubTab} />;
      case 'chats': return <ChatsTab activeSubTab={activeSubTab} />;
      case 'hiring': return <HiringTab activeSubTab={activeSubTab} />;
      case 'fundraising': return <FundraisingTab activeSubTab={activeSubTab} />;
      case 'dashboard': return <DashboardTab activeSubTab={activeSubTab} />;
      case 'notifications': return <NotificationsTab activeSubTab={activeSubTab} />;
      case 'profile': return <ProfileTab activeSubTab={activeSubTab} />;
      case 'build': return <BuildTab activeSubTab={activeSubTab} />;
      case 'growth': return <GrowthTab activeSubTab={activeSubTab} />;
      case 'network': return <NetworkTab activeSubTab={activeSubTab} />;
      case 'services': return <ServicesTab activeSubTab={activeSubTab} />;
      case 'communities': return <CommunitiesTab activeSubTab={activeSubTab} />;
      case 'learn': return <LearnTab activeSubTab={activeSubTab} />;
      case 'tools': return <ToolsTab activeSubTab={activeSubTab} />;
      case 'marketplace': return <MarketplaceTab activeSubTab={activeSubTab} />;
      default: return <PlaceholderTab title={NAV_ITEMS.find(t => t.id === activeTab)?.label || ''} subTab={activeSubTab} />;
    }
  };

  return (
    <div className="flex h-screen w-full bg-white overflow-hidden font-sans selection:bg-[#F5E6DF] selection:text-[#D97757]">
      {/* Sidebar */}
      <motion.aside 
        animate={{ width: isSidebarCollapsed ? 60 : 220 }}
        className="h-full bg-white border-r border-[#E8E5E1] flex flex-col z-30 shrink-0"
      >
        <div className="h-14 flex items-center px-4 justify-between border-b border-[#E8E5E1]">
          {!isSidebarCollapsed && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: TOKENS.coral }}>
                <Rocket size={18} className="text-white" />
              </div>
              <span className="font-extrabold text-15 tracking-tight">Founder OS</span>
            </div>
          )}
          <button 
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="p-1.5 hover:bg-[#F1EFEC] rounded-md transition-colors text-[#6B6B6B]"
          >
            {isSidebarCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar py-2">
          {NAV_ITEMS.map((item) => (
            <SidebarItem 
              key={item.id}
              item={item}
              isActive={activeTab === item.id}
              isCollapsed={isSidebarCollapsed}
              onClick={() => setActiveTab(item.id)}
            />
          ))}
        </div>

        <div className="p-3 border-t border-[#E8E5E1]">
          <div className={cn("flex items-center gap-3", isSidebarCollapsed ? "justify-center" : "px-1")}>
            <Avatar initials="AK" size={32} />
            {!isSidebarCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-13 font-bold truncate">Arjun Kapoor</p>
                <p className="text-11 text-[#9E9E9E] truncate">LogiTrack</p>
              </div>
            )}
            {!isSidebarCollapsed && <Wrench size={16} className="text-[#9E9E9E] hover:text-[#D97757] cursor-pointer" />}
          </div>
        </div>
      </motion.aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 relative h-full">
        {/* Topbar */}
        <header className="h-14 border-b border-[#E8E5E1] bg-white flex items-center px-6 justify-between z-20 shrink-0">
          <h1 className="text-15 font-bold">{NAV_ITEMS.find(t => t.id === activeTab)?.label}</h1>
          
          <div className="relative group">
            <div className={cn(
              "flex items-center gap-2 px-3 bg-white border border-[#E8E5E1] rounded-lg h-9 w-[340px] transition-all duration-150",
              searchFocused ? "border-[#D97757] ring-4 ring-[#F5E6DF]" : "group-hover:border-[#D97757]"
            )}>
              <Search size={16} className="text-[#9E9E9E]" />
              <input 
                type="text" 
                placeholder="Search founders, events, tools..."
                className="bg-transparent border-none outline-none text-13 w-full placeholder:text-[#9E9E9E]"
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="flex items-center gap-1.5 px-3 h-9 border border-[#D97757] text-[#D97757] rounded-lg text-13 font-bold hover:bg-[#F5E6DF] transition-colors">
              <Sparkles size={14} />
              AI Copilot
            </button>
            <div className="relative cursor-pointer hover:bg-[#F1EFEC] p-2 rounded-full transition-colors">
              <Bell size={20} className="text-[#6B6B6B]" />
              <div className="absolute top-2 right-2 w-2 h-2 rounded-full border-2 border-white" style={{ backgroundColor: TOKENS.coral }} />
            </div>
            <div className="flex items-center gap-1 cursor-pointer hover:bg-[#F1EFEC] p-1 pr-2 rounded-full transition-colors">
              <Avatar initials="AK" size={28} />
              <ChevronRight size={14} className="rotate-90 text-[#9E9E9E]" />
            </div>
          </div>
        </header>

        {/* Sub-tab bar */}
        {NAV_ITEMS.find(t => t.id === activeTab)?.subTabs && (
          <div className="h-12 border-b border-[#E8E5E1] bg-white flex items-center px-6 gap-1 overflow-x-auto no-scrollbar sticky top-0 z-10 shrink-0">
            {NAV_ITEMS.find(t => t.id === activeTab)?.subTabs?.map((sub) => (
              <button
                key={sub}
                onClick={() => setActiveSubTab(sub)}
                className={cn(
                  "px-4 h-8 rounded-full text-13 font-medium whitespace-nowrap transition-all duration-150",
                  activeSubTab === sub 
                    ? "bg-[#D97757] text-white" 
                    : "text-[#6B6B6B] hover:bg-[#F1EFEC]"
                )}
              >
                {sub}
              </button>
            ))}
          </div>
        )}

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto no-scrollbar bg-white">
          {renderContent()}
        </div>
      </main>

      {/* Right Panel */}
      <AnimatePresence>
        {isRightPanelOpen && (
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-[280px] h-full bg-white border-l border-[#E8E5E1] z-40 flex flex-col shrink-0"
          >
            <div className="h-14 flex items-center px-5 justify-between border-b border-[#E8E5E1]">
              <h2 className="text-15 font-bold">Insights</h2>
              <button 
                onClick={() => setIsRightPanelOpen(false)}
                className="p-1.5 hover:bg-[#F1EFEC] rounded-md transition-colors text-[#6B6B6B]"
              >
                <X size={18} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5 space-y-6 no-scrollbar">
              <section>
                <h3 className="text-11 font-bold text-[#9E9E9E] uppercase tracking-wider mb-3">Quick Stats</h3>
                <div className="space-y-3">
                  <StatCard label="Network Reach" value="12.4k" trend="+12%" />
                  <StatCard label="Active Leads" value="48" trend="+5" />
                  <StatCard label="Profile Views" value="842" trend="+18%" />
                </div>
              </section>

              <section>
                <h3 className="text-11 font-bold text-[#9E9E9E] uppercase tracking-wider mb-3">Suggested Actions</h3>
                <div className="space-y-2">
                  <ActionItem icon={UserPlus} label="Connect with 3 investors" />
                  <ActionItem icon={Calendar} label="RSVP to Founder Meetup" />
                  <ActionItem icon={Rocket} label="Update launch progress" />
                </div>
              </section>

              <section>
                <h3 className="text-11 font-bold text-[#9E9E9E] uppercase tracking-wider mb-3">Related People</h3>
                <div className="space-y-4">
                  <PersonRow name="Priya Menon" role="CEO, BuildBot" initials="PM" />
                  <PersonRow name="Rahul Joshi" role="Founder, FinFlow" initials="RJ" />
                  <PersonRow name="Neha Sharma" role="CTO, EduStack" initials="NS" />
                </div>
              </section>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}
