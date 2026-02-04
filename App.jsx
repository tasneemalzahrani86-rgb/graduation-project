import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, LogOut, Globe, Bell, 
  Menu, ChevronDown, CheckCircle, 
  XCircle, Play, Building2, Search, Mail,
  Home, ChevronLeft, Download, Eye,
  Filter, Calendar, X, AlertCircle, Edit3,
  ChevronUp, Cloud, BookOpen, MessageSquarePlus,
  ArrowLeft, Cpu, Check, User, AlertTriangle, FileWarning, Code, Monitor, Layout, Lightbulb,
  Printer, Clock, MapPin, FileText, ShieldCheck, MoreHorizontal, FileSpreadsheet,
  Twitter, Linkedin, Instagram, Facebook, Smartphone, MapPin as MapPinIcon, Zap,
  MousePointer2, Timer, ShieldCheck as ShieldCheckIcon, Eye as EyeIcon
} from 'lucide-react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer
} from 'recharts';

/* ========================================================================
   DGA DESIGN TOKENS
   ======================================================================== */
const COLORS = {
  primary: '#006C35',   // KSA Green
  secondary: '#C69C6D', // Gold
  bg: '#F9FAFB',        // Light Gray
  surface: '#FFFFFF',
  text: '#111827',
  grayText: '#6B7280',
  border: '#E5E7EB',
  success: '#006C35',
  warning: '#F59E0B',
  danger: '#EF4444'
};

/* ========================================================================
   EXTERNAL HEADER (for landing page)
   ======================================================================== */
const ExternalHeader = ({ onLoginClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
      <div className="border-b border-white/10 bg-black/20 backdrop-blur-sm text-white py-2 px-4 md:px-8 hidden md:block">
          <div className="max-w-7xl mx-auto flex justify-between items-center text-xs font-ibm">
              <div className="flex gap-4 opacity-80">
                  <span>المملكة العربية السعودية</span>
                  <span>رؤية 2030</span>
              </div>
              <div className="flex gap-4 opacity-80">
                  <span className="cursor-pointer hover:text-[#C69C6D]">English</span>
                  <span className="cursor-pointer hover:text-[#C69C6D]">الدخول الموحد</span>
              </div>
          </div>
      </div>

      <div className="max-w-7xl mx-auto py-4 px-4 md:px-8 flex justify-between items-center">
         <div className="flex items-center gap-4">
            <div className={`w-8 h-8 ${isScrolled ? 'bg-[#006C35]' : 'bg-white/20'} rounded-lg flex items-center justify-center`}>
               <LayoutDashboard className={`w-5 h-5 ${isScrolled ? 'text-white' : 'text-white'}`} />
            </div>
            <div className={`w-px h-6 ${isScrolled ? 'bg-gray-300' : 'bg-white/30'}`}></div>
            <div className="flex items-center gap-3">
                <div className="flex flex-col">
                   <span className={`text-lg font-bold leading-none font-ibm ${isScrolled ? 'text-[#111827]' : 'text-white'}`}>منصة قياس</span>
                   <span className={`text-[10px] ${isScrolled ? 'text-gray-500' : 'text-white/90'} font-light font-ibm mt-1`}>هيئة الحكومة الرقمية</span>
                </div>
            </div>
         </div>

         <button 
           onClick={onLoginClick}
           className={`flex items-center gap-2 ${isScrolled ? 'bg-[#006C35] hover:bg-[#005a2b]' : 'bg-[#C69C6D] hover:bg-[#b08b5e]'} text-white px-6 py-2.5 rounded-lg transition-all font-ibm text-sm font-bold shadow-lg ${isScrolled ? 'shadow-green-900/20' : 'shadow-orange-900/20'}`}
         >
           <User className="w-4 h-4" />
           تسجيل الدخول
         </button>
      </div>
    </header>
  );
};

/* ========================================================================
   LOGIN MODAL (for landing page)
   ======================================================================== */
const LoginModal = ({ isOpen, onClose, onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    if (username === 'Farah' && password === '1234') {
      onLogin();
    } else {
      setError('اسم المستخدم أو كلمة المرور غير صحيحة');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fadeIn font-ibm">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
      <div className="relative bg-white w-full max-w-md rounded-xl shadow-2xl overflow-hidden transform scale-100 transition-all">
        <div className="h-1.5 bg-[#006C35] w-full"></div>
        <button onClick={onClose} className="absolute left-4 top-4 text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
        <div className="p-8 text-center">
           <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 border border-gray-100">
               <ShieldCheck className="w-8 h-8 text-[#006C35]" />
           </div>
           <h2 className="text-2xl font-bold text-[#111827] mb-2">تسجيل الدخول</h2>
           <p className="text-gray-500 text-sm mb-8">بوابة الجهات الحكومية والمقيمين</p>
           
           <form onSubmit={handleSubmit} className="space-y-4 text-right">
             {error && (
               <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                 {error}
               </div>
             )}
             
             <div>
                 <label className="block text-xs font-bold text-gray-700 mb-1.5">اسم المستخدم</label>
                 <input 
                   type="text" 
                   value={username}
                   onChange={(e) => setUsername(e.target.value)}
                   className="w-full bg-white border border-gray-300 rounded-lg focus:border-[#006C35] focus:ring-1 focus:ring-[#006C35] py-3 px-4 text-sm transition-colors" 
                   placeholder="أدخل اسم المستخدم" 
                   dir="ltr" 
                   required
                 />
             </div>
             <div>
                 <label className="block text-xs font-bold text-gray-700 mb-1.5">كلمة المرور</label>
                 <input 
                   type="password" 
                   value={password}
                   onChange={(e) => setPassword(e.target.value)}
                   className="w-full bg-white border border-gray-300 rounded-lg focus:border-[#006C35] focus:ring-1 focus:ring-[#006C35] py-3 px-4 text-sm transition-colors" 
                   placeholder="••••••••" 
                   dir="ltr" 
                   required
                 />
             </div>
             
             <button 
               type="submit"
               className="w-full mt-8 bg-[#006C35] hover:bg-black text-white font-bold py-3.5 rounded-lg shadow-lg transition-all active:scale-[0.98]"
             >
               تسجيل الدخول
             </button>
           </form>
           
           <div className="mt-6 text-xs text-gray-500">
             <p>بيانات الدخول الافتراضية:</p>
             <p className="font-mono mt-1">اسم المستخدم: <span className="font-bold">Farah</span></p>
             <p className="font-mono">كلمة المرور: <span className="font-bold">1234</span></p>
           </div>
        </div>
      </div>
    </div>
  );
};

/* ========================================================================
   UNIFIED FOOTER (for all pages)
   ======================================================================== */
const UnifiedFooter = ({ isDashboard = false }) => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className={`text-white border-t border-[#374151] font-ibm text-right relative z-10 ${isDashboard ? 'bg-[#1F2937]' : 'bg-black/90'}`} dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-1">
            <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-[#006C35] rounded-lg flex items-center justify-center shadow-lg shadow-green-900/50">
                  {isDashboard ? (
                    <LayoutDashboard className="w-6 h-6 text-white" />
                  ) : (
                    <LayoutDashboard className="w-6 h-6 text-white" />
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-bold">{isDashboard ? 'منصة الأمتثال الرقمي' : 'منصة قياس'}</h3>
                  <p className="text-xs text-gray-400">هيئة الحكومة الرقمية</p>
                </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              {isDashboard 
                ? 'المنصة الوطنية الموحدة لقياس أداء الخدمات الرقمية والامتثال لمعايير التجربة الرقمية في المملكة.'
                : 'المرجع الوطني الموحد لقياس جودة وكفاءة الخدمات الرقمية الحكومية، نهدف لرفع مستوى الامتثال وتحسين تجربة المستفيد وفق أعلى المعايير.'
              }
            </p>
            <div className="flex gap-3">
                <a href="#" className="w-8 h-8 bg-gray-700 hover:bg-[#006C35] rounded-full flex items-center justify-center transition-colors"><Twitter className="w-4 h-4"/></a>
                <a href="#" className="w-8 h-8 bg-gray-700 hover:bg-[#006C35] rounded-full flex items-center justify-center transition-colors"><Linkedin className="w-4 h-4"/></a>
                <a href="#" className="w-8 h-8 bg-gray-700 hover:bg-[#006C35] rounded-full flex items-center justify-center transition-colors"><Instagram className="w-4 h-4"/></a>
                <a href="#" className="w-8 h-8 bg-gray-700 hover:bg-[#006C35] rounded-full flex items-center justify-center transition-colors"><Facebook className="w-4 h-4"/></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-bold text-[#C69C6D] uppercase tracking-wider mb-4 border-b border-gray-700 pb-2 w-fit">عن المنصة</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white transition-all inline-block hover:pr-2">الرؤية والرسالة</a></li>
              <li><a href="#" className="hover:text-white transition-all inline-block hover:pr-2">مجلس الإدارة</a></li>
              <li><a href="#" className="hover:text-white transition-all inline-block hover:pr-2">الشركاء الاستراتيجيين</a></li>
              <li><a href="#" className="hover:text-white transition-all inline-block hover:pr-2">المركز الإعلامي</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-[#C69C6D] uppercase tracking-wider mb-4 border-b border-gray-700 pb-2 w-fit">الخدمات والمعايير</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white transition-all inline-block hover:pr-2">نظام التصميم الموحد</a></li>
              <li><a href="#" className="hover:text-white transition-all inline-block hover:pr-2">أدوات القياس</a></li>
              <li><a href="#" className="hover:text-white transition-all inline-block hover:pr-2">الشهادات الرقمية</a></li>
              <li><a href="#" className="hover:text-white transition-all inline-block hover:pr-2">البيانات المفتوحة</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-[#C69C6D] uppercase tracking-wider mb-4 border-b border-gray-700 pb-2 w-fit">تواصل معنا</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-center gap-3 group">
                 <div className="w-8 h-8 rounded bg-gray-700 group-hover:bg-[#006C35] transition-colors flex items-center justify-center"><Mail className="w-4 h-4"/></div>
                 <span>info@dga.gov.sa</span>
              </li>
              <li className="flex items-center gap-3 group">
                 <div className="w-8 h-8 rounded bg-gray-700 group-hover:bg-[#006C35] transition-colors flex items-center justify-center"><Smartphone className="w-4 h-4"/></div>
                 <span>19900</span>
              </li>
              <li className="flex items-center gap-3 group">
                 <div className="w-8 h-8 rounded bg-gray-700 group-hover:bg-[#006C35] transition-colors flex items-center justify-center"><MapPinIcon className="w-4 h-4"/></div>
                 <span>الرياض، المملكة العربية السعودية</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-[#374151] pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 gap-4">
          <div className="flex items-center gap-2">
              <p>© {currentYear} هيئة الحكومة الرقمية. جميع الحقوق محفوظة.</p>
          </div>
          <div className="flex gap-6 flex-wrap justify-center">
            <a href="#" className="hover:text-white transition-colors">سياسة الخصوصية</a>
            <a href="#" className="hover:text-white transition-colors">شروط الاستخدام</a>
            <a href="#" className="hover:text-white transition-colors">خارطة الموقع</a>
            <a href="#" className="hover:text-white transition-colors">إمكانية الوصول</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

/* ========================================================================
   LANDING PAGE (for non-logged in users)
   ======================================================================== */
const LandingPage = ({ onLoginClick }) => {
  return (
    <div className="min-h-screen bg-[#F3F4F6] relative flex flex-col font-ibm">
       <div className="relative w-full h-[700px] z-0 overflow-hidden shadow-2xl">
           <div className="absolute inset-0 bg-[#4B4237]">
                <img 
                    src="https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?q=80&w=2070&auto=format&fit=crop" 
                    alt="Heritage Mud Buildings" 
                    className="w-full h-full object-cover"
                />
           </div>
           
           <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-[#1F2937]/90"></div>

           <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4 pt-20">
               <div className="animate-fadeIn space-y-4 max-w-4xl mx-auto">
                   <h1 className="text-5xl md:text-7xl font-bold text-white mb-2 tracking-tight drop-shadow-xl">
                       مرحباً بك
                   </h1>
                   <p className="text-lg md:text-2xl text-white/90 font-light max-w-2xl mx-auto leading-relaxed opacity-90">
                       نوفر لك أداة متكاملة لقياس مدى التزام منصتك <br/> بمعايير الكود الموحد للمنصات الحكومية
                   </p>
               </div>

               <div className="w-full max-w-3xl mt-12 bg-white rounded-2xl shadow-2xl p-8 animate-fadeIn delay-100 transform translate-y-8 relative z-20">
                   <h2 className="text-xl font-bold text-[#111827] mb-6">افحص منصتك الآن!</h2>
                   
                   <div className="relative mb-8">
                       <label className="block text-xs font-bold text-gray-400 mb-2 text-right">أدخل رابط المنصة في الحقل أدناه</label>
                       <div className="flex flex-col md:flex-row gap-3">
                           <input 
                             type="text" 
                             placeholder="https://www.example.gov.sa"
                             className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-4 py-4 text-left text-gray-800 focus:ring-2 focus:ring-[#006C35] focus:border-[#006C35] outline-none transition-all"
                             dir="ltr"
                           />
                           
                           <button 
                             onClick={onLoginClick}
                             className="bg-[#006C35] hover:bg-black text-white px-10 py-4 rounded-lg font-bold transition-transform active:scale-95 shadow-lg flex items-center justify-center gap-2"
                           >
                             <Zap className="w-5 h-5 fill-current" />
                             بدء الفحص
                           </button>
                       </div>
                   </div>

                   <div className="relative flex py-5 items-center">
                        <div className="flex-grow border-t border-gray-100"></div>
                        <span className="flex-shrink-0 mx-4 text-gray-300 text-xs">تقييم منصتك يشمل</span>
                        <div className="flex-grow border-t border-gray-100"></div>
                   </div>

                   <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                       {[
                           { name: 'تجربة المستخدم', icon: <MousePointer2 className="w-6 h-6"/> },
                           { name: 'الأداء والسرعة', icon: <Timer className="w-6 h-6"/> },
                           { name: 'الأمان الرقمي', icon: <ShieldCheckIcon className="w-6 h-6"/> },
                           { name: 'إمكانية الوصول', icon: <EyeIcon className="w-6 h-6"/> },
                       ].map((feat, i) => (
                           <div key={i} className="flex flex-col items-center justify-center gap-2 p-3 rounded-xl bg-gray-50 hover:bg-[#E6F4EA] hover:text-[#006C35] transition-colors group cursor-default border border-transparent hover:border-[#006C35]/20">
                               <div className="text-gray-400 group-hover:text-[#006C35] transition-colors">{feat.icon}</div>
                               <span className="text-xs font-bold text-gray-600 group-hover:text-[#006C35] text-center">{feat.name}</span>
                           </div>
                       ))}
                   </div>
               </div>
           </div>
       </div>

       <div className="h-40 bg-[#F9FAFB]"></div>

       <UnifiedFooter isDashboard={false} />
    </div>
  );
};

/* ========================================================================
   SHARED HELPER COMPONENTS
   ======================================================================== */

const Modal = ({ isOpen, onClose, title, children, onSave, isDelete = false, saveDisabled = false, showFooter = true }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto font-ibm">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 transition-opacity bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
        <div className="inline-block align-bottom bg-white rounded-xl text-right overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-full">
          <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4 border-b border-gray-100">
            <div className="flex justify-between items-center">
               <h3 className="text-lg leading-6 font-bold text-gray-900">{title}</h3>
               <button onClick={onClose} className="text-gray-400 hover:text-gray-500">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="bg-white px-4 pt-5 pb-4 sm:p-6 h-full overflow-y-visible">
            {children}
          </div>
          {showFooter && (
            <div className="bg-gray-50 px-4 py-3 sm:px-6 flex justify-end">
             <button onClick={onClose} className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-bold hover:bg-gray-50">إغلاق</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const Toast = ({ show, message }) => (
  <div className={`fixed top-24 left-1/2 transform -translate-x-1/2 z-[110] transition-all duration-300 ease-in-out ${show ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0 pointer-events-none'}`}>
    <div className="bg-[#E6F4EA] border border-[#006C35] text-[#006C35] px-6 py-3 rounded-lg shadow-lg flex items-center gap-3 font-ibm font-bold">
      <CheckCircle className="w-5 h-5" />
      <span className="text-sm">{message}</span>
    </div>
  </div>
);

/* ========================================================================
   DASHBOARD COMPONENTS
   ======================================================================== */

const DashboardHeader = ({ activePage, onNavigate, onLogout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navLinkStyle = (page) => `cursor-pointer transition-colors py-5 text-sm font-medium ${activePage === page ? 'text-[#006C35] font-bold border-b-2 border-[#006C35]' : 'text-gray-600 hover:text-[#006C35]'}`;

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 font-ibm print:hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('dashboard')}>
                <div className="w-8 h-8 bg-[#006C35] rounded-lg flex items-center justify-center text-white shadow-sm">
                   <LayoutDashboard className="w-5 h-5" />
                </div>
                <div className="hidden md:flex flex-col">
                   <span className="text-sm font-bold text-[#111827] leading-none">UniCode</span>
                   <span className="text-[9px] text-gray-500 font-light mt-0.5">Checker</span>
                </div>
            </div>
            <nav className="hidden md:flex items-center gap-6 mr-4">
                <button onClick={() => onNavigate('dashboard')} className={navLinkStyle('dashboard')}>الرئيسية</button>
                <button onClick={() => onNavigate('reports')} className={navLinkStyle('reports')}>التقارير</button>
            </nav>
          </div>
          <div className="flex items-center gap-4">
             <button className="flex items-center gap-1 text-xs font-bold text-gray-600 hover:text-[#006C35]"><Globe className="w-4 h-4" /><span className="hidden md:inline">English</span></button>
             <button onClick={onLogout} className="flex items-center gap-1 text-xs font-bold text-red-600 hover:text-red-700 bg-red-50 px-3 py-2 rounded-lg transition-colors"><LogOut className="w-4 h-4" /><span className="hidden md:inline">تسجيل الخروج</span></button>
             <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden p-2 text-gray-600"><Menu className="w-5 h-5" /></button>
          </div>
        </div>
      </div>
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white animate-fadeIn">
            <div className="px-4 py-3 space-y-3">
                <button onClick={() => {onNavigate('dashboard'); setIsMobileMenuOpen(false)}} className={`block w-full text-right text-sm font-bold px-3 py-2 rounded-md ${activePage === 'dashboard' ? 'bg-green-50 text-[#006C35]' : 'text-gray-600'}`}>الرئيسية</button>
                <button onClick={() => {onNavigate('reports'); setIsMobileMenuOpen(false)}} className={`block w-full text-right text-sm font-bold px-3 py-2 rounded-md ${activePage === 'reports' ? 'bg-green-50 text-[#006C35]' : 'text-gray-600'}`}>التقارير</button>
            </div>
        </div>
      )}
    </header>
  );
};

const HeroSection = () => (
    <div className="relative bg-gradient-to-r from-[#E6F4EA] to-[#F3F4F6] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-16 relative z-10">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div className="space-y-4">
                    <h1 className="text-3xl md:text-5xl font-bold text-[#111827]">منصة أبشر</h1>
                    <div className="flex gap-2"><span className="px-3 py-1 bg-white/60 border border-green-200 text-[#006C35] text-[10px] font-bold rounded-full flex items-center gap-1"><LayoutDashboard className="w-3 h-3"/> منصة خدمية</span><span className="px-3 py-1 bg-white/60 border border-blue-200 text-blue-700 text-[10px] font-bold rounded-full flex items-center gap-1"><Building2 className="w-3 h-3"/> وزارة الداخلية</span></div>
                    <p className="text-gray-500 text-sm md:text-base max-w-xl leading-relaxed">المنصة الإلكترونية الرائدة لوزارة الداخلية، تهدف لتسهيل الإجراءات وتقديم الخدمات للمواطنين والمقيمين.</p>
                </div>
            </div>
        </div>
    </div>
);

const ActionBar = ({ onStart }) => (
    <div className="max-w-7xl mx-auto px-4 md:px-8 mt-6 mb-12 relative z-20">
        <div className="bg-[#E5E7EB] rounded-xl p-4 md:p-6 shadow-sm border border-gray-200 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-8">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-3 text-center md:text-right">
                <div><h3 className="font-bold text-gray-900 text-lg">هل أنت جاهز؟</h3><p className="text-sm text-gray-500">ابدأ خطواتك الأولى في تطبيق كود المنصات.</p></div>
            </div>
            <button onClick={onStart} className="w-full md:w-auto bg-[#006C35] hover:bg-[#005a2b] text-white px-8 py-3.5 rounded-lg font-bold flex items-center justify-center gap-2 transition-all shadow-lg active:scale-95 group">
                <Play className="w-4 h-4 fill-current group-hover:text-white transition-colors" /> ابدأ التقييم الذاتي
            </button>
        </div>
    </div>
);

// --- Dashboard Content ---
const GaugeChart = ({ value }) => {
    const data = [{ name: 'Completed', value: value, color: '#006C35' }, { name: 'Remaining', value: 100 - value, color: '#E5E7EB' }];
    return (
        <div className="relative w-48 h-48 mx-auto">
            <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie data={data} cx="50%" cy="50%" startAngle={180} endAngle={0} innerRadius={60} outerRadius={80} paddingAngle={0} dataKey="value" stroke="none" cornerRadius={10}>
                        {data.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                    </Pie>
                </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pt-8">
                <span className="text-4xl font-bold text-[#111827]">{value}%</span>
                <span className="text-xs font-bold text-gray-400 mt-1">نسبة الامتثال</span>
                <div className="flex gap-4 mt-2 text-[10px] font-bold">
                    <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#006C35]"></span><span className="text-gray-600">نجاح</span></div>
                    <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-gray-300"></span><span className="text-gray-400">لم يتم</span></div>
                </div>
            </div>
        </div>
    );
};

const DashboardContent = () => {
    const [filterOpen, setFilterOpen] = useState(false);

    return (
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Updates */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 h-full">
                        <div className="flex items-center gap-2 mb-6 border-b border-gray-100 pb-4"><Bell className="w-5 h-5 text-[#006C35]" /><h3 className="font-bold text-gray-900">آخر التحديثات</h3></div>
                        <div className="space-y-4">
                            <div className="p-4 rounded-xl bg-green-50 border border-green-100 flex items-start gap-3 hover:shadow-md transition-all cursor-pointer relative">
                                <Bell className="w-4 h-4 text-green-600 absolute left-4 top-4" />
                                <div className="mt-1 w-2 h-2 rounded-full bg-green-500 shrink-0"></div>
                                <div>
                                    <h4 className="text-sm font-bold text-green-900 mb-1">تم إصدار تقييم جديد</h4>
                                    <p className="text-xs text-green-700">اطلع عليه الآن</p>
                                </div>
                            </div>
                            <div className="p-4 rounded-xl bg-amber-50 border border-amber-100 flex items-start gap-3 hover:shadow-md transition-all cursor-pointer relative">
                                <Bell className="w-4 h-4 text-amber-600 absolute left-4 top-4" />
                                <div className="mt-1 w-2 h-2 rounded-full bg-amber-500 shrink-0"></div>
                                <div>
                                    <h4 className="text-sm font-bold text-amber-900 mb-1">تذكير</h4>
                                    <p className="text-xs text-amber-700">يوجد تقييم لم يتم دراسته بعد</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Overview */}
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 relative overflow-hidden h-full">
                        <div className="flex justify-between items-start mb-8">
                            <div><h2 className="text-xl font-bold text-gray-900 flex items-center gap-2"><LayoutDashboard className="w-5 h-5 text-[#C69C6D]" /> نظرة عامة</h2><p className="text-sm text-gray-400 mt-1">لسنة 2025</p></div>
                            <div className="flex items-center gap-3">
                                {/* Dashboard Filter Dropdown */}
                                <div className="relative">
                                    <button 
                                        onClick={() => setFilterOpen(!filterOpen)}
                                        className="flex items-center justify-between gap-2 bg-gray-50 border border-gray-200 text-xs font-bold text-gray-600 py-2 px-4 rounded-lg outline-none cursor-pointer hover:bg-gray-100 transition-colors min-w-[140px]"
                                    >
                                        <span>فرز حسب الدورة</span> 
                                        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${filterOpen ? 'rotate-180' : ''}`} />
                                    </button>
                                    
                                    {filterOpen && (
                                        <div className="absolute top-full left-0 mt-2 w-full bg-white border border-gray-100 rounded-lg shadow-lg z-10 overflow-hidden animate-fadeIn">
                                            {['الدورة الأولى', 'الدورة الثانية', 'الدورة الثالثة'].map((item) => (
                                                <button 
                                                    key={item}
                                                    onClick={() => setFilterOpen(false)}
                                                    className="w-full text-right px-4 py-2 text-xs font-bold text-gray-600 hover:bg-green-50 hover:text-[#006C35] transition-colors border-b border-gray-50 last:border-none"
                                                >
                                                    {item}
                                                </button>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                <button className="p-2 hover:bg-gray-50 rounded-lg text-gray-400"><Menu className="w-5 h-5" /></button>
                            </div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                            <div className="flex flex-col items-center border-b md:border-b-0 md:border-l border-gray-100 pb-8 md:pb-0 md:pl-8">
                                <GaugeChart value={67} />
                            </div>
                            <div className="space-y-4">
                                <div className="bg-white rounded-xl p-4 border border-gray-200 flex flex-col justify-center items-center shadow-sm text-center hover:border-green-200 transition-colors"><h4 className="text-xs font-bold text-gray-500 mb-2">نسبة تطبيق المعايير الأساسية</h4><span className="text-3xl font-bold text-[#111827]">80%</span></div>
                                <div className="bg-white rounded-xl p-4 border border-gray-200 flex flex-col justify-center items-center shadow-sm text-center hover:border-[#C69C6D] transition-colors"><h4 className="text-xs font-bold text-gray-500 mb-2">نسبة تطبيق المعايير الثانوية</h4><span className="text-3xl font-bold text-[#111827]">80%</span></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

/* ========================================================================
   NEW: REPORT DETAILS VIEW (صفحة عرض التقرير)
   ======================================================================== */

const ReportView = ({ onNavigate }) => {
  // بيانات المحاكاة
  const platformData = { name: 'أبشر', owner: 'وزارة الداخلية', cycle: 'الأولى - 2025' };
  const reportData = {
    id: 'RPT-2025-8842', date: '2025-12-15', time: '10:30 صباحاً', score: 58, status: 'غير ممتثل', statusColor: 'text-red-700 bg-red-50 border-red-200',
    summary: 'بناءً على عملية القياس، تبين أن المنصة تحقق امتثالاً جزئياً لمعايير التصميم الموحد. توجد ملاحظات جوهرية تتعلق باستخدام الهوية البصرية ورسائل الخطأ.',
    evaluator: { name: 'محمد الفهد', email: 'm.alfahad@dga.gov.sa' },
    stats: { manual: { score: 19, total: 40 }, total: { score: 58, total: 100 }, basic: { score: 12, total: 43 }, secondary: { score: 2, total: 12 } }
  };
  const evaluationNotes = [
    { id: 1, criteria: 'قياس رسالة الخطأ (وضوح النص)', reference: 'القسم 2.1 - دليل التصميم', type: 'يدوي', status: 'partial', note: 'النص المستخدم في رسائل الخطأ تقني جداً ولا يساعد المستخدم العادي.', errors: [] },
    { id: 2, criteria: 'قياس رسالة الخطأ (مكان الظهور)', reference: 'القسم 2.3 - دليل التصميم', type: 'يدوي', status: 'pass', note: 'تم التحقق، رسائل الخطأ تظهر بمحاذاة الحقل بشكل صحيح.', errors: [] },
    { id: 3, criteria: 'استخدام الهوية البصرية المعتمدة', reference: 'القسم 3.1 - الهوية', type: 'آلي', status: 'fail', note: 'تم رصد ألوان غير موجودة في مكتبة الألوان المعتمدة.', errors: [{ id: 'e1', location: '/home/index', line: 23, snippet: '<nav style="background-color: #FF0099;">' }] }
  ];

  const getStatusStyles = (status) => {
    switch(status) {
      case 'pass': return { text: 'مطبق', badge: 'text-green-700 bg-green-50 border-green-200', border: 'border-r-green-500', icon: <Check className="w-3 h-3" /> };
      case 'fail': return { text: 'غير مطبق', badge: 'text-red-700 bg-red-50 border-red-200', border: 'border-r-red-500', icon: <X className="w-3 h-3" /> };
      case 'partial': return { text: 'تنفيذ جزئي', badge: 'text-yellow-700 bg-yellow-50 border-yellow-200', border: 'border-r-yellow-500', icon: <AlertTriangle className="w-3 h-3" /> };
      default: return { text: '-', badge: 'text-gray-500 bg-gray-50', border: 'border-r-gray-300', icon: null };
    }
  };

  const handlePrint = () => window.print();

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8 font-ibm animate-fadeIn">
      {/* Top Bar */}
      <div className="max-w-5xl mx-auto mb-6 flex justify-between items-center print:hidden">
        <button onClick={() => onNavigate('reports')} className="text-gray-500 hover:text-[#006C35] flex items-center gap-2 transition-colors font-bold text-sm">
            <ArrowLeft className="w-4 h-4" /> عودة للوحة التحكم
        </button>
        <div className="flex gap-3">
            <button onClick={handlePrint} className="flex items-center gap-2 px-4 py-2 bg-[#111827] border border-transparent text-white rounded-lg hover:bg-black transition-colors shadow-sm font-bold text-xs">
                <Printer className="w-4 h-4" /> طباعة
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-[#006C35] text-white rounded-lg hover:bg-[#005a2b] transition-colors shadow-sm font-bold text-xs">
                <Download className="w-4 h-4" /> تصدير PDF
            </button>
        </div>
      </div>

      {/* Report Container */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden max-w-5xl mx-auto print:shadow-none print:border-none print:w-full">
          <div className="bg-[#006C35] h-2 w-full"></div>
          <div className="p-8 md:p-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start border-b border-gray-100 pb-8 mb-8 gap-6">
                <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-center">
                        <Layout className="w-7 h-7 text-[#006C35]" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900 mb-1">تقرير قياس الامتثال</h1>
                        <p className="text-gray-500 text-sm">نظام التصميم الحكومي الموحد</p>
                    </div>
                </div>
                <div className="text-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-gray-100 rounded text-xs font-bold text-gray-600 mb-2">
                        المرجع: {reportData.id}
                    </div>
                    <div className="flex flex-col gap-1 text-sm text-gray-500">
                      <div className="flex items-center justify-end gap-1"><span>{reportData.date}</span><Calendar className="w-3 h-3" /></div>
                      <div className="flex items-center justify-end gap-1"><span>{reportData.time}</span><Clock className="w-3 h-3" /></div>
                    </div>
                </div>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                    <div className="flex items-center gap-2 text-[#006C35] mb-3"><User className="w-4 h-4" /><h3 className="text-xs font-bold uppercase">المقيم</h3></div>
                    <div className="font-bold text-gray-900 text-base mb-1">{reportData.evaluator.name}</div>
                    <div className="text-xs text-gray-500 dir-ltr">{reportData.evaluator.email}</div>
                </div>
                <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                      <div className="flex items-center gap-2 text-[#006C35] mb-3"><Monitor className="w-4 h-4" /><h3 className="text-xs font-bold uppercase">المنصة</h3></div>
                    <div className="font-bold text-gray-900 text-base">{platformData.name}</div>
                    <div className="text-xs text-gray-400 mt-1">{platformData.owner} - {platformData.cycle}</div>
                </div>
                <div className="bg-gray-50 rounded-xl p-5 border border-gray-100 flex flex-col items-center justify-center text-center">
                    <div className="text-xs font-bold text-gray-500 uppercase mb-2">النتيجة النهائية</div>
                    <div className="text-4xl font-bold text-[#006C35] mb-2">{reportData.score}%</div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${reportData.statusColor}`}>{reportData.status}</span>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                {Object.entries(reportData.stats).map(([key, val], idx) => (
                    <div key={idx} className="bg-white rounded-lg p-4 flex flex-col items-center justify-center text-center border border-gray-200 shadow-sm">
                        <h3 className="text-xs font-bold text-gray-500 mb-2 capitalize">{key === 'manual' ? 'الفحص اليدوي' : key === 'total' ? 'الإجمالي' : key === 'basic' ? 'الأساسية' : 'الثانوية'}</h3>
                        <div className="flex items-baseline gap-1 dir-ltr"><span className="text-xs text-gray-400">/{val.total}</span><span className="text-2xl font-bold text-gray-900">{val.score}</span></div>
                    </div>
                ))}
            </div>

            {/* Summary */}
            <div className="mb-10">
                <h3 className="font-bold text-gray-900 text-lg mb-3 flex items-center gap-2"><FileText className="w-5 h-5 text-gray-400" /> الملخص التنفيذي</h3>
                <div className="bg-white border-l-4 border-[#006C35] pl-4 py-4 pr-3 text-gray-700 leading-relaxed text-sm shadow-sm rounded-r-lg">
                    {reportData.summary}
                </div>
            </div>

            {/* Details */}
            <div className="mb-10">
                <h3 className="font-bold text-gray-900 text-lg mb-6 flex items-center gap-2"><MessageSquarePlus className="w-5 h-5 text-gray-400" /> التفاصيل الفنية</h3>
                <div className="space-y-6">
                    {evaluationNotes.map((item) => {
                        const style = getStatusStyles(item.status);
                        return (
                        <div key={item.id} className={`bg-white rounded-lg border border-gray-200 border-r-4 ${style.border} overflow-hidden shadow-sm`}>
                            <div className="p-4 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between bg-gray-50 border-b border-gray-100">
                                <div>
                                    <div className="font-bold text-gray-900 text-sm flex items-center gap-2">
                                        {item.criteria}
                                        <span className="text-[10px] bg-white border border-gray-200 text-gray-500 px-2 py-0.5 rounded-full font-normal">{item.type}</span>
                                    </div>
                                    <div className="text-[10px] text-gray-500 mt-1">{item.reference}</div>
                                </div>
                                <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold border ${style.badge}`}>
                                    {style.icon} {style.text}
                                </div>
                            </div>
                            <div className="p-4 space-y-4">
                                <div>
                                    <h4 className="text-[10px] font-bold text-gray-500 uppercase mb-2">الملاحظات</h4>
                                    <div className="text-sm text-gray-700 bg-gray-50/50 p-3 rounded border border-gray-100">{item.note}</div>
                                </div>
                                {item.errors && item.errors.length > 0 && (
                                    <div className="mt-4">
                                        <h4 className="text-[10px] font-bold text-red-600 uppercase mb-2 flex items-center gap-1"><AlertTriangle className="w-3 h-3" /> سجل الأخطاء ({item.errors.length})</h4>
                                        <div className="space-y-2">
                                            {item.errors.map((error) => (
                                                <div key={error.id} className="bg-red-50 border border-red-100 rounded p-3 text-sm">
                                                    <div className="flex items-center justify-between mb-2">
                                                        <div className="flex items-center gap-2 text-red-800 font-bold text-[10px]"><MapPin className="w-3 h-3" /> {error.location}</div>
                                                        <span className="text-[10px] text-red-500 font-mono">Line: {error.line}</span>
                                                    </div>
                                                    <div className="bg-white border border-red-100 rounded p-2 font-mono text-[10px] text-gray-600 overflow-x-auto" dir="ltr">{error.snippet}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                        );
                    })}
                </div>
            </div>

            {/* Footer of Report */}
            <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center md:items-end text-sm text-gray-500 gap-4">
                <div className="text-center md:text-right">
                    <p>هذا التقرير تم إنشاؤه آلياً بواسطة منصة القياس الموحدة.</p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 bg-[#E6F4EA] rounded-full border border-[#006C35]/20">
                    <ShieldCheck className="w-5 h-5 text-[#006C35]" />
                    <span className="font-bold text-[#006C35] text-xs">وثيقة معتمدة رقمياً</span>
                </div>
            </div>
          </div>
      </div>
    </div>
  );
};

/* ========================================================================
   MEASUREMENT PROCESS VIEW (Accordions + Result)
   ======================================================================== */

const MeasurementProcessView = ({ onNavigate, onShowToast }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [manualInputs, setManualInputs] = useState({ check1: '', check2: '' });
  const [loadingStep, setLoadingStep] = useState(0);
  const [activeSection, setActiveSection] = useState('manual'); // 'manual', 'result'
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [activeErrorItem, setActiveErrorItem] = useState(null);
  const [expandedItems, setExpandedItems] = useState({}); 
  const [autoSavedTime, setAutoSavedTime] = useState(null);

  // Mock Data
  const mockErrorsItem2 = [
    { id: 'err-1', page: 'الرئيسية', path: '/home/index', snippet: '<img src="logo.png" style="margin: 0;" />' },
    { id: 'err-2', page: 'اتصل بنا', path: '/contact-us', snippet: '<img src="header-logo.svg" class="no-pad" />' }
  ];

  const manualCriteriaList = [
      { id: 'check1', title: 'وضوح الهوية البصرية', desc: 'هل شعار المنصة واضح ويتبع دليل الهوية؟', guide: '1.1', recommendation: 'تأكد من استخدام الشعار الرسمي بصيغة SVG وبأبعاد لا تقل عن 120px في الترويسة.' },
      { id: 'check2', title: 'سهولة الوصول', desc: 'هل يمكن الوصول للخدمات الرئيسية من الصفحة الأولى؟', guide: '2.3', recommendation: 'يجب أن تكون الخدمات الأكثر استخداماً متاحة في الجزء العلوي من الصفحة الرئيسية.' }
  ];

  const automatedCriteriaList = [
      { id: 'auto1', title: 'فحص التباين اللوني', status: 'pass', desc: 'نسبة التباين للنصوص 4.5:1 على الأقل.', guide: '1.4' },
      { id: 'auto2', title: 'التحقق من النصوص البديلة (Alt Text)', status: 'fail', desc: 'يجب أن تحتوي جميع الصور على وصف نصي.', guide: '1.1', hasError: true },
      { id: 'auto3', title: 'سرعة استجابة الخادم', status: 'pass', desc: 'زمن استجابة الخادم أقل من 200ms.', guide: '4.1' },
      { id: 'auto4', title: 'التوافق مع الأجهزة المحمولة', status: 'pass', desc: 'الموقع متجاوب بالكامل مع جميع الشاشات.', guide: '5.0' },
      { id: 'auto5', title: 'أمان الروابط (HTTPS)', status: 'pass', desc: 'جميع الروابط تستخدم بروتوكول آمن.', guide: '6.1' },
      { id: 'auto6', title: 'هيكلية العناوين (H1-H6)', status: 'partial', desc: 'تسلسل العناوين منطقي وصحيح.', guide: '2.4' },
      { id: 'auto7', title: 'صلاحية ملفات Sitemap', status: 'pass', desc: 'ملف sitemap.xml صالح ومحدث.', guide: '3.5' }
  ];

  // Logic
  const totalManualItems = 2;
  const answeredManualItems = Object.values(manualInputs).filter(val => val !== '').length;
  const manualProgress = Math.round((answeredManualItems / totalManualItems) * 100);
  const isManualComplete = answeredManualItems === totalManualItems; // Strict check

  const calculateScore = () => {
      let score = 0;
      if(manualInputs.check1 === 'pass') score += 15;
      if(manualInputs.check2 === 'pass') score += 15;
      automatedCriteriaList.forEach(item => {
          if(item.status === 'pass') score += 10;
          if(item.status === 'partial') score += 5;
      });
      return score;
  };
  const finalScore = calculateScore();
  const isPassed = finalScore >= 70;

  // Actions
  const handleManualCheckChange = (id, value) => {
    setManualInputs(prev => ({ ...prev, [id]: value }));
    setAutoSavedTime(new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' }));
  };

  const finishManual = () => {
      if (!isManualComplete) return; // Block if not complete
      setActiveSection('automated');
      setLoadingStep(0);
      const interval = setInterval(() => {
          setLoadingStep(prev => {
              if (prev >= 100) {
                  clearInterval(interval);
                  setActiveSection('result');
                  return 100;
              }
              return prev + 5;
          });
      }, 50);
  };

  const editManual = () => {
      setActiveSection('manual');
  };

  const toggleItem = (id) => {
      setExpandedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const getBorderColor = (status) => {
      if(status === 'pass') return 'border-r-green-500';
      if(status === 'fail') return 'border-r-red-500';
      if(status === 'partial') return 'border-r-yellow-500';
      return 'border-r-gray-300';
  };

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-8 py-8 animate-fadeIn font-ibm">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-xs text-gray-500 mb-6">
        <span onClick={() => onNavigate('dashboard')} className="hover:text-[#006C35] cursor-pointer transition-colors flex items-center gap-1">
             <Home className="w-3 h-3" /> الرئيسية
        </span>
        <ChevronLeft className="w-3 h-3" />
        <span className="font-bold text-[#006C35]">الفحص الذاتي</span>
      </div>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[#111827] mb-1">منصة: أبشر</h1>
        <p className="text-sm text-gray-500">الفحص الذاتي</p>
      </div>

      {/* ACCORDION 1: Manual Check */}
      <section className={`bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden transition-all duration-500 mb-6 ${activeSection !== 'manual' ? 'border-l-4 border-l-[#006C35]' : ''}`}>
          <div 
            onClick={activeSection !== 'manual' ? editManual : undefined}
            className={`bg-gray-50 px-6 py-4 border-b border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4 ${activeSection !== 'manual' ? 'cursor-pointer hover:bg-gray-100' : ''}`}
          >
              <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${activeSection === 'manual' ? 'bg-[#006C35] text-white' : 'bg-white border border-gray-200 text-[#006C35]'}`}>
                      <Edit3 className="w-5 h-5" />
                  </div>
                  <div>
                      <h2 className="text-lg font-bold text-gray-900">المعايير اليدوية</h2>
                      <p className="text-xs text-gray-500">
                          {activeSection === 'manual' ? 'يرجى تقييم العنصرين أدناه' : 'تم استكمال الفحص اليدوي'}
                      </p>
                  </div>
              </div>
              <div className="flex items-center gap-4 w-full md:w-auto">
                   {activeSection === 'manual' && (
                       <div className="flex-1 md:w-48">
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-xs font-bold text-gray-600">{manualProgress}%</span>
                                {autoSavedTime && <span className="text-[10px] text-[#006C35] flex items-center gap-1"><Cloud className="w-3 h-3" /> تم الحفظ</span>}
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div className="bg-[#006C35] h-2 rounded-full transition-all duration-500" style={{ width: `${manualProgress}%` }}></div>
                            </div>
                       </div>
                   )}
                   <ChevronUp className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${activeSection !== 'manual' ? 'rotate-180' : ''}`} />
              </div>
          </div>

          <div className={`transition-[max-height,opacity] duration-500 ease-in-out overflow-hidden ${activeSection === 'manual' ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'}`}>
              <div className="p-6 space-y-4">
                  {manualCriteriaList.map((item) => (
                      <div key={item.id} className={`border border-gray-100 rounded-xl overflow-hidden hover:shadow-sm transition-all bg-white border-r-4 ${getBorderColor(manualInputs[item.id])}`}>
                          <div className="p-5 flex flex-col lg:flex-row gap-6 items-start lg:items-center cursor-pointer" onClick={() => toggleItem(item.id)}>
                              <div className="flex-grow">
                                  <h3 className="font-bold text-gray-900 text-sm mb-1 flex items-center gap-2">
                                      {item.title}
                                      <a href="#" onClick={(e) => e.stopPropagation()} className="flex items-center gap-1 text-[#006C35] hover:text-[#005a2b] text-[10px] bg-[#E6F4EA] px-2 py-1 rounded-full w-fit">
                                          <BookOpen className="w-3 h-3" />
                                          دليل {item.guide}
                                      </a>
                                  </h3>
                                  <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                              </div>
                              <div className="flex items-center gap-4">
                                  {/* Status Bar (Radio Buttons) */}
                                  <div className="flex bg-gray-50 p-1 rounded-lg border border-gray-200" onClick={(e) => e.stopPropagation()}>
                                      {[
                                          { val: 'pass', label: 'مطبق', icon: Check, color: 'text-green-700 bg-white shadow-sm border-green-100' },
                                          { val: 'partial', label: 'جزئي', icon: AlertTriangle, color: 'text-yellow-700 bg-white shadow-sm border-yellow-100' },
                                          { val: 'fail', label: 'غير مطبق', icon: X, color: 'text-red-700 bg-white shadow-sm border-red-100' }
                                      ].map((opt) => (
                                          <button
                                              key={opt.val}
                                              onClick={() => handleManualCheckChange(item.id, opt.val)}
                                              className={`flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md text-[10px] font-bold transition-all ${
                                                  manualInputs[item.id] === opt.val 
                                                  ? `${opt.color} border` 
                                                  : 'text-gray-500 hover:bg-gray-200/50'
                                              }`}
                                          >
                                              <opt.icon className="w-3 h-3" />
                                              {opt.label}
                                          </button>
                                      ))}
                                  </div>
                                  <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${expandedItems[item.id] ? 'rotate-180' : ''}`} />
                              </div>
                          </div>
                          
                          {/* Expanded Content: Recommendation */}
                          {expandedItems[item.id] && (
                              <div className="bg-gray-50 px-5 py-4 border-t border-gray-100 text-sm text-gray-600 flex items-start gap-3">
                                  <Lightbulb className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                                  <div>
                                      <span className="font-bold text-gray-800 block mb-1">التوصيات:</span>
                                      <p className="text-xs leading-relaxed">{item.recommendation}</p>
                                  </div>
                              </div>
                          )}
                      </div>
                  ))}

                  <div className="flex justify-end pt-4 border-t border-gray-100">
                      <button 
                        onClick={finishManual} 
                        disabled={!isManualComplete} 
                        className={`px-8 py-3 rounded-lg font-bold shadow-md transition-all flex items-center gap-2 ${!isManualComplete ? 'bg-gray-300 cursor-not-allowed text-gray-500' : 'bg-[#006C35] hover:bg-[#005a2b] text-white'}`}
                        title={!isManualComplete ? "يرجى استكمال جميع المعايير اليدوية أولاً" : ""}
                      >
                          <span>التالي: النتيجة</span>
                          <ArrowLeft className="w-4 h-4" />
                      </button>
                  </div>
              </div>
          </div>
      </section>

      {/* SECTION 2: Loading (Transient) */}
      {activeSection === 'automated' && (
          <section className="bg-white rounded-xl border border-gray-200 shadow-sm p-12 text-center animate-fadeIn mb-6">
              <div className="relative w-16 h-16 mx-auto mb-4">
                 <div className="absolute inset-0 border-4 border-gray-100 rounded-full"></div>
                 <div className="absolute inset-0 border-4 border-[#006C35] rounded-full border-t-transparent animate-spin"></div>
                 <Cpu className="absolute inset-0 w-6 h-6 m-auto text-[#006C35]" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">جاري معالجة البيانات...</h3>
              <p className="text-xs text-gray-500">يتم دمج النتائج اليدوية والآلية</p>
          </section>
      )}

      {/* ACCORDION 3: Result (Matches Dashboard Layout) */}
      <section className={`bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden transition-all duration-500 ${activeSection === 'result' ? 'opacity-100' : 'opacity-60 pointer-events-none'}`}>
          <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${activeSection === 'result' ? 'bg-[#006C35] text-white' : 'bg-white border border-gray-200 text-[#006C35]'}`}>
                      <CheckCircle className="w-5 h-5" />
                  </div>
                  <div>
                      <h2 className="text-lg font-bold text-gray-900">النتيجة النهائية</h2>
                      <p className="text-xs text-gray-500">ملخص الامتثال والتفاصيل</p>
                  </div>
              </div>
              <ChevronUp className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${activeSection !== 'result' ? 'rotate-180' : ''}`} />
          </div>

          <div className={`transition-[max-height,opacity] duration-500 ease-in-out overflow-hidden ${activeSection === 'result' ? 'max-h-[3000px] opacity-100' : 'max-h-0 opacity-0'}`}>
              <div className="p-8">
                  {/* DASHBOARD-STYLE RESULT CARD */}
                  <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 relative overflow-hidden mb-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                          {/* Gauge (From Dashboard) */}
                          <div className="flex flex-col items-center border-b md:border-b-0 md:border-l border-gray-100 pb-8 md:pb-0 md:pl-8">
                              <GaugeChart value={finalScore} />
                          </div>
                          {/* Stats Cards (From Dashboard) */}
                          <div className="space-y-4">
                              <div className="bg-white rounded-xl p-4 border border-gray-200 flex flex-col justify-center items-center shadow-sm text-center hover:border-green-200 transition-colors">
                                  <h4 className="text-xs font-bold text-gray-500 mb-2">نسبة تطبيق المعايير الأساسية</h4>
                                  <span className="text-2xl font-bold text-[#111827]">{answeredManualItems}</span>
                              </div>
                              <div className="bg-white rounded-xl p-4 border border-gray-200 flex flex-col justify-center items-center shadow-sm text-center hover:border-[#C69C6D] transition-colors">
                                  <h4 className="text-xs font-bold text-gray-500 mb-2">نسبة تطبيق المعايير الثانوية</h4>
                                  <span className="text-2xl font-bold text-[#111827]">7</span>
                              </div>
                          </div>
                      </div>
                  </div>

                  {/* Drop for details (Combined List) */}
                  <div className="space-y-3">
                      <h3 className="font-bold text-gray-800 border-b border-gray-100 pb-2 mb-4">تفاصيل المعايير</h3>
                      {[
                          ...manualCriteriaList.map(i => ({...i, status: manualInputs[i.id] || 'fail', type: 'يدوي'})), 
                          ...automatedCriteriaList.map(i => ({...i, type: 'آلي'}))
                      ].map((item, idx) => (
                          <div key={idx} className={`border border-gray-100 rounded-lg overflow-hidden bg-white hover:shadow-sm transition-all border-r-4 ${getBorderColor(item.status)}`}>
                              <div className="p-4 flex items-center justify-between cursor-pointer hover:bg-gray-50" onClick={() => toggleItem(item.id || idx)}>
                                  <div className="flex items-center gap-3">
                                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${item.status === 'pass' ? 'bg-green-100 text-green-700' : item.status === 'fail' ? 'bg-red-100 text-red-700' : 'bg-yellow-50 text-yellow-600'}`}>
                                          {item.status === 'pass' ? <Check className="w-4 h-4"/> : item.status === 'fail' ? <X className="w-4 h-4"/> : <AlertTriangle className="w-4 h-4"/>}
                                      </div>
                                      <div>
                                          <div className="font-bold text-gray-800 text-sm">{item.title}</div>
                                          <div className="text-[10px] text-gray-400">{item.type} - مرجع {item.guide}</div>
                                      </div>
                                  </div>
                                  <div className="flex items-center gap-3">
                                      <span className={`text-xs font-bold ${item.status === 'pass' ? 'text-green-600' : item.status === 'fail' ? 'text-red-600' : 'text-yellow-600'}`}>
                                          {item.status === 'pass' ? 'ناجح' : item.status === 'fail' ? 'فشل' : 'جزئي'}
                                      </span>
                                      <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${expandedItems[item.id || idx] ? 'rotate-180' : ''}`} />
                                  </div>
                              </div>
                              
                              {expandedItems[item.id || idx] && (
                                  <div className="bg-gray-50 px-5 py-4 border-t border-gray-100 text-sm text-gray-600">
                                      <p className="mb-2"><strong>الشرح:</strong> {item.desc}</p>
                                      {item.type === 'يدوي' && (
                                          <div className="mt-2 flex items-start gap-2 bg-blue-50 p-2 rounded text-blue-800 text-xs">
                                              <Lightbulb className="w-4 h-4 flex-shrink-0 mt-0.5" />
                                              <span><strong>التوصية:</strong> {item.recommendation}</span>
                                          </div>
                                      )}
                                      {item.hasError && (
                                          <button 
                                              onClick={() => { setActiveErrorItem(item.id); setShowErrorModal(true); }}
                                              className="text-xs text-red-600 hover:text-red-700 font-bold flex items-center gap-1 mt-2 bg-white border border-red-200 px-3 py-1.5 rounded-lg w-fit"
                                          >
                                              <Code className="w-3 h-3" /> عرض الكود البرمجي (Snippets)
                                          </button>
                                      )}
                                  </div>
                              )}
                          </div>
                      ))}
                  </div>

                  {/* Footer Note (No Buttons) */}
                  {!isPassed && (
                      <div className="mt-8 bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3 animate-fadeIn">
                          <FileWarning className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                          <div>
                              <h4 className="font-bold text-red-800 text-sm mb-1">تنبيه: غير مستوفى لشهادة كود المنصات</h4>
                              <p className="text-xs text-red-700 leading-relaxed">
                                  نأسف، ولكن بناءً على هذه النتيجة ({finalScore}%)، لم تحقق المنصة الحد الأدنى من المعايير المطلوبة (70%) للحصول على الشهادة.
                              </p>
                          </div>
                      </div>
                  )}
                  {isPassed && (
                      <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-4 flex items-start gap-3 animate-fadeIn">
                          <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                          <div>
                              <h4 className="font-bold text-green-800 text-sm mb-1">تهانينا! المنصة مستوفية</h4>
                              <p className="text-xs text-green-700 leading-relaxed">
                                  تم اجتياز الفحص بنجاح ({finalScore}%). يمكنك الآن التقدم لطلب الشهادة الرسمية.
                              </p>
                          </div>
                      </div>
                  )}
              </div>
          </div>
      </section>

      {/* Error Popup (Code Snippets) */}
      <Modal isOpen={showErrorModal} onClose={() => setShowErrorModal(false)} title="الأخطاء البرمجية المرصودة">
          <div className="space-y-4">
              <div className="text-sm text-gray-600 mb-2">تم العثور على مخالفات برمجية في الملفات التالية:</div>
              {mockErrorsItem2.map((error) => (
                  <div key={error.id} className="bg-gray-50 border border-gray-200 rounded-lg overflow-hidden">
                      <div className="bg-gray-100 px-3 py-2 border-b border-gray-200 flex justify-between items-center">
                          <span className="text-xs font-bold text-gray-700">{error.page}</span>
                          <span className="text-[10px] font-mono text-gray-500">{error.path}</span>
                      </div>
                      <div className="p-3 bg-[#1e293b] overflow-x-auto">
                          <code className="text-xs font-mono text-red-300 whitespace-pre block dir-ltr text-left">
                              {error.snippet}
                          </code>
                      </div>
                  </div>
              ))}
          </div>
      </Modal>
    </div>
  );
};

// --- 3. Reports Page (Professional Redesign) ---
const ReportsPage = ({ onNavigate }) => {
    // تم تحديث البيانات لتطابق الصورة
    const reports = [
        { id: 1, status: 'unverified', date: '2025/12/1', score: 50, cycle: 'الأولى', cycleColor: 'text-gray-900', scoreColor: 'text-red-700 bg-red-50' },
        { id: 2, status: 'unverified', date: '2025/12/1', score: 70, cycle: 'الثانية', cycleColor: 'text-[#C69C6D]', scoreColor: 'text-yellow-700 bg-yellow-50' }, // Gold for 2nd
        { id: 3, status: 'verified', date: '2025/12/1', score: 100, cycle: 'الثالثة', cycleColor: 'text-[#006C35]', scoreColor: 'text-green-700 bg-green-50' }, // Green for 3rd
    ];

    const [filterOpen, setFilterOpen] = useState('');

    // حالة التقرير بستايل DGA
    const getStatusBadge = (status) => status === 'verified' ? (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#E6F4EA] text-[#006C35] border border-green-100 shadow-sm">
            <CheckCircle className="w-3.5 h-3.5" /> 
            تم الاعتماد
        </span>
    ) : (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-gray-50 text-gray-500 border border-gray-200 shadow-sm">
            لم يتم الاعتماد
        </span>
    );

    // نسبة الامتثال بستايل نظيف
    const getScoreBadge = (score, colorClass) => {
        // تحديد اللون بناءً على النسبة
        let styles = 'bg-red-50 text-red-700 border-red-100';
        if (score >= 90) styles = 'bg-[#E6F4EA] text-[#006C35] border-green-100';
        else if (score >= 70) styles = 'bg-amber-50 text-amber-700 border-amber-100';

        return (
            <div className={`flex items-center justify-center w-12 h-8 rounded-lg text-sm font-bold border ${styles} mx-auto`}>
                {score}%
            </div>
        );
    };

    return (
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 animate-fadeIn font-ibm">
            
            {/* Header Section Matches Image but Cleaner */}
            <div className="flex flex-col-reverse md:flex-row justify-between items-end mb-8 gap-4">
                 {/* Title and Breadcrumbs on Right (Now First in DOM for RTL) */}
                 <div className="text-right w-full md:w-auto order-2 md:order-1">
                     <div className="text-xs text-gray-400 mb-2 flex items-center justify-start gap-1 font-medium">
                         <span onClick={() => onNavigate('dashboard')} className="cursor-pointer hover:text-[#006C35] transition-colors">الصفحة الرئيسية</span> 
                         <ChevronLeft className="w-3 h-3 rotate-180" /> 
                         <span className="text-gray-600">قائمة التقارير</span>
                     </div>
                     <h1 className="text-3xl font-bold text-[#111827] flex items-center justify-start gap-3">
                        قائمة التقارير
                     </h1>
                 </div>

                 {/* Filters on Left (Now Last in DOM for RTL) */}
                 <div className="flex gap-3 w-full md:w-auto order-1 md:order-2 justify-end">
                     {/* Cycle Filter Dropdown */}
                     <div className="relative">
                        <button 
                            onClick={() => setFilterOpen(filterOpen === 'cycle' ? '' : 'cycle')}
                            className="flex items-center justify-between gap-3 bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 px-4 py-2.5 rounded-xl text-sm font-bold shadow-sm transition-all min-w-[120px]"
                        >
                            <span>الدورة</span> 
                            <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${filterOpen === 'cycle' ? 'rotate-180' : ''}`} />
                        </button>
                        
                        {/* Dropdown Menu */}
                        {filterOpen === 'cycle' && (
                            <div className="absolute top-full right-0 mt-2 w-48 bg-white border border-gray-100 rounded-xl shadow-xl z-50 overflow-hidden animate-fadeIn">
                                {['الدورة الأولى', 'الدورة الثانية', 'الدورة الثالثة'].map((item) => (
                                    <button 
                                        key={item}
                                        onClick={() => setFilterOpen('')}
                                        className="w-full text-right px-4 py-3 text-sm font-medium text-gray-700 hover:bg-green-50 hover:text-[#006C35] transition-colors border-b border-gray-50 last:border-none"
                                    >
                                        {item}
                                    </button>
                                ))}
                            </div>
                        )}
                     </div>

                     <button className="flex items-center justify-between gap-3 bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 px-4 py-2.5 rounded-xl text-sm font-bold shadow-sm transition-all min-w-[120px]">
                         <span>السنة</span> 
                         <ChevronDown className="w-4 h-4 text-gray-400" />
                     </button>
                 </div>
            </div>

            {/* Table Card */}
            <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden ring-1 ring-black ring-opacity-5">
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[900px]">
                        <thead>
                            <tr className="bg-[#F9FAFB] border-b border-gray-200">
                                {/* Reversed Order: Status (Right) -> Date -> Score -> Cycle -> Actions (Left) */}
                                <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">حالة التقرير</th>
                                <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">
                                    <div className="flex items-center justify-center gap-1 cursor-pointer hover:text-gray-700">
                                        التاريخ <ChevronUp className="w-3 h-3"/>
                                    </div>
                                </th>
                                <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">نسبة الامتثال الاجمالي</th>
                                <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">رقم الدورة</th>
                                <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">الاجراءات</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 bg-white">
                            {reports.map((r) => (
                                <tr key={r.id} className="hover:bg-gray-50/80 transition-colors group">
                                    <td className="px-6 py-4 text-center whitespace-nowrap">
                                        {getStatusBadge(r.status)}
                                    </td>
                                    <td className="px-6 py-4 text-center text-sm font-medium text-gray-600 whitespace-nowrap dir-ltr">
                                        {r.date}
                                    </td>
                                    <td className="px-6 py-4 text-center whitespace-nowrap">
                                        {getScoreBadge(r.score)}
                                    </td>
                                    <td className={`px-6 py-4 text-center text-sm font-bold ${r.cycleColor}`}>
                                        {r.cycle}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex justify-center gap-2">
                                            {/* Secondary Button */}
                                            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 text-gray-600 text-xs font-bold hover:bg-gray-50 hover:text-gray-900 transition-all shadow-sm">
                                                <Download className="w-3.5 h-3.5" />
                                                <span className="hidden xl:inline">تصدير</span>
                                            </button>
                                            {/* Primary Button */}
                                            <button onClick={() => onNavigate('report-details')} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#006C35] text-[#006C35] text-xs font-bold hover:bg-[#E6F4EA] transition-all shadow-sm">
                                                <Eye className="w-3.5 h-3.5" />
                                                <span>عرض التفاصيل</span>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {/* Pagination Placeholder (Design Touch) */}
                <div className="bg-white px-6 py-3 border-t border-gray-200 flex items-center justify-between">
                    <div className="text-xs text-gray-500">عرض 1 إلى 3 من أصل 3 سجلات</div>
                    <div className="flex gap-1">
                        <button className="p-1 rounded hover:bg-gray-100 text-gray-400 disabled:opacity-50" disabled><ChevronLeft className="w-4 h-4 rotate-180" /></button>
                        <button className="p-1 rounded hover:bg-gray-100 text-gray-600"><ChevronLeft className="w-4 h-4" /></button>
                    </div>
                </div>
            </div>
        </div>
    );
};

/* ========================================================================
   MAIN APP CONTROLLER
   ======================================================================== */
const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoginOpen, setLoginOpen] = useState(false);
  const [activePage, setActivePage] = useState('dashboard');
  const [toast, setToast] = useState({ show: false, message: '' });

  const showToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: '' }), 3000);
  };

  const handleLogin = () => {
    setIsLoggedIn(true);
    setLoginOpen(false);
    showToast('تم تسجيل الدخول بنجاح!');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setActivePage('dashboard');
    showToast('تم تسجيل الخروج بنجاح!');
  };

  const fontStyles = `
    @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700&display=swap');
    body { font-family: 'IBM Plex Sans Arabic', sans-serif; background-color: #F9FAFB; }
    .font-ibm { font-family: 'IBM Plex Sans Arabic', sans-serif; }
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: #f1f1f1; }
    ::-webkit-scrollbar-thumb { background: #C69C6D; border-radius: 4px; }
    .animate-fadeIn { animation: fadeIn 0.4s ease-out forwards; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
  `;

  // إذا كان المستخدم غير مسجل، عرض الصفحة الرئيسية
  if (!isLoggedIn) {
    return (
      <div className="font-ibm min-h-screen text-right flex flex-col" dir="rtl">
        <style>{fontStyles}</style>
        
        <ExternalHeader onLoginClick={() => setLoginOpen(true)} />
        
        <main className="flex-grow">
          <LandingPage onLoginClick={() => setLoginOpen(true)} />
        </main>

        <LoginModal 
          isOpen={isLoginOpen} 
          onClose={() => setLoginOpen(false)} 
          onLogin={handleLogin} 
        />
      </div>
    );
  }

  // إذا كان المستخدم مسجل، عرض لوحة التحكم
  return (
    <div className="min-h-screen flex flex-col bg-[#F9FAFB] font-ibm text-[#111827]" dir="rtl">
      <style>{fontStyles}</style>
      <Toast show={toast.show} message={toast.message} />
      
      <DashboardHeader activePage={activePage} onNavigate={setActivePage} onLogout={handleLogout} />
      
      <main className="flex-grow">
          {activePage === 'dashboard' && (
              <>
                <HeroSection />
                <ActionBar onStart={() => setActivePage('measurement')} />
                <DashboardContent />
              </>
          )}
          {activePage === 'reports' && <ReportsPage onNavigate={setActivePage} />}
          {activePage === 'report-details' && <ReportView onNavigate={setActivePage} />}
          {activePage === 'measurement' && <MeasurementProcessView onNavigate={setActivePage} onShowToast={showToast} />}
      </main>

      <UnifiedFooter isDashboard={true} />
    </div>
  );
};

export default App;