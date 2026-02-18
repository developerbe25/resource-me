import React, { useState, useRef, useEffect } from 'react';
import { 
  Users, FileCheck, TrendingUp, Sparkles, Plus, Download, Printer, 
  TrendingDown, FileText, MapPin, Calendar, Search, ArrowRight, BrainCircuit,
  Eye, MoreHorizontal, CheckCircle, Star, Filter, CreditCard, History,
  MessageSquare, HelpCircle, Mail, Phone, ArrowLeft, LogOut, Menu, X,
  Award, Globe, Briefcase, Layers, Send,
  Bold, Italic, List, Link, UploadCloud, Trash2, Paperclip,
  Shield, ShoppingBag, Truck, Sun, Moon, ArrowUpRight,
  Linkedin, Twitter, Instagram, Facebook, Bot, ChevronDown, File,
  Check
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Button, Card, SectionHeader, StatCard, Badge, Modal, Input, Select, Tabs } from './components/UI';
import { Bid, Project, User, ProjectStatus, UserRole, Transaction, Supplier } from './types';
import { analyzeBidComparison, generateProcurementDraft, chatWithAiBot } from './services/geminiService';

const MOCK_BIDS: Bid[] = [
  { 
    id: '1', 
    projectId: 'p1', 
    title: 'Enterprise Cloud Transformation Proposal',
    supplierName: "CloudCorp Global", 
    location: "San Francisco, USA",
    submissionDate: "2023-10-25",
    amount: 75000, 
    technicalScore: 88, 
    status: 'SUBMITTED' 
  },
  { 
    id: '2', 
    projectId: 'p1', 
    title: 'Data Migration & Analytics Suite',
    supplierName: "SkyHigh Data", 
    location: "Berlin, Germany",
    submissionDate: "2023-10-26",
    amount: 82000, 
    technicalScore: 92, 
    status: 'SUBMITTED' 
  },
  { 
    id: '3', 
    projectId: 'p1', 
    title: 'Budget-Friendly Hosting Solutions',
    supplierName: "BudgetHost Inc", 
    location: "Bangalore, India",
    submissionDate: "2023-10-27",
    amount: 45000, 
    technicalScore: 60, 
    status: 'REJECTED' 
  }
];

const MOCK_PROJECTS: Project[] = [
  { 
    id: 'p1', 
    title: 'Cloud Migration Strategy', 
    serviceId: 's1', 
    status: ProjectStatus.TENDER_OPEN, // Changed for demo
    createdAt: '2023-10-20',
    category: 'IT Services',
    unspscCode: '81110000',
    budget: '$50,000 - $80,000'
  },
  { 
    id: 'p2', 
    title: 'Q4 Marketing Campaign', 
    serviceId: 's2', 
    status: ProjectStatus.DRAFT, 
    createdAt: '2023-10-22',
    category: 'Marketing',
    unspscCode: '80140000',
    budget: '$20,000'
  },
];

const MOCK_USER: User = {
  id: 'u1',
  name: 'Alex Chen',
  email: 'alex@techstart.io',
  role: UserRole.CUSTOMER,
  companyName: 'TechStart Inc.',
  balance: 2450,
  escrowBalance: 15000,
  kycStatus: 'VERIFIED'
};

const MOCK_SUPPLIERS: Supplier[] = [
  { 
    id: 's1', 
    name: 'CloudCorp Global', 
    location: 'San Francisco, USA', 
    rating: 4.8,
    email: 'contact@cloudcorp.com',
    phone: '+1 (415) 555-0101',
    category: 'IT Infrastructure',
    products: ['Cloud Hosting', 'Server Hardware'],
    services: ['Migration Services', '24/7 Support'],
    tier: 'Platinum',
    joinedDate: '2021-03-15'
  },
  { 
    id: 's2', 
    name: 'SkyHigh Data', 
    location: 'Berlin, Germany', 
    rating: 4.6,
    email: 'hello@skyhighdata.de',
    phone: '+49 30 123456',
    category: 'Data Analytics',
    products: ['Data Lake', 'BI Tools'],
    services: ['Data Engineering', 'Consulting'],
    tier: 'Gold',
    joinedDate: '2022-01-10'
  },
  { 
    id: 's3', 
    name: 'BudgetHost Inc', 
    location: 'Bangalore, India', 
    rating: 3.9,
    email: 'sales@budgethost.in',
    phone: '+91 80 9876 5432',
    category: 'Web Hosting',
    products: ['Shared Hosting', 'VPS'],
    services: ['Basic Support'],
    tier: 'Silver',
    joinedDate: '2023-05-20'
  },
  { 
    id: 's4', 
    name: 'Legal Eagles LLP', 
    location: 'London, UK', 
    rating: 4.9,
    email: 'info@legaleagles.uk',
    phone: '+44 20 7946 0999',
    category: 'Legal Services',
    products: ['Contract Templates'],
    services: ['IP Law', 'Corporate Law'],
    tier: 'Platinum',
    joinedDate: '2020-11-05'
  },
  { 
    id: 's5', 
    name: 'Marketing Maestros', 
    location: 'New York, USA', 
    rating: 4.5,
    email: 'growth@maestros.ny',
    phone: '+1 (212) 555-1234',
    category: 'Marketing',
    products: ['Ad Assets'],
    services: ['Digital Strategy', 'SEO'],
    tier: 'Gold',
    joinedDate: '2022-08-14'
  },
  { 
    id: 's6', 
    name: 'DevOps Dynamics', 
    location: 'Tel Aviv, Israel', 
    rating: 4.7,
    email: 'ops@devops-dynamics.il',
    phone: '+972 3 555 7890',
    category: 'Software Development',
    products: ['CI/CD Pipelines'],
    services: ['DevOps Consulting', 'Security Audits'],
    tier: 'Gold',
    joinedDate: '2021-12-01'
  },
];

const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 't1', date: '2023-10-24', description: 'Deposit Funds', amount: 5000, type: 'CREDIT' },
  { id: 't2', date: '2023-10-22', description: 'Project Escrow - Cloud Migration', amount: -2500, type: 'DEBIT' },
  { id: 't3', date: '2023-10-15', description: 'Service Fee - Oct', amount: -50, type: 'DEBIT' },
  { id: 't4', date: '2023-10-10', description: 'Refund - Project Cancelled', amount: 1200, type: 'CREDIT' },
];

const YousourceLogo = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <rect x="3" y="6" width="15" height="15" rx="2" stroke="currentColor" strokeWidth="2.5" />
    <path d="M13 11L21 3" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M21 3V9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M21 3H15" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// -- Navigation Structure --

const TopNavigation = ({ onNavigate, onLogin, onAdminLogin }: { onNavigate: (page: string) => void, onLogin: () => void, onAdminLogin: () => void }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#0d1117]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('landing')}>
             <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center text-white">
               <YousourceLogo size={20} />
             </div>
             <span className="font-bold text-xl text-slate-800 dark:text-white">Yousource</span>
          </div>
          
          <div className="hidden lg:flex items-center gap-6">
            <button onClick={() => onNavigate('about-platform')} className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 py-2">Platform</button>
            <button onClick={() => onNavigate('about-us')} className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 py-2">About Us</button>
            <button onClick={() => onNavigate('services')} className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 py-2">Services</button>
            <button onClick={() => onNavigate('for-suppliers')} className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 py-2">For Suppliers</button>
            <button onClick={() => onNavigate('company')} className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 py-2">Company</button>
            <button onClick={() => onNavigate('pricing')} className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 py-2">Pricing</button>
            <button onClick={() => onNavigate('careers')} className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 py-2">Careers</button>
            <button onClick={() => onNavigate('contact')} className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 py-2">Contact Us</button>
          </div>

          <div className="flex items-center gap-3">
             <Button variant="ghost" size="sm" onClick={onAdminLogin} className="hidden md:flex text-slate-600 dark:text-slate-400">
               <Shield size={16} className="mr-2"/> Admin
             </Button>
             <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 hidden md:block"></div>
             <Button size="sm" onClick={onLogin}>Log In</Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

// -- Reusable Page Layout --

const SimplePageLayout = ({ title, subtitle, children, onBack, onNavigate, onLogin, onAdminLogin }: { 
  title: string, 
  subtitle?: string,
  children?: React.ReactNode, 
  onBack: () => void,
  onNavigate: (page: string) => void,
  onLogin: () => void,
  onAdminLogin: () => void
}) => (
  <div className="min-h-screen bg-slate-50 dark:bg-[#0d1117] flex flex-col pt-16">
    <TopNavigation onNavigate={onNavigate} onLogin={onLogin} onAdminLogin={onAdminLogin} />
    <div className="flex-1 max-w-5xl mx-auto px-4 py-12 w-full animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8 text-center md:text-left">
        <Button variant="ghost" onClick={onBack} size="sm" className="mb-4">
            <ArrowLeft size={16}/> Back to Home
        </Button>
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white mb-2">{title}</h1>
        {subtitle && <p className="text-xl text-slate-500 dark:text-slate-400">{subtitle}</p>}
        <div className="w-full h-px bg-slate-200 dark:bg-slate-800 mt-6" />
      </div>
      <div className="text-slate-700 dark:text-slate-300 space-y-6 leading-relaxed">
        {children}
      </div>
    </div>
    <PublicFooter onNavigate={(page) => { if (page !== 'landing') onNavigate(page); }} />
  </div>
);

// -- Content Pages --

const AboutPlatformPage = (props: any) => (
  <SimplePageLayout title="About Yousource" subtitle="Simplifying procurement for the modern enterprise" {...props}>
    <div className="space-y-8">
      <div className="prose dark:prose-invert max-w-none">
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Project Overview</h3>
        <p>
          Yousource is an on-demand sourcing SaaS platform designed to simplify and professionalize the way organizations source quality products and services. 
          Our platform is structured around UNSPSC categories, ensuring standardized and well-organized procurement.
        </p>
        <p>
          Each requirement submitted by a user undergoes thorough research, competitive tendering, and a Total Cost of Ownership (TCO) analysis—giving businesses 
          the confidence that they are choosing the option with the highest added value.
        </p>
        
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-8">Mission & Vision</h3>
        <div className="grid md:grid-cols-2 gap-6 mt-4">
          <Card className="bg-primary-50 dark:bg-primary-900/10 border-primary-100 dark:border-primary-900/30">
            <h4 className="font-bold text-primary-700 dark:text-primary-400 mb-2">Our Mission</h4>
            <p>To make professional sourcing accessible to every business by connecting them with supplier talent through a transparent and well-governed process.</p>
          </Card>
          <Card className="bg-secondary-50 dark:bg-secondary-900/10 border-secondary-100 dark:border-secondary-900/30">
            <h4 className="font-bold text-secondary-700 dark:text-secondary-400 mb-2">Our Vision</h4>
            <p>To transform procurement into a seamless, data-driven, and accessible service for every business, with ZERO commitment required from customers.</p>
          </Card>
        </div>
      </div>
    </div>
  </SimplePageLayout>
);

const PricingPage = (props: any) => (
  <SimplePageLayout title="Pricing Plans" subtitle="Flexible options for businesses of all sizes" {...props}>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <Card className="border-slate-200 dark:border-slate-800 hover:border-primary-500 transition-all">
        <h3 className="text-xl font-bold mb-2">Starter</h3>
        <div className="text-4xl font-bold mb-4">$0 <span className="text-sm font-normal text-slate-500">/mo</span></div>
        <p className="text-slate-500 mb-6 text-sm">Perfect for SMEs starting their procurement journey.</p>
        <ul className="space-y-3 mb-8 text-sm">
          <li className="flex gap-2"><Check size={16} className="text-green-500"/> Access to Marketplace</li>
          <li className="flex gap-2"><Check size={16} className="text-green-500"/> 1 Active RFP per month</li>
          <li className="flex gap-2"><Check size={16} className="text-green-500"/> Basic Supplier Verification</li>
        </ul>
        <Button variant="outline" fullWidth onClick={props.onLogin}>Get Started</Button>
      </Card>

      <Card className="border-primary-500 ring-2 ring-primary-500/20 relative">
        <div className="absolute top-0 right-0 bg-primary-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">POPULAR</div>
        <h3 className="text-xl font-bold mb-2">Professional</h3>
        <div className="text-4xl font-bold mb-4">$299 <span className="text-sm font-normal text-slate-500">/mo</span></div>
        <p className="text-slate-500 mb-6 text-sm">For growing companies needing on-demand sourcing.</p>
        <ul className="space-y-3 mb-8 text-sm">
          <li className="flex gap-2"><Check size={16} className="text-green-500"/> Unlimited RFPs</li>
          <li className="flex gap-2"><Check size={16} className="text-green-500"/> AI Draft Generation</li>
          <li className="flex gap-2"><Check size={16} className="text-green-500"/> Advanced Supplier Audits</li>
          <li className="flex gap-2"><Check size={16} className="text-green-500"/> Priority Support</li>
        </ul>
        <Button fullWidth onClick={props.onLogin}>Start Free Trial</Button>
      </Card>

      <Card className="border-slate-200 dark:border-slate-800 hover:border-primary-500 transition-all">
        <h3 className="text-xl font-bold mb-2">Enterprise</h3>
        <div className="text-4xl font-bold mb-4">Custom</div>
        <p className="text-slate-500 mb-6 text-sm">Tailored solutions for large organizations.</p>
        <ul className="space-y-3 mb-8 text-sm">
          <li className="flex gap-2"><Check size={16} className="text-green-500"/> Dedicated Procurement Mgr</li>
          <li className="flex gap-2"><Check size={16} className="text-green-500"/> Custom ERP Integration</li>
          <li className="flex gap-2"><Check size={16} className="text-green-500"/> SLA Guarantees</li>
          <li className="flex gap-2"><Check size={16} className="text-green-500"/> White-label Portal</li>
        </ul>
        <Button variant="outline" fullWidth onClick={() => props.onNavigate('contact')}>Contact Sales</Button>
      </Card>
    </div>
  </SimplePageLayout>
);

const ServicesPage = (props: any) => (
  <SimplePageLayout title="Our Services" subtitle="On-demand sourcing solutions with zero commitment" {...props}>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {[
        { title: '1. Market Research (RFI)', desc: 'Comprehensive market analysis to identify potential suppliers and understand market trends before you commit.' },
        { title: '2. Supplier Legal & Governance Prequalification', desc: 'Detailed compliance checks ensuring suppliers meet all legal and governance requirements.' },
        { title: '3. Supplier Qualification Report', desc: 'In-depth audit of supplier capabilities, financial health, and operational reliability.' },
        { title: '4. Service Sourcing (RFP)', desc: 'End-to-end management of Request for Proposals for services, both global and local.' },
        { title: '5. Product Sourcing (RFP)', desc: 'Strategic sourcing for physical products, managing the tender process to secure the best TCO.' },
        { title: '6. Contract Negotiation & Management', desc: 'Expert negotiation support and lifecycle management of contracts to maximize value.' },
      ].map((s, i) => (
        <Card key={i} className="hover:border-primary-500 transition-colors">
           <h3 className="font-bold text-lg text-primary-600 dark:text-primary-400 mb-2">{s.title}</h3>
           <p className="text-slate-600 dark:text-slate-400">{s.desc}</p>
        </Card>
      ))}
    </div>
  </SimplePageLayout>
);

const ForSuppliersPage = (props: any) => (
  <SimplePageLayout title="For Suppliers" subtitle="Join our global network of verified partners" {...props}>
    <div className="space-y-8">
      <div className="bg-slate-900 text-white p-8 rounded-2xl flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1">
          <h3 className="text-2xl font-bold mb-4">Why Join Yousource?</h3>
          <ul className="space-y-3">
             <li className="flex gap-3"><CheckCircle className="text-emerald-400"/> Access qualified leads with zero marketing cost.</li>
             <li className="flex gap-3"><CheckCircle className="text-emerald-400"/> Transparent bidding process.</li>
             <li className="flex gap-3"><CheckCircle className="text-emerald-400"/> Guaranteed payments via Escrow.</li>
          </ul>
        </div>
        <div className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
           <div className="text-center">
             <div className="text-3xl font-bold mb-1">2,500+</div>
             <div className="text-sm opacity-80 mb-4">Active Buyers</div>
             <Button variant="secondary" onClick={() => props.onNavigate('signup')}>Register Now</Button>
           </div>
        </div>
      </div>

      <div>
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Registration Process</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
           {[
             { step: '1', title: 'Sign Up', desc: 'Create your free account.' },
             { step: '2', title: 'Profile', desc: 'Complete business profile.' },
             { step: '3', title: 'Verify', desc: 'Submit KYC documents.' },
             { step: '4', title: 'Bid', desc: 'Start bidding on RFPs.' },
           ].map((s) => (
             <div key={s.step} className="relative p-6 border border-slate-200 dark:border-slate-800 rounded-xl">
                <div className="text-4xl font-bold text-slate-200 dark:text-slate-800 absolute top-4 right-4">{s.step}</div>
                <h4 className="font-bold text-lg relative z-10">{s.title}</h4>
                <p className="text-slate-500 relative z-10 text-sm">{s.desc}</p>
             </div>
           ))}
        </div>
      </div>
    </div>
  </SimplePageLayout>
);

const CompanyPage = (props: any) => (
  <SimplePageLayout title="Our Company" subtitle="Empowering businesses through smart procurement" {...props}>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      <div>
        <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">Who We Are</h3>
        <p className="text-slate-600 dark:text-slate-300 mb-4">
          Yousource is a technology-first procurement company. We believe that professional sourcing shouldn't be a luxury available only to large enterprises.
        </p>
        <p className="text-slate-600 dark:text-slate-300">
          Our platform combines AI technology with human expertise to deliver governance, transparency, and value. We are especially designed for SMEs and startups that may not have the resources to establish a dedicated procurement function.
        </p>
      </div>
      <div>
        <Card className="bg-slate-50 dark:bg-slate-900">
           <h4 className="font-bold mb-4">Our Core Values</h4>
           <ul className="space-y-4">
              <li className="flex gap-3">
                 <div className="bg-white dark:bg-slate-800 p-2 rounded-lg shadow-sm"><Shield size={20} className="text-primary-600"/></div>
                 <div>
                    <div className="font-bold">Transparency</div>
                    <div className="text-sm text-slate-500">Open and honest processes.</div>
                 </div>
              </li>
              <li className="flex gap-3">
                 <div className="bg-white dark:bg-slate-800 p-2 rounded-lg shadow-sm"><BrainCircuit size={20} className="text-primary-600"/></div>
                 <div>
                    <div className="font-bold">Innovation</div>
                    <div className="text-sm text-slate-500">AI-driven solutions.</div>
                 </div>
              </li>
              <li className="flex gap-3">
                 <div className="bg-white dark:bg-slate-800 p-2 rounded-lg shadow-sm"><Users size={20} className="text-primary-600"/></div>
                 <div>
                    <div className="font-bold">Accessibility</div>
                    <div className="text-sm text-slate-500">Procurement for everyone.</div>
                 </div>
              </li>
           </ul>
        </Card>
      </div>
    </div>
  </SimplePageLayout>
);

const AboutUsPage = (props: any) => (
  <SimplePageLayout title="About Us" subtitle="Meet the team behind Yousource" {...props}>
    <div className="space-y-8">
       <p className="text-lg text-slate-600 dark:text-slate-300 max-w-3xl">
         Yousource was founded by a team of procurement veterans and tech innovators who saw a gap in how SMEs access sourcing talent. We are backed by leading industry promoters committed to digital transformation.
       </p>
       
       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="text-center">
               <div className="w-24 h-24 bg-slate-200 dark:bg-slate-700 rounded-full mx-auto mb-4"></div>
               <h4 className="font-bold text-lg">Team Member {i}</h4>
               <p className="text-primary-600 text-sm mb-2">Co-Founder</p>
               <p className="text-slate-500 text-sm">Ex-procurement leader with 15+ years of experience in global sourcing.</p>
            </Card>
          ))}
       </div>
    </div>
  </SimplePageLayout>
);

const CareersPage = (props: any) => {
  const [file, setFile] = useState<File | null>(null);

  return (
    <SimplePageLayout title="Careers" subtitle="Join us in shaping the future of procurement" {...props}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Current Openings</h3>
          <div className="space-y-4">
             {[
               { role: 'Senior React Developer', type: 'Remote', dept: 'Engineering' },
               { role: 'Procurement Specialist', type: 'Hybrid', dept: 'Operations' },
               { role: 'Account Manager', type: 'On-site', dept: 'Sales' },
             ].map((job, i) => (
               <div key={i} className="p-4 border border-slate-200 dark:border-slate-800 rounded-lg hover:border-primary-500 transition-colors cursor-pointer bg-white dark:bg-slate-900">
                  <div className="flex justify-between items-start">
                     <div>
                       <h4 className="font-bold text-lg">{job.role}</h4>
                       <p className="text-sm text-slate-500">{job.dept} • {job.type}</p>
                     </div>
                     <Button size="sm" variant="outline">Apply</Button>
                  </div>
               </div>
             ))}
          </div>
        </div>

        <Card>
           <h3 className="font-bold text-lg mb-4">Submit Your Resume</h3>
           <div className="space-y-4">
              <Input label="Full Name" value="" onChange={() => {}} placeholder="Jane Doe" />
              <Input label="Email" value="" onChange={() => {}} placeholder="jane@example.com" />
              <Select label="Applying For" value="" onChange={() => {}} options={[{ label: 'General Application', value: 'general' }]} />
              
              <div>
                 <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Resume / CV</label>
                 <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-lg p-6 text-center hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer">
                    <UploadCloud className="mx-auto text-slate-400 mb-2"/>
                    <p className="text-sm text-slate-500">Click or drag file to upload</p>
                 </div>
              </div>
              <Button fullWidth>Submit Application</Button>
           </div>
        </Card>
      </div>
    </SimplePageLayout>
  );
};

const HelpCenterPage = (props: any) => (
  <SimplePageLayout title="Help Center" subtitle="Guides, FAQs, and resources" {...props}>
     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="hover:border-primary-500 transition-colors cursor-pointer">
           <FileText className="text-primary-600 mb-4" size={32} />
           <h4 className="font-bold text-lg mb-2">Getting Started</h4>
           <p className="text-slate-500 text-sm">Learn the basics of creating RFPs and managing your account.</p>
        </Card>
        <Card className="hover:border-primary-500 transition-colors cursor-pointer">
           <Users className="text-primary-600 mb-4" size={32} />
           <h4 className="font-bold text-lg mb-2">Account & Billing</h4>
           <p className="text-slate-500 text-sm">Manage subscription, payment methods, and team members.</p>
        </Card>
        <Card className="hover:border-primary-500 transition-colors cursor-pointer">
           <Shield className="text-primary-600 mb-4" size={32} />
           <h4 className="font-bold text-lg mb-2">Trust & Safety</h4>
           <p className="text-slate-500 text-sm">Understanding our verification process and secure payments.</p>
        </Card>
     </div>
     <div className="mt-8 text-center">
        <p className="text-slate-500 mb-4">Can't find what you're looking for?</p>
        <Button onClick={() => props.onNavigate('support')}>Contact Support</Button>
     </div>
  </SimplePageLayout>
);

const LegalPage = (props: any) => (
  <SimplePageLayout title="Legal & Privacy" subtitle="Transparency is key to our partnership" {...props}>
     <div className="space-y-4">
        <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl flex justify-between items-center cursor-pointer hover:border-primary-500" onClick={() => props.onNavigate('privacy')}>
           <div className="flex items-center gap-4">
              <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-lg"><Shield size={24}/></div>
              <div>
                 <h4 className="font-bold">Privacy Policy</h4>
                 <p className="text-sm text-slate-500">How we handle your data.</p>
              </div>
           </div>
           <ArrowRight size={20} className="text-slate-400"/>
        </div>
        <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl flex justify-between items-center cursor-pointer hover:border-primary-500" onClick={() => props.onNavigate('terms')}>
           <div className="flex items-center gap-4">
              <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-lg"><FileText size={24}/></div>
              <div>
                 <h4 className="font-bold">Terms of Service</h4>
                 <p className="text-sm text-slate-500">Platform usage rules.</p>
              </div>
           </div>
           <ArrowRight size={20} className="text-slate-400"/>
        </div>
        <div className="p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl flex justify-between items-center cursor-pointer hover:border-primary-500" onClick={() => props.onNavigate('sla')}>
           <div className="flex items-center gap-4">
              <div className="bg-slate-100 dark:bg-slate-800 p-3 rounded-lg"><CheckCircle size={24}/></div>
              <div>
                 <h4 className="font-bold">SLA Terms</h4>
                 <p className="text-sm text-slate-500">Service Level Agreements.</p>
              </div>
           </div>
           <ArrowRight size={20} className="text-slate-400"/>
        </div>
     </div>
  </SimplePageLayout>
);

const SLATermsPage = (props: any) => (
  <SimplePageLayout title="Service Level Agreement" subtitle="Our commitment to service quality" {...props}>
    <div className="prose dark:prose-invert max-w-none">
       <h3>1. Service Availability</h3>
       <p>Yousource guarantees 99.9% platform uptime. We employ redundant systems to ensure continuous availability.</p>
       
       <h3>2. Support Response Times</h3>
       <ul>
          <li><strong>Critical Issues:</strong> 1 hour (Enterprise), 4 hours (Pro)</li>
          <li><strong>High Priority:</strong> 4 hours (Enterprise), 8 hours (Pro)</li>
          <li><strong>General Inquiries:</strong> 24 hours</li>
       </ul>

       <h3>3. Performance Metrics</h3>
       <p>We monitor system performance continuously. Reports on SLA performance are available to Enterprise customers upon request.</p>
    </div>
  </SimplePageLayout>
);

const PublicFooter = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 pt-16 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div className="col-span-2 md:col-span-1">
             <div className="flex items-center gap-2 font-bold text-primary-600 dark:text-primary-400 text-xl mb-4">
               <YousourceLogo size={24}/> Yousource
             </div>
             <p className="text-slate-500 dark:text-slate-400 text-sm mb-6">
               Simplifying procurement. Connecting talent.
             </p>
             <div className="flex gap-4">
                <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-primary-500 transition-colors"><Twitter size={20} /></a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-primary-500 transition-colors"><Linkedin size={20} /></a>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-primary-500 transition-colors"><Instagram size={20} /></a>
             </div>
          </div>

          {/* Platform */}
          <div>
            <h4 className="font-bold text-slate-800 dark:text-white mb-4">Platform</h4>
            <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
              <li><button onClick={() => onNavigate('about-platform')} className="hover:text-primary-600">About Platform</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-primary-600">Services</button></li>
              <li><button onClick={() => onNavigate('pricing')} className="hover:text-primary-600">Pricing</button></li>
              <li><button onClick={() => onNavigate('for-suppliers')} className="hover:text-primary-600">For Suppliers</button></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold text-slate-800 dark:text-white mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
              <li><button onClick={() => onNavigate('company')} className="hover:text-primary-600">Our Company</button></li>
              <li><button onClick={() => onNavigate('about-us')} className="hover:text-primary-600">About Us</button></li>
              <li><button onClick={() => onNavigate('careers')} className="hover:text-primary-600">Careers</button></li>
              <li><button onClick={() => onNavigate('contact')} className="hover:text-primary-600">Contact Us</button></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold text-slate-800 dark:text-white mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
              <li><button onClick={() => onNavigate('help-center')} className="hover:text-primary-600">Help Center</button></li>
              <li><button onClick={() => onNavigate('legal')} className="hover:text-primary-600">Legal & Privacy</button></li>
              <li><button onClick={() => onNavigate('sla')} className="hover:text-primary-600">SLA Terms</button></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-200 dark:border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500 dark:text-slate-500">
          <p>© 2023 Yousource Inc. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
             <button onClick={() => onNavigate('privacy')} className="hover:text-slate-800 dark:hover:text-slate-300">Privacy</button>
             <button onClick={() => onNavigate('terms')} className="hover:text-slate-800 dark:hover:text-slate-300">Terms</button>
             <button onClick={() => onNavigate('sitemap')} className="hover:text-slate-800 dark:hover:text-slate-300">Sitemap</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

const SignUpPage = ({ role, onBack, onComplete }: { role: UserRole, onBack: () => void, onComplete: () => void }) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [mobile, setMobile] = useState('');
  const [address, setAddress] = useState('');
  const [category, setCategory] = useState('');
  const [taxDoc, setTaxDoc] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = () => {
     if (!name || !company || !mobile || !address || !category) {
         alert('Please fill in all required fields.');
         return;
     }
     
     // Simulate API call
     setTimeout(() => {
        alert(`Account created successfully for ${company}!\nRole: ${role}\nCategory: ${category}`);
        onComplete();
     }, 500);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 dark:bg-[#0d1117] p-4 font-sans animate-in fade-in duration-500 relative transition-colors duration-300">
       <div className="absolute top-4 left-4 md:top-8 md:left-8">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 font-medium transition-colors">
          <ArrowLeft size={20} />
          Back
        </button>
      </div>

      <div className="w-full max-w-2xl my-12">
        <div className="mb-8 text-center">
            <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900/30 rounded-2xl flex items-center justify-center text-primary-600 dark:text-primary-400 mx-auto mb-4 shadow-lg shadow-primary-500/20">
                <Users size={32} />
            </div>
            <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">Sign Up as {role === UserRole.CUSTOMER ? 'Customer' : role === UserRole.BUYER ? 'Corporate Buyer' : 'Supplier'}</h2>
            <p className="text-slate-500 dark:text-slate-400">Complete your profile to join the ecosystem</p>
        </div>

        <Card>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label="Full Name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex. John Doe" />
                <Input label="Company Name" value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Ex. Acme Corp" />
                <Input label="Mobile Number" value={mobile} onChange={(e) => setMobile(e.target.value)} placeholder="+1 (555) 000-0000" />
                <Select 
                    label="Category / Business Type"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder="Select Category"
                    options={[
                        { label: 'Services', value: 'services' },
                        { label: 'Products', value: 'products' },
                        { label: 'Consultancy', value: 'consultancy' },
                        { label: 'Agent', value: 'agent' }
                    ]}
                />
            </div>
            <Input label="Business Address" type="textarea" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Full registered address..." rows={3} />
            
            <div className="mb-6">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Tax / Legal Documents</label>
                <input 
                    type="file" 
                    className="hidden" 
                    ref={fileInputRef} 
                    onChange={(e) => setTaxDoc(e.target.files?.[0] || null)} 
                />
                <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 hover:border-primary-500 transition-all group"
                >
                    <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-full group-hover:bg-primary-100 dark:group-hover:bg-primary-900/30 text-slate-500 dark:text-slate-400 group-hover:text-primary-600 transition-colors mb-3">
                        <UploadCloud size={24} />
                    </div>
                    {taxDoc ? (
                        <div className="flex items-center gap-2 text-primary-600 dark:text-primary-400 font-medium">
                            <FileCheck size={16} />
                            {taxDoc.name}
                        </div>
                    ) : (
                        <>
                            <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Click to upload Tax ID or Registration</p>
                            <p className="text-xs text-slate-400">PDF, JPG or PNG (Max 5MB)</p>
                        </>
                    )}
                </div>
            </div>

            <Button fullWidth onClick={handleSubmit} size="lg">Create Account</Button>
            <p className="text-center text-xs text-slate-400 mt-4">By signing up, you agree to our Terms & Conditions and Privacy Policy.</p>
        </Card>
      </div>
    </div>
  );
};

const ContactPage = ({ onBack, onNavigate, onLogin, onAdminLogin }: { onBack: () => void, onNavigate: (p: string) => void, onLogin: () => void, onAdminLogin: () => void }) => (
  <SimplePageLayout title="Contact Us" onBack={onBack} onNavigate={onNavigate} onLogin={onLogin} onAdminLogin={onAdminLogin}>
     <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
       <div>
         <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">Get in Touch</h2>
         <p className="mb-8">Have questions about Yousource? Our team is here to help you optimize your procurement process.</p>
         
         <div className="space-y-6">
            <div className="flex items-center gap-4">
               <div className="p-3 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-lg">
                 <Mail size={24}/>
               </div>
               <div>
                 <p className="font-semibold text-slate-800 dark:text-white">Email</p>
                 <p className="text-slate-500">support@yousource.com</p>
               </div>
            </div>
            <div className="flex items-center gap-4">
               <div className="p-3 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-lg">
                 <Phone size={24}/>
               </div>
               <div>
                 <p className="font-semibold text-slate-800 dark:text-white">Phone</p>
                 <p className="text-slate-500">+1 (555) 123-4567</p>
               </div>
            </div>
            <div className="flex items-center gap-4">
               <div className="p-3 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-lg">
                 <MapPin size={24}/>
               </div>
               <div>
                 <p className="font-semibold text-slate-800 dark:text-white">Office</p>
                 <p className="text-slate-500">123 Tech Boulevard, San Francisco, CA</p>
               </div>
            </div>
         </div>
       </div>

       <Card>
         <h3 className="font-bold text-lg mb-4">Send us a message</h3>
         <div className="space-y-4">
           <Input label="Name" value="" onChange={() => {}} placeholder="Your Name" />
           <Input label="Email" value="" onChange={() => {}} placeholder="your@email.com" />
           <Input label="Message" type="textarea" value="" onChange={() => {}} placeholder="How can we help?" />
           <Button fullWidth>Send Message</Button>
         </div>
       </Card>
     </div>
  </SimplePageLayout>
);

const PrivacyPolicy = ({ onBack, onNavigate, onLogin, onAdminLogin }: { onBack: () => void, onNavigate: (p: string) => void, onLogin: () => void, onAdminLogin: () => void }) => (
  <SimplePageLayout title="Privacy Policy" onBack={onBack} onNavigate={onNavigate} onLogin={onLogin} onAdminLogin={onAdminLogin}>
    <p>Last updated: October 26, 2023</p>
    <h3 className="text-xl font-bold text-slate-800 dark:text-white">1. Information We Collect</h3>
    <p>We collect information you provide directly to us, such as when you create an account, update your profile, submit a bid, or communicate with us.</p>
    <h3 className="text-xl font-bold text-slate-800 dark:text-white">2. How We Use Your Information</h3>
    <p>We use the information we collect to provide, maintain, and improve our services, process transactions, and send you related information including confirmations and invoices.</p>
    <h3 className="text-xl font-bold text-slate-800 dark:text-white">3. Data Security</h3>
    <p>We implement appropriate technical and organizational measures to protect the security of your personal information.</p>
  </SimplePageLayout>
);

const TermsOfService = ({ onBack, onNavigate, onLogin, onAdminLogin }: { onBack: () => void, onNavigate: (p: string) => void, onLogin: () => void, onAdminLogin: () => void }) => (
  <SimplePageLayout title="Terms & Conditions" onBack={onBack} onNavigate={onNavigate} onLogin={onLogin} onAdminLogin={onAdminLogin}>
    <p>Welcome to Yousource. By accessing or using our platform, you agree to be bound by these Terms.</p>
    <h3 className="text-xl font-bold text-slate-800 dark:text-white">1. Acceptance of Terms</h3>
    <p>By accessing or using our Services, you agree to be bound by these Terms. If you do not agree to these Terms, you may not access or use our Services.</p>
    <h3 className="text-xl font-bold text-slate-800 dark:text-white">2. User Accounts</h3>
    <p>You are responsible for safeguarding the password that you use to access the Services and for any activities or actions under your password.</p>
    <h3 className="text-xl font-bold text-slate-800 dark:text-white">3. Procurement Rules</h3>
    <p>All bids submitted through the platform are binding offers. Buyers reserve the right to accept or reject any bid.</p>
  </SimplePageLayout>
);

const ProductsPage = ({ onBack, onNavigate, onLogin, onAdminLogin }: { onBack: () => void, onNavigate: (p: string) => void, onLogin: () => void, onAdminLogin: () => void }) => (
  <SimplePageLayout title="Our Products" onBack={onBack} onNavigate={onNavigate} onLogin={onLogin} onAdminLogin={onAdminLogin}>
     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
           <h3 className="font-bold text-xl mb-2 text-primary-600">Yousource Verify</h3>
           <p>Automated KYC and supplier verification engine.</p>
        </Card>
        <Card>
           <h3 className="font-bold text-xl mb-2 text-primary-600">Yousource Draft</h3>
           <p>AI-powered RFP and RFI generation tool.</p>
        </Card>
        <Card>
           <h3 className="font-bold text-xl mb-2 text-primary-600">Yousource Match</h3>
           <p>Intelligent supplier matching and bid comparison.</p>
        </Card>
        <Card>
           <h3 className="font-bold text-xl mb-2 text-primary-600">Yousource Escrow</h3>
           <p>Secure milestone-based payment processing.</p>
        </Card>
     </div>
  </SimplePageLayout>
);

const SitemapPage = ({ onBack, onNavigate, onLogin, onAdminLogin }: { onBack: () => void, onNavigate: (p: string) => void, onLogin: () => void, onAdminLogin: () => void }) => (
  <SimplePageLayout title="Sitemap" onBack={onBack} onNavigate={onNavigate} onLogin={onLogin} onAdminLogin={onAdminLogin}>
    <div className="grid grid-cols-2 gap-8">
      <div>
        <h3 className="font-bold text-lg mb-2">Main</h3>
        <ul className="space-y-2">
          <li>Home</li>
          <li>Login</li>
          <li>Sign Up</li>
        </ul>
      </div>
      <div>
        <h3 className="font-bold text-lg mb-2">Legal & Support</h3>
        <ul className="space-y-2">
          <li>Privacy Policy</li>
          <li>Terms & Conditions</li>
          <li>Contact Us</li>
          <li>FAQ</li>
        </ul>
      </div>
    </div>
  </SimplePageLayout>
);

const FAQPage = ({ onBack, onNavigate, onLogin, onAdminLogin }: { onBack: () => void, onNavigate: (p: string) => void, onLogin: () => void, onAdminLogin: () => void }) => (
  <SimplePageLayout title="Frequently Asked Questions" onBack={onBack} onNavigate={onNavigate} onLogin={onLogin} onAdminLogin={onAdminLogin}>
    <div className="space-y-6">
      <Card>
        <h3 className="font-bold text-lg mb-2">Is Yousource free to use?</h3>
        <p>Suppliers can join for free. Buyers pay a small platform fee or subscription for advanced features.</p>
      </Card>
      <Card>
        <h3 className="font-bold text-lg mb-2">How secure is the data?</h3>
        <p>We use enterprise-grade encryption and are SOC2 compliant to ensure your data is safe.</p>
      </Card>
      <Card>
        <h3 className="font-bold text-lg mb-2">Can I integrate with SAP?</h3>
        <p>Yes, our Enterprise plan supports API integrations with major ERP systems including SAP and Oracle.</p>
      </Card>
    </div>
  </SimplePageLayout>
);

const DocumentationPage = ({ onBack, onContact }: { onBack: () => void, onContact: () => void }) => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <Button variant="ghost" onClick={onBack} size="sm" className="mb-4">
            <ArrowLeft size={16}/> Back to Home
        </Button>
        <h1 className="text-4xl font-bold text-slate-800 dark:text-white mb-4">Platform Documentation</h1>
        <p className="text-xl text-slate-600 dark:text-slate-400">
            Everything you need to know to get started with Yousource as a Buyer or Supplier.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="border-t-4 border-t-primary-500">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-lg">
                    <ShoppingBag size={24} />
                </div>
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white">For Buyers & Customers</h2>
            </div>
            
            <div className="space-y-6">
                <div>
                    <h3 className="font-semibold text-lg text-slate-800 dark:text-white mb-2">Onboarding Requirements</h3>
                    <ul className="space-y-2 text-slate-600 dark:text-slate-400 text-sm">
                        <li className="flex items-start gap-2">
                            <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0"/>
                            <span>Valid Business Registration / Incorporation Certificate</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0"/>
                            <span>Tax Identification Number (TIN/VAT)</span>
                        </li>
                    </ul>
                </div>
            </div>
        </Card>

        <Card className="border-t-4 border-t-secondary-500">
            <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-lg">
                    <Truck size={24} />
                </div>
                <h2 className="text-2xl font-bold text-slate-800 dark:text-white">For Suppliers</h2>
            </div>
            
            <div className="space-y-6">
                 <div>
                    <h3 className="font-semibold text-lg text-slate-800 dark:text-white mb-2">Onboarding Requirements</h3>
                    <ul className="space-y-2 text-slate-600 dark:text-slate-400 text-sm">
                         <li className="flex items-start gap-2">
                            <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0"/>
                            <span>Business Registration & Tax Compliance Proof</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0"/>
                            <span>Audited Financial Statements (Last 2 Years)</span>
                        </li>
                    </ul>
                </div>
            </div>
        </Card>
      </div>

      <div className="mt-12 text-center">
         <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-4">Still have questions?</h3>
         <p className="text-slate-600 dark:text-slate-400 mb-6">Our support team is available 24/7 to assist with your onboarding process.</p>
         <Button onClick={onContact} variant="outline">Contact Support</Button>
      </div>
    </div>
  );
};

const LandingPage = ({ onLogin, onSignUp, onViewDocs, onNavigate, onAdminLogin }: { onLogin: () => void, onSignUp: (role: UserRole) => void, onViewDocs: () => void, onNavigate: (page: string) => void, onAdminLogin: () => void }) => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0d1117] text-slate-900 dark:text-white transition-colors duration-300 flex flex-col pt-16">
      <TopNavigation onNavigate={onNavigate} onLogin={onLogin} onAdminLogin={onAdminLogin} />
      
      {/* Hero Section */}
      <div className="relative overflow-hidden flex-1">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-primary-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[500px] h-[500px] bg-secondary-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-medium mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Sparkles size={16} className="text-yellow-500" />
            <span className="bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">New: AI-Powered Procurement Insights</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 animate-in fade-in slide-in-from-bottom-8 duration-700">
            Intelligent Sourcing <br />
            <span className="bg-gradient-to-r from-primary-600 to-primary-400 dark:from-primary-400 dark:to-primary-600 bg-clip-text text-transparent">
              for the Modern Enterprise
            </span>
          </h1>

          <p className="mt-4 max-w-2xl mx-auto text-xl text-slate-600 dark:text-slate-400 mb-10 animate-in fade-in slide-in-from-bottom-12 duration-700">
            Yousource streamlines your procurement process with AI. Connect with top-tier suppliers, manage RFPs, and secure contracts—all in one place.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 animate-in fade-in slide-in-from-bottom-12 duration-1000">
             <Button size="lg" onClick={onLogin} className="shadow-lg shadow-primary-500/20">Get Started</Button>
             <Button size="lg" variant="outline" onClick={onViewDocs}>
               View Documentation <ArrowRight size={18} className="ml-2 opacity-50"/>
             </Button>
          </div>
        </div>

      {/* Sign Up / Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Join the Ecosystem</h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">Select your role to get started with a tailored experience.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {/* Buyer Card */}
           <Card className="relative overflow-hidden group hover:border-primary-500 dark:hover:border-primary-500 transition-all duration-300">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <ShoppingBag size={100} className="text-primary-500"/>
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-6">
                  <ShoppingBag size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2">Corporate Buyer</h3>
                <p className="text-slate-500 dark:text-slate-400 mb-6 h-20">Manage complex RFPs, track spending, and ensure compliance for your organization.</p>
                <div className="space-y-3">
                   <Button fullWidth onClick={() => onSignUp(UserRole.BUYER)}>Sign Up as Buyer</Button>
                   <Button fullWidth variant="ghost" onClick={onLogin}>Log In</Button>
                </div>
              </div>
           </Card>

           {/* Supplier Card */}
           <Card className="relative overflow-hidden group hover:border-secondary-500 dark:hover:border-secondary-500 transition-all duration-300">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Truck size={100} className="text-secondary-500"/>
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-6">
                  <Truck size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2">Supplier</h3>
                <p className="text-slate-500 dark:text-slate-400 mb-6 h-20">Find new opportunities, submit bids, and grow your business with verified leads.</p>
                <div className="space-y-3">
                   <Button fullWidth variant="secondary" onClick={() => onSignUp(UserRole.SUPPLIER)}>Sign Up as Supplier</Button>
                   <Button fullWidth variant="ghost" onClick={onLogin}>Log In</Button>
                </div>
              </div>
           </Card>

           {/* Customer Card */}
           <Card className="relative overflow-hidden group hover:border-purple-500 dark:hover:border-purple-500 transition-all duration-300">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Users size={100} className="text-purple-500"/>
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-lg bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-6">
                  <Users size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2">SME & Individual</h3>
                <p className="text-slate-500 dark:text-slate-400 mb-6 h-20">Access enterprise-grade sourcing tools for your small business or startup needs.</p>
                <div className="space-y-3">
                   <Button fullWidth className="bg-purple-600 hover:bg-purple-700" onClick={() => onSignUp(UserRole.CUSTOMER)}>Sign Up as Customer</Button>
                   <Button fullWidth variant="ghost" onClick={onLogin}>Log In</Button>
                </div>
              </div>
           </Card>
        </div>
      </div>
      </div>
      
      {/* Footer */}
      <PublicFooter onNavigate={onNavigate} />
    </div>
  );
};

const AiChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model', text: string }[]>([
    { role: 'model', text: 'Hello! I am the Yousource AI assistant. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const historyRef = useRef<{role: string, parts: {text: string}[]}[]>([]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    const history = historyRef.current;
    
    // Call Gemini Service
    const response = await chatWithAiBot(history, userMsg);
    
    // Update history for next turn
    history.push({ role: 'user', parts: [{ text: userMsg }] });
    history.push({ role: 'model', parts: [{ text: response }] });
    historyRef.current = history;

    setMessages(prev => [...prev, { role: 'model', text: response }]);
    setLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-2xl shadow-2xl w-80 md:w-96 mb-4 overflow-hidden flex flex-col animate-in fade-in slide-in-from-bottom-4 duration-300 h-[500px]">
          <div className="bg-primary-600 p-4 text-white flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Bot size={20} />
              <span className="font-bold">Yousource AI</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-primary-700 p-1 rounded"><X size={16} /></button>
          </div>
          
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50 dark:bg-slate-950">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.role === 'user' ? 'bg-primary-600 text-white rounded-tr-none' : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-tl-none shadow-sm'}`}>
                  {msg.text.split('\n').map((line, i) => (
                    <p key={i} className="mb-1 last:mb-0">
                      {line.includes('https://') ? (
                        <a href={line.match(/https:\/\/[^\s]+/)![0]} target="_blank" rel="noreferrer" className="underline text-blue-300 hover:text-blue-100">{line}</a>
                      ) : line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white dark:bg-slate-800 p-3 rounded-2xl rounded-tl-none border border-slate-200 dark:border-slate-700 shadow-sm">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-100" />
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-200" />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-3 border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
            <div className="flex gap-2">
              <input 
                className="flex-1 bg-slate-100 dark:bg-slate-800 border-none rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-primary-500 outline-none dark:text-white"
                placeholder="Ask about services, booking..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              />
              <button onClick={handleSend} disabled={loading} className="bg-primary-600 text-white p-2 rounded-lg hover:bg-primary-700 disabled:opacity-50 transition-colors">
                <Send size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
      
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-primary-600 hover:bg-primary-700 text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110"
      >
        {isOpen ? <X size={24} /> : <Bot size={28} />}
      </button>
    </div>
  );
};

const LoginScreen = ({ onLogin, onBack }: { onLogin: (role: UserRole) => void, onBack: () => void }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#0d1117] p-4 relative">
      <div className="absolute top-4 left-4">
        <Button variant="ghost" onClick={onBack}><ArrowLeft size={16}/> Back</Button>
      </div>
      <Card className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-primary-600 rounded-lg flex items-center justify-center text-white mx-auto mb-4">
             <YousourceLogo size={24} />
          </div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Welcome Back</h2>
          <p className="text-slate-500">Sign in to access your procurement dashboard.</p>
        </div>
        
        <div className="space-y-3">
          <Button fullWidth onClick={() => onLogin(UserRole.CUSTOMER)}>Log in as Customer</Button>
          <Button fullWidth variant="secondary" onClick={() => onLogin(UserRole.SUPPLIER)}>Log in as Supplier</Button>
          <Button fullWidth variant="outline" onClick={() => onLogin(UserRole.BUYER)}>Log in as Buyer</Button>
          <Button fullWidth variant="ghost" onClick={() => onLogin(UserRole.ADMIN)}>Admin Portal</Button>
        </div>
      </Card>
    </div>
  );
};

const DashboardHome = ({ onNavigate }: { onNavigate: (page: string) => void }) => {
  return (
    <div className="animate-in fade-in duration-500">
      <SectionHeader 
        title="Dashboard" 
        subtitle="Overview of your procurement activities"
        action={<Button onClick={() => onNavigate('new-request')}><Plus size={16}/> New Request</Button>}
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Active Projects" value="12" icon={Briefcase} colorClass="bg-blue-500 text-blue-500" onClick={() => onNavigate('project-detail')} />
        <StatCard title="Total Spend" value="$142.5k" icon={CreditCard} colorClass="bg-green-500 text-green-500" onClick={() => onNavigate('wallet')} />
        <StatCard title="Pending Actions" value="5" icon={FileCheck} colorClass="bg-orange-500 text-orange-500" />
        <StatCard title="AI Insights" value="3 New" icon={Sparkles} colorClass="bg-purple-500 text-purple-500" onClick={() => onNavigate('ai-insights')} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg text-slate-800 dark:text-white">Recent Projects</h3>
              <Button variant="ghost" size="sm" onClick={() => onNavigate('project-detail')}>View All</Button>
            </div>
            <div className="space-y-4">
              {MOCK_PROJECTS.map(project => (
                <div key={project.id} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-800 hover:border-primary-200 dark:hover:border-primary-800 transition-colors cursor-pointer" onClick={() => onNavigate('project-detail')}>
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-white dark:bg-slate-800 rounded border border-slate-200 dark:border-slate-700">
                      <Layers size={20} className="text-slate-400"/>
                    </div>
                    <div>
                      <h4 className="font-semibold text-slate-800 dark:text-white">{project.title}</h4>
                      <p className="text-sm text-slate-500">{project.category} • {project.createdAt}</p>
                    </div>
                  </div>
                  <Badge status={project.status} />
                </div>
              ))}
            </div>
          </Card>
        </div>
        
        <div className="space-y-6">
           <Card>
             <h3 className="font-bold text-lg mb-4 text-slate-800 dark:text-white">Quick Actions</h3>
             <div className="space-y-2">
               <Button fullWidth variant="outline" className="justify-start" onClick={() => onNavigate('browse-suppliers')}><Search size={16}/> Browse Suppliers</Button>
               <Button fullWidth variant="outline" className="justify-start" onClick={() => onNavigate('wallet')}><CreditCard size={16}/> Manage Wallet</Button>
               <Button fullWidth variant="outline" className="justify-start" onClick={() => onNavigate('support')}><HelpCircle size={16}/> Support Center</Button>
             </div>
           </Card>
           
           <Card className="bg-gradient-to-br from-primary-600 to-primary-800 text-white border-none">
             <div className="flex items-start gap-3">
               <Sparkles className="shrink-0 mt-1" />
               <div>
                 <h4 className="font-bold mb-1">AI Suggestion</h4>
                 <p className="text-sm opacity-90 mb-3">You could save 15% on Cloud Services by consolidating 3 active contracts.</p>
                 <Button size="sm" variant="secondary" className="bg-white text-primary-700 hover:bg-slate-100 border-none" onClick={() => onNavigate('ai-insights')}>View Details</Button>
               </div>
             </div>
           </Card>
        </div>
      </div>
    </div>
  );
};

const CreateRequest = ({ onCancel, onSuccess }: { onCancel: () => void, onSuccess: () => void }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    category: '',
    unspsc: '',
    budget: '',
    problem: '',
    goals: '',
    requirements: ''
  });
  const [generatedDraft, setGeneratedDraft] = useState('');

  const handleGenerate = async () => {
    setLoading(true);
    const draft = await generateProcurementDraft(
      formData.category, 
      formData.requirements, 
      formData.budget, 
      formData.unspsc,
      formData.problem,
      formData.goals
    );
    setGeneratedDraft(draft);
    setLoading(false);
    setStep(2);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
      <SectionHeader title="Create New Request" subtitle="Draft your RFP/RFI with AI assistance" />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <h3 className="font-bold text-lg mb-4">Project Details</h3>
          <div className="space-y-4">
            <Input label="Category" value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} placeholder="e.g. Cloud Infrastructure" />
            <Input label="UNSPSC Code (Optional)" value={formData.unspsc} onChange={(e) => setFormData({...formData, unspsc: e.target.value})} placeholder="e.g. 81112002" />
            <Input label="Estimated Budget" value={formData.budget} onChange={(e) => setFormData({...formData, budget: e.target.value})} placeholder="e.g. $50,000 - $100,000" />
            <Input label="Business Problem" type="textarea" value={formData.problem} onChange={(e) => setFormData({...formData, problem: e.target.value})} placeholder="What problem are you trying to solve?" />
            <Input label="Strategic Goals" type="textarea" value={formData.goals} onChange={(e) => setFormData({...formData, goals: e.target.value})} placeholder="What are the desired outcomes?" />
            <Input label="Specific Requirements" type="textarea" value={formData.requirements} onChange={(e) => setFormData({...formData, requirements: e.target.value})} placeholder="List any mandatory technical requirements..." />
            
            <div className="flex gap-3 pt-4">
              <Button variant="ghost" onClick={onCancel}>Cancel</Button>
              <Button onClick={handleGenerate} disabled={loading} className="flex-1">
                {loading ? <span className="animate-pulse">Generating Draft...</span> : <><Sparkles size={16}/> Generate Draft</>}
              </Button>
            </div>
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="h-full min-h-[500px] flex flex-col">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <FileText size={20}/> Document Preview
            </h3>
            {generatedDraft ? (
              <div className="flex-1 bg-slate-50 dark:bg-slate-900 p-4 rounded-lg border border-slate-200 dark:border-slate-800 overflow-y-auto font-mono text-sm whitespace-pre-wrap">
                {generatedDraft}
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-lg bg-slate-50 dark:bg-slate-900/50">
                <Sparkles size={48} className="mb-4 opacity-20" />
                <p>Fill in the details and click Generate</p>
                <p className="text-xs mt-2">AI will create a structured RFP for you</p>
              </div>
            )}
            {step === 2 && (
              <div className="pt-4 mt-auto">
                <Button fullWidth onClick={onSuccess}>Approve & Publish</Button>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

const TenderExecution = ({ project, onBack }: { project: Project, onBack: () => void }) => {
  const [activeTab, setActiveTab] = useState('Overview');
  const [aiAnalysis, setAiAnalysis] = useState('');
  const [analyzing, setAnalyzing] = useState(false);

  const handleAnalyze = async () => {
    setAnalyzing(true);
    const result = await analyzeBidComparison(MOCK_BIDS);
    setAiAnalysis(result);
    setAnalyzing(false);
  };

  return (
    <div className="animate-in fade-in duration-300">
      <div className="mb-6">
        <Button variant="ghost" size="sm" onClick={onBack} className="mb-2"><ArrowLeft size={16}/> Back</Button>
        <div className="flex justify-between items-start">
          <div>
             <div className="flex items-center gap-3 mb-2">
               <h1 className="text-3xl font-bold text-slate-800 dark:text-white">{project.title}</h1>
               <Badge status={project.status} />
             </div>
             <p className="text-slate-500">ID: {project.id} • Created {project.createdAt}</p>
          </div>
          <Button onClick={handleAnalyze} disabled={analyzing}>
             {analyzing ? 'Analyzing...' : <><Sparkles size={16}/> AI Analysis</>}
          </Button>
        </div>
      </div>

      <Tabs tabs={['Overview', 'Bids', 'Documents', 'Messages']} activeTab={activeTab} onChange={setActiveTab} />

      {activeTab === 'Overview' && (
         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
               {aiAnalysis && (
                 <Card className="bg-purple-50 dark:bg-purple-900/20 border-purple-100 dark:border-purple-800">
                   <h3 className="font-bold text-purple-800 dark:text-purple-300 mb-2 flex items-center gap-2">
                     <Sparkles size={18}/> AI Insight
                   </h3>
                   <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{aiAnalysis}</p>
                 </Card>
               )}
               <Card>
                 <h3 className="font-bold text-lg mb-4">Project Scope</h3>
                 <p className="text-slate-600 dark:text-slate-300 mb-4">
                   We are seeking a qualified vendor to assist with the migration of our legacy on-premise infrastructure to a modern cloud environment.
                 </p>
                 <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded border border-slate-100 dark:border-slate-700">
                       <p className="text-xs text-slate-500 uppercase font-semibold">Budget</p>
                       <p className="font-medium">{project.budget}</p>
                    </div>
                    <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded border border-slate-100 dark:border-slate-700">
                       <p className="text-xs text-slate-500 uppercase font-semibold">Category</p>
                       <p className="font-medium">{project.category}</p>
                    </div>
                 </div>
               </Card>
            </div>
            <div>
               <Card>
                 <h3 className="font-bold text-lg mb-4">Timeline</h3>
                 <div className="space-y-6 relative pl-4 border-l-2 border-slate-200 dark:border-slate-700 ml-2">
                    <div className="relative">
                       <div className="absolute -left-[21px] top-1 w-4 h-4 rounded-full bg-green-500 border-2 border-white dark:border-slate-900"></div>
                       <p className="text-sm text-slate-500">Oct 20, 2023</p>
                       <p className="font-medium">Project Created</p>
                    </div>
                    <div className="relative">
                       <div className="absolute -left-[21px] top-1 w-4 h-4 rounded-full bg-blue-500 border-2 border-white dark:border-slate-900"></div>
                       <p className="text-sm text-slate-500">Oct 25, 2023</p>
                       <p className="font-medium">Bidding Opens</p>
                    </div>
                    <div className="relative">
                       <div className="absolute -left-[21px] top-1 w-4 h-4 rounded-full bg-slate-300 dark:bg-slate-700 border-2 border-white dark:border-slate-900"></div>
                       <p className="text-sm text-slate-500">Nov 05, 2023</p>
                       <p className="font-medium">Selection Deadline</p>
                    </div>
                 </div>
               </Card>
            </div>
         </div>
      )}

      {activeTab === 'Bids' && (
        <div className="space-y-4">
           {MOCK_BIDS.map(bid => (
             <Card key={bid.id} className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex-1">
                   <div className="flex items-center gap-3 mb-1">
                      <h4 className="font-bold text-lg">{bid.supplierName}</h4>
                      {bid.id === '1' && <span className="px-2 py-0.5 rounded text-xs bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">Recommended</span>}
                   </div>
                   <p className="text-slate-500 text-sm mb-2">{bid.title} • {bid.location}</p>
                   <div className="flex gap-4 text-sm">
                      <span className="flex items-center gap-1 text-slate-600 dark:text-slate-400"><Star size={14} className="text-yellow-500"/> Tech Score: {bid.technicalScore}/100</span>
                      <span className="flex items-center gap-1 text-slate-600 dark:text-slate-400"><Calendar size={14}/> {bid.submissionDate}</span>
                   </div>
                </div>
                <div className="text-right">
                   <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">${bid.amount.toLocaleString()}</p>
                   <div className="flex gap-2 mt-2">
                      <Button size="sm" variant="outline">View Proposal</Button>
                      <Button size="sm">Accept</Button>
                   </div>
                </div>
             </Card>
           ))}
        </div>
      )}

      {activeTab === 'Documents' && (
        <Card className="text-center py-12">
           <FileText size={48} className="mx-auto text-slate-300 mb-4"/>
           <p className="text-slate-500">No documents uploaded yet.</p>
           <Button variant="outline" className="mt-4">Upload Document</Button>
        </Card>
      )}
    </div>
  );
};

const BrowseSuppliers = ({ onBack, onViewProfile, onInvite }: { onBack: () => void, onViewProfile: (s: Supplier) => void, onInvite: (s: Supplier) => void }) => {
  const [search, setSearch] = useState('');
  
  const filtered = MOCK_SUPPLIERS.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.category?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="animate-in fade-in duration-300">
      <SectionHeader title="Supplier Directory" subtitle="Find vetted partners for your needs" />
      
      <div className="flex flex-col md:flex-row gap-4 mb-8">
         <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20}/>
            <input 
              className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg focus:ring-2 focus:ring-primary-500 outline-none transition-all"
              placeholder="Search by name, category, or service..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
         </div>
         <Button variant="outline"><Filter size={16}/> Filters</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
         {filtered.map(supplier => (
           <Card key={supplier.id} className="flex flex-col h-full hover:border-primary-500 transition-colors">
              <div className="flex items-start justify-between mb-4">
                 <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 rounded-full flex items-center justify-center font-bold text-lg text-slate-600 dark:text-slate-300">
                       {supplier.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                       <h4 className="font-bold text-slate-800 dark:text-white line-clamp-1">{supplier.name}</h4>
                       <div className="flex items-center gap-1 text-xs text-slate-500">
                          <MapPin size={12}/> {supplier.location}
                       </div>
                    </div>
                 </div>
                 <span className={`px-2 py-0.5 rounded text-xs font-medium border ${supplier.tier === 'Platinum' ? 'bg-indigo-50 text-indigo-600 border-indigo-100' : 'bg-slate-50 text-slate-600 border-slate-100'}`}>
                    {supplier.tier}
                 </span>
              </div>
              
              <div className="mb-4 flex-1">
                 <div className="flex items-center gap-2 mb-3">
                   <Star className="text-yellow-400 fill-current" size={16} />
                   <span className="font-bold">{supplier.rating}</span>
                   <span className="text-slate-400 text-sm">(124 reviews)</span>
                 </div>
                 <div className="flex flex-wrap gap-2">
                    {supplier.products?.slice(0, 2).map((p, i) => (
                       <span key={i} className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-xs text-slate-600 dark:text-slate-300">{p}</span>
                    ))}
                    {supplier.services?.slice(0, 2).map((s, i) => (
                       <span key={i} className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-xs text-slate-600 dark:text-slate-300">{s}</span>
                    ))}
                 </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-auto">
                 <Button variant="outline" size="sm" onClick={() => onViewProfile(supplier)}>Profile</Button>
                 <Button size="sm" onClick={() => onInvite(supplier)}>Invite</Button>
              </div>
           </Card>
         ))}
      </div>
    </div>
  );
};

const SupplierProfile = ({ supplier, onBack, onInvite, onMessage }: { supplier: Supplier, onBack: () => void, onInvite: (s: Supplier) => void, onMessage: (s: Supplier) => void }) => {
  return (
    <div className="animate-in fade-in slide-in-from-right-8 duration-300">
       <Button variant="ghost" onClick={onBack} className="mb-4"><ArrowLeft size={16}/> Back to Directory</Button>
       
       <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Sidebar Info */}
          <div className="space-y-6">
             <Card className="text-center">
                <div className="w-24 h-24 bg-slate-100 dark:bg-slate-800 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl font-bold text-slate-400">
                   {supplier.name.substring(0, 2).toUpperCase()}
                </div>
                <h2 className="text-2xl font-bold mb-1">{supplier.name}</h2>
                <p className="text-slate-500 mb-4">{supplier.category}</p>
                <div className="flex justify-center gap-2 mb-6">
                   <Badge status={supplier.tier || 'Standard'} />
                   <span className="flex items-center gap-1 px-2 py-0.5 rounded bg-yellow-50 text-yellow-700 text-xs font-bold border border-yellow-100">
                      <Star size={12} className="fill-current"/> {supplier.rating}
                   </span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                   <Button fullWidth onClick={() => onInvite(supplier)}>Invite to Bid</Button>
                   <Button fullWidth variant="outline" onClick={() => onMessage(supplier)}>Message</Button>
                </div>
             </Card>

             <Card>
                <h3 className="font-bold text-lg mb-4">Contact Info</h3>
                <div className="space-y-3 text-sm">
                   <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                      <Mail size={16}/> {supplier.email}
                   </div>
                   <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                      <Phone size={16}/> {supplier.phone}
                   </div>
                   <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                      <MapPin size={16}/> {supplier.location}
                   </div>
                   <div className="flex items-center gap-3 text-slate-600 dark:text-slate-400">
                      <Globe size={16}/> www.website.com
                   </div>
                </div>
             </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
             <Card>
                <h3 className="font-bold text-xl mb-4">About</h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                   {supplier.name} is a leading provider of {supplier.category} solutions. With a proven track record since {supplier.joinedDate?.split('-')[0]}, we have served over 500 enterprise clients globally. Our team is dedicated to delivering excellence and innovation in every project.
                </p>
             </Card>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                   <h3 className="font-bold text-lg mb-4">Services</h3>
                   <ul className="space-y-2">
                      {supplier.services?.map((s, i) => (
                         <li key={i} className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                            <CheckCircle size={16} className="text-green-500"/> {s}
                         </li>
                      ))}
                   </ul>
                </Card>
                <Card>
                   <h3 className="font-bold text-lg mb-4">Certifications</h3>
                   <ul className="space-y-2">
                      <li className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                         <Award size={16} className="text-primary-500"/> ISO 9001:2015
                      </li>
                      <li className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                         <Award size={16} className="text-primary-500"/> SOC 2 Type II
                      </li>
                      <li className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                         <Award size={16} className="text-primary-500"/> GDPR Compliant
                      </li>
                   </ul>
                </Card>
             </div>
          </div>
       </div>
    </div>
  );
};

const Wallet = ({ onBack }: { onBack: () => void }) => {
  return (
     <div className="animate-in fade-in duration-300">
        <SectionHeader title="Wallet & Transactions" subtitle="Manage your escrow and payments" />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
           <Card className="bg-gradient-to-br from-primary-600 to-primary-800 text-white border-none">
              <p className="opacity-80 mb-1">Total Balance</p>
              <h2 className="text-4xl font-bold mb-4">${MOCK_USER.balance.toLocaleString()}</h2>
              <div className="flex gap-3">
                 <Button size="sm" variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-none backdrop-blur-sm">Top Up</Button>
                 <Button size="sm" variant="secondary" className="bg-white/20 hover:bg-white/30 text-white border-none backdrop-blur-sm">Withdraw</Button>
              </div>
           </Card>
           
           <Card>
              <p className="text-slate-500 mb-1">Escrow Balance</p>
              <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">${MOCK_USER.escrowBalance.toLocaleString()}</h2>
              <p className="text-xs text-slate-400">Held in secure trust for active projects</p>
           </Card>

           <Card>
              <p className="text-slate-500 mb-1">Monthly Spend</p>
              <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">$12,450</h2>
              <p className="text-xs text-green-500 flex items-center gap-1"><TrendingDown size={12}/> 5% vs last month</p>
           </Card>
        </div>

        <Card>
           <h3 className="font-bold text-lg mb-6">Transaction History</h3>
           <div className="space-y-4">
              {MOCK_TRANSACTIONS.map(t => (
                 <div key={t.id} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-800">
                    <div className="flex items-center gap-4">
                       <div className={`p-2 rounded-full ${t.type === 'CREDIT' ? 'bg-green-100 text-green-600 dark:bg-green-900/30' : 'bg-red-100 text-red-600 dark:bg-red-900/30'}`}>
                          {t.type === 'CREDIT' ? <ArrowRight className="rotate-45" size={20} /> : <ArrowRight className="-rotate-45" size={20} />}
                       </div>
                       <div>
                          <p className="font-semibold text-slate-800 dark:text-white">{t.description}</p>
                          <p className="text-sm text-slate-500">{t.date}</p>
                       </div>
                    </div>
                    <span className={`font-bold ${t.type === 'CREDIT' ? 'text-green-600' : 'text-slate-800 dark:text-white'}`}>
                       {t.type === 'CREDIT' ? '+' : ''}${Math.abs(t.amount).toLocaleString()}
                    </span>
                 </div>
              ))}
           </div>
        </Card>
     </div>
  );
};

const Support = ({ onBack }: { onBack: () => void }) => {
   return (
      <div className="animate-in fade-in duration-300 max-w-2xl mx-auto">
         <SectionHeader title="Support Center" subtitle="How can we help you today?" />
         
         <div className="space-y-6">
            <Card>
               <h3 className="font-bold text-lg mb-4">Contact Support</h3>
               <div className="space-y-4">
                  <Input label="Subject" value="" onChange={() => {}} placeholder="Brief description of issue" />
                  <Input label="Message" type="textarea" value="" onChange={() => {}} placeholder="Describe your issue in detail..." rows={4} />
                  <Button fullWidth>Submit Ticket</Button>
               </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <Card className="flex items-center gap-4 cursor-pointer hover:border-primary-500 transition-colors">
                  <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                     <FileText size={24}/>
                  </div>
                  <div>
                     <h4 className="font-bold">Documentation</h4>
                     <p className="text-sm text-slate-500">Guides & Tutorials</p>
                  </div>
               </Card>
               <Card className="flex items-center gap-4 cursor-pointer hover:border-primary-500 transition-colors">
                  <div className="p-3 bg-green-100 text-green-600 rounded-lg">
                     <MessageSquare size={24}/>
                  </div>
                  <div>
                     <h4 className="font-bold">Live Chat</h4>
                     <p className="text-sm text-slate-500">Talk to an agent</p>
                  </div>
               </Card>
            </div>
         </div>
      </div>
   );
};

const AiInsightsDetail = ({ onBack, onNavigate }: { onBack: () => void, onNavigate: (page: string) => void }) => {
    return (
        <div className="animate-in fade-in duration-300">
            <SectionHeader title="AI Procurement Insights" subtitle="Data-driven recommendations to optimize your spend" action={<Button variant="ghost" onClick={onBack}>Back</Button>} />
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card className="md:col-span-2">
                    <h3 className="font-bold text-lg mb-6">Spend Analysis</h3>
                    <div className="h-64 w-full">
                         <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={[
                                { name: 'Jan', amount: 4000 },
                                { name: 'Feb', amount: 3000 },
                                { name: 'Mar', amount: 2000 },
                                { name: 'Apr', amount: 2780 },
                                { name: 'May', amount: 1890 },
                                { name: 'Jun', amount: 2390 },
                            ]}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                <YAxis axisLine={false} tickLine={false} />
                                <Tooltip cursor={{fill: 'transparent'}} />
                                <Bar dataKey="amount" fill="#4f46e5" radius={[4, 4, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </Card>
                <Card className="bg-primary-600 text-white">
                    <h3 className="font-bold text-lg mb-2">Savings Opportunity</h3>
                    <div className="text-5xl font-bold mb-2">$14,200</div>
                    <p className="opacity-90 mb-6">Potential annual savings identified by analyzing your contract renewals and market rates.</p>
                    <Button variant="secondary" fullWidth className="bg-white text-primary-600 border-none hover:bg-slate-100">View Recommendations</Button>
                </Card>
            </div>

            <h3 className="font-bold text-xl mb-4 text-slate-800 dark:text-white">Strategic Recommendations</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-l-4 border-l-green-500">
                    <div className="flex justify-between items-start mb-2">
                         <h4 className="font-bold text-lg">Consolidate Cloud Vendors</h4>
                         <span className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded">High Impact</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 mb-4">You have 3 active contracts for similar hosting services. Consolidating to "CloudCorp Global" could tier your pricing.</p>
                    <div className="flex gap-2">
                        <Button size="sm" onClick={() => onNavigate('similar-projects')}>View Contracts</Button>
                        <Button size="sm" variant="ghost">Dismiss</Button>
                    </div>
                </Card>
                <Card className="border-l-4 border-l-yellow-500">
                    <div className="flex justify-between items-start mb-2">
                         <h4 className="font-bold text-lg">Early Renewal Discount</h4>
                         <span className="bg-yellow-100 text-yellow-700 text-xs font-bold px-2 py-1 rounded">Medium Impact</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-300 mb-4">Renewing "Marketing Q4" contract 30 days early can secure a 5% discount based on historical data.</p>
                     <div className="flex gap-2">
                        <Button size="sm">Contact Supplier</Button>
                        <Button size="sm" variant="ghost">Dismiss</Button>
                    </div>
                </Card>
            </div>
        </div>
    );
};

const SimilarProjects = ({ onBack }: { onBack: () => void }) => {
    return (
        <div className="animate-in fade-in duration-300">
            <SectionHeader title="Similar Past Projects" subtitle="Historical data for benchmarking" action={<Button variant="ghost" onClick={onBack}><ArrowLeft size={16}/> Back</Button>} />
            <div className="space-y-4">
                 {[1, 2, 3].map(i => (
                     <Card key={i}>
                         <div className="flex justify-between items-center">
                             <div>
                                 <h4 className="font-bold text-lg">Cloud Migration Phase {i}</h4>
                                 <p className="text-slate-500">Completed: Jan 202{i}</p>
                             </div>
                             <div className="text-right">
                                 <p className="font-bold">$45,000</p>
                                 <span className="text-xs text-green-600">On Budget</span>
                             </div>
                         </div>
                     </Card>
                 ))}
            </div>
        </div>
    );
};

// -- Main App Component --

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [currentPage, setCurrentPage] = useState('landing'); // 'landing', 'login', 'home', etc.
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<UserRole>(UserRole.CUSTOMER);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);
  
  // Invite Modal State
  const [inviteModalOpen, setInviteModalOpen] = useState(false);
  const [supplierToInvite, setSupplierToInvite] = useState<Supplier | null>(null);
  const [inviteProject, setInviteProject] = useState('');
  const [inviteMessage, setInviteMessage] = useState('');
  const [inviteFiles, setInviteFiles] = useState<File[]>([]);
  
  // Message Modal State
  const [messageModalOpen, setMessageModalOpen] = useState(false);
  const [messageContent, setMessageContent] = useState('');
  const [supplierToMessage, setSupplierToMessage] = useState<Supplier | null>(null);
  
  const inviteTextareaRef = useRef<HTMLTextAreaElement>(null);
  const inviteFileRef = useRef<HTMLInputElement>(null);
  const messageFileRef = useRef<HTMLInputElement>(null);

  // Theme Effect
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const handleLogin = (role: UserRole) => {
    setUserRole(role);
    setIsLoggedIn(true);
    setCurrentPage('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage('landing');
    setMobileMenuOpen(false);
  };

  const handleSignUp = (role: UserRole) => {
    setUserRole(role);
    setCurrentPage('signup');
  };

  const handleInviteClick = (supplier: Supplier) => {
    setSupplierToInvite(supplier);
    setInviteMessage(`Hi ${supplier.name},\n\nWe would like to invite you to submit a proposal for our upcoming project regarding ${supplier.category}. \n\nPlease review the attached requirements on the platform.\n\nBest regards,\n${MOCK_USER.name}`);
    setInviteFiles([]);
    setInviteModalOpen(true);
  };
  
  const handleMessageClick = (supplier: Supplier) => {
    setSupplierToMessage(supplier);
    setMessageModalOpen(true);
  };

  const handleSendMessage = () => {
    alert(`Message sent to ${supplierToMessage?.name}:\n${messageContent}`);
    setMessageModalOpen(false);
    setMessageContent('');
    setSupplierToMessage(null);
  };

  const handleScheduleCall = () => {
    alert(`Redirecting to scheduling calendar for ${supplierToMessage?.name}...`);
  }

  const handleAttachDocument = () => {
    messageFileRef.current?.click();
  }

  const handleMessageFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      alert(`Attached ${e.target.files.length} document(s) to message.`);
    }
  }

  const handleInviteFormat = (format: 'bold' | 'italic' | 'list' | 'link') => {
    const textarea = inviteTextareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = inviteMessage;
    const selected = text.substring(start, end);
    let newText = '';
    let newCursor = end;

    switch (format) {
      case 'bold':
        newText = text.substring(0, start) + `**${selected || 'bold text'}**` + text.substring(end);
        newCursor = start + 2 + (selected.length || 9); 
        break;
      case 'italic':
        newText = text.substring(0, start) + `_${selected || 'italic text'}_` + text.substring(end);
        newCursor = start + 1 + (selected.length || 11);
        break;
      case 'list':
        newText = text.substring(0, start) + `\n- ${selected || 'List item'}` + text.substring(end);
        newCursor = start + 3 + (selected.length || 9);
        break;
      case 'link':
        newText = text.substring(0, start) + `[${selected || 'link text'}](url)` + text.substring(end);
        newCursor = start + 1 + (selected.length || 9) + 2; 
        break;
    }

    setInviteMessage(newText);
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(newCursor, newCursor);
    }, 0);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setInviteFiles(prev => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const removeFile = (index: number) => {
    setInviteFiles(prev => prev.filter((_, i) => i !== index));
  };

  const sendInvite = () => {
    alert(`Invitation sent to ${supplierToInvite?.email} for project ID: ${inviteProject || 'General'}\n\nMessage Length: ${inviteMessage.length} chars\nAttachments: ${inviteFiles.length}`);
    setInviteModalOpen(false);
    setSupplierToInvite(null);
    setInviteProject('');
    setInviteFiles([]);
  };

  const handleAdminRedirect = () => {
    setCurrentPage('login');
  };

  const renderPage = () => {
    switch(currentPage) {
      case 'home': return <DashboardHome onNavigate={setCurrentPage} />;
      case 'new-request': return <CreateRequest onCancel={() => setCurrentPage('home')} onSuccess={() => setCurrentPage('project-detail')} />;
      case 'project-detail': return <TenderExecution project={MOCK_PROJECTS[0]} onBack={() => setCurrentPage('home')} />;
      case 'browse-suppliers': return <BrowseSuppliers onBack={() => setCurrentPage('home')} onViewProfile={(s) => { setSelectedSupplier(s); setCurrentPage('supplier-profile'); }} onInvite={handleInviteClick} />;
      case 'supplier-profile': return selectedSupplier ? <SupplierProfile supplier={selectedSupplier} onBack={() => setCurrentPage('browse-suppliers')} onInvite={handleInviteClick} onMessage={handleMessageClick} /> : <BrowseSuppliers onBack={() => setCurrentPage('home')} onViewProfile={(s) => { setSelectedSupplier(s); setCurrentPage('supplier-profile'); }} onInvite={handleInviteClick} />;
      case 'wallet': return <Wallet onBack={() => setCurrentPage('home')} />;
      case 'ai-insights': return <AiInsightsDetail onBack={() => setCurrentPage('home')} onNavigate={setCurrentPage} />;
      case 'similar-projects': return <SimilarProjects onBack={() => setCurrentPage('ai-insights')} />;
      
      // New Content Pages
      case 'about-platform': return <AboutPlatformPage onBack={() => setCurrentPage('landing')} onNavigate={setCurrentPage} onLogin={() => setCurrentPage('login')} onAdminLogin={handleAdminRedirect} />;
      case 'pricing': return <PricingPage onBack={() => setCurrentPage('landing')} onNavigate={setCurrentPage} onLogin={() => setCurrentPage('login')} onAdminLogin={handleAdminRedirect} />;
      case 'for-suppliers': return <ForSuppliersPage onBack={() => setCurrentPage('landing')} onNavigate={setCurrentPage} onLogin={() => setCurrentPage('login')} onAdminLogin={handleAdminRedirect} />;
      case 'company': return <CompanyPage onBack={() => setCurrentPage('landing')} onNavigate={setCurrentPage} onLogin={() => setCurrentPage('login')} onAdminLogin={handleAdminRedirect} />;
      case 'about-us': return <AboutUsPage onBack={() => setCurrentPage('landing')} onNavigate={setCurrentPage} onLogin={() => setCurrentPage('login')} onAdminLogin={handleAdminRedirect} />;
      case 'careers': return <CareersPage onBack={() => setCurrentPage('landing')} onNavigate={setCurrentPage} onLogin={() => setCurrentPage('login')} onAdminLogin={handleAdminRedirect} />;
      case 'help-center': return <HelpCenterPage onBack={() => setCurrentPage('landing')} onNavigate={setCurrentPage} onLogin={() => setCurrentPage('login')} onAdminLogin={handleAdminRedirect} />;
      case 'legal': return <LegalPage onBack={() => setCurrentPage('landing')} onNavigate={setCurrentPage} onLogin={() => setCurrentPage('login')} onAdminLogin={handleAdminRedirect} />;
      case 'sla': return <SLATermsPage onBack={() => setCurrentPage('landing')} onNavigate={setCurrentPage} onLogin={() => setCurrentPage('login')} onAdminLogin={handleAdminRedirect} />;

      // Public Footer Pages
      case 'privacy': return <PrivacyPolicy onBack={() => setCurrentPage('landing')} onNavigate={setCurrentPage} onLogin={() => setCurrentPage('login')} onAdminLogin={handleAdminRedirect} />;
      case 'terms': return <TermsOfService onBack={() => setCurrentPage('landing')} onNavigate={setCurrentPage} onLogin={() => setCurrentPage('login')} onAdminLogin={handleAdminRedirect} />;
      case 'products': return <ProductsPage onBack={() => setCurrentPage('landing')} onNavigate={setCurrentPage} onLogin={() => setCurrentPage('login')} onAdminLogin={handleAdminRedirect} />;
      case 'services': return <ServicesPage onBack={() => setCurrentPage('landing')} onNavigate={setCurrentPage} onLogin={() => setCurrentPage('login')} onAdminLogin={handleAdminRedirect} />;
      case 'sitemap': return <SitemapPage onBack={() => setCurrentPage('landing')} onNavigate={setCurrentPage} onLogin={() => setCurrentPage('login')} onAdminLogin={handleAdminRedirect} />;
      case 'faq': return <FAQPage onBack={() => setCurrentPage('landing')} onNavigate={setCurrentPage} onLogin={() => setCurrentPage('login')} onAdminLogin={handleAdminRedirect} />;
      case 'contact': return <ContactPage onBack={() => setCurrentPage('landing')} onNavigate={setCurrentPage} onLogin={() => setCurrentPage('login')} onAdminLogin={handleAdminRedirect} />;
      case 'support': return <Support onBack={() => setCurrentPage('landing')} />;
      
      case 'signup': return <SignUpPage role={userRole} onBack={() => setCurrentPage('landing')} onComplete={() => { setIsLoggedIn(true); setCurrentPage('home'); }} />;

      default: return <DashboardHome onNavigate={setCurrentPage} />;
    }
  };

  // Top Bar for Theme Toggle (Always visible or contextual?)
  // Let's make it a floating persistent toggle for the Landing Page and Login, 
  // and part of the sidebar/header for the App.
  const ThemeToggle = () => (
    <button 
      onClick={toggleTheme}
      className="p-2 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
      title="Toggle Theme"
    >
      {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );

  if (currentPage === 'landing') {
    return (
      <div className="relative">
        <div className="absolute top-4 right-4 z-50">
          <ThemeToggle />
        </div>
        <LandingPage onLogin={() => setCurrentPage('login')} onSignUp={handleSignUp} onViewDocs={() => setCurrentPage('documentation')} onNavigate={setCurrentPage} onAdminLogin={handleAdminRedirect} />
        <AiChatBot />
      </div>
    );
  }

  if (currentPage === 'login') {
    return (
      <div className="relative">
        <div className="absolute top-4 right-4 z-50">
          <ThemeToggle />
        </div>
        <LoginScreen onLogin={handleLogin} onBack={() => setCurrentPage('landing')} />
      </div>
    );
  }

  if (currentPage === 'documentation') {
     return (
      <div className="relative min-h-screen bg-slate-50 dark:bg-[#0d1117]">
        <div className="absolute top-4 right-4 z-50">
          <ThemeToggle />
        </div>
        <DocumentationPage onBack={() => setCurrentPage('landing')} onContact={() => setCurrentPage('contact')} />
      </div>
    );
  }

  // Handle public pages that use the simple layout
  if (['privacy', 'terms', 'products', 'services', 'sitemap', 'faq', 'contact', 'signup', 'about-platform', 'pricing', 'for-suppliers', 'company', 'about-us', 'careers', 'help-center', 'legal', 'sla'].includes(currentPage)) {
      return (
        <div className="relative">
          <div className="absolute top-4 right-4 z-50">
            <ThemeToggle />
          </div>
          {renderPage()}
        </div>
      )
  }

  const navItems = [
    { id: 'home', label: 'Dashboard', icon: TrendingUp },
    { id: 'project-detail', label: 'Projects', icon: FileText },
    { id: 'browse-suppliers', label: 'Suppliers', icon: Users },
    { id: 'contracts', label: 'Contracts', icon: FileCheck },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0d1117] flex font-sans text-slate-800 dark:text-slate-200 transition-colors duration-300">
      
      {/* Mobile Header */}
      <div className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 p-4 flex justify-between items-center fixed w-full top-0 z-30">
         <div className="flex items-center gap-2 font-bold text-primary-600 dark:text-primary-400">
            <YousourceLogo size={24}/> Yousource
         </div>
         <div className="flex items-center gap-4">
           <ThemeToggle />
           <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-slate-600 dark:text-slate-400">
             {mobileMenuOpen ? <X size={24}/> : <Menu size={24}/>}
           </button>
         </div>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed md:static inset-y-0 left-0 z-20 w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 transform transition-transform duration-200 ease-in-out flex flex-col
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 hidden md:flex justify-between items-center">
          <div className="flex items-center gap-2 text-primary-600 dark:text-primary-400 font-bold text-xl">
             <div className="w-8 h-8 bg-primary-600 dark:bg-primary-500 rounded-lg flex items-center justify-center text-white">
               <YousourceLogo size={20} />
             </div>
             Yousource
          </div>
        </div>

        {/* Mobile Header Placeholder in Sidebar */}
        <div className="h-16 md:hidden"></div>
        
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {navItems.map(item => (
            <Button 
              key={item.id}
              variant="ghost" 
              fullWidth 
              className={`justify-start ${currentPage === item.id ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 font-semibold' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'}`}
              onClick={() => { setCurrentPage(item.id); setMobileMenuOpen(false); }}
            >
              <item.icon size={18} className={currentPage === item.id ? 'text-primary-600 dark:text-primary-400' : 'text-slate-400 dark:text-slate-500'} /> 
              {item.label}
            </Button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100 dark:border-slate-800 space-y-4">
           <div className="flex justify-between items-center px-2">
              <span className="text-xs font-semibold text-slate-400 uppercase">Theme</span>
              <ThemeToggle />
           </div>

           <div className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
             <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center text-primary-700 dark:text-primary-400 font-bold">
                  {userRole === UserRole.CUSTOMER ? 'AC' : 'SP'}
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{userRole === UserRole.CUSTOMER ? 'Alex Chen' : 'Supplier Admin'}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 capitalize">{userRole.toLowerCase()}</p>
                </div>
             </div>
             <button 
               onClick={handleLogout}
               className="p-2 text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors"
               title="Logout"
             >
               <LogOut size={20}/>
             </button>
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-0 p-4 md:p-8 mt-16 md:mt-0 overflow-y-auto h-screen bg-slate-50 dark:bg-[#0d1117]">
        {renderPage()}
      </main>

      {/* Overlay for mobile */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/20 dark:bg-black/50 z-10 md:hidden" onClick={() => setMobileMenuOpen(false)} />
      )}

      {/* Invite Modal */}
      <Modal isOpen={inviteModalOpen} onClose={() => setInviteModalOpen(false)} title="Invite a Project" size="lg">
          {supplierToInvite && (
            <div className="space-y-6">
                <div className="p-4 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center gap-4">
                     <div className="w-12 h-12 bg-white dark:bg-slate-700 rounded-full flex items-center justify-center text-slate-500 dark:text-slate-300 font-bold text-lg border border-slate-200 dark:border-slate-600">
                        {supplierToInvite.name.substring(0, 2).toUpperCase()}
                     </div>
                     <div>
                        <h4 className="font-bold text-slate-800 dark:text-white">{supplierToInvite.name}</h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{supplierToInvite.email}</p>
                     </div>
                </div>

                <div className="space-y-4">
                   <Select 
                     label="Link to Project (Optional)"
                     value={inviteProject}
                     onChange={(e) => setInviteProject(e.target.value)}
                     options={MOCK_PROJECTS.map(p => ({ label: p.title, value: p.id }))}
                     placeholder="Select a project..."
                   />
                   <Input label="Subject" value={`Invitation to join project on Yousource`} onChange={() => {}} />
                   
                   {/* Rich Text Editor */}
                   <div className="space-y-1">
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Message</label>
                      <div className="border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-primary-500 transition-all">
                        <div className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 p-2 flex gap-1">
                          <button onClick={() => handleInviteFormat('bold')} className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded text-slate-600 dark:text-slate-400 transition-colors" title="Bold"><Bold size={16}/></button>
                          <button onClick={() => handleInviteFormat('italic')} className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded text-slate-600 dark:text-slate-400 transition-colors" title="Italic"><Italic size={16}/></button>
                          <div className="w-px h-4 bg-slate-300 dark:bg-slate-600 mx-1 self-center" />
                          <button onClick={() => handleInviteFormat('list')} className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded text-slate-600 dark:text-slate-400 transition-colors" title="List"><List size={16}/></button>
                          <button onClick={() => handleInviteFormat('link')} className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-700 rounded text-slate-600 dark:text-slate-400 transition-colors" title="Link"><Link size={16}/></button>
                        </div>
                        <textarea 
                          ref={inviteTextareaRef}
                          className="w-full p-4 outline-none min-h-[150px] resize-y text-sm text-slate-700 dark:text-slate-300 font-mono bg-white dark:bg-slate-900"
                          value={inviteMessage}
                          onChange={(e) => setInviteMessage(e.target.value)}
                        />
                      </div>
                   </div>

                   {/* File Upload */}
                   <div className="space-y-2">
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Attachments</label>
                      <input 
                        type="file" 
                        multiple 
                        ref={inviteFileRef} 
                        className="hidden" 
                        onChange={handleFileSelect}
                      />
                      <div 
                        onClick={() => inviteFileRef.current?.click()}
                        className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/10 transition-colors group"
                      >
                        <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 group-hover:bg-primary-100 dark:group-hover:bg-primary-900/30 rounded-full flex items-center justify-center text-slate-500 dark:text-slate-400 group-hover:text-primary-600 dark:group-hover:text-primary-400 mb-2 transition-colors">
                          <UploadCloud size={20}/>
                        </div>
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-primary-700 dark:group-hover:text-primary-400">Click to upload documents</p>
                        <p className="text-xs text-slate-400 dark:text-slate-500">PDF, DOCX up to 10MB</p>
                      </div>

                      {/* File List */}
                      {inviteFiles.length > 0 && (
                        <div className="space-y-2 mt-3">
                          {inviteFiles.map((file, idx) => (
                            <div key={idx} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700">
                               <div className="flex items-center gap-3">
                                  <div className="p-2 bg-white dark:bg-slate-700 rounded border border-slate-200 dark:border-slate-600 text-slate-500 dark:text-slate-400">
                                    <Paperclip size={14}/>
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300 truncate max-w-[200px]">{file.name}</p>
                                    <p className="text-xs text-slate-400 dark:text-slate-500">{(file.size / 1024).toFixed(1)} KB</p>
                                  </div>
                               </div>
                               <button onClick={() => removeFile(idx)} className="text-slate-400 hover:text-red-500 dark:hover:text-red-400 p-1">
                                  <Trash2 size={16}/>
                               </button>
                            </div>
                          ))}
                        </div>
                      )}
                   </div>
                </div>

                <div className="flex gap-3 justify-end pt-2">
                   <Button variant="ghost" onClick={() => setInviteModalOpen(false)}>Cancel</Button>
                   <Button onClick={sendInvite}><Send size={16}/> Send Invitation</Button>
                </div>
            </div>
          )}
      </Modal>

      {/* Message Modal */}
      <Modal isOpen={messageModalOpen} onClose={() => setMessageModalOpen(false)} title={`Message ${supplierToMessage?.name || 'Supplier'}`} size="md">
        <div className="space-y-4">
            <div className="p-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg flex items-center gap-3">
                 <div className="w-10 h-10 bg-white dark:bg-slate-700 rounded-full flex items-center justify-center text-slate-500 dark:text-slate-300 font-bold text-sm border border-slate-200 dark:border-slate-600">
                    {supplierToMessage?.name.substring(0, 2).toUpperCase()}
                 </div>
                 <div>
                    <p className="text-sm font-bold text-slate-800 dark:text-white">{supplierToMessage?.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{supplierToMessage?.email}</p>
                 </div>
            </div>
            <Input 
                label="Message" 
                type="textarea" 
                value={messageContent} 
                onChange={(e) => setMessageContent(e.target.value)} 
                placeholder="Type your message here..."
                rows={6}
            />
            
            <input type="file" ref={messageFileRef} className="hidden" onChange={handleMessageFileSelect} />

            <div className="flex justify-between items-center pt-2">
                <div className="flex gap-2">
                   <button onClick={handleAttachDocument} className="p-2 text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors" title="Attach Document">
                      <Paperclip size={20} />
                   </button>
                   <button onClick={handleScheduleCall} className="p-2 text-slate-500 hover:text-primary-600 dark:text-slate-400 dark:hover:text-primary-400 transition-colors" title="Schedule Call">
                      <Calendar size={20} />
                   </button>
                </div>
                <div className="flex gap-2">
                    <Button variant="ghost" onClick={() => setMessageModalOpen(false)}>Cancel</Button>
                    <Button onClick={handleSendMessage}><Send size={16}/> Send</Button>
                </div>
            </div>
        </div>
      </Modal>
    </div>
  );
}
