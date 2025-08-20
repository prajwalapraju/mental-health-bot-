import { useQuery } from "@tanstack/react-query";
import MoodTracker from "@/components/mood-tracker";
import BreathingExercise from "@/components/breathing-exercise";
import DailyAffirmation from "@/components/daily-affirmation";
import JournalEntry from "@/components/journal-entry";
import ProgressDashboard from "@/components/progress-dashboard";
import EmergencySupport from "@/components/emergency-support";
import { useIsMobile } from "@/hooks/use-mobile";
import { Phone, Sparkles } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const isMobile = useIsMobile();
  
  const { data: user } = useQuery<{ id: string; username: string; name: string }>({
    queryKey: ["/api/user"],
  });

  const { data: stats } = useQuery<{
    currentStreak: number;
    totalSessions: number;
    breathingTotal: number;
    journalTotal: number;
    moodTotal: number;
    hobbyTotal: number;
  }>({
    queryKey: ["/api/stats"],
  });

  const userName = user?.name || "Alex";

  if (isMobile) {
    return (
      <div className="container mx-auto px-4 py-6 max-w-md">
        {/* Header */}
        <header className="flex items-center justify-between mb-8 animate-fade-in">
          <div>
            <h1 className="text-2xl font-display font-bold text-gray-800">
              Good morning, <span>{userName}</span>
            </h1>
            <p className="text-gray-600 mt-1">How are you feeling today?</p>
          </div>
          <button className="bg-coral-500 hover:bg-coral-600 text-white px-4 py-2 rounded-full font-medium transition-colors duration-200 shadow-lg">
            <Phone className="w-4 h-4 mr-2 inline" />
            Crisis Help
          </button>
        </header>

        {/* Mobile Layout */}
        <div className="space-y-6">
          <MoodTracker />
          <DailyAffirmation />
          
          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-4 animate-fade-in">
            <button className="bg-primary-500 hover:bg-primary-600 text-white p-6 rounded-2xl shadow-sm transition-colors duration-200">
              <i className="fas fa-lungs text-2xl mb-2 block"></i>
              <span className="font-medium">Breathe</span>
            </button>
            <button className="bg-indigo-500 hover:bg-indigo-600 text-white p-6 rounded-2xl shadow-sm transition-colors duration-200">
              <i className="fas fa-pen-to-square text-2xl mb-2 block"></i>
              <span className="font-medium">Journal</span>
            </button>
          </div>

          {/* Wellness Activities Suggestion */}
          <Link href="/hobbies">
            <div className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white p-6 rounded-2xl shadow-sm transition-colors duration-200 cursor-pointer animate-fade-in">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-lg mb-1">Wellness Activities</h4>
                  <p className="text-purple-100 text-sm">Get personalized suggestions based on your mood</p>
                </div>
                <Sparkles className="w-8 h-8 text-purple-100" />
              </div>
            </div>
          </Link>

          {/* Weekly Progress */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 animate-fade-in">
            <h3 className="text-lg font-display font-semibold text-gray-800 mb-4">This Week</h3>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-primary-600">{stats?.currentStreak || 0}</div>
                <div className="text-sm text-gray-600">Day Streak</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-sage-600">{stats?.breathingTotal || 0}</div>
                <div className="text-sm text-gray-600">Breathing</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-indigo-600">{stats?.journalTotal || 0}</div>
                <div className="text-sm text-gray-600">Entries</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Desktop Layout
  return (
    <div className="container mx-auto px-4 py-6 max-w-6xl">
      {/* Header */}
      <header className="flex items-center justify-between mb-8 animate-fade-in">
        <div>
          <h1 className="text-3xl font-display font-bold text-gray-800">
            Good morning, <span>{userName}</span>
          </h1>
          <p className="text-gray-600 mt-1">How are you feeling today?</p>
        </div>
        <button className="bg-coral-500 hover:bg-coral-600 text-white px-4 py-2 rounded-full font-medium transition-colors duration-200 shadow-lg">
          <Phone className="w-4 h-4 mr-2 inline" />
          Crisis Help
        </button>
      </header>

      {/* Desktop Grid Layout */}
      <div className="grid grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="space-y-6">
          <MoodTracker />
          <EmergencySupport />
        </div>

        {/* Middle Column */}
        <div className="space-y-6">
          <BreathingExercise />
          <DailyAffirmation />
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <JournalEntry />
          <ProgressDashboard />
        </div>
      </div>
    </div>
  );
}
