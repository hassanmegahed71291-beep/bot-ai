import { useState, useEffect } from 'react';
import {
  GraduationCap, BookOpen, Video, FileText, HelpCircle, ClipboardCheck,
  FolderGit2, Award, Play, Clock, Star, Users, ChevronRight, ArrowLeft,
  CheckCircle2, Lock, Search,
} from 'lucide-react';
import { Card, Badge, ProgressBar, PageHeader } from '../components/ui';
import { useI18n } from '../i18n';
import { supabase } from '../lib/supabase';

type Course = {
  id?: string;
  title: string;
  description?: string;
  category?: string;
  path?: string;
  duration: string;
  lessons: number;
  rating: number;
  students: number;
  level: string;
  progress: number;
  thumb: string;
};

const learningPaths = [
  { title: 'ISO 9001:2015 Mastery', courses: 8, hours: 24, level: 'Intermediate', progress: 72, color: 'from-space-500 to-space-700', icon: 'iso' },
  { title: 'Six Sigma Black Belt', courses: 12, hours: 48, level: 'Advanced', progress: 45, color: 'from-aqua-500 to-aqua-700', icon: 'sigma' },
  { title: 'Lean Manufacturing', courses: 6, hours: 18, level: 'Beginner', progress: 88, color: 'from-amber-500 to-orange-600', icon: 'lean' },
  { title: 'Quality Auditor', courses: 10, hours: 32, level: 'Intermediate', progress: 33, color: 'from-purple-500 to-space-700', icon: 'audit' },
];

const allCourses = [
  { title: 'ISO 9001:2015 Foundations', path: 'ISO 9001:2015 Mastery', duration: '3h 20m', lessons: 24, rating: 4.8, students: 1240, level: 'Intermediate', progress: 72, thumb: 'from-space-500 to-space-700' },
  { title: 'Root Cause Analysis with 5-Why', path: 'Six Sigma Black Belt', duration: '2h 10m', lessons: 16, rating: 4.9, students: 980, level: 'Beginner', progress: 45, thumb: 'from-aqua-500 to-aqua-700' },
  { title: 'Statistical Process Control', path: 'Six Sigma Black Belt', duration: '4h 30m', lessons: 32, rating: 4.7, students: 760, level: 'Advanced', progress: 88, thumb: 'from-space-400 to-aqua-500' },
  { title: 'FMEA: Failure Mode Effects Analysis', path: 'Quality Auditor', duration: '3h 00m', lessons: 20, rating: 4.6, students: 540, level: 'Intermediate', progress: 0, thumb: 'from-purple-500 to-space-700' },
  { title: 'Lean Principles & Waste Reduction', path: 'Lean Manufacturing', duration: '2h 45m', lessons: 18, rating: 4.8, students: 1620, level: 'Beginner', progress: 33, thumb: 'from-amber-500 to-orange-600' },
  { title: 'Internal Quality Auditing', path: 'Quality Auditor', duration: '5h 15m', lessons: 36, rating: 4.9, students: 890, level: 'Advanced', progress: 0, thumb: 'from-space-600 to-purple-700' },
];

const courseContent = [
  { type: 'video', title: 'Introduction to ISO 9001', duration: '12:30', done: true, free: true },
  { type: 'video', title: 'Clause 4: Context of the Organization', duration: '18:45', done: true, free: true },
  { type: 'pdf', title: 'ISO 9001:2015 Reference Guide', duration: 'PDF', done: true, free: true },
  { type: 'video', title: 'Clause 5: Leadership', duration: '22:10', done: false, free: false },
  { type: 'quiz', title: 'Knowledge Check: Clauses 4-5', duration: '10 questions', done: false, free: false },
  { type: 'video', title: 'Clause 6: Planning', duration: '19:30', done: false, free: false },
  { type: 'assignment', title: 'Create a Quality Policy', duration: 'Assignment', done: false, free: false },
  { type: 'video', title: 'Clause 7: Support', duration: '25:00', done: false, free: false },
  { type: 'project', title: 'Mock Audit: Case Study', duration: 'Project', done: false, free: false },
  { type: 'video', title: 'Clause 8: Operation', duration: '28:15', done: false, free: false },
];

const typeIcon = { video: Video, pdf: FileText, quiz: HelpCircle, assignment: ClipboardCheck, project: FolderGit2 };

export default function Academy() {
  const { t } = useI18n();
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [filter, setFilter] = useState<'paths' | 'courses'>('paths');
  const [dbCourses, setDbCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data, error } = await supabase.from('courses').select('*');
        if (error) throw error;
        if (data && data.length > 0) {
          const mapped: Course[] = data.map((c: Record<string, unknown>) => ({
            id: c.id as string,
            title: c.title as string,
            description: c.description as string,
            path: c.category as string,
            duration: c.duration as string,
            lessons: c.lessons as number,
            rating: Number(c.rating),
            students: c.students as number,
            level: c.level as string,
            progress: c.progress as number,
            thumb: c.thumb_gradient as string,
          }));
          setDbCourses(mapped);
        }
      } catch {
        // fall back to static data
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const displayCourses = dbCourses.length > 0 ? dbCourses : allCourses;

  if (selectedCourse) {
    return (
      <div className="animate-fade-in">
        <button onClick={() => setSelectedCourse(null)} className="btn-ghost mb-4">
          <ArrowLeft size={16} /> {t('common.back')}
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {/* Course hero */}
            <div className="relative overflow-hidden glass-strong rounded-2xl">
              <div className={`h-48 bg-gradient-to-br ${selectedCourse.thumb} relative`}>
                <div className="absolute inset-0 bg-black/30" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center hover:scale-110 transition-transform">
                    <Play size={28} className="text-white ml-1" fill="white" />
                  </button>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Badge color="space">{selectedCourse.level}</Badge>
                  <Badge color="aqua">{selectedCourse.path}</Badge>
                </div>
                <h1 className="font-display font-bold text-2xl text-white mb-2">{selectedCourse.title}</h1>
                <div className="flex flex-wrap items-center gap-4 text-sm text-ink-300">
                  <span className="flex items-center gap-1"><Clock size={14} /> {selectedCourse.duration}</span>
                  <span className="flex items-center gap-1"><BookOpen size={14} /> {selectedCourse.lessons} lessons</span>
                  <span className="flex items-center gap-1"><Star size={14} className="text-amber-400" /> {selectedCourse.rating}</span>
                  <span className="flex items-center gap-1"><Users size={14} /> {selectedCourse.students}</span>
                </div>
                <div className="mt-4">
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-ink-200">{t('common.inProgress')}</span>
                    <span className="text-aqua-300 font-medium">{selectedCourse.progress}%</span>
                  </div>
                  <ProgressBar value={selectedCourse.progress} />
                </div>
                <button className="btn-primary mt-5 w-full">
                  <Play size={18} /> {selectedCourse.progress > 0 ? t('common.continue') : t('common.start')}
                </button>
              </div>
            </div>

            {/* Course content */}
            <Card>
              <h2 className="font-display font-semibold text-lg text-white mb-4">Course Content</h2>
              <div className="space-y-1">
                {courseContent.map((c, i) => {
                  const Icon = typeIcon[c.type as keyof typeof typeIcon];
                  return (
                    <div key={i} className={`flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-all ${!c.free && !c.done ? 'opacity-50' : ''}`}>
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                        c.done ? 'bg-aqua-500/20' : 'glass'
                      }`}>
                        {c.done ? <CheckCircle2 size={18} className="text-aqua-400" /> : <Icon size={16} className="text-ink-300" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">{c.title}</p>
                        <p className="text-xs text-ink-400">{c.duration}</p>
                      </div>
                      {!c.free && !c.done && <Lock size={14} className="text-ink-500" />}
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <Card>
              <h3 className="font-semibold text-white mb-3">What you'll learn</h3>
              <ul className="space-y-2">
                {['Understand ISO 9001:2015 clauses', 'Implement QMS requirements', 'Conduct internal audits', 'Apply risk-based thinking', 'Manage documented information'].map((l) => (
                  <li key={l} className="flex items-start gap-2 text-sm text-ink-200">
                    <CheckCircle2 size={16} className="text-aqua-400 shrink-0 mt-0.5" /> {l}
                  </li>
                ))}
              </ul>
            </Card>
            <Card>
              <h3 className="font-semibold text-white mb-3">Includes</h3>
              <div className="space-y-2 text-sm text-ink-200">
                <p className="flex items-center gap-2"><Video size={15} className="text-space-300" /> 24 video lessons</p>
                <p className="flex items-center gap-2"><FileText size={15} className="text-aqua-300" /> 6 PDF resources</p>
                <p className="flex items-center gap-2"><HelpCircle size={15} className="text-amber-300" /> 4 quizzes</p>
                <p className="flex items-center gap-2"><ClipboardCheck size={15} className="text-purple-300" /> 2 assignments</p>
                <p className="flex items-center gap-2"><Award size={15} className="text-aqua-300" /> Certificate of completion</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      <PageHeader
        title={t('nav.academy')}
        subtitle="Learning paths, courses, videos, quizzes, assignments & certificates"
        action={
          <div className="flex items-center glass rounded-xl p-1">
            <button onClick={() => setFilter('paths')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === 'paths' ? 'bg-space-500/30 text-white' : 'text-ink-400'}`}>
              Learning Paths
            </button>
            <button onClick={() => setFilter('courses')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${filter === 'courses' ? 'bg-space-500/30 text-white' : 'text-ink-400'}`}>
              All Courses
            </button>
          </div>
        }
      />

      {filter === 'paths' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {learningPaths.map((p) => (
            <Card key={p.title} className="group hover:border-space-400/40 transition-all cursor-pointer">
              <div className={`h-32 rounded-xl bg-gradient-to-br ${p.color} relative overflow-hidden mb-4`}>
                <div className="absolute inset-0 bg-black/20" />
                <GraduationCap size={48} className="absolute right-4 bottom-2 text-white/20" />
                <div className="absolute bottom-3 left-4">
                  <Badge color="aqua">{p.level}</Badge>
                </div>
              </div>
              <h3 className="font-display font-semibold text-lg text-white mb-1">{p.title}</h3>
              <div className="flex items-center gap-4 text-sm text-ink-400 mb-3">
                <span className="flex items-center gap-1"><BookOpen size={14} /> {p.courses} courses</span>
                <span className="flex items-center gap-1"><Clock size={14} /> {p.hours}h</span>
              </div>
              <ProgressBar value={p.progress} />
              <div className="flex justify-between mt-2">
                <span className="text-sm text-ink-400">{p.progress}% complete</span>
                <button className="text-sm text-space-300 hover:text-space-200 flex items-center gap-1">
                  {t('common.continue')} <ChevronRight size={14} />
                </button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <>
          <div className="relative mb-6">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-400" />
            <input placeholder={t('common.search')} className="input-field pl-9 max-w-md" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {loading ? (
              <div className="col-span-full flex justify-center py-12">
                <div className="w-8 h-8 rounded-full border-2 border-space-400 border-t-transparent animate-spin" />
              </div>
            ) : (
              displayCourses.map((c) => (
              <Card key={c.title} className="group cursor-pointer hover:border-space-400/40 transition-all" >
                <div onClick={() => setSelectedCourse(c)}>
                  <div className={`h-36 rounded-xl bg-gradient-to-br ${c.thumb} relative overflow-hidden mb-4`}>
                    <div className="absolute inset-0 bg-black/20" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center">
                        <Play size={20} className="text-white ml-0.5" fill="white" />
                      </div>
                    </div>
                    <div className="absolute top-3 left-3">
                      <Badge color="space">{c.level}</Badge>
                    </div>
                  </div>
                  <h3 className="font-medium text-white mb-1 line-clamp-1">{c.title}</h3>
                  <p className="text-xs text-ink-400 mb-3">{c.path}</p>
                  <div className="flex items-center justify-between text-xs text-ink-400">
                    <span className="flex items-center gap-1"><Clock size={12} /> {c.duration}</span>
                    <span className="flex items-center gap-1"><Star size={12} className="text-amber-400" /> {c.rating}</span>
                    <span className="flex items-center gap-1"><Users size={12} /> {c.students}</span>
                  </div>
                  {c.progress > 0 && (
                    <div className="mt-3">
                      <ProgressBar value={c.progress} />
                      <p className="text-xs text-aqua-300 mt-1">{c.progress}% complete</p>
                    </div>
                  )}
                </div>
              </Card>
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
}
