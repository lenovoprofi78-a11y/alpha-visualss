import { Star } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  badge: string;
  avatar: string;
}

// Placeholder content — replace with real client feedback
const TESTIMONIALS: Testimonial[] = [
  {
    quote: 'Даня, я очень довольна нашей совместной работой! Ты буквально с первых видео поймал мой вайб, монтаж получился динамичным, современным и очень в моём стиле. Спасибо, что всегда оперативно вносил правки и шёл навстречу всем моим идеям!⭐️Влоги с твоим монтажом набирают по 10к просмотров на YouTube, да и результатом Reels я тоже очень довольна. Отдельно хочется отметить, насколько с тобой легко и приятно работать 🙏🏻',
    name: 'Дарья',
    role: 'SMM-специалист, блогер',
    badge: '10K+ просмотров на влогах',
    avatar: '6._Даша.jpg',
  },
  {
    quote: 'Все четко делает, понимает с полуслова и соблюдает все правки, это кайф',
    name: 'Дамир',
    role: 'Reels-продюсер',
    badge: 'около 1.5 млн с двух роликов',
    avatar: '/5._Дамир.jpg',
  },
  {
    quote:
      'Данил, спасибо за выполненную работу. Очень рад, что всё выполнено в срок и что понимаете меня с полуслова. Как и договаривались в ближайшее время сделаем ещё одну работу. Я уже почти закончил ТЗ делать.',
    name: 'Андрей',
    role: 'Мастер-маляр',
    badge: '+40к просмотров за месяц работы',
    avatar: '/1._Андреи_Маляр.jpg',
  },
  {
    quote:
      'Монтаж видео - огонь! Сразу чувствуется что у Данилы есть таланта и чувство прекрасного. Идеально соблюдается динамика в видео, отличный цветкор, смешные ставки (что свидетельствует о хорошем чувстве юмора). В общем рекомендую воспользоваться услугами Данилы, точно останетесь в восторге)',
    name: 'Евгений',
    role: 'Тревел-блогер',
    badge: 'Эмоции на память',
    avatar: '/2._Евгении.jpg',
  },
  {
    quote:
      'Все прошло отлично, все пожелания учёл, сделал бомбу, которая обязана собрать просмотры и взорвать тренды! Как человек - очень общительный, позитивный, смешной и добрый, так что Вы точно не ошибетесь в выборе его кандидатуре. :) Буду обращаться и не раз!',
    name: 'Илья',
    role: 'Музыкант',
    badge: 'Продвижение через сниппеты',
    avatar: '/3._Илья_Музыкант,_дизаинер.jpg',
  },
  {
    quote: 'В работе с Данилом нравится его профессиональный подход и умение довнести в видеоматериалы необходимой динамики и юмора. Также радует, что от проекта к проекту Данил добавляет всё новые и новые фишки, улучшая качество анимации и моушна. В итоге во всех совместных проектах с Данилом удержание на длинных видео для ютуб выше 50%.',
    name: 'Павел',
    role: 'Дизайнер',
    badge: '50%+ удержание',
    avatar: '/4._Павел.jpg', // Не забудьте загрузить фото!
  },
  
];

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-6 backdrop-blur transition-all duration-300 hover:border-violet-500/50 hover:shadow-[0_20px_50px_-20px_rgba(139,92,246,0.35)]">
      <div className="mb-5 flex items-center gap-1" aria-label="Оценка 5 из 5">
        {Array.from({ length: 5 }, (_, i) => (
          <Star key={i} className="h-4 w-4 fill-violet-400 text-violet-400" />
        ))}
      </div>

      <blockquote className="flex-1 text-xs leading-[1.4] text-white/70 sm:text-base">
  {testimonial.quote}
</blockquote>

      <div className="mt-6 flex items-end justify-between gap-3">
        <div className="flex items-center gap-3">
          <img
            src={testimonial.avatar}
            alt={testimonial.name}
            loading="lazy"
            className="h-10 w-10 shrink-0 rounded-full object-cover sm:h-12 sm:w-12"
          />
          <div>
            <p className="font-display text-sm font-semibold text-white">{testimonial.name}</p>
            <p className="mt-0.5 text-xs text-white/45">{testimonial.role}</p>
          </div>
        </div>
        <span className="shrink-0 rounded-full border border-violet-400/30 bg-violet-400/10 px-1.5 py-0.5 text-[8px] font-bold text-violet-300 sm:px-3 sm:py-1 sm:text-[11px]">
  {testimonial.badge}
</span>
      </div>
    </article>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-32">
      <div className="container-site">
        <Reveal>
          <SectionHeading
            align="center"
            kicker="Отзывы"
            title="Что говорят клиенты"
            description="Мнения заказчиков о работе и результатах."
          />
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.map((testimonial, i) => (
            <Reveal key={testimonial.badge} delay={i * 90} className="h-full">
              <TestimonialCard testimonial={testimonial} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
