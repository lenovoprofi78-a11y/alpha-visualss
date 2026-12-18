import type { LucideIcon } from 'lucide-react';
import {
  Youtube,
  Smartphone,
  RefreshCw,
  AudioWaveform,
  MessagesSquare,
  FolderOpen,
  Clapperboard,
  PenTool,
  SendHorizonal,
} from 'lucide-react';

export const TELEGRAM_URL = 'https://t.me/alphavisual';

// Add a real .mp4 URL here to swap the showreel placeholder for a live video
export const SHOWREEL = {
  thumbnail:
    'https://images.pexels.com/photos/23384400/pexels-photo-23384400.jpeg?auto=compress&cs=tinysrgb&w=1600',
  videoUrl: '',
};

export type ProjectCategory = 'youtube' | 'reels' | 'commercial';

export interface Project {
  id: string;
  title: string;
  meta: string;
  category: ProjectCategory;
  thumbnail: string;
  videoUrl?: string;
  aspect: 'landscape' | 'portrait';
}

export interface Category {
  id: ProjectCategory;
  label: string;
}

export const CATEGORIES: Category[] = [
  { id: 'youtube', label: 'YouTube' },
  { id: 'reels', label: 'Reels / Shorts' },
];

export const PROJECTS: Project[] = [
  {
    id: 'yt-1',
    title: 'Я СНЯЛАСЬ В 4 КУБАХ ИЛЬИ EXILE | что было за кадром?',
    meta: 'Монтаж · Ретеншн · Динамичные вставки',
    category: 'youtube',
    thumbnail:
      '/Я_СНЯЛАСЬ_В_4_КУБАХ_ИЛЬИ_EXILE_что_было_за_кадром.jpg',
    aspect: 'landscape',
    videoUrl: 'https://youtu.be/fy9DamaEL0M?si=tovbFP9i9Ak9ndIs'
  },
  {
    id: 'yt-2',
    title: 'Редизайн логотипа ФК Ротор',
    meta: 'Многокамерный монтаж · Звук',
    category: 'youtube',
    thumbnail:
      '/Редизаин_логотипа_ФК_Ротор.jpg',
    aspect: 'landscape',
    videoUrl: 'https://youtu.be/DPbbQDtosmA?si=sVdgiqMI8og7YmhS'
  },
  {
    id: 'yt-3',
    title: 'Гонят с работы? Иди сюда, здесь минимум от 150 000 в месяц',
    meta: 'Движение · Графика · Цветокоррекция',
    category: 'youtube',
    thumbnail:
      '/Гонят_с_работы_Иди_сюда,_здесь_минимум_от_150_000_в_месяц.jpg',
    aspect: 'landscape',
    videoUrl: 'https://youtu.be/mIsXHrxbyBY?si=AYCFeugjGiXO0FAK'
  },
  {
    id: 'reels-1',
    title: 'Если твой логотип похож на чужой — это ещё не конец. 3 причины не паниковать',
    meta: 'Reels / Shorts · Субтитры · Ритм',
    category: 'reels',
    thumbnail:
      '/Если_твои_логотип_похож_на_чужои_—_это_еще_не_конец.png',
    aspect: 'portrait',
    videoUrl: 'https://youtube.com/embed/FJ5E8bQY_tI?si=yE3qUoiaf_Y09_Hs'
  },
  {
    id: 'reels-2',
    title: 'Бизнес с нуля за 28 000! Это реально! Без опыта! Открой свое дело, работай один!',
    meta: 'Reels / Shorts · Хуки · Динамика',
    category: 'reels',
    thumbnail:
      '/Бизнес_с_нуля_за_28_000!_Это_реально!.png',
    aspect: 'portrait',
    videoUrl: 'https://youtube.com/shorts/sYfQOsFWuVU?si=-oAfNTznrA83d3yu'
  },
  {
    id: 'reels-3',
    title: 'Reels для режиссера ТОПЛЕС',
    meta: 'Reels / Shorts · Тренды · Звук',
    category: 'reels',
    thumbnail:
      '/Рилс_для_режиссера_ТОПЛЕС.png',
    aspect: 'portrait',
    videoUrl: 'https://www.instagram.com/reel/DdithFAs0Mx/'
  },
];

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  tags: string[];
}

export const SERVICES: Service[] = [
  {
    icon: Youtube,
    title: 'Монтаж YouTube',
    description:
      'Длинные видео, которые удерживают внимание от первого до последнего кадра: ритм, структура, акценты.',
    tags: ['Ритм и динамика', 'Графика', 'Интро и переходы'],
  },
  {
    icon: Smartphone,
    title: 'Монтаж Reels и Shorts',
    description:
      'Вертикальные видео под короткие форматы: хук в первые секунды, плотный монтаж, субтитры и трендовый звук.',
    tags: ['Хуки', 'Субтитры', 'Вертикальный формат'],
  },
  {
    icon: RefreshCw,
    title: 'Контент-репак',
    description:
      'Одна съемка — десятки единиц контента: нарезка под несколько платформ без потери качества и стиля.',
    tags: ['Нарезка', 'Адаптация форматов', 'Масштабирование'],
  },
  {
    icon: AudioWaveform,
    title: 'Звук и цветокоррекция',
    description:
      'Чистый звук и киношная картинка: шумоподавление, музыка, микс и цвет, который создает настроение.',
    tags: ['Звуковой дизайн', 'Микс', 'Цветокоррекция'],
  },
];

export interface Step {
  icon: LucideIcon;
  number: string;
  title: string;
  description: string;
}

export const STEPS: Step[] = [
  {
    icon: MessagesSquare,
    number: '01',
    title: 'Обсуждение',
    description: 'Разбираем задачу, аудиторию и цели. Определяем формат и референсы.',
  },
  {
    icon: FolderOpen,
    number: '02',
    title: 'Исходники',
    description: 'Вы передаете материалы — я проверяю качество и структуру, задаю вопросы.',
  },
  {
    icon: Clapperboard,
    number: '03',
    title: 'Монтаж',
    description: 'Собираю историю: ритм, звук, графика, цвет. Каждая сцена работает на результат.',
  },
  {
    icon: PenTool,
    number: '04',
    title: 'Правки',
    description: 'До двух кругов правок, чтобы результат точно попал в задачу и стиль.',
  },
  {
    icon: SendHorizonal,
    number: '05',
    title: 'Сдача',
    description: 'Финальные файлы под нужные платформы в оговоренные сроки.',
  },
];

export const SOCIALS = [
  { label: 'Telegram канал', href: 'https://t.me/+rsf1GKqZDHoxYjRi', handle: 'Посты про монтаж' },
  { label: 'YouTube канал', href: 'https://www.youtube.com/@LenovoProfi', handle: 'Личный блог автора' },
  { label: 'Instagram', href: 'https://www.instagram.com/frenetix_lori/', handle: 'Страничка в IG' },
  { label: 'Кейсы', href: 'https://t.me/+mv5t7W63wfowNDQ6', handle: 'Портфолио и работы' },
];
