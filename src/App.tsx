import { ChangeEvent, FormEvent, MouseEvent, useEffect, useRef, useState } from 'react';
import { supabase } from '@/lib/supabase';
import {
  Check,
  ChevronDown,
  Instagram,
  MessageCircle,
  Phone,
  Play,
  Send,
  Smartphone,
} from 'lucide-react';

type ContactMethod = 'max' | 'telegram' | 'whatsapp' | 'call';

type ContactFormData = {
  name: string;
  phone: string;
  comment: string;
};

const heroImage = '/Screenshot_1.png';

const helpPoints = [
  {
    title: 'Знаю, на какие консультации есть спрос',
    text: 'Выбираю для продвижения вашей практики запросы, с которыми люди готовы обращаться за платной помощью.',
  },
  {
    title: 'Выстраиваю воронку на платные консультации',
    text: 'Клиенты записываются сразу на платную консультацию. Вам не придётся проводить бесплатные диагностические встречи, убеждать людей и продавать свои услуги.',
  },
  {
    title: 'Беру продвижение на себя',
    text: 'Вам не нужно вести социальные сети, снимать видео и ежедневно публиковать контент.',
  },
  {
    title: 'Использую проверенные методики',
    text: 'Применяю способы продвижения, которые уже принесли клиентов другим психологам.',
  },
];

const testimonials = [
  {
    name: 'Екатерина',
    videoId: 'XwFDRPBuOkI',
    coverImage: '/testimonial-ekaterina.webp',
    instagram: 'https://www.instagram.com/psyholog_katerina_abrosimova/',
  },
  {
    name: 'Камила',
    videoId: 'wDkvlTMNGLM',
    coverImage: '/testimonial-kamila.webp',
    instagram: 'https://www.instagram.com/kamila_energy.psy?srtk=NDZpbDhhaWwyMW1x',
  },
  {
    name: 'Виктория',
    videoId: '7OmLhNgHzjw',
    coverImage: '/testimonial-viktoriia.webp',
    instagram: 'https://www.instagram.com/vialviktoriia',
  },
  {
    name: 'Айгуль',
    videoId: 'LRpE4ZIa9QM',
    coverImage: '/testimonial-aigul.webp',
    instagram: 'https://www.instagram.com/aigul.psychologist/',
  },
];

const faqItems: { question: string; answer: string }[] = [
  {
    question: 'Можно ли привлекать клиентов, если у меня нет социальных сетей и сайта?',
    answer:
      'Да. Мы можем использовать мои действующие психологические сообщества и посадочные страницы, через которые я организую привлечение клиентов и передачу заявок на платные консультации.',
  },
  {
    question: 'Какой бюджет необходим для привлечения клиентов?',
    answer:
      'Начать продвижение можно с рекламным бюджетом от 6 000 ₽ (около 70 долларов). Бюджет зависит от вашей специализации, выбранных источников продвижения и желаемого количества клиентов. Подходящий вариант определим на индивидуальном разборе.',
  },
  {
    question: 'Можно ли привлекать клиентов без платной рекламы?',
    answer: 'Да. Можно использовать Reels, контент и воронки привлечения через социальные сети.',
  },
  {
    question: 'Когда я смогу получить первых клиентов?',
    answer:
      'После того как мы согласуем условия сотрудничества и приступим к работе, первые заявки на платные первичные консультации обычно поступают в течение недели.',
  },
  {
    question: 'Сколько стоит сотрудничество с вами?',
    answer:
      'Стоимость зависит от выбранного формата сотрудничества и объёма необходимых работ. Также предусмотрен вариант сотрудничества с оплатой за каждую переданную заявку на платную консультацию. Какой формат будет наиболее выгодным для вас, обсудим на бесплатном индивидуальном разборе.',
  },
  {
    question: 'Смогу ли я самостоятельно привлекать клиентов после завершения сотрудничества?',
    answer:
      'Да. При работе через ваши собственные ресурсы мы можем выстроить систему продвижения, которой вы сможете управлять самостоятельно.',
  },
];

const thankYouImage = '/Задумчивыи_взгляд_у_окна_в_дождь_(1).png';
const lotusImage = '/brain-logo.webp';

function FaqItem({ question, answer, anchorId }: { question: string; answer: string; anchorId?: string }) {
  const [isOpen, setIsOpen] = useState(() => anchorId !== undefined && window.location.hash === `#${anchorId}`);

  return (
    <div id={anchorId} className={`faq-item${isOpen ? ' is-open' : ''}`}>
      <button className="faq-question" type="button" aria-expanded={isOpen} onClick={() => setIsOpen((v) => !v)}>
        <span>{question}</span>
        <ChevronDown size={20} strokeWidth={1.8} />
      </button>
      {isOpen && <p className="faq-answer">{answer}</p>}
    </div>
  );
}

function ContactForm({ onClose, onSubmitted }: { onClose: () => void; onSubmitted: () => void }) {
  const [contactMethod, setContactMethod] = useState<ContactMethod>('max');
  const [formData, setFormData] = useState<ContactFormData>({ name: '', phone: '', comment: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>): Promise<void> => {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitError('');

    const request = {
      name: formData.name.trim(),
      phone: formData.phone.trim(),
      contact_method: contactMethod,
      comment: formData.comment.trim() || null,
    };

    const { error } = await supabase.from('consultation_requests').insert(request);

    setIsSubmitting(false);
    if (error) {
      setSubmitError('Не удалось отправить заявку. Проверьте соединение и попробуйте ещё раз.');
      return;
    }

    // уведомление отправляем до переадресации: на мобильных переход может оборвать запрос;
    // ждём максимум 4 секунды, чтобы не задерживать посетителя
    try {
      await Promise.race([
        fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-telegram-notification`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: request.name,
            phone: request.phone,
            contactMethod,
            comment: request.comment ?? '',
          }),
        }).then((response) => {
          if (!response.ok) throw new Error('Telegram notification failed');
        }),
        new Promise<void>((resolve) => setTimeout(resolve, 4000)),
      ]);
    } catch {
      // сбой уведомления не мешает посетителю: заявка уже сохранена
    }

    onSubmitted();
  };

  const handleNameChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setFormData((current) => ({ ...current, name: event.target.value }));
  };

  const handlePhoneChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setFormData((current) => ({ ...current, phone: event.target.value }));
  };

  const handleCommentChange = (event: ChangeEvent<HTMLTextAreaElement>): void => {
    setFormData((current) => ({ ...current, comment: event.target.value }));
  };

  const handleBackdropMouseDown = (event: MouseEvent<HTMLDivElement>): void => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={handleBackdropMouseDown}>
      <section className="contact-modal" role="dialog" aria-modal="true" aria-labelledby="contact-form-title">
        <button className="modal-close" type="button" onClick={onClose} aria-label="Закрыть форму">
          <ChevronDown size={22} strokeWidth={1.7} />
        </button>
        <h2 id="contact-form-title">Запись на бесплатный разбор</h2>
        <p className="modal-intro">
          Оставьте заявку — обсудим вашу ситуацию и способы привлечения клиентов.
        </p>
        <form onSubmit={handleSubmit}>
          <fieldset className="contact-fieldset">
            <legend>Как с вами связаться?</legend>
            <div className="contact-methods">
              <button className={`contact-method ${contactMethod === 'max' ? 'is-selected' : ''}`} type="button" onClick={() => setContactMethod('max')}><Smartphone size={17} /> MAX</button>
              <button className={`contact-method ${contactMethod === 'telegram' ? 'is-selected' : ''}`} type="button" onClick={() => setContactMethod('telegram')}><Send size={17} /> Telegram</button>
              <button className={`contact-method ${contactMethod === 'whatsapp' ? 'is-selected' : ''}`} type="button" onClick={() => setContactMethod('whatsapp')}><MessageCircle size={17} /> WhatsApp</button>
              <button className={`contact-method ${contactMethod === 'call' ? 'is-selected' : ''}`} type="button" onClick={() => setContactMethod('call')}><Phone size={17} /> Звонок</button>
            </div>
          </fieldset>
          <label className="form-label" htmlFor="contact-name">Ваше имя</label>
          <input id="contact-name" name="name" type="text" placeholder="Как к вам обращаться" value={formData.name} onChange={handleNameChange} required />
          <label className="form-label" htmlFor="contact-phone">Номер телефона</label>
          <input id="contact-phone" name="phone" type="tel" placeholder="+7 900 000-00-00" value={formData.phone} onChange={handlePhoneChange} required />
          <label className="form-label" htmlFor="contact-comment">Комментарий <span>(необязательно)</span></label>
          <textarea id="contact-comment" name="comment" placeholder="Например, кратко о вашей практике или в какое время удобно связаться" value={formData.comment} onChange={handleCommentChange} rows={4} />
          {submitError && <p className="form-error" role="alert">{submitError}</p>}
          <button className="button button-primary form-submit" type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>Записаться на бесплатный разбор <Send size={16} /></button>
        </form>
      </section>
    </div>
  );
}

function ThankYouPage({ onBack }: { onBack: () => void }) {
  return (
    <main className="thank-you-page">
      <div className="thank-you-card">
        <span className="thank-you-mark"><Check size={28} /></span>
        <p className="eyebrow">Заявка отправлена</p>
        <h1>Спасибо за доверие</h1>
        <p>Мы получили вашу заявку и свяжемся с вами, чтобы подобрать удобное время бесплатного разбора.</p>
        <button className="button button-primary" type="button" onClick={onBack}>Вернуться к странице</button>
      </div>
    </main>
  );
}

function VideoTestimonial({ name, videoId, coverImage, instagram }: { name: string; videoId: string; coverImage?: string; instagram: string }) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <figure className="video-card">
      <div className="video-frame">
        {isPlaying ? (
          <iframe
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
            title={`Видеоотзыв: ${name}`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <>
            <img
              src={coverImage ?? `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
              alt={`Видеоотзыв: ${name}`}
              loading="lazy"
            />
            <button
              className="video-play"
              type="button"
              aria-label="Смотреть видеоотзыв"
              onClick={() => setIsPlaying(true)}
            >
              <Play size={22} />
            </button>
          </>
        )}
        <a
          className="video-instagram"
          href={instagram}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Instagram size={15} />
          Instagram психолога
        </a>
      </div>
    </figure>
  );
}

function App({ isThankYouEntry = false }: { isThankYouEntry?: boolean }) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isMobileActionVisible, setIsMobileActionVisible] = useState(false);
  const [isThankYou] = useState<boolean>(isThankYouEntry);
  const heroRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const heroSection = heroRef.current;
    if (!heroSection) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsMobileActionVisible(!entry.isIntersecting);
    }, { threshold: 0.1 });

    observer.observe(heroSection);
    return () => observer.disconnect();
  }, []);

  // при прямом переходе по рекламной ссылке якорь ищется до отрисовки страницы —
  // повторяем прокрутку после монтирования React
  useEffect(() => {
    const { hash } = window.location;
    if (!hash) return;
    const scrollToAnchor = (): void => {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    };
    scrollToAnchor();
    const timeout = window.setTimeout(scrollToAnchor, 200);
    return () => window.clearTimeout(timeout);
  }, []);

  const openForm = (): void => setIsFormOpen(true);
  const closeForm = (): void => setIsFormOpen(false);
  const handleSubmitted = (): void => {
    setIsFormOpen(false);
    window.location.assign('/thank-you.html?lead=1');
  };
  const handleBack = (): void => {
    window.location.assign('/');
  };

  if (isThankYou) return <ThankYouPage onBack={handleBack} />;

  return (
    <div className="page" id="top">
      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href="#top" aria-label="Олег Разбойников — маркетолог для психологов">
            <span className="brand-mark">
              <img src={lotusImage} alt="Логотип" />
            </span>
            <span className="brand-copy">
              <strong>Олег Разбойников</strong>
              <small>Маркетолог для психологов</small>
            </span>
          </a>
          <div className="header-socials" aria-label="Мессенджеры">
            <a
              className="header-social"
              href="https://max.ru/u/f9LHodD0cOIKokIuWjhsXc-0eFyenee1irAqLiCcWJU3FF1zKLVIGgjhuHE"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Написать в MAX"
            >
              <MessageCircle size={16} strokeWidth={1.9} />
              <span>MAX</span>
            </a>
            <a
              className="header-social"
              href="https://t.me/razboinikov"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Написать в Telegram"
            >
              <Send size={16} strokeWidth={1.9} />
              <span>Telegram</span>
            </a>
            <a
              className="header-social header-social-instagram"
              href="https://www.instagram.com/razboynikov.oleg/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Открыть Instagram"
            >
              <Instagram size={16} strokeWidth={1.9} />
              <span>Instagram</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        <section id="services" ref={heroRef} className="section hero">
          <div className="shell hero-grid">
            <div className="hero-copy">
              <h1>Помогу психологу набрать <span>10 клиентов</span> в длительную терапию за 30 дней</h1>
              <p className="hero-lead">
                Вы ведёте консультации — я привлекаю клиентов.
              </p>
              <button className="button button-primary" type="button" onClick={openForm}>
                Записаться на бесплатный разбор
                <Send size={16} strokeWidth={1.8} />
              </button>
              <p className="hero-note">
                Особенно подходит психологам, которые работают с кризисами в отношениях — разводами, расставаниями, изменами и неопределённостью в отношениях.
              </p>
            </div>
            <div className="hero-visual">
              <div className="image-frame hero-frame">
                <img src={heroImage} alt="Олег Разбойников, маркетолог для психологов" />
              </div>
            </div>
          </div>
        </section>

        <section id="method" className="section section-white support-section">
          <div className="shell">
            <div className="section-heading centered">
              <h2>Почему психологу стоит работать со мной</h2>
            </div>
            <div className="help-grid">
              {helpPoints.map(({ title, text }, index) => (
                <article className="help-card" key={title}>
                  <div className="help-card-head">
                    <span className="help-icon help-number">{index + 1}</span>
                    <h3>{title}</h3>
                  </div>
                  <p>{text}</p>
                </article>
              ))}
            </div>
            <div className="help-result">
              <span>Наша цель на 30 дней</span>
              <strong><b>10</b> новых клиентов в длительную терапию</strong>
            </div>
          </div>
        </section>

        <section id="start" className="section section-soft ways-section">
          <div className="shell">
            <div className="section-heading centered">
              <h2>Откуда будут приходить клиенты</h2>
              <p>Для привлечения клиентов необязательно иметь раскрученные социальные сети или собственный сайт.</p>
            </div>
            <div className="ways-grid">
              <article className="way-card">
                <span className="way-variant">Вариант 1</span>
                <h3>Через ваши площадки</h3>
                <p>Если у вас есть сайт или социальные сети, используем их для привлечения клиентов и записи на платные консультации.</p>
              </article>
              <div className="ways-divider" aria-hidden="true"><span>или</span></div>
              <article className="way-card way-card--alt">
                <span className="way-variant way-variant--alt">Вариант 2</span>
                <h3>Через мои площадки</h3>
                <p>Если у вас нет сайта или социальных сетей, привлекаем клиентов через мои действующие психологические сообщества и сайты.</p>
              </article>
            </div>
            <p className="ways-note">
              Если нужно больше записей, объединяем оба варианта.
            </p>
          </div>
        </section>

        <section id="reviews" className="section section-white results-section">
          <div className="shell">
            <div className="section-heading centered">
              <h2>Отзывы психологов о <br className="mobile-heading-break" />работе со мной</h2>
            </div>
            <div className="testimonials-grid">
              {testimonials.map(({ name, videoId, coverImage, instagram }) => (
                <VideoTestimonial key={videoId} name={name} videoId={videoId} coverImage={coverImage} instagram={instagram} />
              ))}
              <article className="text-testimonial">
                <h3>Почему здесь так мало отзывов?</h3>
                <p>Я маркетолог и занимаюсь привлечением клиентов в самых разных сферах бизнеса — от продажи мебели до строительных услуг.</p>
                <p>У меня есть отзывы о работе над другими проектами, но я считаю, что на этом сайте уместно размещать только отзывы психологов.</p>
                <p>Именно поэтому на данный момент здесь представлено только 4 отзыва.</p>
                <p className="text-testimonial-accent">А пятым вполне может стать ваш отзыв!</p>
              </article>
            </div>
          </div>
        </section>

        <section id="consultation" className="section section-lavender-strong cta-section">
          <div className="shell narrow-shell cta-inner">
            <div className="section-heading centered">
              <h2>Сколько новых клиентов вы готовы <br className="mobile-heading-break" />принять в ближайший месяц?</h2>
            </div>
            <div className="cta-body">
              <p>Можно бесконечно рассказывать о продвижении, приводить примеры и обещать результаты.</p>
              <p>Но если вы действительно заинтересованы в привлечении клиентов на платные консультации и серьёзно настроены развивать свою частную практику — оставьте заявку.</p>
              <p><strong className="cta-callout">Давайте созвонимся на 10–15 минут.</strong></p>
              <p>Обсудим вашу специализацию, сколько клиентов вам необходимо, как я могу их привлечь, в какие сроки и какой бюджет для этого потребуется.</p>
              <p className="cta-free">Бесплатно. Без обязательств.</p>
              <button className="button button-primary" type="button" onClick={openForm}>
                Записаться на бесплатный разбор
                <Send size={16} strokeWidth={1.8} />
              </button>
            </div>
          </div>
        </section>

        <section id="faq" className="section section-white faq-section">
          <div className="shell narrow-shell">
            <div className="section-heading centered">
              <h2>Часто задаваемые вопросы</h2>
            </div>
            <div className="faq-list">
              {faqItems.map((item) => (
                <FaqItem
                  key={item.question}
                  question={item.question}
                  answer={item.answer}
                  anchorId={item.question === 'Когда я смогу получить первых клиентов?' ? 'first-clients' : undefined}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-inner">
          <div className="footer-links">
            <a className="footer-contact-button" href="https://t.me/razboinikov" target="_blank" rel="noopener noreferrer">
              <Send size={15} />
              Написать в Telegram
            </a>
            <a className="footer-contact-button" href="https://max.ru/u/f9LHodD0cOIKokIuWjhsXc-0eFyenee1irAqLiCcWJU3FF1zKLVIGgjhuHE" target="_blank" rel="noopener noreferrer">
              <MessageCircle size={15} />
              Написать в MAX
            </a>
            <a className="footer-contact-button" href="https://www.instagram.com/razboynikov.oleg/" target="_blank" rel="noopener noreferrer">
              <Instagram size={15} />
              Instagram
            </a>
          </div>
          <div className="footer-legal">
            <a href="#top" onClick={(e) => e.preventDefault()}>Политика конфиденциальности</a>
            <a href="#top" onClick={(e) => e.preventDefault()}>Договор оферты</a>
          </div>
          <div className="footer-brand">
            <strong>Олег Разбойников</strong>
            <span>Маркетолог для психологов</span>
          </div>
        </div>
      </footer>

      {isFormOpen && <ContactForm onClose={closeForm} onSubmitted={handleSubmitted} />}
      <button
        className={`button button-primary desktop-floating-cta${isFormOpen ? ' is-hidden' : ''}`}
        type="button"
        onClick={openForm}
      >
        Записаться на бесплатный разбор
        <Send size={16} strokeWidth={1.8} />
      </button>
      <div className={`mobile-action-bar${isFormOpen || !isMobileActionVisible ? ' is-hidden' : ''}`} aria-hidden={isFormOpen || !isMobileActionVisible}>
        <button className="mobile-bar-booking" type="button" onClick={openForm}>
          Бесплатный разбор
        </button>
        <a
          className="mobile-bar-max"
          href="https://max.ru/u/f9LHodD0cOIKokIuWjhsXc-0eFyenee1irAqLiCcWJU3FF1zKLVIGgjhuHE"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Написать в MAX"
        >
          <MessageCircle size={16} />
          Написать в MAX
        </a>
      </div>
    </div>
  );
}

export default App;
