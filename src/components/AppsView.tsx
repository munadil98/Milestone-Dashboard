import React, { useState, useEffect, useRef } from 'react';
import { 
  Calendar, 
  MessageSquare, 
  Image as ImageIcon, 
  Users, 
  Share2, 
  Plus, 
  Heart, 
  MessageCircle, 
  Mail, 
  Upload, 
  X, 
  Eye, 
  ChevronRight,
  Sparkles,
  Send,
  CheckCircle
} from 'lucide-react';
import { CalendarEvent, MessageItem, MediaItem, SocialPost, ContactItem } from '../types';

interface AppsViewProps {
  searchQuery: string;
  activeSubSection?: string;
}

export default function AppsView({ searchQuery, activeSubSection }: AppsViewProps) {
  // References for scroll navigation
  const calendarRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const messagesRef = useRef<HTMLDivElement>(null);
  const socialRef = useRef<HTMLDivElement>(null);
  const peopleRef = useRef<HTMLDivElement>(null);

  // Scroll target handling
  useEffect(() => {
    if (activeSubSection) {
      let targetRef: React.RefObject<HTMLDivElement | null> | null = null;
      if (activeSubSection === 'calendar') targetRef = calendarRef;
      if (activeSubSection === 'media') targetRef = mediaRef;
      if (activeSubSection === 'messages') targetRef = messagesRef;
      if (activeSubSection === 'social') targetRef = socialRef;
      if (activeSubSection === 'people') targetRef = peopleRef;

      if (targetRef && targetRef.current) {
        targetRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }, [activeSubSection]);

  // CALENDAR STATE
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [showAddEventModal, setShowAddEventModal] = useState(false);
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventTime, setNewEventTime] = useState('10:00 AM');
  const [newEventType, setNewEventType] = useState<'work' | 'personal' | 'important'>('work');
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>([
    { id: '1', title: 'System Architecture Review', date: '2026-06-01', category: 'important', time: '10:00 AM' },
    { id: '2', title: 'Marketing Sync', date: '2026-06-01', category: 'work', time: '02:00 PM' },
    { id: '3', title: 'Performance KPI Evaluation', date: '2026-06-03', category: 'personal', time: '11:30 AM' },
    { id: '4', title: 'Edge Node Maintenance Alert', date: '2026-06-01', category: 'important', time: '03:00 PM' }
  ]);

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventTitle) return;
    const added: CalendarEvent = {
      id: Math.random().toString(),
      title: newEventTitle,
      date: `2026-06-0${selectedDay}`,
      category: newEventType,
      time: newEventTime
    };
    setCalendarEvents([...calendarEvents, added]);
    setNewEventTitle('');
    setShowAddEventModal(false);
  };

  // MESSAGES STATE
  const [messages, setMessages] = useState<MessageItem[]>([
    { 
      id: '1', 
      senderName: 'Alex Rivera', 
      avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDz4xenJzsfHDZWWZ1bY_q5h5QJ21606RHi0N0Jn1cOHIwSD6Ff1kQki1bbAT_4tBSZv2tJ7GQCsCF-CjzEuSoi-Gy5dGqjc-vb6Xn8PGawA0eUREf9LOgJT1YgvCbNRpEC5vy3-IaJ_pJpbsy3-HOn3IEL91vRF6_92t6PjhGg9ahOsuet6wlACwvxHbRBdHK-KlSIYOpxKJR24o3lL7IAOBAd_p4_HIz1d1rlokL1uzEIjqvMmywyJhnzxYjpx0Qy_cxI5_VGI8E', 
      messageText: 'The quarterly telemetry audit files are successfully compiled inside the edge hubs.', 
      timeLabel: '10m ago', 
      isUnread: true 
    },
    { 
      id: '2', 
      senderName: 'Sarah Jenkins', 
      avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDtgavcudLjR86-MAz-4w4Ds-9VfzqnRUcIZ5M2EhWGBz8-00sfjxOXd_iSPLhupQfWSGXYS3Vm2YqvBvH0acnzMa_i1yXeYLm3wqnnw5pdtFs36Tfsl-DZsqiuFgxOvHy3mTcV3Da6YFz5pLlnMHBNVr4lhVQHGWywf5hp3OdNOqO071Qq504vnWJe9BZLoXTnWwRksZVf_TyvgQxupcqWZnihG7gTYMlLuqv7inJCisVKcGZoc_Xvk4X_Vc6OtSilWcm8vuInh2w', 
      messageText: 'Meeting is pushed to 3:00 PM today. Please bring the system latency charts.', 
      timeLabel: '2h ago', 
      isUnread: true 
    }
  ]);
  const [activeMessage, setActiveMessage] = useState<MessageItem | null>(null);
  const [replyText, setReplyText] = useState('');

  const submitReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText || !activeMessage) return;
    
    // Simulate updating active message status
    const updatedMessages = messages.map(msg => {
      if (msg.id === activeMessage.id) {
        return {
          ...msg,
          messageText: `You replied: "${replyText}"`,
          timeLabel: 'Just now',
          isUnread: false
        };
      }
      return msg;
    });
    setMessages(updatedMessages);
    setReplyText('');
    setActiveMessage(null);
  };

  // MEDIA STATE
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([
    { 
      id: '1', 
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDicCZM1-57Px7KkEDMMWkvGoBYdLXTe9xLVu5Abi9RIZt5n7rsAtUVaesQAPfZEwwn-d_1pMuGZs15GWnY2KowE6To-sJAeg6qDwcemh3bPI7lQdkhc3yQAYqiwbULVmKfmAZljhtD7lpu53mW2iLuxpMqdFDln2owAlw96OKWLLVo2NoOOKUR9YSjWKcCViygdKgI8OZcXEDS8Wkylk980XKjklHp02wJ3b5LXZvT26N74aBXazjB8PvwaQbrJqWiFLjspGzLP64', 
      title: 'Ergonomic Workstation Audit', 
      description: 'Reviewing physical asset placements of terminal endpoints', 
      createdDate: 'May 20' 
    },
    { 
      id: '2', 
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCh_locDVq_hiDAS3zPpOovCwsLzaFwb8ClgeJNv1LNLyI_C7hgKqENyW2MfZXjNAtErPiagp5GkatqhlHRp5Q0tFA_HA8thrMB5X1SzJ_AtGfhNj_aQqTb_vkWR1Kk_5ynr16_7EXTnmVDfQy4erxH4_WBbboRhXPjsEeWsO9QAedgWvx8ISse53vH1MnGBjUdSEf-YZbsHkKEJRmx4SGz-2CKL21OdOjQ0cte2VLT3e9wi3p1ryaiL9OWK4oFa0yNbxYsekhUE10', 
      title: 'Analytics Monitor Layout', 
      description: 'Standardized neon telemetry presentation guidelines', 
      createdDate: 'May 22' 
    },
    { 
      id: '3', 
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuATP1wnqAWQ3OF4K1bidj2q8e_syucGWnSRMymEexDVsKOejYoUNmilRrunUcA9DuKJ1uqEYzkn3h8DtgX-pR0ZoRXqLWeXBk33mYRUNs1hj5ofOI168sjU94XgxE73079BYDqDvrx2h3ZLRk8rg2TEC6zQmDzhU9OACPOV6Kbvun-7Gi8m3h5QNHG54UOXNT0EGU8jghW7EcK6d0zNoKu8uLRDJYE60wrBARQwIRGdL7HBvwqNK4afsDAfcAXP-O3Si-CpZX0Y-zc', 
      title: 'Minimalist Boardroom Hub', 
      description: 'Lobby and physical station layouts matching primary themes', 
      createdDate: 'May 24' 
    },
    { 
      id: '4', 
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbhWE8FnsAAGa2hS2En_x0VUVBgKQzk4CJtdzre8v_y1SLJMjPb5oYFeMMfwEL1obB46lLPVd8zalV3DAU4cLPIybc2BPV1E5mEfqmRASxtiqXBXdWbCCsnvW_qMqAHs14o7PMGQdLDbdNJfyrkG3yYEpGPV_3lEiLJyyOY0JUgIAqHidi2JunUNPoFZ_STRVGA_VsRblBkFH3xuSglgh_JU_7i9_VF9e0x7YJ8yL-IEW1lavMOxhMyZ0lIeBYRRI26ZFRorOwD1Q', 
      title: 'Active Technical Sync', 
      description: 'Engineers aligning architecture targets with interactive screens', 
      createdDate: 'May 25' 
    },
    { 
      id: '5', 
      imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA7hI-VDFLGerJzxtnM8huNgVMsUfsGJ90QZNuq9_kEpW1r2kUhkxKce3VqNVCb8fjnTIjPJhd1mbSJ3l6mfcp7QwNxJ97BXTYxECuEZDC1a5BWIk1tWhJXcHNfE4doKqVMpBc5LqwjMFmLf4NdPjqiw4OeOjask6J9epylZdunVXHVw1Ebv4pp4m_ynx7pQ2s2tDN0ikrL91p0wLqVirvCGiR-QF5vZG3PjGfLJouijMrmHkxPbcHRfUIkbKw1nEIs_UlHj3pwInE', 
      title: 'Mobile App Diagnostic Screen', 
      description: 'Micro-interactions testing logs layout screen capture', 
      createdDate: 'May 26' 
    }
  ]);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState('');
  const [uploadedTitle, setUploadedTitle] = useState('');
  const [uploadedDesc, setUploadedDesc] = useState('');

  const submitUpload = (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadedTitle) return;
    const item: MediaItem = {
      id: Math.random().toString(),
      imageUrl: uploadedUrl || 'https://lh3.googleusercontent.com/aida-public/AB6AXuDicCZM1-57Px7KkEDMMWkvGoBYdLXTe9xLVu5Abi9RIZt5n7rsAtUVaesQAPfZEwwn-d_1pMuGZs15GWnY2KowE6To-sJAeg6qDwcemh3bPI7lQdkhc3yQAYqiwbULVmKfmAZljhtD7lpu53mW2iLuxpMqdFDln2owAlw96OKWLLVo2NoOOKUR9YSjWKcCViygdKgI8OZcXEDS8Wkylk980XKjklHp02wJ3b5LXZvT26N74aBXazjB8PvwaQbrJqWiFLjspGzLP64',
      title: uploadedTitle,
      description: uploadedDesc || 'Custom uploaded asset via administrative dashboard state',
      createdDate: 'Today'
    };
    setMediaItems([item, ...mediaItems]);
    setUploadedTitle('');
    setUploadedDesc('');
    setUploadedUrl('');
    setShowUploadModal(false);
  };

  // SOCIAL FEED STATE
  const [socialPost, setSocialPost] = useState<SocialPost>({
    id: '1',
    authorName: 'Marcus Thorne',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzpqe_49r-JWUCm5nFM4U5dbyOI1_LhU28zGkBv5hlgTQ2s4YW2q3ffvMumfNtaXAYtT-vAvFtgT9l-Nzn-AqXJBLClARGHtsQw94jXHz24BZQzeHAvKmWSEX5mZNhq0yy3SJX9K2B9lcnJGN3OTugt1WkrGAXYqMu5YfTXXBVVdqbCl0YPh-2I1hxH2XKMdrLZbyet-_TPpuCsg95bRr_76AtPOeLrDYnVDzBNChI800F1ptJUoEtXbH7XvcM-3mjAhf6c2dbauI',
    postedTime: 'Just now',
    content: 'Excited to announce that our new prototype passed the final testing phase with flying colors! Great work to the system design units and infrastructure architects. 🚀',
    likes: 24,
    comments: 2
  });
  const [comments, setComments] = useState<{ id: string; author: string; text: string; time: string }[]>([
    { id: '1', author: 'Samantha White', text: 'Stunning layouts! This UI looks extraordinarily robust.', time: '2m ago' },
    { id: '2', author: 'Robert Brown', text: 'Indeed, latency and stability benchmarks are fully satisfied.', time: '1m ago' }
  ]);
  const [newComment, setNewComment] = useState('');

  const submitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    const added = {
      id: Math.random().toString(),
      author: 'Alex Thorne',
      text: newComment,
      time: 'Just now'
    };
    setComments([...comments, added]);
    setSocialPost({
      ...socialPost,
      comments: socialPost.comments + 1
    });
    setNewComment('');
  };

  const handleLike = () => {
    if (socialPost.hasLiked) {
      setSocialPost({
        ...socialPost,
        likes: socialPost.likes - 1,
        hasLiked: false
      });
    } else {
      setSocialPost({
        ...socialPost,
        likes: socialPost.likes + 1,
        hasLiked: true
      });
    }
  };

  // CONTACTS STATE
  const [contacts] = useState<ContactItem[]>([
    { id: '1', name: 'John Doe', role: 'Project Manager', email: 'john.doe@milestone.co', avatarLetter: 'JD', colorClass: 'bg-secondary-container text-on-secondary-container' },
    { id: '2', name: 'Samantha White', role: 'UI Designer', email: 'samantha.w@milestone.co', avatarLetter: 'SW', colorClass: 'bg-tertiary-fixed text-on-tertiary-fixed-variant' },
    { id: '3', name: 'Robert Brown', role: 'Lead Developer', email: 'robert.b@milestone.co', avatarLetter: 'RB', colorClass: 'bg-primary-container text-on-primary-fixed' }
  ]);
  const [activeMailContact, setActiveMailContact] = useState<ContactItem | null>(null);
  const [mailSubject, setMailSubject] = useState('');
  const [mailBody, setMailBody] = useState('');
  const [showMailSuccess, setShowMailSuccess] = useState(false);

  const sendMailSimulation = (e: React.FormEvent) => {
    e.preventDefault();
    setShowMailSuccess(true);
    setTimeout(() => {
      setShowMailSuccess(false);
      setActiveMailContact(null);
      setMailSubject('');
      setMailBody('');
    }, 2000);
  };

  // FILTER LOGIC FOR SEARCH QUEY
  const filterBySearch = (val: string) => {
    if (!searchQuery) return true;
    return val.toLowerCase().includes(searchQuery.toLowerCase());
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      {/* Upper Module: Welcome Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h3 className="text-3xl font-black font-headline text-on-surface tracking-tight">Apps & Workspace Dashboard</h3>
          <p className="text-on-surface-variant max-w-xl mt-1 text-sm">
            Access, customize, and configure administrative workflow suites with live local persistence state.
          </p>
        </div>
      </section>

      {/* Bento Grid layout matching screenshot density */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        
        {/* Calendar Module */}
        <div 
          ref={calendarRef}
          className={`md:col-span-8 bg-surface-card rounded-xl border border-border-subtle overflow-hidden flex flex-col shadow-xs transition-colors duration-300 ${activeSubSection === 'calendar' ? 'ring-2 ring-primary/40' : ''}`}
        >
          <div className="p-6 border-b border-border-subtle flex justify-between items-center bg-white/50 backdrop-blur-xs">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg text-primary">
                <Calendar size={20} />
              </div>
              <div>
                <h3 className="font-headline font-bold text-lg text-on-surface">Integrated Calendar</h3>
                <p className="text-xs text-on-surface-variant">Manage task deadlines & scaling runs</p>
              </div>
            </div>
            <button 
              onClick={() => setShowAddEventModal(true)}
              className="px-4 py-2 bg-primary hover:bg-primary/95 text-white rounded-lg text-sm font-bold flex items-center gap-1.5 transition-all shadow-xs"
            >
              <Plus size={16} /> Add Event
            </button>
          </div>

          <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Calendar grid (Left) */}
            <div className="lg:col-span-7 space-y-4">
              <div className="grid grid-cols-7 gap-1 text-center font-bold text-[11px] text-outline uppercase tracking-wider">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
                  <div key={d} className="py-1">{d}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {/* Simulated days matching screenshot 6 starting with previous days */}
                {[28, 29, 30, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((day, i) => {
                  const isCurrentMonth = i >= 3;
                  const isToday = isCurrentMonth && day === selectedDay;
                  return (
                    <button
                      key={i}
                      onClick={() => isCurrentMonth && setSelectedDay(day)}
                      disabled={!isCurrentMonth}
                      className={`aspect-square rounded-lg flex flex-col items-center justify-center transition-all ${
                        !isCurrentMonth 
                          ? 'text-on-surface-variant/30 font-medium cursor-not-allowed text-xs' 
                          : isToday 
                            ? 'bg-primary text-white font-black shadow-md scale-105' 
                            : 'hover:bg-surface-container-low text-on-surface text-sm font-semibold'
                      }`}
                    >
                      <span>{day}</span>
                      {calendarEvents.some(e => e.date === `2026-06-0${day}`) && isCurrentMonth && (
                        <span className={`w-1.5 h-1.5 rounded-full mt-0.5 ${isToday ? 'bg-white' : 'bg-primary'}`} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Event Lists filter by day (Right) */}
            <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-border-subtle pt-4 lg:pt-0 lg:pl-6 flex flex-col justify-between">
              <div>
                <h4 className="text-xs font-bold text-outline uppercase tracking-wider mb-3">
                  Events on June 0{selectedDay}
                </h4>
                <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar pr-1">
                  {calendarEvents.filter(e => e.date === `2026-06-0${selectedDay}`).map(evt => (
                    <div 
                      key={evt.id} 
                      className="p-3 bg-surface-container-low rounded-lg border border-border-subtle flex items-start gap-3 hover:border-primary/20 transition-all"
                    >
                      <span className={`w-2.5 h-2.5 rounded-full mt-1 shrink-0 ${
                        evt.category === 'important' ? 'bg-status-critical' : evt.category === 'work' ? 'bg-primary' : 'bg-status-warning'
                      }`} />
                      <div className="min-w-0 flex-1">
                        <p className="font-bold text-xs text-on-surface leading-tight truncate">{evt.title}</p>
                        <p className="text-[10px] text-outline mt-1 font-medium">{evt.time}</p>
                      </div>
                    </div>
                  ))}
                  {calendarEvents.filter(e => e.date === `2026-06-0${selectedDay}`).length === 0 && (
                    <div className="py-8 text-center text-xs text-outline font-medium italic">
                      No milestones registered on this slot.
                    </div>
                  )}
                </div>
              </div>
              <div className="bg-primary/5 rounded-lg p-3 border border-primary/10 mt-4">
                <p className="text-[11px] text-primary font-bold uppercase tracking-wider">Workspace Sync</p>
                <p className="text-[11px] text-on-surface-variant mt-1">Calendar outputs automatically stream into cloud monitors</p>
              </div>
            </div>
          </div>
        </div>

        {/* Messages Module */}
        <div 
          ref={messagesRef}
          className={`md:col-span-4 bg-surface-card rounded-xl border border-border-subtle flex flex-col overflow-hidden shadow-xs transition-colors duration-300 ${activeSubSection === 'messages' ? 'ring-2 ring-primary/40' : ''}`}
        >
          <div className="p-6 border-b border-border-subtle flex justify-between items-center bg-white/50 backdrop-blur-xs">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-status-info/10 rounded-lg text-status-info">
                <MessageSquare size={20} />
              </div>
              <div>
                <h3 className="font-headline font-bold text-lg text-on-surface">Inbox Terminal</h3>
                <p className="text-xs text-on-surface-variant">Live coordinator communications</p>
              </div>
            </div>
            <span className="bg-status-critical text-white font-bold text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider">
              {messages.filter(m => m.isUnread).length} New
            </span>
          </div>

          <div className="p-4 divide-y divide-border-subtle max-h-72 overflow-y-auto custom-scrollbar">
            {messages.filter(m => filterBySearch(m.senderName) || filterBySearch(m.messageText)).map(msg => (
              <div 
                key={msg.id}
                onClick={() => setActiveMessage(msg)}
                className={`flex gap-4 p-3 hover:bg-surface-container-low rounded-lg cursor-pointer transition-colors ${msg.isUnread ? 'bg-status-info/5' : ''}`}
              >
                <div className="w-10 h-10 rounded-full bg-surface-container shrink-0 grow-0 overflow-hidden border border-border-subtle shadow-inner">
                  <img src={msg.avatarUrl} alt={msg.senderName} className="w-[100%] h-[100%] object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex justify-between items-center">
                    <p className={`font-bold text-xs leading-none ${msg.isUnread ? 'text-primary' : 'text-on-surface'}`}>{msg.senderName}</p>
                    <span className="text-[9px] text-outline font-bold uppercase shrink-0">{msg.timeLabel}</span>
                  </div>
                  <p className="text-xs text-on-surface-variant mt-1.5 truncate leading-relaxed">{msg.messageText}</p>
                </div>
              </div>
            ))}
            {messages.length === 0 && (
              <div className="p-8 text-center text-xs text-outline italic">No matching emails.</div>
            )}
          </div>
        </div>

        {/* Media Gallery Module */}
        <div 
          ref={mediaRef}
          className={`md:col-span-12 bg-surface-card rounded-xl border border-border-subtle flex flex-col overflow-hidden shadow-xs transition-colors duration-300 ${activeSubSection === 'media' ? 'ring-2 ring-primary/40' : ''}`}
        >
          <div className="p-6 border-b border-border-subtle flex justify-between items-center bg-white/50 backdrop-blur-xs">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-status-warning/10 rounded-lg text-status-warning">
                <ImageIcon size={20} />
              </div>
              <div>
                <h3 className="font-headline font-bold text-lg text-on-surface">Integrated Media Gallery</h3>
                <p className="text-xs text-on-surface-variant">Review diagnostic and workspace capture logs</p>
              </div>
            </div>
            <button 
              onClick={() => setShowUploadModal(true)}
              className="px-4 py-2 border border-border-subtle hover:bg-surface-container rounded-lg text-xs font-bold font-sans flex items-center gap-1.5 transition-colors"
            >
              <Upload size={14} /> Upload Screenshot
            </button>
          </div>

          <div className="p-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {mediaItems.filter(m => filterBySearch(m.title) || filterBySearch(m.description)).map(media => (
              <div 
                key={media.id}
                className="group relative aspect-square rounded-xl overflow-hidden border border-border-subtle cursor-pointer shadow-xs"
              >
                <img 
                  src={media.imageUrl} 
                  alt={media.title} 
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-3">
                  <p className="text-xs font-black text-white truncate leading-none">{media.title}</p>
                  <p className="text-[10px] text-zinc-300 truncate mt-1">{media.description}</p>
                  <span className="text-[9px] text-zinc-400 mt-2 font-mono">Date: {media.createdDate}</span>
                </div>
              </div>
            ))}
            
            <div 
              onClick={() => setShowUploadModal(true)}
              className="group aspect-square rounded-xl bg-surface-container-low border-2 border-dashed border-border-subtle flex flex-col items-center justify-center cursor-pointer hover:border-primary transition-all duration-150"
            >
              <Upload className="text-outline group-hover:text-primary mb-1" size={20} />
              <span className="text-[11px] font-bold text-outline uppercase tracking-wider group-hover:text-primary">
                Add Asset
              </span>
            </div>
          </div>
        </div>

        {/* Social Feed Module */}
        <div 
          ref={socialRef}
          className={`md:col-span-7 bg-surface-card rounded-xl border border-border-subtle flex flex-col overflow-hidden shadow-xs transition-colors duration-300 ${activeSubSection === 'social' ? 'ring-2 ring-primary/40' : ''}`}
        >
          <div className="p-6 border-b border-border-subtle flex items-center gap-3 bg-white/50 backdrop-blur-xs">
            <div className="p-2 bg-tertiary-container/10 rounded-lg text-tertiary">
              <Share2 size={20} />
            </div>
            <div>
              <h3 className="font-headline font-bold text-lg text-on-surface">Social Flow Feedback</h3>
              <p className="text-xs text-on-surface-variant">Engage with team members on system releases</p>
            </div>
          </div>

          <div className="p-6 space-y-6">
            <div className="flex gap-4 items-start">
              <div className="w-12 h-12 rounded-full overflow-hidden shrink-0 border border-border-subtle shadow-inner bg-surface-container-high">
                <img src={socialPost.avatarUrl} alt={socialPost.authorName} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="bg-surface-container-low p-4 rounded-xl">
                  <div className="flex justify-between items-center mb-1">
                    <p className="font-bold text-sm text-on-surface leading-none">{socialPost.authorName}</p>
                    <span className="text-[10px] text-outline font-bold uppercase shrink-0">{socialPost.postedTime}</span>
                  </div>
                  <p className="text-sm text-on-surface-variant leading-relaxed mt-2">{socialPost.content}</p>
                </div>

                <div className="flex gap-4 mt-3 px-2">
                  <button 
                    onClick={handleLike}
                    className={`flex items-center gap-1.5 text-xs font-bold transition-all ${socialPost.hasLiked ? 'text-status-critical scale-110' : 'text-outline hover:text-status-critical'}`}
                  >
                    <Heart size={16} fill={socialPost.hasLiked ? 'currentColor' : 'none'} />
                    {socialPost.likes} Likes
                  </button>
                  <span className="flex items-center gap-1.5 text-xs font-bold text-outline">
                    <MessageCircle size={16} />
                    {socialPost.comments} Comments
                  </span>
                </div>

                {/* Sub Comments list with user persistence */}
                <div className="mt-5 space-y-3 pl-4 border-l border-border-subtle">
                  {comments.map(c => (
                    <div key={c.id} className="text-xs">
                      <div className="flex items-center gap-2">
                        <span className="font-black text-on-surface">{c.author}</span>
                        <span className="text-[8px] text-outline uppercase font-bold">{c.time}</span>
                      </div>
                      <p className="text-on-surface-variant mt-1 leading-relaxed">{c.text}</p>
                    </div>
                  ))}
                </div>

                {/* Submit new comment form */}
                <form onSubmit={submitComment} className="mt-4 flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Contribute to this discussion thread..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="flex-grow bg-surface-container-low border border-border-subtle focus:border-primary px-3 py-2 rounded-lg text-xs text-on-background focus:outline-hidden"
                  />
                  <button 
                    type="submit"
                    className="p-2 bg-primary text-white rounded-lg hover:brightness-110 transition-colors"
                  >
                    <Send size={14} />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Contacts/People Module */}
        <div 
          ref={peopleRef}
          className={`md:col-span-5 bg-surface-card rounded-xl border border-border-subtle overflow-hidden flex flex-col shadow-xs transition-colors duration-300 ${activeSubSection === 'people' ? 'ring-2 ring-primary/40' : ''}`}
        >
          <div className="p-6 border-b border-border-subtle flex items-center gap-3 bg-white/50 backdrop-blur-xs">
            <div className="p-2 bg-status-success/10 rounded-lg text-status-success">
              <Users size={20} />
            </div>
            <div>
              <h3 className="font-headline font-bold text-lg text-on-surface">Contacts Directory</h3>
              <p className="text-xs text-on-surface-variant">Quick coordinate directory</p>
            </div>
          </div>

          <div className="p-4 space-y-2">
            {contacts.filter(c => filterBySearch(c.name) || filterBySearch(c.role) || filterBySearch(c.email)).map(contact => (
              <div 
                key={contact.id}
                onClick={() => setActiveMailContact(contact)}
                className="flex items-center justify-between p-3 hover:bg-surface-container-low rounded-lg transition-all cursor-pointer group border border-transparent hover:border-border-subtle/50"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm tracking-tighter ${contact.colorClass}`}>
                    {contact.avatarLetter}
                  </div>
                  <div>
                    <p className="font-bold text-xs text-on-surface">{contact.name}</p>
                    <p className="text-[11px] text-outline mt-0.5">{contact.role}</p>
                  </div>
                </div>
                <button className="p-2 rounded-full text-outline group-hover:text-primary group-hover:bg-primary/5 transition-colors">
                  <Mail size={16} />
                </button>
              </div>
            ))}
            {contacts.length === 0 && (
              <div className="p-8 text-center text-xs text-outline italic">No match found.</div>
            )}
          </div>
        </div>

      </div>

      {/* CALENDAR ADD EVENT MODAL */}
      {showAddEventModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-surface-card rounded-xl border border-border-subtle shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-border-subtle flex justify-between items-center bg-surface-container-low">
              <h3 className="font-headline font-bold text-lg text-on-surface flex items-center gap-2">
                <Calendar className="text-primary" size={20} /> Add Milestone Event
              </h3>
              <button onClick={() => setShowAddEventModal(false)} className="text-outline hover:text-primary p-1">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleCreateEvent} className="p-6 space-y-4">
              <div>
                <label className="text-xs font-bold text-outline-caps block mb-1">SELECTED DATE (JUNE 2026)</label>
                <input 
                  type="text" 
                  disabled 
                  value={`June 0${selectedDay}, 2026`}
                  className="w-full bg-surface-container-low border border-border-subtle focus:ring-0 rounded-lg px-3 py-2 text-xs text-on-surface-variant font-black"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-outline block mb-1">EVENT TITLE</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Server Migration Sync"
                  value={newEventTitle}
                  onChange={(e) => setNewEventTitle(e.target.value)}
                  className="w-full bg-white border border-border-subtle focus:border-primary focus:outline-hidden rounded-lg px-3 py-2 text-xs text-on-background focus:ring-0"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-outline block mb-1">TIME SCHEDULE</label>
                  <input 
                    type="text" 
                    placeholder="e.g. 10:00 AM"
                    value={newEventTime}
                    onChange={(e) => setNewEventTime(e.target.value)}
                    className="w-full bg-white border border-border-subtle focus:border-primary focus:outline-hidden rounded-lg px-3 py-2 text-xs text-on-background focus:ring-0"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-outline block mb-1">CLASSIFICATION</label>
                  <select 
                    value={newEventType}
                    onChange={(e) => setNewEventType(e.target.value as any)}
                    className="w-full bg-white border border-border-subtle focus:border-primary focus:outline-hidden rounded-lg px-3 py-2 text-xs text-on-background"
                  >
                    <option value="work">Work Synced</option>
                    <option value="important">Important Telemetry</option>
                    <option value="personal">Personal Check</option>
                  </select>
                </div>
              </div>
              <div className="pt-2 flex gap-3">
                <button 
                  type="button" 
                  onClick={() => setShowAddEventModal(false)}
                  className="flex-1 bg-surface-container py-2.5 rounded-lg text-xs font-bold hover:bg-surface-container-high transition-colors text-on-surface"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-primary text-white py-2.5 rounded-lg text-xs font-bold hover:brightness-110 transition-all shadow-xs"
                >
                  Save Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ACTIVE INBOX MESSAGE POPUP REPLY */}
      {activeMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-surface-card rounded-xl border border-border-subtle shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-border-subtle flex justify-between items-center bg-surface-container-low">
              <h3 className="font-headline font-bold text-lg text-on-surface flex items-center gap-2">
                <MessageSquare className="text-primary" size={20} /> Read Message & Reply
              </h3>
              <button onClick={() => setActiveMessage(null)} className="text-outline hover:text-primary p-1">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex gap-3 items-center">
                <div className="w-10 h-10 rounded-full overflow-hidden border">
                  <img src={activeMessage.avatarUrl} alt={activeMessage.senderName} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <p className="font-bold text-xs text-on-surface">{activeMessage.senderName}</p>
                  <p className="text-[10px] text-zinc-400">Recipient: administrator@milestone.co</p>
                </div>
              </div>
              <div className="p-4 bg-surface-container-low border border-border-subtle rounded-lg">
                <p className="text-xs text-on-surface-variant leading-relaxed font-sans">{activeMessage.messageText}</p>
              </div>
              <form onSubmit={submitReply} className="space-y-3">
                <label className="text-xs font-bold text-outline block">COMPOSE REPLY BODY</label>
                <textarea 
                  rows={3}
                  required
                  placeholder="Write your email reply here..."
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  className="w-full bg-white border border-border-subtle focus:border-primary focus:outline-hidden rounded-lg p-3 text-xs text-on-background focus:ring-0"
                />
                <div className="pt-2 flex gap-3">
                  <button 
                    type="button" 
                    onClick={() => setActiveMessage(null)}
                    className="flex-1 bg-surface-container py-2.5 rounded-lg text-xs font-bold hover:bg-surface-container-high text-on-surface"
                  >
                    Close
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 bg-primary text-white py-2.5 rounded-lg text-xs font-bold hover:brightness-110 transition-all shadow-md"
                  >
                    Send Reply Email
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* MEDIA UPLOAD MODAL */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-surface-card rounded-xl border border-border-subtle shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-border-subtle flex justify-between items-center bg-surface-container-low">
              <h3 className="font-headline font-bold text-lg text-on-surface flex items-center gap-2">
                <ImageIcon className="text-primary" size={20} /> Upload Screenshot Log
              </h3>
              <button onClick={() => setShowUploadModal(false)} className="text-outline hover:text-primary p-1">
                <X size={20} />
              </button>
            </div>
            <form onSubmit={submitUpload} className="p-6 space-y-4">
              <div>
                <label className="text-xs font-bold text-outline block mb-1">ASSET TITLE</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Edge Core Telemetry Graph"
                  value={uploadedTitle}
                  onChange={(e) => setUploadedTitle(e.target.value)}
                  className="w-full bg-white border border-border-subtle focus:border-primary focus:outline-hidden rounded-lg px-3 py-2 text-xs text-on-background"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-outline block mb-1">ASSET DESCRIPTION</label>
                <input 
                  type="text" 
                  placeholder="e.g. Active chart showing latency check logs"
                  value={uploadedDesc}
                  onChange={(e) => setUploadedDesc(e.target.value)}
                  className="w-full bg-white border border-border-subtle focus:border-primary focus:outline-hidden rounded-lg px-3 py-2 text-xs text-on-background"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-outline block mb-1">SCREENSHOT CADENCE (MOCK URL)</label>
                <input 
                  type="text" 
                  placeholder="Leave empty for premium asset placeholder image"
                  value={uploadedUrl}
                  onChange={(e) => setUploadedUrl(e.target.value)}
                  className="w-full bg-white border border-border-subtle focus:border-primary focus:outline-hidden rounded-lg px-3 py-2 text-xs text-on-background"
                />
              </div>
              <div className="pt-2 flex gap-3">
                <button 
                  type="button" 
                  onClick={() => setShowUploadModal(false)}
                  className="flex-1 bg-surface-container py-2.5 rounded-lg text-xs font-bold hover:bg-surface-container-high text-on-surface"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 bg-primary text-white py-2.5 rounded-lg text-xs font-bold hover:brightness-110 shadow-md"
                >
                  Submit Screenshot Asset
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* QUICK EMAILING DIRECTORY MODAL */}
      {activeMailContact && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-surface-card rounded-xl border border-border-subtle shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-border-subtle flex justify-between items-center bg-surface-container-low">
              <h3 className="font-headline font-bold text-lg text-on-surface flex items-center gap-2">
                <Mail className="text-primary animate-bounce-slow" size={20} /> Email Message Coordinate
              </h3>
              <button onClick={() => setActiveMailContact(null)} className="text-outline hover:text-primary p-1">
                <X size={20} />
              </button>
            </div>
            {showMailSuccess ? (
              <div className="p-12 text-center space-y-4">
                <div className="w-16 h-16 bg-status-success/15 text-status-success rounded-full flex items-center justify-center mx-auto shadow-inner">
                  <CheckCircle size={32} />
                </div>
                <h4 className="font-headline font-bold text-lg text-on-surface">Email Successfully Transmitted</h4>
                <p className="text-xs text-on-surface-variant max-w-xs mx-auto">Your telemetry request has been logged and sent to {activeMailContact.email}</p>
              </div>
            ) : (
              <form onSubmit={sendMailSimulation} className="p-6 space-y-4">
                <div className="p-3 bg-surface-container-low border border-border-subtle rounded-lg flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${activeMailContact.colorClass}`}>
                    {activeMailContact.avatarLetter}
                  </div>
                  <div>
                    <p className="font-bold text-xs text-on-surface">Recipient: {activeMailContact.name}</p>
                    <p className="text-[10px] text-outline font-black">{activeMailContact.email}</p>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-outline block mb-1">EMAIL SUBJECT</label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g. Server Load Spillover Query"
                    value={mailSubject}
                    onChange={(e) => setMailSubject(e.target.value)}
                    className="w-full bg-white border border-border-subtle focus:border-primary focus:outline-hidden rounded-lg px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-outline block mb-1">MESSAGE BODY</label>
                  <textarea 
                    rows={4}
                    required
                    placeholder="State the requested task coordinates..."
                    value={mailBody}
                    onChange={(e) => setMailBody(e.target.value)}
                    className="w-full bg-white border border-border-subtle focus:border-primary focus:outline-hidden rounded-lg p-3 text-xs"
                  />
                </div>
                <div className="pt-2 flex gap-3">
                  <button 
                    type="button" 
                    onClick={() => setActiveMailContact(null)}
                    className="flex-1 bg-surface-container py-2.5 rounded-lg text-xs font-bold hover:bg-surface-container-high text-on-surface"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-1 bg-primary text-white py-2.5 rounded-lg text-xs font-bold hover:brightness-110 shadow-md"
                  >
                    Transmit Message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
