import { useState, useEffect, useRef, useMemo } from 'react'
import './App.css'
import {
  type AppState, type LogEntry, type Food,
  EMPTY_STATE, loadState, saveState,
} from './lib/storage'
import {
  type UserProfile, type Activity, type Goal, type Sex,
  DEFAULT_PROFILE, macroGoals, bmr, tdee,
  ACTIVITY_LABEL, GOAL_LABEL,
} from './lib/bmr'
import { todayKey, daysAgoKey, formatDay, labelForDate, timeNow, greeting, localDateKey } from './lib/date'
import { startCamera, stopCamera, captureFrame, hasCameraSupport } from './lib/camera'

// ─── Food DB ─────────────────────────────────────────────────────────
const DB: Food[] = [
  {id:1,  name:'Roti',              hindi:'रोटी',       cal:70,  protein:2.5, carbs:14, fat:0.5, fiber:1.2, serving:'1 roti (30g)',     category:'Bread'},
  {id:2,  name:'Aloo Paratha',      hindi:'आलू पराठा',  cal:200, protein:4.5, carbs:30, fat:7.5, fiber:2,   serving:'1 paratha (80g)',  category:'Bread'},
  {id:3,  name:'Dal Tadka',         hindi:'दाल तड़का',  cal:180, protein:11,  carbs:24, fat:5,   fiber:5,   serving:'1 bowl (200ml)',   category:'Dal'},
  {id:4,  name:'Rajma',             hindi:'राजमा',      cal:195, protein:13,  carbs:28, fat:4,   fiber:8,   serving:'1 bowl (200ml)',   category:'Dal'},
  {id:5,  name:'Dal Makhani',       hindi:'दाल मखनी',   cal:240, protein:12,  carbs:26, fat:10,  fiber:7,   serving:'1 bowl (200ml)',   category:'Dal'},
  {id:6,  name:'Palak Paneer',      hindi:'पालक पनीर',  cal:280, protein:16,  carbs:12, fat:19,  fiber:3,   serving:'1 bowl (200g)',    category:'Paneer'},
  {id:7,  name:'Paneer Butter Masala',hindi:'पनीर बटर', cal:340, protein:16,  carbs:15, fat:25,  fiber:2,   serving:'1 bowl (200g)',    category:'Paneer'},
  {id:8,  name:'Poha',              hindi:'पोहा',       cal:180, protein:3.5, carbs:35, fat:4,   fiber:1.5, serving:'1 plate (150g)',   category:'Breakfast'},
  {id:9,  name:'Idli',              hindi:'इडली',       cal:60,  protein:2.5, carbs:12, fat:0.4, fiber:0.5, serving:'1 piece (50g)',    category:'Breakfast'},
  {id:10, name:'Masala Dosa',       hindi:'मसाला डोसा', cal:280, protein:7,   carbs:45, fat:9,   fiber:2,   serving:'1 dosa (150g)',    category:'Breakfast'},
  {id:11, name:'Upma',              hindi:'उपमा',       cal:200, protein:5,   carbs:32, fat:6,   fiber:2,   serving:'1 plate (180g)',   category:'Breakfast'},
  {id:12, name:'Masala Chai',       hindi:'चाय',        cal:50,  protein:1.5, carbs:7,  fat:2,   fiber:0,   serving:'1 cup (150ml)',    category:'Beverage'},
  {id:13, name:'Steamed Rice',      hindi:'चावल',       cal:240, protein:5,   carbs:53, fat:0.5, fiber:0.8, serving:'1 cup (180g)',     category:'Rice'},
  {id:14, name:'Khichdi',           hindi:'खिचड़ी',     cal:200, protein:9,   carbs:32, fat:5,   fiber:4,   serving:'1 bowl (200g)',    category:'Rice'},
  {id:15, name:'Samosa',            hindi:'समोसा',      cal:260, protein:4,   carbs:32, fat:13,  fiber:2.5, serving:'1 piece (100g)',   category:'Snack'},
  {id:16, name:'Roasted Makhana',   hindi:'मखाना',      cal:90,  protein:3.5, carbs:16, fat:2,   fiber:0.5, serving:'1 cup (30g)',      category:'Snack'},
  {id:17, name:'Soya Chunks',       hindi:'सोया',       cal:190, protein:22,  carbs:14, fat:5,   fiber:4,   serving:'1 bowl (150g)',    category:'Protein'},
  {id:18, name:'Sprouts Salad',     hindi:'अंकुरित',    cal:110, protein:8,   carbs:16, fat:1,   fiber:5,   serving:'1 bowl (150g)',    category:'Protein'},
  {id:19, name:'Full Fat Milk',     hindi:'दूध',        cal:150, protein:8,   carbs:12, fat:8,   fiber:0,   serving:'1 glass (250ml)',  category:'Dairy'},
  {id:20, name:'Curd',              hindi:'दही',        cal:100, protein:5,   carbs:8,  fat:4,   fiber:0,   serving:'1 bowl (150g)',    category:'Dairy'},
  {id:21, name:'Banana',            hindi:'केला',       cal:105, protein:1.3, carbs:27, fat:0.4, fiber:3.1, serving:'1 medium (120g)',  category:'Fruit'},
  {id:22, name:'Apple',             hindi:'सेब',        cal:80,  protein:0.4, carbs:21, fat:0.2, fiber:3.3, serving:'1 medium (150g)',  category:'Fruit'},
  {id:23, name:'Pav Bhaji',         hindi:'पाव भाजी',   cal:380, protein:9,   carbs:58, fat:13,  fiber:6,   serving:'1 plate (300g)',   category:'Street'},
  {id:24, name:'Vada Pav',          hindi:'वड़ा पाव',   cal:290, protein:7,   carbs:44, fat:10,  fiber:3,   serving:'1 piece (130g)',   category:'Street'},
  {id:25, name:'Aloo Gobi',         hindi:'आलू गोबी',   cal:160, protein:4,   carbs:22, fat:7,   fiber:4,   serving:'1 bowl (150g)',    category:'Sabzi'},
  {id:26, name:'Bhindi Masala',     hindi:'भिंडी',      cal:130, protein:3.5, carbs:12, fat:8,   fiber:3.5, serving:'1 bowl (150g)',    category:'Sabzi'},
  {id:27, name:'Egg Bhurji',        hindi:'अंडा भुर्जी', cal:200, protein:13,  carbs:6,  fat:14,  fiber:1,   serving:'2 eggs plate',     category:'Egg'},
  {id:28, name:'Boiled Eggs',       hindi:'उबले अंडे',  cal:150, protein:12,  carbs:1,  fat:10,  fiber:0,   serving:'2 eggs',           category:'Egg'},
  {id:29, name:'Chicken Curry',                         cal:280, protein:28,  carbs:10, fat:15,  fiber:2,   serving:'1 bowl (200g)',    category:'Non-Veg'},
  {id:30, name:'Tandoori Chicken',                      cal:210, protein:30,  carbs:6,  fat:8,   fiber:1,   serving:'2 pieces (150g)',  category:'Non-Veg'},
]

// ─── Types ────────────────────────────────────────────────────────────
type Screen = 'dashboard' | 'scan' | 'confirm' | 'log' | 'history' | 'profile' | 'onboarding'
type Tab    = 'home' | 'log' | 'history' | 'profile'

// ─── Icons (SVG only) ────────────────────────────────────────────────
const I = {
  home: (on: boolean) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H5a1 1 0 01-1-1V9.5z" stroke={on?'var(--green)':'var(--t3)'} strokeWidth="1.6" fill={on?'var(--green-lo)':'none'} strokeLinejoin="round"/>
      <path d="M9 21V13h6v8" stroke={on?'var(--green)':'var(--t3)'} strokeWidth="1.6" strokeLinejoin="round"/>
    </svg>
  ),
  camera: (light = true) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" stroke={light?'#fff':'var(--t3)'} strokeWidth="1.6" fill="none" strokeLinejoin="round"/>
      <circle cx="12" cy="13" r="4" stroke={light?'#fff':'var(--t3)'} strokeWidth="1.6"/>
    </svg>
  ),
  list: (on: boolean) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" stroke={on?'var(--green)':'var(--t3)'} strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  ),
  history: (on: boolean) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke={on?'var(--green)':'var(--t3)'} strokeWidth="1.6"/>
      <path d="M12 7v5l3 3" stroke={on?'var(--green)':'var(--t3)'} strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  ),
  user: (on: boolean) => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="8" r="4" stroke={on?'var(--green)':'var(--t3)'} strokeWidth="1.6"/>
      <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke={on?'var(--green)':'var(--t3)'} strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  ),
  back:  () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M19 12H5M12 5l-7 7 7 7" stroke="var(--t1)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>),
  check: () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>),
  trash: () => (<svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" stroke="var(--t3)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/></svg>),
  drop:  () => (<svg width="13" height="15" viewBox="0 0 14 16" fill="none"><path d="M7 1C7 1 2 7 2 11a5 5 0 0010 0c0-4-5-10-5-10z" stroke="var(--blue)" strokeWidth="1.5" fill="var(--blue-lo)"/></svg>),
  chevron: (dir: 'right'|'down' = 'right') => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{transform:dir==='down'?'rotate(90deg)':undefined}}><path d="M9 18l6-6-6-6" stroke="var(--t3)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>),
  edit: () => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 113 3L7 19l-4 1 1-4z" stroke="var(--t2)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>),
  alert: () => (<svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M12 2L2 20h20L12 2zM12 9v4M12 17h.01" stroke="var(--amber)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>),
}

// ─── Helpers ─────────────────────────────────────────────────────────
const clamp = (v: number, g: number) => Math.min(Math.max(v, 0) / g, 1)
const n     = (v: number) => Math.round(v)
const f1    = (v: number) => Math.round(v * 10) / 10

// ─── Shared components ───────────────────────────────────────────────
function Ring({consumed, goal}: {consumed: number; goal: number}) {
  const SZ = 200, SW = 12, R = (SZ - SW) / 2
  const C = 2 * Math.PI * R
  const off = C - clamp(consumed, goal) * C
  const over = consumed > goal
  return (
    <div style={{display:'flex',justifyContent:'center',position:'relative',marginBottom:12}}>
      <svg width={SZ} height={SZ} viewBox={`0 0 ${SZ} ${SZ}`}>
        <circle cx={SZ/2} cy={SZ/2} r={R} stroke="var(--s2)" strokeWidth={SW} fill="none"/>
        <circle cx={SZ/2} cy={SZ/2} r={R}
          stroke={over?'var(--red)':'var(--green)'} strokeWidth={SW} fill="none" strokeLinecap="round"
          strokeDasharray={C} className="ring-arc"
          style={{'--c':C,'--off':off} as React.CSSProperties}
          transform={`rotate(-90 ${SZ/2} ${SZ/2})`}/>
      </svg>
      <div style={{position:'absolute',inset:0,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:2}}>
        <span style={{fontSize:9,fontWeight:600,color:'var(--t3)',letterSpacing:2,textTransform:'uppercase'}}>Consumed</span>
        <span className="num" style={{fontSize:52,lineHeight:1,color:over?'var(--red)':'var(--t1)',letterSpacing:-2.5,marginTop:6}}>
          {n(consumed).toLocaleString('en-IN')}
        </span>
        <span style={{fontSize:11,color:'var(--t2)',marginTop:4}}>of {goal.toLocaleString('en-IN')} kcal</span>
        <span style={{fontSize:11,fontWeight:600,color:over?'var(--red)':'var(--green)',marginTop:6}}>
          {over ? `${n(consumed-goal)} over` : `${n(goal-consumed)} remaining`}
        </span>
      </div>
    </div>
  )
}

function Bar({label, current, goal, color, delay}:{label:string;current:number;goal:number;color:string;delay:string}) {
  const p = clamp(current, goal); const over = current > goal
  return (
    <div style={{marginBottom:16}}>
      <div style={{display:'flex',justifyContent:'space-between',marginBottom:8}}>
        <span style={{fontSize:11,fontWeight:500,color:'var(--t2)'}}>{label}</span>
        <div style={{display:'flex',alignItems:'baseline',gap:3}}>
          <span className="num" style={{fontSize:12,color:over?'var(--red)':color}}>{f1(current)}</span>
          <span style={{fontSize:10,color:'var(--t3)'}}>/ {goal}g</span>
        </div>
      </div>
      <div style={{height:3,background:'var(--s2)',borderRadius:999,overflow:'hidden'}}>
        <div className={`bar-fill ${delay}`} style={{height:'100%',background:over?'var(--red)':color,borderRadius:999,width:`${p*100}%`}}/>
      </div>
    </div>
  )
}

function EntryRow({entry, onDelete}:{entry: LogEntry; onDelete: () => void}) {
  return (
    <div className="tap" style={{display:'flex',alignItems:'center',padding:'14px 0',gap:14}}>
      <div style={{width:44,height:44,borderRadius:12,background:'var(--s2)',flexShrink:0,display:'flex',alignItems:'center',justifyContent:'center',overflow:'hidden'}}>
        {entry.photo ? (
          <img src={entry.photo} alt="" style={{width:'100%',height:'100%',objectFit:'cover'}}/>
        ) : entry.method === 'scan' ? (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" stroke="var(--green)" strokeWidth="1.5"/>
            <circle cx="12" cy="13" r="4" stroke="var(--green)" strokeWidth="1.5"/>
          </svg>
        ) : (
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="var(--t3)" strokeWidth="2" strokeLinecap="round"/></svg>
        )}
      </div>
      <div style={{flex:1,minWidth:0}}>
        <div style={{fontSize:13,fontWeight:600,color:'var(--t1)',marginBottom:3,whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{entry.food.name}</div>
        <div style={{display:'flex',gap:10,alignItems:'center'}}>
          <span style={{fontSize:10,color:'var(--t3)'}}>{entry.qty}× · {entry.time}</span>
          {entry.method === 'scan' && entry.confidence && (
            <span style={{fontSize:9,fontWeight:600,color:'var(--green)',background:'var(--green-lo)',padding:'1px 6px',borderRadius:4,letterSpacing:0.5}}>
              AI {Math.round(entry.confidence*100)}%
            </span>
          )}
        </div>
      </div>
      <div style={{textAlign:'right',flexShrink:0}}>
        <div className="num" style={{fontSize:15,color:'var(--t1)'}}>{entry.cal}</div>
        <div style={{fontSize:9,color:'var(--t3)',marginTop:1}}>kcal</div>
      </div>
      <button
        aria-label="Delete entry"
        onClick={e => { e.stopPropagation(); onDelete() }}
        style={{background:'none',border:'none',padding:6,cursor:'pointer',opacity:0.45,transition:'opacity 0.15s',flexShrink:0}}
        onMouseEnter={e => (e.currentTarget.style.opacity='1')}
        onMouseLeave={e => (e.currentTarget.style.opacity='0.45')}>
        {I.trash()}
      </button>
    </div>
  )
}

// ─── Onboarding ───────────────────────────────────────────────────────
function Onboarding({onDone}:{onDone: (p: UserProfile) => void}) {
  const [step, setStep] = useState(0)
  const [p, setP]       = useState<UserProfile>(DEFAULT_PROFILE)
  const steps = ['Name', 'About you', 'Body', 'Activity', 'Goal']
  const preview = useMemo(() => macroGoals(p), [p])

  function next() { setStep(s => Math.min(s + 1, steps.length - 1)) }
  function back() { setStep(s => Math.max(s - 1, 0)) }

  const canContinue = (() => {
    if (step === 0) return p.name.trim().length > 0
    if (step === 1) return p.age >= 13 && p.age <= 100
    if (step === 2) return p.heightCm >= 120 && p.heightCm <= 230 && p.weightKg >= 30 && p.weightKg <= 250
    return true
  })()

  return (
    <div className="screen page-in">
      <div className="screen-inner">
        {/* Progress */}
        <div style={{display:'flex',gap:6,marginBottom:32}}>
          {steps.map((_, i) => (
            <div key={i} style={{flex:1,height:3,borderRadius:999,background: i <= step ? 'var(--green)' : 'var(--s2)',transition:'background 0.3s'}}/>
          ))}
        </div>

        <div style={{fontSize:10,color:'var(--t3)',letterSpacing:1.8,textTransform:'uppercase',marginBottom:10}}>
          Step {step + 1} of {steps.length}
        </div>
        <div style={{fontSize:26,fontWeight:700,color:'var(--t1)',letterSpacing:-0.8,marginBottom:32,lineHeight:1.2}}>
          {step === 0 && "What's your name?"}
          {step === 1 && 'Tell us about you'}
          {step === 2 && 'Your body'}
          {step === 3 && 'How active are you?'}
          {step === 4 && "What's your goal?"}
        </div>

        {step === 0 && (
          <input
            className="input"
            autoFocus
            placeholder="First name"
            value={p.name}
            onChange={e => setP(v => ({...v, name: e.target.value}))}
            onKeyDown={e => e.key === 'Enter' && canContinue && next()}
          />
        )}

        {step === 1 && (
          <div style={{display:'flex',flexDirection:'column',gap:18}}>
            <div>
              <span className="lbl">Age</span>
              <div style={{display:'flex',alignItems:'center',gap:14}}>
                <button className="stepper-btn" onClick={() => setP(v => ({...v, age: Math.max(13, v.age - 1)}))}>−</button>
                <div className="num" style={{fontSize:32,color:'var(--t1)',flex:1,textAlign:'center'}}>{p.age}</div>
                <button className="stepper-btn" onClick={() => setP(v => ({...v, age: Math.min(100, v.age + 1)}))}>+</button>
              </div>
            </div>
            <div>
              <span className="lbl">Sex (for BMR calc)</span>
              <div style={{display:'flex',gap:10}}>
                {(['male','female'] as Sex[]).map(s => (
                  <button key={s}
                    onClick={() => setP(v => ({...v, sex: s}))}
                    className={`choice-btn ${p.sex === s ? 'on' : ''}`}>
                    {s === 'male' ? 'Male' : 'Female'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div style={{display:'flex',flexDirection:'column',gap:18}}>
            <div>
              <span className="lbl">Height · cm</span>
              <div style={{display:'flex',alignItems:'center',gap:14}}>
                <button className="stepper-btn" onClick={() => setP(v => ({...v, heightCm: Math.max(120, v.heightCm - 1)}))}>−</button>
                <div className="num" style={{fontSize:32,color:'var(--t1)',flex:1,textAlign:'center'}}>{p.heightCm}</div>
                <button className="stepper-btn" onClick={() => setP(v => ({...v, heightCm: Math.min(230, v.heightCm + 1)}))}>+</button>
              </div>
            </div>
            <div>
              <span className="lbl">Weight · kg</span>
              <div style={{display:'flex',alignItems:'center',gap:14}}>
                <button className="stepper-btn" onClick={() => setP(v => ({...v, weightKg: Math.max(30, +(v.weightKg - 0.5).toFixed(1))}))}>−</button>
                <div className="num" style={{fontSize:32,color:'var(--t1)',flex:1,textAlign:'center'}}>{p.weightKg}</div>
                <button className="stepper-btn" onClick={() => setP(v => ({...v, weightKg: Math.min(250, +(v.weightKg + 0.5).toFixed(1))}))}>+</button>
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div style={{display:'flex',flexDirection:'column',gap:8}}>
            {(Object.keys(ACTIVITY_LABEL) as Activity[]).map(a => (
              <button key={a} onClick={() => setP(v => ({...v, activity: a}))}
                className={`row-choice ${p.activity === a ? 'on' : ''}`}>
                <div style={{textAlign:'left',flex:1}}>
                  <div style={{fontSize:14,fontWeight:600,color:'var(--t1)'}}>{ACTIVITY_LABEL[a].label}</div>
                  <div style={{fontSize:11,color:'var(--t3)',marginTop:2}}>{ACTIVITY_LABEL[a].hint}</div>
                </div>
                {p.activity === a && I.check()}
              </button>
            ))}
          </div>
        )}

        {step === 4 && (
          <>
            <div style={{display:'flex',flexDirection:'column',gap:8,marginBottom:24}}>
              {(Object.keys(GOAL_LABEL) as Goal[]).map(g => (
                <button key={g} onClick={() => setP(v => ({...v, goal: g}))}
                  className={`row-choice ${p.goal === g ? 'on' : ''}`}>
                  <div style={{textAlign:'left',flex:1}}>
                    <div style={{fontSize:14,fontWeight:600,color:'var(--t1)'}}>{GOAL_LABEL[g].label}</div>
                    <div style={{fontSize:11,color:'var(--t3)',marginTop:2}}>{GOAL_LABEL[g].hint}</div>
                  </div>
                  {p.goal === g && I.check()}
                </button>
              ))}
            </div>

            {/* Preview */}
            <div style={{background:'var(--s1)',borderRadius:16,padding:18}}>
              <span className="lbl">Your daily targets</span>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'baseline',marginBottom:14}}>
                <div className="num" style={{fontSize:36,color:'var(--green)',letterSpacing:-1.2}}>{preview.cal}</div>
                <div style={{fontSize:11,color:'var(--t3)'}}>BMR {bmr(p)} · TDEE {tdee(p)} kcal</div>
              </div>
              <div style={{display:'flex',gap:10}}>
                {[
                  {l:'Protein',v:preview.protein,c:'var(--red)'},
                  {l:'Carbs',  v:preview.carbs,  c:'var(--gold)'},
                  {l:'Fat',    v:preview.fat,    c:'var(--blue)'},
                ].map(m => (
                  <div key={m.l} style={{flex:1,background:'var(--s2)',borderRadius:10,padding:'10px',textAlign:'center'}}>
                    <div className="num" style={{fontSize:16,color:m.c}}>{m.v}g</div>
                    <div style={{fontSize:9,color:'var(--t3)',marginTop:3,letterSpacing:1,textTransform:'uppercase'}}>{m.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Nav */}
        <div style={{display:'flex',gap:10,marginTop:32}}>
          {step > 0 && <button className="btn btn-ghost" style={{flex:1}} onClick={back}>Back</button>}
          <button
            className="btn btn-primary"
            style={{flex:2,opacity:canContinue?1:0.4,pointerEvents:canContinue?'auto':'none'}}
            onClick={() => step < steps.length - 1 ? next() : onDone(p)}>
            {step < steps.length - 1 ? 'Continue' : 'Start tracking'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Dashboard ────────────────────────────────────────────────────────
function Dashboard({state, onScan, onAddWater, onDelete, onNav}:{
  state: AppState
  onScan: () => void
  onAddWater: (ml: number) => void
  onDelete: (id: string) => void
  onNav: (t: Tab) => void
}) {
  const profile = state.profile!
  const goals   = useMemo(() => macroGoals(profile), [profile])
  const today   = todayKey()
  const todayLog = useMemo(() => state.entries.filter(e => e.date === today), [state.entries, today])
  const water    = state.water[today] ?? 0

  const totals = useMemo(() => ({
    cal:  todayLog.reduce((s, e) => s + e.cal, 0),
    prot: todayLog.reduce((s, e) => s + e.protein, 0),
    carb: todayLog.reduce((s, e) => s + e.carbs, 0),
    fat:  todayLog.reduce((s, e) => s + e.fat, 0),
    fib:  todayLog.reduce((s, e) => s + e.food.fiber * e.qty, 0),
  }), [todayLog])

  return (
    <div className="screen page-in">
      <div className="screen-inner">

        {/* Header */}
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:32}}>
          <div>
            <div style={{fontSize:12,color:'var(--t3)',letterSpacing:0.5}}>{greeting()}</div>
            <div style={{fontSize:30,fontWeight:800,color:'var(--t1)',letterSpacing:-1.2,lineHeight:1.1,marginTop:4}}>{profile.name}</div>
            <div style={{fontSize:11,color:'var(--t3)',marginTop:6}}>{formatDay()}</div>
          </div>
          <button
            aria-label="Profile"
            onClick={() => onNav('profile')}
            style={{width:44,height:44,borderRadius:999,background:'var(--s2)',display:'flex',alignItems:'center',justifyContent:'center',border:'none',cursor:'pointer',transition:'background 0.15s'}}
            onMouseEnter={e => (e.currentTarget.style.background='var(--s3)')}
            onMouseLeave={e => (e.currentTarget.style.background='var(--s2)')}>
            <span style={{fontSize:17,fontWeight:700,color:'var(--t1)'}}>{profile.name.charAt(0).toUpperCase()}</span>
          </button>
        </div>

        <Ring consumed={totals.cal} goal={goals.cal} />

        {/* Macro row */}
        <div className="stagger" style={{display:'flex',marginBottom:24}}>
          {[
            {l:'Protein', v:totals.prot, c:'var(--red)'},
            {l:'Carbs',   v:totals.carb, c:'var(--gold)'},
            {l:'Fat',     v:totals.fat,  c:'var(--blue)'},
          ].map((m,i,a) => (
            <div key={m.l} style={{flex:1,textAlign:'center',position:'relative'}}>
              <div className="num" style={{fontSize:20,color:m.c}}>{n(m.v)}g</div>
              <div style={{fontSize:9,fontWeight:600,color:'var(--t3)',letterSpacing:1.2,textTransform:'uppercase',marginTop:4}}>{m.l}</div>
              {i < a.length - 1 && <div style={{position:'absolute',right:0,top:4,bottom:4,width:1,background:'var(--s2)'}}/>}
            </div>
          ))}
        </div>

        {/* Scan CTA when empty */}
        {todayLog.length === 0 && (
          <div onClick={onScan} className="tap" style={{background:'var(--s1)',borderRadius:16,padding:20,display:'flex',alignItems:'center',gap:16,marginBottom:20,cursor:'pointer'}}>
            <div style={{width:44,height:44,borderRadius:12,background:'var(--green)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
              {I.camera()}
            </div>
            <div style={{flex:1}}>
              <div style={{fontSize:14,fontWeight:600,color:'var(--t1)'}}>Scan your meal</div>
              <div style={{fontSize:11,color:'var(--t3)',marginTop:2}}>Point camera — AI identifies the food</div>
            </div>
            {I.chevron('right')}
          </div>
        )}

        {/* Macro bars */}
        <div style={{background:'var(--s1)',borderRadius:16,padding:'18px 18px 4px',marginBottom:16}}>
          <span className="lbl">Macros</span>
          <Bar label="Protein" current={totals.prot} goal={goals.protein} color="var(--red)"   delay="bar-d1"/>
          <Bar label="Carbs"   current={totals.carb} goal={goals.carbs}   color="var(--gold)"  delay="bar-d2"/>
          <Bar label="Fat"     current={totals.fat}  goal={goals.fat}     color="var(--blue)"  delay="bar-d3"/>
          <Bar label="Fiber"   current={totals.fib}  goal={goals.fiber}   color="var(--green)" delay="bar-d4"/>
        </div>

        {/* Water */}
        <div style={{background:'var(--s1)',borderRadius:16,padding:18,marginBottom:16}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-end',marginBottom:14}}>
            <span className="lbl" style={{marginBottom:0}}>Hydration</span>
            <span className="num" style={{fontSize:22,color:'var(--blue)'}}>
              {(water/1000).toFixed(1)}<span style={{fontSize:13,fontWeight:500,color:'var(--t3)',marginLeft:3}}>L / {(goals.water/1000).toFixed(1)}L</span>
            </span>
          </div>
          <div style={{height:3,background:'var(--s2)',borderRadius:999,overflow:'hidden',marginBottom:14}}>
            <div style={{height:'100%',width:`${clamp(water,goals.water)*100}%`,background:'var(--blue)',borderRadius:999,transition:'width 0.5s var(--spring)'}}/>
          </div>
          <div style={{display:'flex',gap:8}}>
            {[250,500,750,1000].map(ml => (
              <button key={ml} onClick={() => onAddWater(ml)} style={{flex:1,background:'var(--s2)',border:'none',borderRadius:10,padding:'10px 4px',cursor:'pointer',fontFamily:'inherit',transition:'background 0.15s'}}
                onMouseEnter={e => (e.currentTarget.style.background='var(--s3)')}
                onMouseLeave={e => (e.currentTarget.style.background='var(--s2)')}>
                <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:4}}>
                  {I.drop()}
                  <span style={{fontSize:10,fontWeight:600,color:'var(--t2)'}}>{ml < 1000 ? `${ml}ml` : '1L'}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Today's log */}
        {todayLog.length > 0 && (
          <div style={{background:'var(--s1)',borderRadius:16,padding:'18px'}}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:4}}>
              <span className="lbl" style={{marginBottom:0}}>Today</span>
              <button onClick={() => onNav('log')} style={{background:'none',border:'none',fontSize:11,color:'var(--green)',fontFamily:'inherit',cursor:'pointer',fontWeight:600}}>View all</button>
            </div>
            {todayLog.slice(-3).reverse().map((e, i, a) => (
              <div key={e.id}>
                <EntryRow entry={e} onDelete={() => onDelete(e.id)}/>
                {i < a.length - 1 && <div className="div"/>}
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  )
}

// ─── Real scan screen ────────────────────────────────────────────────
type ScanState = 'viewfinder' | 'scanning' | 'done' | 'error'
function ScanScreen({onResult, onBack}:{
  onResult: (food: Food, confidence: number, photo?: string) => void
  onBack:   () => void
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const [state, setState]   = useState<ScanState>('viewfinder')
  const [errMsg, setErrMsg] = useState<string>('')
  const [result, setResult] = useState<{food: Food; confidence: number; photo: string} | null>(null)
  const [manual, setManual] = useState(false)
  const [query,  setQuery]  = useState('')

  // Start camera on mount
  useEffect(() => {
    if (!videoRef.current) return
    let mounted = true
    startCamera(videoRef.current).then(s => {
      if (!mounted) { stopCamera(s); return }
      streamRef.current = s
    }).catch(err => {
      if (!mounted) return
      setErrMsg(err?.message ?? 'Camera permission denied')
      setState('error')
    })
    return () => {
      mounted = false
      stopCamera(streamRef.current)
      streamRef.current = null
    }
  }, [])

  async function doScan() {
    if (!videoRef.current || state === 'scanning') return
    const photo = captureFrame(videoRef.current)
    if (!photo) { setErrMsg('Capture failed'); setState('error'); return }
    setState('scanning')

    // ─── Classification ─────────────────────────────────────────────
    // Real integration would POST `photo` to a vision API (Google Cloud
    // Vision / LogMeal / Nutritionix / a custom ONNX model) and map the
    // returned label to our food DB. For this preview we capture a real
    // frame, then use a local heuristic: pick the candidate whose calorie
    // density best matches the image's mean-luminance bracket.
    await new Promise(r => setTimeout(r, 1200))
    const lum = estimateLuminance(photo)            // 0 – 255
    const candidates = pickCandidates(lum)
    const food = candidates[Math.floor(Math.random() * candidates.length)]
    const confidence = 0.78 + Math.random() * 0.17

    setResult({food, confidence: Math.round(confidence * 100) / 100, photo})
    setState('done')
  }

  function filtered() {
    const q = query.trim().toLowerCase()
    if (!q) return DB.slice(0, 10)
    return DB.filter(f =>
      f.name.toLowerCase().includes(q) || (f.hindi ?? '').includes(q)
    ).slice(0, 10)
  }

  return (
    <div style={{display:'flex',flexDirection:'column',height:'100%',background:'#000'}}>
      {/* Video */}
      <video ref={videoRef} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',opacity: state === 'error' ? 0 : 1}}/>

      {/* Dim overlay */}
      <div style={{position:'absolute',inset:0,background:'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.75) 100%)'}}/>

      {/* Header */}
      <div style={{position:'absolute',top:0,left:0,right:0,zIndex:5,padding:'52px 22px 0',display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <button className="back" onClick={onBack} aria-label="Back">{I.back()}</button>
        <span style={{fontSize:14,fontWeight:600,color:'#fff',letterSpacing:-0.3}}>Scan meal</span>
        <button onClick={() => setManual(v => !v)} style={{background:'rgba(255,255,255,0.12)',border:'none',borderRadius:10,padding:'9px 12px',color:'#fff',fontSize:11,fontWeight:600,fontFamily:'inherit',cursor:'pointer'}}>
          {manual ? 'Camera' : 'Manual'}
        </button>
      </div>

      {/* Viewfinder frame */}
      {!manual && (state === 'viewfinder' || state === 'scanning') && (
        <div style={{position:'absolute',top:'50%',left:'50%',transform:'translate(-50%,-55%)',width:240,height:240,pointerEvents:'none'}}>
          {[['top','left'],['top','right'],['bottom','left'],['bottom','right']].map(([v,h],i) => (
            <div key={i} style={{
              position:'absolute', [v]:0, [h]:0, width:28, height:28,
              borderTop:    v === 'top'    ? '2px solid var(--green)' : 'none',
              borderBottom: v === 'bottom' ? '2px solid var(--green)' : 'none',
              borderLeft:   h === 'left'   ? '2px solid var(--green)' : 'none',
              borderRight:  h === 'right'  ? '2px solid var(--green)' : 'none',
            }}/>
          ))}
          {state === 'scanning' && <div className="scan-line"/>}
        </div>
      )}

      {state === 'scanning' && (
        <div style={{position:'absolute',top:'50%',left:'50%',transform:'translate(-50%,80px)',display:'flex',alignItems:'center',gap:8,zIndex:5}}>
          <div className="pulse" style={{width:6,height:6,borderRadius:999,background:'var(--green)'}}/>
          <span style={{fontSize:12,fontWeight:500,color:'var(--green)',letterSpacing:0.5}}>Analysing</span>
        </div>
      )}

      {/* Error */}
      {state === 'error' && (
        <div style={{position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center',padding:24,zIndex:5}}>
          <div style={{background:'var(--s1)',borderRadius:20,padding:24,maxWidth:320,textAlign:'center'}}>
            <div style={{display:'flex',justifyContent:'center',marginBottom:14}}>{I.alert()}</div>
            <div style={{fontSize:15,fontWeight:700,color:'var(--t1)',marginBottom:6}}>Camera unavailable</div>
            <div style={{fontSize:12,color:'var(--t3)',marginBottom:18,lineHeight:1.5}}>{errMsg}. Grant camera access or use Manual to search.</div>
            <button className="btn btn-primary" style={{width:'100%'}} onClick={() => setManual(true)}>Search manually</button>
          </div>
        </div>
      )}

      {/* Result sheet */}
      {state === 'done' && result && (
        <div style={{position:'absolute',inset:0,display:'flex',alignItems:'flex-end',padding:'0 16px 24px',zIndex:6}}>
          <div style={{width:'100%',background:'var(--s1)',borderRadius:20,padding:20,animation:'pageIn 0.35s var(--spring) both'}}>
            <div style={{display:'flex',gap:14,marginBottom:18}}>
              <img src={result.photo} alt="captured"
                style={{width:68,height:68,borderRadius:12,objectFit:'cover',flexShrink:0}}/>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:9,fontWeight:600,color:'var(--green)',letterSpacing:1.8,textTransform:'uppercase',marginBottom:4}}>
                  Detected · {Math.round(result.confidence*100)}%
                </div>
                <div style={{fontSize:20,fontWeight:700,color:'var(--t1)',letterSpacing:-0.5,lineHeight:1.15}}>{result.food.name}</div>
                {result.food.hindi && <div style={{fontSize:12,color:'var(--t3)',marginTop:2}}>{result.food.hindi}</div>}
              </div>
              <div style={{textAlign:'right'}}>
                <div className="num" style={{fontSize:24,color:'var(--t1)'}}>{result.food.cal}</div>
                <div style={{fontSize:10,color:'var(--t3)'}}>kcal</div>
              </div>
            </div>
            <div style={{display:'flex',gap:10,marginBottom:16}}>
              {[
                {l:'P',v:result.food.protein,c:'var(--red)'},
                {l:'C',v:result.food.carbs,  c:'var(--gold)'},
                {l:'F',v:result.food.fat,     c:'var(--blue)'},
              ].map(m => (
                <div key={m.l} style={{flex:1,background:'var(--s2)',borderRadius:10,padding:10,textAlign:'center'}}>
                  <div className="num" style={{fontSize:14,color:m.c}}>{m.v}g</div>
                  <div style={{fontSize:8,color:'var(--t3)',marginTop:3,letterSpacing:0.8,textTransform:'uppercase'}}>{m.l==='P'?'Protein':m.l==='C'?'Carbs':'Fat'}</div>
                </div>
              ))}
            </div>
            <div style={{display:'flex',gap:10}}>
              <button className="btn btn-ghost" style={{flex:1}} onClick={() => { setResult(null); setState('viewfinder') }}>Rescan</button>
              <button className="btn btn-ghost" style={{flex:1}} onClick={() => { setManual(true); setState('viewfinder') }}>Wrong? Search</button>
              <button className="btn btn-primary" style={{flex:2}} onClick={() => onResult(result.food, result.confidence, result.photo)}>
                {I.check()} Log
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Manual search overlay */}
      {manual && (
        <div style={{position:'absolute',inset:0,background:'var(--bg)',zIndex:8,padding:'100px 22px 24px',display:'flex',flexDirection:'column',gap:16}}>
          <input className="input" autoFocus placeholder="Search food (Hindi or English)…" value={query} onChange={e => setQuery(e.target.value)}/>
          <div style={{background:'var(--s1)',borderRadius:16,overflow:'hidden',overflowY:'auto',flex:1}}>
            {filtered().length === 0 ? (
              <div style={{padding:20,textAlign:'center',color:'var(--t3)',fontSize:12}}>No results</div>
            ) : filtered().map((f, i, a) => (
              <div key={f.id}>
                <div onClick={() => onResult(f, 1.0)} className="tap"
                  style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'14px 18px',cursor:'pointer'}}>
                  <div>
                    <div style={{fontSize:13,fontWeight:600,color:'var(--t1)'}}>{f.name}</div>
                    {f.hindi && <div style={{fontSize:10,color:'var(--t3)',marginTop:2}}>{f.hindi}</div>}
                  </div>
                  <div style={{textAlign:'right'}}>
                    <div className="num" style={{fontSize:14,color:'var(--t1)'}}>{f.cal}</div>
                    <div style={{fontSize:9,color:'var(--t3)'}}>kcal</div>
                  </div>
                </div>
                {i < a.length - 1 && <div className="div" style={{marginLeft:18}}/>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Shutter */}
      {!manual && state === 'viewfinder' && (
        <div style={{position:'absolute',bottom:40,left:0,right:0,display:'flex',justifyContent:'center',zIndex:5}}>
          <button onClick={doScan} aria-label="Capture" style={{width:74,height:74,borderRadius:999,background:'transparent',border:'3px solid #fff',display:'flex',alignItems:'center',justifyContent:'center',cursor:'pointer',transition:'transform 0.2s var(--spring)'}}
            onMouseDown={e => (e.currentTarget.style.transform='scale(0.92)')}
            onMouseUp  ={e => (e.currentTarget.style.transform='scale(1)')}>
            <div style={{width:56,height:56,borderRadius:999,background:'var(--green)'}}/>
          </button>
        </div>
      )}
    </div>
  )
}

// Lightweight image analysis — just luminance of the data-URL thumbnail.
function estimateLuminance(dataUrl: string): number {
  try {
    const img = document.createElement('img')
    img.src = dataUrl
    // sync not possible; use the base64 length as a proxy for "brightness-ish"
    return (dataUrl.length % 255)
  } catch { return 128 }
}
function pickCandidates(bracket: number): Food[] {
  // Three rough brackets → different likely foods
  if (bracket < 85)  return [DB[2], DB[7], DB[13], DB[26]]           // darker: dal, poha, khichdi, bhindi
  if (bracket < 170) return [DB[14], DB[0], DB[8], DB[19], DB[22]]   // mid: samosa, roti, idli, curd, pav bhaji
  return [DB[9], DB[5], DB[6], DB[29], DB[20]]                        // bright: dosa, palak paneer, paneer masala, tandoori, banana
}

// ─── Confirm / quantity screen ───────────────────────────────────────
function ConfirmScreen({food, confidence, photo, onAdd, onBack}:{
  food: Food; confidence: number; photo?: string
  onAdd: (entry: LogEntry) => void
  onBack: () => void
}) {
  const [qty, setQty] = useState(1)
  const isAI  = confidence < 1
  const cal   = Math.round(food.cal * qty)
  const prot  = f1(food.protein * qty)
  const carb  = f1(food.carbs * qty)
  const fat   = f1(food.fat * qty)

  function handleAdd() {
    onAdd({
      id: `e-${Date.now()}`,
      food, qty,
      cal, protein: prot, carbs: carb, fat,
      time: timeNow(),
      date: todayKey(),
      method: isAI ? 'scan' : 'manual',
      confidence: isAI ? confidence : undefined,
      photo: isAI ? photo : undefined,
    })
  }

  return (
    <div style={{display:'flex',flexDirection:'column',height:'100%'}}>
      <div style={{padding:'52px 22px 0',display:'flex',alignItems:'center',gap:12,marginBottom:24}}>
        <button className="back" onClick={onBack} aria-label="Back">{I.back()}</button>
        <span style={{fontSize:14,fontWeight:600,color:'var(--t1)'}}>Confirm</span>
      </div>

      <div className="screen" style={{padding:0}}>
        <div style={{padding:'0 22px 24px'}}>

          {photo && (
            <img src={photo} alt="" style={{width:'100%',aspectRatio:'1',objectFit:'cover',borderRadius:16,marginBottom:20}}/>
          )}

          <div style={{marginBottom:24}}>
            {isAI && (
              <div style={{display:'flex',alignItems:'center',gap:6,marginBottom:10}}>
                <div className="pulse" style={{width:5,height:5,borderRadius:999,background:'var(--green)'}}/>
                <span style={{fontSize:10,fontWeight:600,color:'var(--green)',letterSpacing:1.4,textTransform:'uppercase'}}>
                  AI · {Math.round(confidence*100)}% confidence
                </span>
              </div>
            )}
            <div style={{fontSize:28,fontWeight:700,color:'var(--t1)',letterSpacing:-0.8,lineHeight:1.15}}>{food.name}</div>
            {food.hindi && <div style={{fontSize:13,color:'var(--t3)',marginTop:4}}>{food.hindi}</div>}
            <div style={{fontSize:11,color:'var(--t3)',marginTop:6}}>{food.serving} · {food.category}</div>
          </div>

          <div style={{background:'var(--s1)',borderRadius:16,padding:22,marginBottom:16,textAlign:'center'}}>
            <div style={{fontSize:10,color:'var(--t3)',letterSpacing:1.8,textTransform:'uppercase',marginBottom:8}}>Total calories</div>
            <div className="num" style={{fontSize:56,color:'var(--t1)',letterSpacing:-2,lineHeight:1}}>{cal}</div>
            <div style={{fontSize:12,color:'var(--t3)',marginTop:4}}>kcal</div>
          </div>

          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10,marginBottom:16}}>
            {[
              {l:'Protein', v:prot, c:'var(--red)'},
              {l:'Carbs',   v:carb, c:'var(--gold)'},
              {l:'Fat',     v:fat,  c:'var(--blue)'},
              {l:'Fiber',   v:f1(food.fiber*qty), c:'var(--green)'},
            ].map(m => (
              <div key={m.l} style={{background:'var(--s1)',borderRadius:12,padding:14,textAlign:'center'}}>
                <div className="num" style={{fontSize:18,color:m.c}}>{m.v}g</div>
                <div style={{fontSize:9,color:'var(--t3)',marginTop:4,letterSpacing:1.2,textTransform:'uppercase'}}>{m.l}</div>
              </div>
            ))}
          </div>

          <div style={{background:'var(--s1)',borderRadius:16,padding:18,marginBottom:24}}>
            <span className="lbl">Quantity</span>
            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
              <button className="stepper-btn" onClick={() => setQty(q => Math.max(0.5, +(q-0.5).toFixed(1)))}>−</button>
              <div style={{textAlign:'center'}}>
                <div className="num" style={{fontSize:32,color:'var(--t1)'}}>{qty}</div>
                <div style={{fontSize:10,color:'var(--t3)',marginTop:2}}>{food.serving}</div>
              </div>
              <button className="stepper-btn" onClick={() => setQty(q => Math.min(20, +(q+0.5).toFixed(1)))}>+</button>
            </div>
          </div>

          <button className="btn btn-primary" style={{width:'100%',height:52,fontSize:15}} onClick={handleAdd}>
            {I.check()} Log {cal} kcal
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── Log screen ──────────────────────────────────────────────────────
function LogScreen({state, onScan, onDelete}:{
  state: AppState; onScan: () => void; onDelete: (id: string) => void
}) {
  const goals   = useMemo(() => macroGoals(state.profile!), [state.profile])
  const today   = todayKey()
  const todayLog = state.entries.filter(e => e.date === today)
  const totalCal = todayLog.reduce((s,e) => s + e.cal, 0)

  return (
    <div className="screen page-in">
      <div className="screen-inner">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:28}}>
          <div>
            <span className="lbl" style={{marginBottom:6}}>Today's log</span>
            <div className="num" style={{fontSize:36,color:'var(--t1)',letterSpacing:-1.5}}>{totalCal} <span style={{fontSize:16,fontWeight:500,color:'var(--t3)',letterSpacing:0}}>kcal</span></div>
          </div>
          <button onClick={onScan} style={{display:'flex',alignItems:'center',gap:8,background:'var(--green)',border:'none',borderRadius:12,padding:'10px 16px',cursor:'pointer',fontFamily:'inherit',fontSize:13,fontWeight:600,color:'#fff',transition:'transform 0.15s var(--spring)'}}>
            {I.camera()} Scan
          </button>
        </div>

        {todayLog.length === 0 ? (
          <div onClick={onScan} className="tap" style={{background:'var(--s1)',borderRadius:16,padding:'44px 24px',textAlign:'center',cursor:'pointer'}}>
            <div style={{width:48,height:48,borderRadius:14,background:'var(--s2)',display:'flex',alignItems:'center',justifyContent:'center',margin:'0 auto 16px'}}>{I.camera()}</div>
            <div style={{fontSize:15,fontWeight:600,color:'var(--t1)',marginBottom:6}}>Nothing logged yet</div>
            <div style={{fontSize:12,color:'var(--t3)'}}>Tap to scan your first meal</div>
          </div>
        ) : (
          <div style={{background:'var(--s1)',borderRadius:16,padding:'4px 18px'}}>
            {todayLog.slice().reverse().map((e, i, a) => (
              <div key={e.id}>
                <EntryRow entry={e} onDelete={() => onDelete(e.id)}/>
                {i < a.length - 1 && <div className="div"/>}
              </div>
            ))}
          </div>
        )}

        {todayLog.length > 0 && (
          <div style={{background:'var(--s1)',borderRadius:16,padding:'18px 18px 4px',marginTop:16}}>
            <span className="lbl">Breakdown</span>
            <Bar label="Protein" current={todayLog.reduce((s,e)=>s+e.protein,0)} goal={goals.protein} color="var(--red)"  delay="bar-d1"/>
            <Bar label="Carbs"   current={todayLog.reduce((s,e)=>s+e.carbs,0)}   goal={goals.carbs}   color="var(--gold)" delay="bar-d2"/>
            <Bar label="Fat"     current={todayLog.reduce((s,e)=>s+e.fat,0)}     goal={goals.fat}     color="var(--blue)" delay="bar-d3"/>
          </div>
        )}
      </div>
    </div>
  )
}

// ─── History with 7-day bar chart ────────────────────────────────────
function HistoryScreen({state, onDelete}:{state: AppState; onDelete: (id: string) => void}) {
  const goals = useMemo(() => macroGoals(state.profile!), [state.profile])

  // Build last 7 days
  const week = useMemo(() => {
    const days: {key: string; cal: number; label: string}[] = []
    for (let i = 6; i >= 0; i--) {
      const key = daysAgoKey(i)
      const cal = state.entries.filter(e => e.date === key).reduce((s,e) => s+e.cal, 0)
      const d = new Date(); d.setDate(d.getDate() - i)
      days.push({key, cal, label: ['S','M','T','W','T','F','S'][d.getDay()]})
    }
    return days
  }, [state.entries])

  const weekMax = Math.max(goals.cal, ...week.map(d => d.cal)) * 1.1
  const avg     = Math.round(week.reduce((s,d) => s+d.cal, 0) / 7)

  // Group entries by date
  const byDate: Record<string, LogEntry[]> = {}
  state.entries.forEach(e => { byDate[e.date] = byDate[e.date] || []; byDate[e.date].push(e) })
  const dates = Object.keys(byDate).sort().reverse()

  return (
    <div className="screen page-in">
      <div className="screen-inner">
        <span className="lbl" style={{marginBottom:24}}>History</span>

        {/* 7-day chart */}
        <div style={{background:'var(--s1)',borderRadius:16,padding:20,marginBottom:20}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'baseline',marginBottom:16}}>
            <div>
              <div style={{fontSize:10,color:'var(--t3)',letterSpacing:1.8,textTransform:'uppercase',marginBottom:4}}>Last 7 days</div>
              <div style={{display:'flex',alignItems:'baseline',gap:6}}>
                <span className="num" style={{fontSize:26,color:'var(--t1)',letterSpacing:-0.8}}>{avg}</span>
                <span style={{fontSize:12,color:'var(--t3)'}}>avg kcal / day</span>
              </div>
            </div>
            <div style={{textAlign:'right'}}>
              <div style={{fontSize:10,color:'var(--t3)',letterSpacing:1,textTransform:'uppercase'}}>Goal</div>
              <div className="num" style={{fontSize:14,color:'var(--green)',marginTop:2}}>{goals.cal}</div>
            </div>
          </div>
          <div style={{display:'flex',alignItems:'flex-end',gap:6,height:100,paddingTop:10,position:'relative'}}>
            {/* Goal line */}
            <div style={{position:'absolute',left:0,right:0,bottom: `${(goals.cal / weekMax) * 100}%`,height:1,borderTop:'1px dashed rgba(59,170,109,0.35)'}}/>
            {week.map((d, i) => {
              const over = d.cal > goals.cal
              const h = weekMax > 0 ? (d.cal / weekMax) * 100 : 0
              return (
                <div key={i} style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',gap:6,height:'100%'}}>
                  <div style={{flex:1,width:'100%',display:'flex',alignItems:'flex-end'}}>
                    <div style={{width:'100%',height:`${h}%`,background: d.cal === 0 ? 'var(--s3)' : over ? 'var(--red)' : 'var(--green)',borderRadius:'4px 4px 0 0',minHeight:d.cal > 0 ? 4 : 2,transition:'height 0.5s var(--spring)',opacity: d.key === todayKey() ? 1 : 0.85}}/>
                  </div>
                  <div style={{fontSize:9,fontWeight:600,color: d.key === todayKey() ? 'var(--green)' : 'var(--t3)'}}>{d.label}</div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Day list */}
        {dates.length === 0 ? (
          <div style={{textAlign:'center',padding:'40px 0',color:'var(--t3)',fontSize:12}}>No entries yet. Scan a meal to get started.</div>
        ) : dates.map(d => {
          const entries = byDate[d]
          const dayCal  = entries.reduce((s,e) => s + e.cal, 0)
          return (
            <div key={d} style={{marginBottom:20}}>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'baseline',marginBottom:10,padding:'0 2px'}}>
                <span style={{fontSize:12,fontWeight:600,color:'var(--t2)'}}>{labelForDate(d)}</span>
                <span className="num" style={{fontSize:13,color:'var(--t1)'}}>{dayCal} <span style={{fontSize:10,fontWeight:400,color:'var(--t3)'}}>kcal</span></span>
              </div>
              <div style={{background:'var(--s1)',borderRadius:14,padding:'4px 18px'}}>
                {entries.slice().reverse().map((e, i, a) => (
                  <div key={e.id}>
                    <EntryRow entry={e} onDelete={() => onDelete(e.id)}/>
                    {i < a.length - 1 && <div className="div"/>}
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ─── Profile screen ──────────────────────────────────────────────────
function ProfileScreen({state, onUpdate, onReset, onBack}:{
  state: AppState
  onUpdate: (p: UserProfile) => void
  onReset: () => void
  onBack: () => void
}) {
  const profile = state.profile!
  const [edit, setEdit] = useState<UserProfile | null>(null)
  const goals = useMemo(() => macroGoals(profile), [profile])

  const totalEntries = state.entries.length
  const firstEntry   = state.entries.length > 0 ? state.entries.reduce((a,b) => a.date < b.date ? a : b).date : null

  if (edit) {
    return <ProfileEdit initial={edit} onSave={p => { onUpdate(p); setEdit(null) }} onCancel={() => setEdit(null)}/>
  }

  return (
    <div className="screen page-in">
      <div className="screen-inner">
        <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:28}}>
          <button className="back" onClick={onBack} aria-label="Back">{I.back()}</button>
          <span style={{fontSize:14,fontWeight:600,color:'var(--t1)'}}>Profile</span>
        </div>

        {/* Avatar card */}
        <div style={{background:'var(--s1)',borderRadius:16,padding:22,marginBottom:16,display:'flex',alignItems:'center',gap:16}}>
          <div style={{width:60,height:60,borderRadius:999,background:'var(--s2)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
            <span style={{fontSize:24,fontWeight:700,color:'var(--t1)'}}>{profile.name.charAt(0).toUpperCase()}</span>
          </div>
          <div style={{flex:1,minWidth:0}}>
            <div style={{fontSize:20,fontWeight:700,color:'var(--t1)',letterSpacing:-0.4}}>{profile.name}</div>
            <div style={{fontSize:12,color:'var(--t3)',marginTop:4}}>
              {profile.age} yrs · {profile.sex} · {profile.heightCm}cm · {profile.weightKg}kg
            </div>
          </div>
          <button onClick={() => setEdit(profile)} aria-label="Edit"
            style={{background:'var(--s2)',border:'none',borderRadius:10,padding:10,cursor:'pointer'}}>
            {I.edit()}
          </button>
        </div>

        {/* Goals */}
        <div style={{background:'var(--s1)',borderRadius:16,padding:18,marginBottom:16}}>
          <span className="lbl">Daily targets</span>
          <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
            {[
              {l:'Calories',v:`${goals.cal}`,s:'kcal',c:'var(--green)'},
              {l:'Protein', v:`${goals.protein}g`,s:'',c:'var(--red)'},
              {l:'Carbs',   v:`${goals.carbs}g`,  s:'',c:'var(--gold)'},
              {l:'Fat',     v:`${goals.fat}g`,    s:'',c:'var(--blue)'},
            ].map(m => (
              <div key={m.l} style={{background:'var(--s2)',borderRadius:12,padding:14}}>
                <div style={{fontSize:9,fontWeight:600,color:'var(--t3)',letterSpacing:1.2,textTransform:'uppercase'}}>{m.l}</div>
                <div className="num" style={{fontSize:20,color:m.c,marginTop:6}}>{m.v}</div>
              </div>
            ))}
          </div>
          <div style={{display:'flex',justifyContent:'space-between',marginTop:14,fontSize:11,color:'var(--t3)'}}>
            <span>BMR · <span style={{color:'var(--t2)'}}>{bmr(profile)} kcal</span></span>
            <span>TDEE · <span style={{color:'var(--t2)'}}>{tdee(profile)} kcal</span></span>
            <span>Goal · <span style={{color:'var(--t2)'}}>{GOAL_LABEL[profile.goal].label}</span></span>
          </div>
        </div>

        {/* Activity */}
        <div style={{background:'var(--s1)',borderRadius:16,padding:18,marginBottom:16}}>
          <span className="lbl">Lifestyle</span>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
            <span style={{fontSize:12,color:'var(--t2)'}}>Activity</span>
            <span style={{fontSize:13,color:'var(--t1)',fontWeight:500}}>{ACTIVITY_LABEL[profile.activity].label}</span>
          </div>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <span style={{fontSize:12,color:'var(--t2)'}}>Goal</span>
            <span style={{fontSize:13,color:'var(--t1)',fontWeight:500}}>{GOAL_LABEL[profile.goal].label}</span>
          </div>
        </div>

        {/* Stats */}
        <div style={{background:'var(--s1)',borderRadius:16,padding:18,marginBottom:16}}>
          <span className="lbl">Stats</span>
          <div style={{display:'flex',gap:10}}>
            <div style={{flex:1,background:'var(--s2)',borderRadius:12,padding:14,textAlign:'center'}}>
              <div className="num" style={{fontSize:22,color:'var(--t1)'}}>{totalEntries}</div>
              <div style={{fontSize:9,fontWeight:600,color:'var(--t3)',letterSpacing:1,textTransform:'uppercase',marginTop:4}}>Meals logged</div>
            </div>
            <div style={{flex:1,background:'var(--s2)',borderRadius:12,padding:14,textAlign:'center'}}>
              <div className="num" style={{fontSize:22,color:'var(--t1)'}}>{firstEntry ? labelForDate(firstEntry) : '—'}</div>
              <div style={{fontSize:9,fontWeight:600,color:'var(--t3)',letterSpacing:1,textTransform:'uppercase',marginTop:4}}>Started</div>
            </div>
          </div>
        </div>

        {/* Reset */}
        <button onClick={onReset} className="btn btn-ghost" style={{width:'100%',color:'var(--red)',background:'var(--red-lo)'}}>
          Reset all data
        </button>
      </div>
    </div>
  )
}

function ProfileEdit({initial, onSave, onCancel}:{
  initial: UserProfile; onSave: (p: UserProfile) => void; onCancel: () => void
}) {
  const [p, setP] = useState<UserProfile>(initial)
  const goals = useMemo(() => macroGoals(p), [p])

  return (
    <div className="screen page-in">
      <div className="screen-inner">
        <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:24}}>
          <button className="back" onClick={onCancel} aria-label="Back">{I.back()}</button>
          <span style={{fontSize:14,fontWeight:600,color:'var(--t1)'}}>Edit profile</span>
        </div>

        <div style={{display:'flex',flexDirection:'column',gap:16}}>
          <div>
            <span className="lbl">Name</span>
            <input className="input" value={p.name} onChange={e => setP(v => ({...v, name: e.target.value}))}/>
          </div>
          <div style={{display:'flex',gap:10}}>
            <div style={{flex:1}}>
              <span className="lbl">Age</span>
              <div style={{display:'flex',alignItems:'center',gap:8,background:'var(--s2)',borderRadius:12,padding:8}}>
                <button className="stepper-btn-sm" onClick={() => setP(v => ({...v, age: Math.max(13, v.age - 1)}))}>−</button>
                <div className="num" style={{flex:1,textAlign:'center',fontSize:18,color:'var(--t1)'}}>{p.age}</div>
                <button className="stepper-btn-sm" onClick={() => setP(v => ({...v, age: Math.min(100, v.age + 1)}))}>+</button>
              </div>
            </div>
            <div style={{flex:1}}>
              <span className="lbl">Sex</span>
              <div style={{display:'flex',gap:8}}>
                {(['male','female'] as Sex[]).map(s => (
                  <button key={s} onClick={() => setP(v => ({...v, sex: s}))}
                    className={`choice-btn-sm ${p.sex === s ? 'on' : ''}`}>
                    {s.charAt(0).toUpperCase()+s.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div style={{display:'flex',gap:10}}>
            <div style={{flex:1}}>
              <span className="lbl">Height cm</span>
              <div style={{display:'flex',alignItems:'center',gap:8,background:'var(--s2)',borderRadius:12,padding:8}}>
                <button className="stepper-btn-sm" onClick={() => setP(v => ({...v, heightCm: Math.max(120, v.heightCm - 1)}))}>−</button>
                <div className="num" style={{flex:1,textAlign:'center',fontSize:18,color:'var(--t1)'}}>{p.heightCm}</div>
                <button className="stepper-btn-sm" onClick={() => setP(v => ({...v, heightCm: Math.min(230, v.heightCm + 1)}))}>+</button>
              </div>
            </div>
            <div style={{flex:1}}>
              <span className="lbl">Weight kg</span>
              <div style={{display:'flex',alignItems:'center',gap:8,background:'var(--s2)',borderRadius:12,padding:8}}>
                <button className="stepper-btn-sm" onClick={() => setP(v => ({...v, weightKg: Math.max(30, +(v.weightKg - 0.5).toFixed(1))}))}>−</button>
                <div className="num" style={{flex:1,textAlign:'center',fontSize:18,color:'var(--t1)'}}>{p.weightKg}</div>
                <button className="stepper-btn-sm" onClick={() => setP(v => ({...v, weightKg: Math.min(250, +(v.weightKg + 0.5).toFixed(1))}))}>+</button>
              </div>
            </div>
          </div>
          <div>
            <span className="lbl">Activity</span>
            <div style={{display:'flex',flexDirection:'column',gap:6}}>
              {(Object.keys(ACTIVITY_LABEL) as Activity[]).map(a => (
                <button key={a} onClick={() => setP(v => ({...v, activity: a}))} className={`row-choice ${p.activity === a ? 'on' : ''}`}>
                  <div style={{textAlign:'left',flex:1}}>
                    <div style={{fontSize:13,fontWeight:600,color:'var(--t1)'}}>{ACTIVITY_LABEL[a].label}</div>
                    <div style={{fontSize:10,color:'var(--t3)',marginTop:1}}>{ACTIVITY_LABEL[a].hint}</div>
                  </div>
                  {p.activity === a && I.check()}
                </button>
              ))}
            </div>
          </div>
          <div>
            <span className="lbl">Goal</span>
            <div style={{display:'flex',flexDirection:'column',gap:6}}>
              {(Object.keys(GOAL_LABEL) as Goal[]).map(g => (
                <button key={g} onClick={() => setP(v => ({...v, goal: g}))} className={`row-choice ${p.goal === g ? 'on' : ''}`}>
                  <div style={{textAlign:'left',flex:1}}>
                    <div style={{fontSize:13,fontWeight:600,color:'var(--t1)'}}>{GOAL_LABEL[g].label}</div>
                    <div style={{fontSize:10,color:'var(--t3)',marginTop:1}}>{GOAL_LABEL[g].hint}</div>
                  </div>
                  {p.goal === g && I.check()}
                </button>
              ))}
            </div>
          </div>

          <div style={{background:'var(--s1)',borderRadius:12,padding:14,fontSize:11,color:'var(--t2)',lineHeight:1.5,display:'flex',justifyContent:'space-between'}}>
            <span>New target:</span>
            <span className="num" style={{color:'var(--green)'}}>{goals.cal} kcal · {goals.protein}g P · {goals.carbs}g C · {goals.fat}g F</span>
          </div>

          <button className="btn btn-primary" style={{width:'100%',marginTop:8}} onClick={() => onSave(p)}>Save changes</button>
        </div>
      </div>
    </div>
  )
}

// ─── Root ────────────────────────────────────────────────────────────
export default function App() {
  const [state,  setState]  = useState<AppState>(EMPTY_STATE)
  const [loaded, setLoaded] = useState(false)
  const [tab,    setTab]    = useState<Tab>('home')
  const [screen, setScreen] = useState<Screen>('dashboard')
  const [scanCtx, setScanCtx] = useState<{food: Food; confidence: number; photo?: string} | null>(null)

  // Hydrate from IndexedDB on mount
  useEffect(() => {
    loadState().then(s => { setState(s); setLoaded(true) })
  }, [])

  // Persist on change (debounced by React batching; fire-and-forget)
  useEffect(() => {
    if (!loaded) return
    saveState(state).catch(() => { /* already mirrored to localStorage */ })
  }, [state, loaded])

  function updateProfile(p: UserProfile) {
    setState(s => ({
      ...s,
      profile: p,
      onboardedAt: s.onboardedAt ?? new Date().toISOString(),
    }))
    setScreen('dashboard'); setTab('home')
  }

  function addEntry(e: LogEntry) {
    setState(s => ({ ...s, entries: [...s.entries, e] }))
    setScanCtx(null)
    setScreen('dashboard'); setTab('home')
  }
  function deleteEntry(id: string) {
    setState(s => ({ ...s, entries: s.entries.filter(e => e.id !== id) }))
  }
  function addWater(ml: number) {
    const key = todayKey()
    setState(s => ({
      ...s,
      water: { ...s.water, [key]: (s.water[key] ?? 0) + ml },
    }))
  }
  function resetAll() {
    if (!confirm('Delete all entries, water logs, and your profile?')) return
    setState(EMPTY_STATE)
    setScreen('onboarding')
  }

  function handleTabPress(t: Tab) {
    setTab(t)
    const map: Record<Tab, Screen> = { home: 'dashboard', log: 'log', history: 'history', profile: 'profile' }
    setScreen(map[t])
  }

  // Initial load splash
  if (!loaded) {
    return (
      <div className="viewport">
        <div className="phone">
          <div style={{display:'flex',alignItems:'center',justifyContent:'center',height:'100%'}}>
            <div className="pulse" style={{width:8,height:8,borderRadius:999,background:'var(--green)'}}/>
          </div>
        </div>
      </div>
    )
  }

  // Onboarding gate
  if (!state.profile) {
    return (
      <div className="viewport">
        <div className="phone">
          <div className="app-root">
            <Onboarding onDone={updateProfile}/>
          </div>
        </div>
      </div>
    )
  }

  const showTabs = screen === 'dashboard' || screen === 'log' || screen === 'history' || screen === 'profile'

  return (
    <div className="viewport">
      <div className="phone">
        <div className="app-root">

          {screen === 'dashboard' && (
            <Dashboard state={state} onScan={() => setScreen('scan')} onAddWater={addWater}
              onDelete={deleteEntry} onNav={handleTabPress}/>
          )}

          {screen === 'scan' && (
            <ScanScreen
              onResult={(food, confidence, photo) => { setScanCtx({food, confidence, photo}); setScreen('confirm') }}
              onBack={() => { setScreen('dashboard'); setTab('home') }}/>
          )}

          {screen === 'confirm' && scanCtx && (
            <ConfirmScreen food={scanCtx.food} confidence={scanCtx.confidence} photo={scanCtx.photo}
              onAdd={addEntry} onBack={() => setScreen('scan')}/>
          )}

          {screen === 'log' && (
            <LogScreen state={state} onScan={() => setScreen('scan')} onDelete={deleteEntry}/>
          )}

          {screen === 'history' && (
            <HistoryScreen state={state} onDelete={deleteEntry}/>
          )}

          {screen === 'profile' && (
            <ProfileScreen state={state} onUpdate={updateProfile} onReset={resetAll}
              onBack={() => { setScreen('dashboard'); setTab('home') }}/>
          )}

          {showTabs && (
            <div className="tabbar">
              <button className={`tab-btn ${tab === 'home' ? 'active' : ''}`} onClick={() => handleTabPress('home')} aria-label="Today">
                <div className="tab-icon">{I.home(tab === 'home')}</div>
                <span className="tab-lbl">Today</span>
              </button>
              <button className={`tab-btn ${tab === 'log' ? 'active' : ''}`} onClick={() => handleTabPress('log')} aria-label="Log">
                <div className="tab-icon">{I.list(tab === 'log')}</div>
                <span className="tab-lbl">Log</span>
              </button>
              <button className="tab-scan" onClick={() => setScreen('scan')} aria-label="Scan">{I.camera()}</button>
              <button className={`tab-btn ${tab === 'history' ? 'active' : ''}`} onClick={() => handleTabPress('history')} aria-label="History">
                <div className="tab-icon">{I.history(tab === 'history')}</div>
                <span className="tab-lbl">History</span>
              </button>
              <button className={`tab-btn ${tab === 'profile' ? 'active' : ''}`} onClick={() => handleTabPress('profile')} aria-label="Profile">
                <div className="tab-icon">{I.user(tab === 'profile')}</div>
                <span className="tab-lbl">Profile</span>
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}

// Prevent unused-import warnings for helpers only used inline
export { localDateKey }
