/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Trophy, Users, MessageCircle, User, ShieldCheck, 
  Flame, Calendar, MapPin, ChevronLeft, Settings, 
  Send, Sparkles, CheckCircle2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- MOCK DATA ---
const MOCK_EVENTS_NEAR_YOU = [
  { 
    id: 1, 
    title: 'Lakers vs. Warriors', 
    sport: 'Basketball', 
    date: '2026-03-20T19:30:00',
    displayDate: 'Tonight, 7:30 PM',
    location: 'Crypto.com Arena', 
    city: 'Los Angeles',
    state: 'CA',
    teams: ['Lakers', 'Warriors'],
    players: ['LeBron James', 'Stephen Curry', 'Anthony Davis'],
    attendees: 142,
    image: 'https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&q=80&w=800&h=400'
  },
  { 
    id: 2, 
    title: 'LA Galaxy vs. LAFC', 
    sport: 'Soccer', 
    date: '2026-03-21T17:00:00',
    displayDate: 'Sat, 5:00 PM',
    location: 'Dignity Health Sports Park', 
    city: 'Carson',
    state: 'CA',
    teams: ['LA Galaxy', 'LAFC'],
    players: ['Marco Reus', 'Denis Bouanga'],
    attendees: 210,
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&q=80&w=800&h=400'
  },
];

const MOCK_EVENTS_USA = [
  { 
    id: 3, 
    title: 'US Open: Quarterfinals', 
    sport: 'Tennis', 
    date: '2026-03-22T14:00:00',
    displayDate: 'Tomorrow, 2:00 PM',
    location: 'Arthur Ashe Stadium', 
    city: 'Queens',
    state: 'NY',
    teams: [],
    players: ['Carlos Alcaraz', 'Jannik Sinner'],
    attendees: 86,
    image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&q=80&w=800&h=400'
  },
  { 
    id: 4, 
    title: 'Super Bowl LIX', 
    sport: 'Football', 
    date: '2026-02-09T15:30:00',
    displayDate: 'Feb 9, 2025',
    location: 'Caesars Superdome', 
    city: 'New Orleans',
    state: 'LA',
    teams: ['Chiefs', 'Eagles'],
    players: ['Patrick Mahomes', 'Jalen Hurts'],
    attendees: 1500,
    image: 'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?auto=format&fit=crop&q=80&w=800&h=400'
  },
  { 
    id: 5, 
    title: 'Kentucky Derby', 
    sport: 'Horse Racing', 
    date: '2026-05-03T12:00:00',
    displayDate: 'May 3, 2025',
    location: 'Churchill Downs', 
    city: 'Louisville',
    state: 'KY',
    teams: [],
    players: [],
    attendees: 450,
    image: 'https://images.unsplash.com/photo-1534445867742-43195f401b6c?auto=format&fit=crop&q=80&w=800&h=400'
  },
];

const MOCK_BUDDIES = [
  { id: 1, name: 'Sarah J.', age: 26, match: '98%', style: 'Die-hard Fan', lookingFor: 'Just watching', verified: true, avatar: 'SJ' },
  { id: 2, name: 'Marcus T.', age: 29, match: '92%', style: 'Social Drinker', lookingFor: 'New friends', verified: true, avatar: 'MT' },
  { id: 3, name: 'Alex R.', age: 24, match: '85%', style: 'Stat Nerd', lookingFor: 'Dating', verified: false, avatar: 'AR' },
];

const ICEBREAKERS = [
  "Did you know LeBron is only 15 points away from breaking another venue record tonight?",
  "What's your take on the new coaching staff changes this season?",
  "If you had to build a franchise around one player on the court right now, who is it?"
];

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [activeEvent, setActiveEvent] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCalendar, setShowCalendar] = useState(false);
  const [hasOptedInChat, setHasOptedInChat] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatLog, setChatLog] = useState([
    { user: 'System', text: 'Welcome to the Section 112-115 group chat!', type: 'info' },
    { user: 'Marcus T.', text: 'Anyone want to grab a beer at halftime?', type: 'msg' },
    { user: 'Sarah J.', text: 'I\'m down! Meet by the east concourse?', type: 'msg' }
  ]);

  const [wavesSent, setWavesSent] = useState<number>(0);
  const WAVE_LIMIT = 3;

  const handleWave = (buddyName: string) => {
    if (wavesSent >= WAVE_LIMIT) {
      return;
    }
    setWavesSent(prev => prev + 1);
    // In a real app, this would trigger a notification/database update
    console.log(`Waved at ${buddyName}`);
  };

  const [userProfile] = useState({
    name: 'Jordan',
    age: 27,
    bio: 'Huge sports fan originally from Chicago. I love catching live games and analyzing stats, but also just having a good time with fellow fans. Always down for a pre-game drink or talking draft strategies!',
    demographic: 'Male',
    favoriteSport: 'Basketball',
    watchingStyle: 'Social Drinker',
    lookingFor: 'New friends',
    preferredAgeRange: '25-34',
    preferredDemographic: 'Any',
    sportsInterests: 'Basketball, Tennis, Football'
  });

  // --- SUB-COMPONENTS ---

  const Navigation = () => (
    <div className="bg-white border-t border-slate-200 flex justify-around p-3 pb-safe fixed bottom-0 w-full max-w-md z-50">
      <NavButton icon={<Trophy />} label="Events" tab="home" />
      <NavButton icon={<Users />} label="Buddies" tab="buddies" />
      <NavButton icon={<MessageCircle />} label="Chats" tab="chats" />
      <NavButton icon={<User />} label="Profile" tab="profile" />
    </div>
  );

  const NavButton = ({ icon, label, tab }: { icon: React.ReactElement, label: string, tab: string }) => {
    const isActive = activeTab === tab;
    return (
      <button 
        onClick={() => { setActiveTab(tab); setActiveEvent(null); }}
        className={`flex flex-col items-center p-2 rounded-xl transition-colors ${isActive ? 'text-red-800' : 'text-slate-400 hover:text-slate-600'}`}
      >
        {React.cloneElement(icon, { size: 24, className: isActive ? 'fill-red-100' : '' })}
        <span className="text-xs font-medium mt-1">{label}</span>
      </button>
    );
  };

  const TopBar = ({ title, showBack }: { title: string, showBack: boolean }) => (
    <div className="bg-slate-900 text-white p-4 sticky top-0 z-50 flex flex-col shadow-md min-h-16">
      <div className="flex items-center justify-between w-full mb-2">
        <div className="flex items-center flex-1">
          {showBack && (
            <button onClick={() => { setActiveEvent(null); setShowCalendar(false); }} className="mr-3 p-1 hover:bg-slate-800 rounded-full transition-colors">
              <ChevronLeft size={24} />
            </button>
          )}
          <h1 className="text-xl font-bold tracking-tight truncate">{title}</h1>
        </div>
        <div className="w-10 h-10 bg-red-800 rounded-full flex items-center justify-center shrink-0 overflow-hidden shadow-sm border border-white/20">
          <Trophy size={20} className="text-white" />
        </div>
      </div>
      
      {activeTab === 'home' && !activeEvent && (
        <div className="relative mt-1">
          <input 
            type="text"
            placeholder="Search players, teams, stadiums..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-800 border-none rounded-xl py-2 pl-10 pr-4 text-sm focus:ring-2 focus:ring-red-800 transition-all placeholder:text-slate-500"
          />
          <Sparkles size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
        </div>
      )}
    </div>
  );

  // --- VIEWS ---

  const HomeView = () => {
    const filteredNearYou = MOCK_EVENTS_NEAR_YOU.filter(event => {
      const query = searchQuery.toLowerCase();
      return (
        event.title.toLowerCase().includes(query) ||
        event.sport.toLowerCase().includes(query) ||
        event.location.toLowerCase().includes(query) ||
        event.city.toLowerCase().includes(query) ||
        event.state.toLowerCase().includes(query) ||
        event.teams.some(t => t.toLowerCase().includes(query)) ||
        event.players.some(p => p.toLowerCase().includes(query))
      );
    });

    const filteredUSA = MOCK_EVENTS_USA.filter(event => {
      const query = searchQuery.toLowerCase();
      return (
        event.title.toLowerCase().includes(query) ||
        event.sport.toLowerCase().includes(query) ||
        event.location.toLowerCase().includes(query) ||
        event.city.toLowerCase().includes(query) ||
        event.state.toLowerCase().includes(query) ||
        event.teams.some(t => t.toLowerCase().includes(query)) ||
        event.players.some(p => p.toLowerCase().includes(query))
      );
    });

    const renderEventCard = (event: any) => (
      <div 
        key={event.id} 
        onClick={() => setActiveEvent(event)}
        className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden cursor-pointer active:scale-[0.98] transition-transform"
      >
        <div className="h-40 w-full bg-slate-200 relative">
          <img src={event.image} alt={event.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm text-white px-2 py-1 rounded-md text-xs font-semibold flex items-center gap-1">
            <Users size={12} /> {event.attendees} attending
          </div>
        </div>
        <div className="p-4">
          <div className="text-xs font-bold text-red-800 uppercase tracking-wider mb-1">{event.sport}</div>
          <h4 className="font-bold text-slate-900 text-lg mb-2">{event.title}</h4>
          <div className="flex items-center text-slate-500 text-sm mb-1 gap-2">
            <Calendar size={14} /> {event.displayDate}
          </div>
          <div className="flex items-center text-slate-500 text-sm gap-2">
            <MapPin size={14} /> {event.location}, {event.city}, {event.state}
          </div>
          {event.players.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1">
              {event.players.slice(0, 2).map((p: string) => (
                <span key={p} className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full font-medium">
                  {p}
                </span>
              ))}
              {event.players.length > 2 && (
                <span className="text-[10px] text-slate-400 px-1">+{event.players.length - 2} more</span>
              )}
            </div>
          )}
        </div>
      </div>
    );

    return (
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-4 space-y-8 pb-24"
      >
        {searchQuery === '' && (
          <div className="bg-gradient-to-r from-red-800 to-red-700 rounded-2xl p-5 text-white shadow-lg">
            <h2 className="text-2xl font-bold mb-2">Never attend alone.</h2>
            <p className="text-red-50 mb-4 text-sm">Find your verified game-day crew and skip the solo anxiety.</p>
            <button 
              onClick={() => setActiveTab('buddies')}
              className="bg-white text-red-800 px-4 py-2 rounded-full font-bold text-sm shadow-sm hover:bg-slate-50 transition active:scale-95"
            >
              Find a Buddy
            </button>
          </div>
        )}

        {/* Near You Section */}
        {(filteredNearYou.length > 0 || searchQuery === '') && (
          <div>
            <div className="flex justify-between items-end mb-4">
              <h3 className="text-lg font-bold text-slate-800">
                {searchQuery ? 'Results Near You' : 'Trending Events Near You'}
              </h3>
              {!searchQuery && <span className="text-sm text-red-800 font-semibold cursor-pointer">See all</span>}
            </div>
            <div className="space-y-4">
              {filteredNearYou.map(renderEventCard)}
            </div>
          </div>
        )}

        {/* USA Section */}
        {(filteredUSA.length > 0 || searchQuery === '') && (
          <div>
            <div className="flex justify-between items-end mb-4">
              <h3 className="text-lg font-bold text-slate-800">
                {searchQuery ? 'Results in USA' : 'Trending Events in the USA'}
              </h3>
              {!searchQuery && <span className="text-sm text-red-800 font-semibold cursor-pointer">See all</span>}
            </div>
            <div className="space-y-4">
              {filteredUSA.map(renderEventCard)}
            </div>
          </div>
        )}

        {searchQuery !== '' && filteredNearYou.length === 0 && filteredUSA.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
              <Sparkles size={32} />
            </div>
            <h3 className="text-lg font-bold text-slate-800">No events found</h3>
            <p className="text-slate-500 text-sm">Try searching for a different player, team, or city.</p>
          </div>
        )}
      </motion.div>
    );
  };

  const BuddiesView = () => (
    <motion.div 
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      className="p-4 space-y-4 pb-24"
    >
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-xl font-bold text-slate-900">Your Top Matches</h2>
        <div className="bg-slate-100 px-3 py-1 rounded-full text-[10px] font-bold text-slate-500">
          Waves: {wavesSent}/{WAVE_LIMIT}
        </div>
      </div>
      <p className="text-slate-500 text-sm mb-6">Based on your sports preferences and viewing style.</p>
      
      {MOCK_BUDDIES.map(buddy => (
        <div key={buddy.id} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-lg relative flex-shrink-0">
            {buddy.avatar}
            {buddy.verified && (
              <div className="absolute -bottom-1 -right-1 bg-green-500 text-white rounded-full p-0.5 border-2 border-white" title="Verified ID">
                <ShieldCheck size={12} />
              </div>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex justify-between items-start">
              <h4 className="font-bold text-slate-900 truncate">{buddy.name}, {buddy.age}</h4>
              <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full whitespace-nowrap ml-2">{buddy.match} Match</span>
            </div>
            <div className="flex flex-wrap gap-1 mt-2">
              <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-1 rounded-md">{buddy.style}</span>
              <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-1 rounded-md">{buddy.lookingFor}</span>
            </div>
          </div>
          <button 
            onClick={() => handleWave(buddy.name)}
            disabled={wavesSent >= WAVE_LIMIT}
            className={`p-2 rounded-full transition-all ${
              wavesSent >= WAVE_LIMIT 
                ? 'bg-slate-50 text-slate-300 cursor-not-allowed' 
                : 'bg-red-50 text-red-800 hover:bg-red-100 active:scale-90'
            }`}
          >
            <Flame size={20} className={wavesSent >= WAVE_LIMIT ? 'opacity-30' : ''} />
          </button>
        </div>
      ))}

      {wavesSent >= WAVE_LIMIT && (
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-amber-50 border border-amber-100 p-3 rounded-xl text-center"
        >
          <p className="text-xs text-amber-700 font-medium">
            Daily wave limit reached! Come back tomorrow to connect with more fans.
          </p>
        </motion.div>
      )}
    </motion.div>
  );

  const ProfileView = () => (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="p-4 space-y-6 pb-24"
    >
      <div className="flex items-center gap-4 mb-6">
        <div className="w-20 h-20 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-bold text-2xl">
          {userProfile.name[0]}
        </div>
        <div>
          <h2 className="text-2xl font-bold text-slate-900">{userProfile.name}, {userProfile.age}</h2>
          <div className="flex items-center text-green-600 text-sm font-semibold mt-1">
            <ShieldCheck size={16} className="mr-1" /> Verified Member
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-slate-800 border-b pb-2">About Me</h3>
        <div>
          <label className="text-xs font-semibold text-slate-500 uppercase">Biography (Max 200 words)</label>
          <textarea 
            className="w-full mt-1 p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:border-red-800 resize-none"
            rows={4}
            defaultValue={userProfile.bio}
            placeholder="Write a little about yourself, your favorite teams, and what makes you a great game-day buddy..."
          ></textarea>
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase">My Demographic</label>
            <select className="w-full mt-1 p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:border-red-800">
              <option>{userProfile.demographic}</option>
              <option>Male</option>
              <option>Female</option>
              <option>Non-binary</option>
              <option>Prefer not to say</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase">Primary Sport</label>
            <select className="w-full mt-1 p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:border-red-800">
              <option>{userProfile.favoriteSport}</option>
              <option>Football</option>
              <option>Basketball</option>
              <option>Tennis</option>
              <option>Soccer</option>
            </select>
          </div>
        </div>
      </div>

      <div className="space-y-4 pt-2">
        <h3 className="font-bold text-slate-800 border-b pb-2">Buddy Filters & Preferences</h3>
        
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-500 uppercase">Buddy Age Range</label>
              <select className="w-full mt-1 p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:border-red-800">
                <option>{userProfile.preferredAgeRange}</option>
                <option>18-24</option>
                <option>25-34</option>
                <option>35-44</option>
                <option>45+</option>
                <option>Any Age</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-500 uppercase">Buddy Demo</label>
              <select className="w-full mt-1 p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:border-red-800">
                <option>{userProfile.preferredDemographic}</option>
                <option>Men</option>
                <option>Women</option>
                <option>Any</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase">Shared Sports Interests</label>
            <input 
              type="text" 
              className="w-full mt-1 p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:border-red-800"
              defaultValue={userProfile.sportsInterests}
              placeholder="e.g. Basketball, F1, Soccer"
            />
          </div>
          
          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase">Looking For</label>
            <select className="w-full mt-1 p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:border-red-800">
              <option>{userProfile.lookingFor}</option>
              <option>New Friends</option>
              <option>Dating</option>
              <option>Just Watching / Networking</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-500 uppercase">Matching Watching Style</label>
            <select className="w-full mt-1 p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium focus:outline-none focus:border-red-800">
              <option>{userProfile.watchingStyle}</option>
              <option>Die-hard Fan (Stats & Strategy)</option>
              <option>Social Drinker (Here for the vibes)</option>
              <option>Casual Observer</option>
            </select>
          </div>
        </div>
      </div>

      <button className="w-full mt-6 bg-slate-900 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-slate-800 transition active:scale-95">
        <Settings size={18} /> Account Settings
      </button>
    </motion.div>
  );

  const CalendarView = ({ event }: { event: any, key?: string }) => {
    const daysInMonth = 31; 
    const eventDate = new Date(event.date);
    const eventDay = eventDate.getDate();
    
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="p-4 space-y-6 pb-24"
      >
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-slate-900">March 2026</h3>
            <div className="flex gap-2">
              <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400"><ChevronLeft size={20} /></button>
              <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 rotate-180"><ChevronLeft size={20} /></button>
            </div>
          </div>
          
          <div className="grid grid-cols-7 gap-2 mb-2">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
              <div key={d} className="text-center text-[10px] font-bold text-slate-400 uppercase">{d}</div>
            ))}
          </div>
          
          <div className="grid grid-cols-7 gap-2">
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const isEventDay = day === eventDay;
              return (
                <div 
                  key={day}
                  className={`aspect-square flex flex-col items-center justify-center rounded-xl text-sm font-medium transition-all
                    ${isEventDay ? 'bg-red-800 text-white shadow-md scale-110 z-10' : 'bg-slate-50 text-slate-600 hover:bg-slate-100'}`}
                >
                  {day}
                  {isEventDay && <div className="w-1 h-1 bg-white rounded-full mt-0.5" />}
                </div>
              );
            })}
          </div>
        </div>
        
        <div className="bg-red-50 border border-red-100 rounded-2xl p-4 flex items-start gap-4">
          <div className="bg-red-800 text-white p-2 rounded-lg">
            <Calendar size={20} />
          </div>
          <div>
            <h4 className="font-bold text-red-900">Event Scheduled</h4>
            <p className="text-sm text-red-700/80">{event.title} at {event.location}</p>
            <p className="text-xs text-red-600 mt-1 font-medium">{event.displayDate}</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <h4 className="font-bold text-slate-900 mb-3">Buddy Availability</h4>
          <div className="space-y-3">
            {MOCK_BUDDIES.slice(0, 2).map(buddy => (
              <div key={buddy.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold">{buddy.avatar}</div>
                  <span className="text-sm font-medium text-slate-700">{buddy.name}</span>
                </div>
                <span className="text-[10px] bg-green-100 text-green-700 px-2 py-1 rounded-full font-bold">Available</span>
              </div>
            ))}
          </div>
        </div>

        <button 
          onClick={() => setShowCalendar(false)}
          className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-slate-800 transition active:scale-95"
        >
          Back to Details
        </button>
      </motion.div>
    );
  };

  const EventDetailView = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="pb-24"
    >
      <div className="h-64 w-full bg-slate-800 relative">
        <img src={activeEvent.image} alt={activeEvent.title} className="w-full h-full object-cover opacity-60" referrerPolicy="no-referrer" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
        
        <div className="absolute top-4 right-4 w-12 h-12 bg-red-800 rounded-full flex items-center justify-center overflow-hidden shadow-xl ring-2 ring-white/30 z-10">
          <Trophy size={24} className="text-white" />
        </div>

        <div className="absolute bottom-4 left-4 right-4 text-white">
          <span className="bg-red-800 px-2 py-1 rounded text-xs font-bold uppercase tracking-wider mb-2 inline-block">
            {activeEvent.sport}
          </span>
          <h1 className="text-2xl font-bold leading-tight">{activeEvent.title}</h1>
        </div>
      </div>

      <div className="p-4 space-y-6">
        <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold text-slate-800">{activeEvent.displayDate}</div>
            <div className="text-sm text-slate-500">{activeEvent.location}, {activeEvent.city}</div>
          </div>
          <div className="text-center">
            <div className="text-xl font-black text-red-800">{activeEvent.attendees}</div>
            <div className="text-[10px] font-bold text-slate-400 uppercase">Going</div>
          </div>
        </div>

        {/* AI Talking Points / Icebreakers */}
        <div className="bg-gradient-to-br from-indigo-50 to-blue-50 p-5 rounded-2xl border border-indigo-100 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 opacity-10">
            <Sparkles size={100} className="text-indigo-600" />
          </div>
          <div className="flex items-center gap-2 mb-3">
            <Sparkles size={18} className="text-indigo-600" />
            <h3 className="font-bold text-indigo-900">AI Game-Day Icebreakers</h3>
          </div>
          <p className="text-xs text-indigo-700/80 mb-4">Don't know what to say to your buddy? We generated these based on tonight's storylines:</p>
          <ul className="space-y-3 relative z-10">
            {ICEBREAKERS.map((pt, i) => (
              <li key={i} className="bg-white/80 backdrop-blur-sm p-3 rounded-xl text-sm text-slate-800 shadow-sm border border-white/50 flex items-start gap-3">
                <Flame size={16} className="text-red-700 shrink-0 mt-0.5" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Event Actions */}
        <div className="space-y-3">
          <button 
            onClick={() => setShowCalendar(true)}
            className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-slate-800 transition shadow-md active:scale-95"
          >
            <Calendar size={18} /> View Event Calendar & Availability
          </button>
          
          <button className="w-full bg-red-800 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-red-900 transition shadow-md active:scale-95">
            <Users size={18} /> Find a Solo Buddy for this Game
          </button>
          
          {!hasOptedInChat ? (
            <button 
              onClick={() => {
                setHasOptedInChat(true);
                setActiveTab('chats');
              }}
              className="w-full bg-white text-slate-900 border-2 border-slate-200 font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:border-slate-300 transition active:scale-95"
            >
              <MessageCircle size={18} /> Join Live Event Group Chat
            </button>
          ) : (
            <button 
              onClick={() => setActiveTab('chats')}
              className="w-full bg-green-50 text-green-700 border border-green-200 font-bold py-4 rounded-xl flex items-center justify-center gap-2 active:scale-95"
            >
              <CheckCircle2 size={18} /> Joined Group Chat (Tap to view)
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );

  const ChatsView = () => (
    <div className="flex flex-col h-[calc(100vh-130px)] bg-slate-50">
      {hasOptedInChat && activeEvent ? (
        <>
          <div className="bg-red-50 text-red-900 px-4 py-2 text-xs font-semibold text-center border-b border-red-200">
            Exclusive Live Chat: {activeEvent.title}
          </div>
          <div className="flex-1 p-4 overflow-y-auto space-y-4">
            {chatLog.map((msg, i) => (
              <div key={i} className={`flex ${msg.type === 'info' ? 'justify-center' : msg.user === userProfile.name ? 'justify-end' : 'justify-start'}`}>
                {msg.type === 'info' ? (
                  <span className="text-xs bg-slate-200 text-slate-500 px-3 py-1 rounded-full">
                    {msg.text}
                  </span>
                ) : (
                  <div className={`max-w-[75%] ${msg.user === userProfile.name ? 'bg-red-800 text-white rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl' : 'bg-white text-slate-800 rounded-tl-2xl rounded-tr-2xl rounded-br-2xl border border-slate-200'} p-3 shadow-sm`}>
                    {msg.user !== userProfile.name && (
                      <div className="text-[10px] font-bold text-slate-400 mb-1">{msg.user}</div>
                    )}
                    <p className="text-sm">{msg.text}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="p-3 bg-white border-t border-slate-200 pb-safe">
            <div className="flex items-center gap-2 bg-slate-100 rounded-full p-1 pl-4">
              <input 
                type="text" 
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && chatMessage.trim()) {
                    setChatLog([...chatLog, { user: userProfile.name, text: chatMessage, type: 'msg' }]);
                    setChatMessage('');
                  }
                }}
                placeholder="Message the event group..." 
                className="flex-1 bg-transparent text-sm focus:outline-none text-slate-800 py-2"
              />
              <button 
                onClick={() => {
                  if(chatMessage.trim()) {
                    setChatLog([...chatLog, { user: userProfile.name, text: chatMessage, type: 'msg' }]);
                    setChatMessage('');
                  }
                }}
                className="bg-red-800 text-white p-2 rounded-full hover:bg-red-900 transition-colors"
              >
                <Send size={16} />
              </button>
            </div>
          </div>
        </>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
          <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center text-slate-400 mb-4">
            <MessageCircle size={32} />
          </div>
          <h3 className="text-lg font-bold text-slate-800 mb-2">No Active Chats</h3>
          <p className="text-slate-500 text-sm">Join an event and opt-in to the group chat to connect with other fans live.</p>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-100 font-sans flex justify-center">
      {/* Mobile App Container Constraint */}
      <div className="w-full max-w-md bg-slate-50 min-h-screen relative shadow-2xl border-x border-slate-200 overflow-hidden flex flex-col">
        
        <TopBar 
          title={activeEvent ? activeEvent.title : activeTab === 'home' ? 'Discover' : activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} 
          showBack={!!activeEvent}
        />

        <div className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            {activeEvent ? (
              showCalendar ? (
                <CalendarView key="calendar" event={activeEvent} />
              ) : (
                <EventDetailView key="detail" />
              )
            ) : (
              <div key="tabs">
                {activeTab === 'home' && <HomeView />}
                {activeTab === 'buddies' && <BuddiesView />}
                {activeTab === 'profile' && <ProfileView />}
                {activeTab === 'chats' && <ChatsView />}
              </div>
            )}
          </AnimatePresence>
        </div>

        {!activeEvent && <Navigation />}
      </div>
    </div>
  );
}
