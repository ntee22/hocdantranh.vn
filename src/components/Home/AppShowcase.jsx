import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { BookOpen, ChevronRight, FileText, Music2, Settings, SquarePlay } from 'lucide-react';
import sheet from '../../image/app/sheet.webp';
import './AppShowcase.css';

const features = [
  ['7 bài học miễn phí', 'Video từng bước, kèm mẹo luyện tập cho mỗi bài.'],
  ['Tuner lên dây Guzheng', 'Gảy từng dây, app báo căng thêm hay nới bớt cho đủ 21 dây.'],
  ['Thư viện sheet nhạc', 'Tìm theo tên bài, mở xem ngay trên điện thoại.'],
];

// Thời gian mỗi màn (giây). Tuner: 2 dây x 8 nhịp x 0.42s
const durations = [8, 6.72, 6];

// Màn Khóa học dựng theo HomeView trong app: tên, thời lượng, tên tiếng Anh, màu ô số
const lessons = [
  ['Giới thiệu Đàn Tranh', '8:45', 'Introduction to Guzheng', 'sage'],
  ['Cách đeo móng, vị trí nốt', '10:20', 'Finger Picks & Note Positions', 'wood'],
  ['Nhịp phách, luyện ngón', '12:15', 'Rhythm & Finger Training', 'sage'],
  ['Song Âm (Nhóm lớn/nhỏ)', '9:30', 'Double Notes Technique', 'rose'],
  ['Rung Âm tay trái', '11:00', 'Left Hand Vibrato', 'wood'],
  ['Lướt dây, kí hiệu', '14:30', 'Glissando Technique', 'sage'],
  ['Hướng dẫn Nụ Hồng Mong Manh', '18:39', 'Fragile Rose Bud', 'rose'],
];
const learned = 4;

const tabs = [
  [<BookOpen key="i" />, 'Khóa học'], [<SquarePlay key="i" />, 'Video'], [<Music2 key="i" />, 'Lên dây'],
  [<FileText key="i" />, 'Sheet'], [<Settings key="i" />, 'Cài đặt'],
];

function Lessons() {
  return (
    <div className="as-course">
      <div className="as-window">
        <div className="as-list">
          <svg className="as-plum" viewBox="0 0 140 140">
            <path d="M10.5 126Q35 96.6 56 84T101.5 49 129.5 14" />
            {[[24.5, 112, 2.4], [52.5, 87.5, 2.1], [73.5, 73.5, 2.6], [94.5, 56, 2.2], [115.5, 35, 2.5], [126, 17.5, 1.8]]
              .map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} />)}
          </svg>
          <div className="as-volume"><span>卷 一</span><i /><span>Volume One</span></div>
          <div className="as-title">Hành trình<em>Đàn Tranh</em></div>
          <p>Khóa học online tại nhà do Đan Thanh Đàn Tranh và người thầm lặng đứng sau xây dựng nên 🍵 Mong mọi người ở phương xa đều có thể chinh phục đàn Guzheng nhé. Chúc bạn học vui 🥰</p>

          <div className="as-progress-card">
            <div className="as-ring">
              <svg viewBox="0 0 44 44">
                <circle cx="22" cy="22" r="20" />
                <circle cx="22" cy="22" r="20" pathLength="7" strokeDasharray={`${learned} 7`} />
              </svg>
              <b>{learned}</b><small>/7</small>
            </div>
            <div><small>📖 Đang học</small>{lessons[learned][0]}</div>
            <span>Tiếp</span>
          </div>

          <div className="as-contents">
            <div><small>Mục lục</small><em>Tất cả bài học 🎼</em></div>
            <span className="as-seal">樂</span>
          </div>

          {lessons.map(([title, time, english, tone], i) => (
            <div className="as-lesson" key={title}>
              <span className={`as-thumb as-${tone}`}>0{i + 1}</span>
              <div>
                <small><b>Miễn phí</b> · {time}</small>
                {title}
                <span>{english}</span>
              </div>
              <ChevronRight />
            </div>
          ))}
          <div className="as-end">· 琴 ·</div>
        </div>
      </div>
      <div className="as-tabs">
        {tabs.map(([glyph, label], i) => <span key={label} data-on={i === 0}>{glyph}{label}</span>)}
      </div>
    </div>
  );
}

// 21 dây tone D, tên và tần số lấy theo màn Lên dây trong app: [nốt, Hz, số gạch dưới]
const guzhengStrings = [
  ['D3', 1172.5], ['B2', 985.5], ['A2', 889.2], ['F♯2', 737.6], ['E2', 662.8], ['D2', 585.4],
  ['B1', 489.5], ['A1', 437.9], ['F♯1', 368.1], ['E1', 330.4], ['D', 293.8], ['B', 246.2],
  ['A', 218.4], ['F♯', 184.7], ['E', 164.4], ['D', 146.2, 1], ['B', 123.0, 1], ['A', 109.5, 1],
  ['F♯', 92.3, 1], ['E', 81.9, 1], ['D', 73.1, 2],
].map(([note, hz, low = 0], i) => ({ id: i + 1, note, hz, low, la: note.startsWith('A') }));

// Các dây được lên lần lượt: [số dây, độ lệch ban đầu (cent)]
const tuning = [[8, -38], [10, 32], [13, -28], [16, 36]];
const settle = [1, 0.85, 0.6, 0.45, 0.2, 0, 0, 0];
const totalTicks = tuning.length * settle.length;

function Tuner({ playing, still, start }) {
  const [tick, setTick] = useState(start * settle.length);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setTick(i => (i + 1) % totalTicks), 420);
    return () => clearInterval(timer);
  }, [playing]);

  const now = still ? settle.length - 1 : tick;
  const phase = now % settle.length;
  const [activeId, offset] = tuning[Math.floor(now / settle.length)];
  const active = guzhengStrings[activeId - 1];
  const cents = Math.round(offset * settle[phase]);
  const inTune = Math.abs(cents) < 15;
  const status = cents === 0 ? 'Đã đúng!'
    : inTune ? 'Đúng rồi!'
      : cents < 0 ? `Căng thêm +${-cents}¢` : `Nới bớt -${cents}¢`;

  return (
    <div className="as-tuner" data-tuned={inTune}>
      <div className="as-tuner-head">
        <span>Lên dây <em>Đàn Tranh</em></span>
        <small>Tone D</small>
      </div>
      <div className="as-meter-card">
        <div className="as-meter-info">
          <b>Dây {activeId}</b>
          <em>{active.note}</em>
          <small>{active.hz.toFixed(1)} Hz</small>
          <strong>{status}</strong>
        </div>
        <div className="as-meter">
          {[-40, -20, 0, 20, 40].map(v => (
            <i key={v} data-zero={v === 0} style={{ left: `${50 + v}%` }} />
          ))}
          <div className="as-needle" key={activeId} style={{ transform: `translateX(${cents}%)` }}><i /></div>
          <small>♭ thấp</small><small>♯ cao</small>
        </div>
      </div>
      <div className="as-strings">
        {[...guzhengStrings].reverse().map(({ id, note, low, la }) => {
          const on = id === activeId;
          return (
            <div key={id} data-on={on} data-la={la}>
              <span>{id}</span>
              <i key={on ? Math.floor(phase / 2) : 'rest'}
                className={on && phase < 6 ? 'as-plucked' : undefined} />
              <span className={low ? `as-low-${low}` : undefined}>{note}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function tilt(event) {
  if (!window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
  const box = event.currentTarget.getBoundingClientRect();
  const angle = ratio => Math.min(6, Math.max(-6, 12 * ratio - 6));
  const x = angle((event.clientX - box.left) / box.width);
  const y = angle((event.clientY - box.top) / box.height);
  event.currentTarget.style.setProperty('--as-tilt', `rotateX(${-y}deg) rotateY(${x}deg)`);
}

export default function AppShowcase() {
  const section = useRef(null);
  const inView = useInView(section);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [active, setActive] = useState(0);
  const [round, setRound] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => {
      setVisible(!document.hidden);
      setReduced(media.matches);
    };
    sync();
    media.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      media.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, []);

  const playing = visible && inView && !reduced;
  useEffect(() => {
    if (!finished || !playing) return;
    const frame = requestAnimationFrame(() => {
      setFinished(false);
      setActive((active + 1) % features.length);
      if (active === features.length - 1) setRound(r => r + 1);
    });
    return () => cancelAnimationFrame(frame);
  }, [finished, playing, active]);

  return (
    <section ref={section} className="as-section"
      style={{ '--as-state': playing ? 'running' : 'paused' }}>
      <div className="as-layout">
        <div>
          <h2>Bạn muốn học thử?</h2>
          <p className="as-lead">Tải app Học Đàn Tranh và bắt đầu với 7 bài hướng dẫn miễn phí. Đan Thanh chỉ chi tiết từng chút, từ cách đeo móng đến khi bạn đánh trọn một bài hát.</p>
          {features.map(([title, detail], i) => (
            <button type="button" className="as-feature" key={title} aria-pressed={active === i}
              onClick={() => { setFinished(false); setActive(i); }}>
              <strong>{title}</strong>{detail}
              {active === i && <span className="as-line"
                style={{ animationDuration: `${durations[i]}s`,
                  animationName: reduced ? 'none' : 'as-progress' }}
                onAnimationEnd={() => setFinished(true)} />}
            </button>
          ))}
          <div className="as-stores">
            <a href="https://apps.apple.com/vn/app/id6767492629" target="_blank" rel="noopener noreferrer">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M17 1c0 3-2 5-5 5 0-3 2-5 5-5ZM21 8c-4 3-3 7 1 9-3 7-5 6-7 5-2-1-3-1-5 0-3 2-7-4-7-10 0-5 4-7 8-5 2 1 6-3 10 1Z" />
              </svg>
              <span><small>Tải cho iPhone</small>App Store</span>
            </a>
            <a href="https://play.google.com/store/apps/details?id=vn.hocdantranh.guzheng" target="_blank" rel="noopener noreferrer">
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M3 2l10 10L3 22ZM5 1l12 7-3 3ZM5 23l9-10 3 3ZM15 12l3-3 5 3-5 3Z" />
              </svg>
              <span><small>Tải cho Android</small>Google Play</span>
            </a>
          </div>
          <small className="as-fine">Bản iPhone cần iOS 26 trở lên.</small>
        </div>
        <div className="as-stage" aria-hidden="true" onPointerMove={tilt}
          onPointerLeave={event => event.currentTarget.style.removeProperty('--as-tilt')}>
          <div className="as-phone">
            <motion.div className="as-screen" key={active}
              initial={reduced ? false : { opacity: 0, y: active === 2 ? 14 : 0 }}
              animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
              {active === 0 && <Lessons />}
              {active === 1 && <Tuner playing={playing} still={reduced} start={(round % 2) * 2} />}
              {active === 2 && <img className="as-library" src={sheet} alt="" />}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
