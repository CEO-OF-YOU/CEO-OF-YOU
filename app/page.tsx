'use client';

import Image from 'next/image';
import { TrendingUp, Target, CheckSquare, Flame, BarChart3 } from 'lucide-react';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar, PieChart, Pie, Cell
} from 'recharts';

const revenue = [
  { m: 'May', v: 3000 }, { m: 'Jun', v: 4200 }, { m: 'Jul', v: 4800 },
  { m: 'Aug', v: 5200 }, { m: 'Sep', v: 6100 }, { m: 'Oct', v: 6400 },
];
const habitStreaks = [
  { name: 'Workout', v: 18 }, { name: 'Deep Work', v: 12 }, { name: 'Read', v: 9 }
];
const progress = [
  { name: 'Goals', v: 3 }, { name: 'Projects', v: 3 }, { name: 'Tasks', v: 24 },
];

const donutColors = ['#2234a6', '#ff5ca8', '#ffa65c'];

export default function Page(){
  return (
    <div className="space-y-6">
      {/* Top: Profile card + KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card md:col-span-2 flex items-center gap-4">
          <div className="relative w-16 h-16 rounded-2xl overflow-hidden ring-2 ring-white/10">
            <Image src="/avatar.jpg" alt="Your photo" fill sizes="64px" />
          </div>
          <div className="flex-1">
            <h1 className="text-xl font-semibold tracking-tight">Your Command Center</h1>
            <p className="text-white/60 -mt-0.5">Be the CEO of You. Plan like a founder. Execute like a company.</p>
          </div>
          <button className="btn">Quick Add</button>
        </div>

        <div className="card grid grid-cols-3 gap-3">
          <div className="stat"><span className="label">Goals</span><span className="value">3</span></div>
          <div className="stat"><span className="label">Projects</span><span className="value">3</span></div>
          <div className="stat"><span className="label">Tasks</span><span className="value">24</span></div>
          <div className="stat"><span className="label">Habits</span><span className="value">3</span></div>
          <div className="stat"><span className="label">Content</span><span className="value">7</span></div>
          <div className="stat"><span className="label">Focus</span><span className="value">Q4</span></div>
        </div>
      </div>

      {/* Middle: Revenue area chart + Streaks bar chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card lg:col-span-2">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2"><TrendingUp className="w-4 h-4 text-brand" /><h2 className="font-medium">Monthly Revenue</h2></div>
            <span className="pill">$6,400 this month</span>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenue}>
                <defs>
                  <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2234a6" stopOpacity={0.9}/>
                    <stop offset="95%" stopColor="#2234a6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.06)" />
                <XAxis dataKey="m" stroke="rgba(255,255,255,.5)" />
                <YAxis stroke="rgba(255,255,255,.5)" />
                <Tooltip contentStyle={{ background: '#101428', border:'1px solid rgba(255,255,255,.08)', borderRadius: '10px', color: 'white' }}/>
                <Area type="monotone" dataKey="v" stroke="#2234a6" fill="url(#grad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2"><Flame className="w-4 h-4 text-brand" /><h2 className="font-medium">Habit Streaks</h2></div>
            <span className="pill">Last 30 days</span>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={habitStreaks}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,.06)" />
                <XAxis dataKey="name" stroke="rgba(255,255,255,.5)" />
                <YAxis stroke="rgba(255,255,255,.5)" />
                <Tooltip contentStyle={{ background: '#101428', border:'1px solid rgba(255,255,255,.08)', borderRadius: '10px', color: 'white' }}/>
                <Bar dataKey="v" radius={[6,6,0,0]} fill="#ff5ca8" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom: Progress donut + Mini cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="card flex flex-col items-center justify-center">
          <div className="flex items-center gap-2 mb-2"><BarChart3 className="w-4 h-4 text-brand" /><h2 className="font-medium">Workspace Mix</h2></div>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={progress} dataKey="v" nameKey="name" innerRadius={55} outerRadius={80} paddingAngle={3}>
                  {progress.map((_, i) => <Cell key={i} fill={['#2234a6','#ff5ca8','#ffa65c'][i % 3]} />)}
                </Pie>
                <Tooltip contentStyle={{ background: '#101428', border:'1px solid rgba(255,255,255,.08)', borderRadius: '10px', color: 'white' }}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card-ghost">
          <div className="flex items-center gap-2 mb-2"><Target className="w-4 h-4 text-brand" /><h2 className="font-medium">Top Goal</h2></div>
          <p className="text-white/70">Q4: Launch Personal Brand v1</p>
          <div className="mt-3 h-2 rounded-full bg-white/10">
            <div className="h-2 rounded-full bg-brand" style={{ width: '36%' }} />
          </div>
          <p className="text-white/50 text-sm mt-1">36% complete</p>
        </div>

        <div className="card-ghost">
          <div className="flex items-center gap-2 mb-2"><CheckSquare className="w-4 h-4 text-brand" /><h2 className="font-medium">Next 3 Tasks</h2></div>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center justify-between"><span>Design landing hero</span><span className="pill">Today</span></li>
            <li className="flex items-center justify-between"><span>Set up UI blocks</span><span className="pill">+2 days</span></li>
            <li className="flex items-center justify-between"><span>Buy kettlebells</span><span className="pill">+3 days</span></li>
          </ul>
        </div>
      </div>
    </div>
  );
}
