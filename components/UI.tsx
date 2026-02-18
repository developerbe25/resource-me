import React from 'react';
import { LucideIcon, X } from 'lucide-react';

export const Button: React.FC<{ 
  children?: React.ReactNode; 
  onClick?: () => void; 
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost'; 
  className?: string;
  disabled?: boolean;
  fullWidth?: boolean;
  size?: 'sm' | 'md' | 'lg';
}> = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  className = '', 
  disabled = false,
  fullWidth = false,
  size = 'md'
}) => {
  const baseStyle = "rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2";
  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2",
    lg: "px-6 py-3 text-lg"
  };
  const variants = {
    primary: "bg-primary-600 text-white hover:bg-primary-700 shadow-md shadow-primary-500/20 dark:shadow-none border border-transparent",
    secondary: "bg-secondary-500 text-white hover:bg-secondary-600 shadow-md shadow-secondary-500/20 dark:shadow-none border border-transparent",
    outline: "border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800",
    danger: "bg-red-500 text-white hover:bg-red-600 border border-transparent",
    ghost: "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800",
  };

  return (
    <button 
      onClick={onClick} 
      disabled={disabled}
      className={`${baseStyle} ${sizes[size]} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
    >
      {children}
    </button>
  );
};

export const Card: React.FC<{ children?: React.ReactNode, className?: string, hover?: boolean, onClick?: () => void }> = ({ children, className = '', hover = false, onClick }) => (
  <div 
    onClick={onClick}
    className={`bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm dark:shadow-none ${hover || onClick ? 'hover:shadow-md dark:hover:border-slate-600 transition-all cursor-pointer' : ''} ${className}`}
  >
    {children}
  </div>
);

export const Input = ({ 
  label, 
  type = "text", 
  placeholder, 
  value, 
  onChange,
  className = "",
  ...props
}: { 
  label?: string; 
  type?: string; 
  placeholder?: string; 
  value: string | number; 
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void; 
  className?: string;
  [key: string]: any;
}) => (
  <div className={`mb-4 ${className}`}>
    {label && <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{label}</label>}
    {type === 'textarea' ? (
       <textarea 
       rows={4}
       className="w-full px-4 py-2 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600"
       placeholder={placeholder}
       value={value}
       onChange={onChange}
       {...props}
     />
    ) : (
      <input 
        type={type} 
        className="w-full px-4 py-2 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-600"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        {...props}
      />
    )}
  </div>
);

export const Select = ({ 
  label, 
  value, 
  onChange,
  options,
  className = "",
  placeholder = "Select an option"
}: { 
  label?: string; 
  value: string; 
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void; 
  options: { label: string, value: string }[];
  className?: string;
  placeholder?: string;
}) => (
  <div className={`mb-4 ${className}`}>
    {label && <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{label}</label>}
    <div className="relative">
      <select
        className="w-full px-4 py-2 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all appearance-none text-slate-900 dark:text-slate-100"
        value={value}
        onChange={onChange}
      >
        <option value="" disabled className="text-slate-400 dark:text-slate-600">{placeholder}</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
        <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
      </div>
    </div>
  </div>
);

export const Modal = ({ isOpen, onClose, title, children, size = 'md' }: { isOpen: boolean, onClose: () => void, title: string, children?: React.ReactNode, size?: 'md' | 'lg' | 'xl' }) => {
  if (!isOpen) return null;
  
  const sizeClasses = {
    md: 'max-w-lg',
    lg: 'max-w-3xl',
    xl: 'max-w-5xl'
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className={`bg-white dark:bg-slate-900 border dark:border-slate-800 rounded-xl shadow-xl w-full ${sizeClasses[size]} overflow-hidden animate-in fade-in zoom-in duration-200 max-h-[90vh] flex flex-col`}>
        <div className="flex justify-between items-center p-4 border-b border-slate-100 dark:border-slate-800 shrink-0">
          <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">{title}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"><X size={20}/></button>
        </div>
        <div className="p-6 overflow-y-auto">
          {children}
        </div>
      </div>
    </div>
  );
};

export const Badge = ({ status }: { status: string }) => {
  const styles: Record<string, string> = {
    'Draft': 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
    'Pending Assignment': 'bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400',
    'In Progress': 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
    'Tender Execution': 'bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400',
    'Evaluation': 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400',
    'Pending Release': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    'Completed': 'bg-secondary-100 text-secondary-600 dark:bg-secondary-900/30 dark:text-secondary-400',
    'Disputed': 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400',
    'Simple': 'bg-teal-50 text-teal-600 dark:bg-teal-900/30 dark:text-teal-400',
    'RFX': 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
    'Consulting': 'bg-violet-50 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400',
  };
  
  // Clean lookup
  const key = Object.keys(styles).find(k => k.toLowerCase() === status.toLowerCase().replace('_', ' ')) || 'Draft';

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${styles[key] || 'bg-gray-100 text-gray-600'}`}>
      {status.replace('_', ' ')}
    </span>
  );
};

export const SectionHeader = ({ title, subtitle, action }: { title: string, subtitle?: string, action?: React.ReactNode }) => (
  <div className="mb-6 flex justify-between items-end">
    <div>
      <h2 className="text-2xl font-bold text-slate-800 dark:text-white">{title}</h2>
      {subtitle && <p className="text-slate-500 dark:text-slate-400 mt-1">{subtitle}</p>}
    </div>
    {action && <div>{action}</div>}
  </div>
);

export const StatCard = ({ title, value, icon: Icon, colorClass, onClick }: { title: string, value: string, icon: LucideIcon, colorClass: string, onClick?: () => void }) => (
  <Card className="flex items-center gap-4 group" onClick={onClick} hover={!!onClick}>
    <div className={`p-3 rounded-full ${colorClass} bg-opacity-10 dark:bg-opacity-20 group-hover:bg-opacity-20 transition-all`}>
      <Icon className={`w-6 h-6 ${colorClass.replace('bg-', 'text-')}`} />
    </div>
    <div>
      <p className="text-sm text-slate-500 dark:text-slate-400">{title}</p>
      <h3 className="text-2xl font-bold text-slate-800 dark:text-white">{value}</h3>
    </div>
  </Card>
);

export const Tabs = ({ tabs, activeTab, onChange }: { tabs: string[], activeTab: string, onChange: (t: string) => void }) => (
  <div className="flex border-b border-slate-200 dark:border-slate-800 mb-6">
    {tabs.map(tab => (
      <button
        key={tab}
        onClick={() => onChange(tab)}
        className={`px-4 py-2 font-medium text-sm transition-colors border-b-2 ${activeTab === tab ? 'border-primary-600 text-primary-600 dark:text-primary-400 dark:border-primary-400' : 'border-transparent text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'}`}
      >
        {tab}
      </button>
    ))}
  </div>
);