"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  ArrowDown, ArrowUpRight, BriefcaseBusiness, Building2, Check, Cpu,
  Database, Download, Mail, MapPin, Phone, Server, Workflow
} from "lucide-react";
import type { CSSProperties, MouseEvent } from "react";
import "./orbit.css";
import "./messengers.css";

const CONTACTS = {
  email: "olegkondratov@mail.ru",
  phone: "+79527333416",
  phoneLabel: "+7 (952) 733-34-16",
  telegram: "https://t.me/o1egkondratov",
  telegramHandle: "@o1egkondratov",
  max: "https://max.ru/u/f9LHodD0cOI9-nyzMusH6G-aGGvcQ4a8vxlC5EaYJXLq0XIT-mpboJOAbzs",
  maxHandle: "o1egkondratov"
};

function TelegramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z" />
    </svg>
  );
}

function MaxIcon({ size = 18 }: { size?: number }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="https://maxicons.ru/icons/Max_logo.svg"
      alt="MAX"
      width={size}
      height={size}
      className="msgr-logo"
    />
  );
}

const projects = [
  { number: "01", title: "Корпоративный электронный архив", company: "Трубная Металлургическая Компания", description: "Внедрение OpenText для общего центра обслуживания. Организация работы команды более 50 сотрудников, управление подрядчиками, поддержкой и бюджетом.", result: "Базовый функционал запущен за 3 месяца", tags: ["OpenText", "ECM", "SAP", "1С", "Интеграции"] },
  { number: "02", title: "Развитие ИТ-инфраструктуры завода", company: "Синарский трубный завод", description: "Стратегическое управление инфраструктурой: два ЦОД, около 2 000 компьютеров и производственное оборудование. Руководство командой из 25 сотрудников.", result: "Резервный ЦОД, межсетевой экран и оптоволоконные линии", tags: ["ИТ-инфраструктура", "ЦОД", "Сети", "ITIL"] },
  { number: "03", title: "Развитие ИТ-продуктов и АСУТП", company: "Уральская горно-металлургическая компания", description: "Формирование требований к ИТ-продуктам, управление планами и бюджетом проектов, координация проектировщиков, поставщиков оборудования и монтажных организаций.", result: "Управление сроками, бюджетом и изменениями проекта", tags: ["ИТ-продукты", "АСУТП", "Primavera", "Управление проектами"] }
];

const experience = [
  ["2024 — 2026", "Руководитель направления развития ИТ-продуктов", "Уральская горно-металлургическая компания", "Развитие ИТ-продуктов, проекты АСУТП, управление подрядчиками, сроками и бюджетами."],
  ["2020 — 2024", "Руководитель проекта по созданию электронного архива", "Трубная Металлургическая Компания", "Внедрение OpenText, интеграции с SAP, 1С и WSS Docs, запуск решения для ОЦО."],
  ["2016 — 2020", "Начальник отдела технического обеспечения ИТ-инфраструктуры", "Синарский трубный завод", "Управление ИТ-инфраструктурой, двумя ЦОД и командой из 25 специалистов."],
  ["2000 — 2016", "Программист, системный администратор, начальник бюро системного администрирования", "Синарский трубный завод", "Развитие корпоративной инфраструктуры, внедрение Oracle, СХД, SAN и корпоративных сервисов."],
  ["1993 — 2000", "Инженер-программист", "Различные компании", "Разработка программного обеспечения, информационные сети и администрирование серверов."]
] as const;

const skills = [
  "ИТ-стратегия и развитие ИТ", "Управление ИТ-проектами", "Цифровая трансформация",
  "Оптимизация бизнес-процессов", "Управление командами", "Бюджетирование",
  "Корпоративные информационные системы", "ECM и электронный документооборот",
  "ИТ-инфраструктура и ЦОД", "Интеграция SAP и 1С", "АСУТП", "ITIL / PMI / Agile"
];

const techs = [
  "Oracle", "MS SQL", "PostgreSQL", "OpenText", "SAP", "1С",
  "MS Project", "Primavera", "PMBoK", "ITIL",
  "HTML", "CSS", "React", "Next.js", "TypeScript",
  "Docker", "Node.js", "GitHub Actions", "Python"
];

const outerDirections = [
  "ИТ-стратегия и развитие", "Управление ИТ-проектами", "Цифровая трансформация",
  "Оптимизация бизнес-процессов"
];
const innerDirections = [
  "Корпоративные информационные системы", "ECM и электронный документооборот",
  "ИТ-инфраструктура и АСУТП"
];

function Heading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

export default function Home() {
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(""), 2400);
    return () => clearTimeout(t);
  }, [toast]);

  const handleEmail = async (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    try { window.location.href = `mailto:${CONTACTS.email}`; } catch {}
    try {
      await navigator.clipboard.writeText(CONTACTS.email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = CONTACTS.email;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setToast(`Email скопирован: ${CONTACTS.email}`);
  };
  return (
    <>
      <main>
        <header className="site-header">
          <a className="brand" href="#top"><span className="brand-mark">ОК</span><span>ОЛЕГ КОНДРАТОВ</span></a>
          <nav className="desktop-nav">
            <a href="#about">Обо мне</a>
            <a href="#projects">Проекты</a>
            <a href="#experience">Опыт</a>
            <a href="#skills">Компетенции</a>
            <a href="#contacts">Контакты</a>
          </nav>
          <a className="header-contact" href="#contacts">Обсудить сотрудничество <ArrowUpRight size={16}/></a>
        </header>

        <section className="hero" id="top">
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="availability"><span className="availability-dot"/> ОТКРЫТ К ПРОФЕССИОНАЛЬНЫМ ВОЗМОЖНОСТЯМ</div>
              <p className="hero-kicker">ИТ-РУКОВОДИТЕЛЬ · CIO · DIGITAL TRANSFORMATION</p>
              <h1>Технологии,<br/><span>которые работают</span><br/>на бизнес.</h1>
              <p className="hero-description">Я Олег Кондратов. Более 30 лет в информационных технологиях — от разработки и инфраструктуры до управления ИТ-проектами, командами и цифровыми изменениями на крупных предприятиях.</p>
              <div className="hero-actions"><a className="button button-primary" href="#contacts">Связаться со мной <ArrowUpRight size={17}/></a><a className="button button-ghost" href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/Кондратов_Олег_ИТ-директор.pdf`} download>Скачать резюме <Download size={17}/></a></div>
              <div className="hero-meta"><span><MapPin size={15}/> Екатеринбург · открыт к переезду и командировкам</span><span><BriefcaseBusiness size={15}/> Удалённый / гибридный формат</span></div>
            </div>

            <div className="hero-visual is-spinning">
              <div className="hero-stars" aria-hidden="true"/>
              <div className="visual-orbit orbit-one"/><div className="visual-orbit orbit-two"/>

              <div className="orbit-system outer-system" aria-label="Внешняя орбита: направления работы">
                <div className="orbit-rotor">
                  {outerDirections.map((direction, index) => (
                    <div className="orbit-track" style={{ "--angle": `${index * 90 - 135}deg` } as CSSProperties} key={direction}>
                      <div className="orbit-position"><div className="orbit-counter">
                        <div className="floating-card orbit-planet"><Cpu size={17} aria-hidden="true"/><span>{direction}</span></div>
                      </div></div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="orbit-system inner-system" aria-label="Внутренняя орбита: направления работы">
                <div className="orbit-rotor">
                  {innerDirections.map((direction, index) => (
                    <div className="orbit-track" style={{ "--angle": `${[30, 150, -90][index]}deg` } as CSSProperties} key={direction}>
                      <div className="orbit-position"><div className="orbit-counter">
                        <div className="floating-card orbit-planet"><Cpu size={17} aria-hidden="true"/><span>{direction}</span></div>
                      </div></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <a className="scroll-cue" href="#about"><span>ЛИСТАЙТЕ ВНИЗ</span><ArrowDown size={16}/></a>
        </section>

        <section className="metrics">
          <div><strong>33+</strong><span>года в ИТ</span></div><div><strong>50+</strong><span>участников команды проекта</span></div><div><strong>2 000</strong><span>рабочих мест в инфраструктуре</span></div><div><strong>25</strong><span>специалистов в управлении</span></div>
        </section>

        <section className="section" id="about">
          <Heading eyebrow="01 / ПРОФЕССИОНАЛЬНЫЙ ПРОФИЛЬ" title="Управляю технологиями. Создаю результат." text="Мой опыт охватывает полный цикл развития ИТ: от технической реализации и эксплуатации до управления портфелем проектов и взаимодействия с бизнесом."/>
          <div className="about-grid">
            <div className="about-lead"><p>Сильная ИТ-функция — это не набор систем и оборудования, а надёжный партнёр бизнеса.</p><p>В работе соединяю системный подход, ответственность за результат и развитие команды. Организую взаимодействие внутренних подразделений, подрядчиков и заказчиков, управляю сроками, бюджетами и изменениями.</p><a className="text-link" href="#experience">Посмотреть карьерный путь <ArrowUpRight size={16}/></a></div>
            <div className="principles">
              <div><span>01</span><section><b>Системное мышление</b><p>Вижу взаимосвязи процессов, людей и технологий.</p></section></div>
              <div><span>02</span><section><b>Ориентация на бизнес</b><p>Перевожу потребности бизнеса в понятные ИТ-решения.</p></section></div>
              <div><span>03</span><section><b>Командное лидерство</b><p>Выстраиваю работу специалистов и подрядчиков вокруг общей цели.</p></section></div>
              <div><span>04</span><section><b>Ответственность за результат</b><p>Контролирую сроки, бюджет, качество и изменения.</p></section></div>
            </div>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <Heading eyebrow="02 / ИЗБРАННЫЕ ПРОЕКТЫ" title="Практика, за которой стоят результаты." text="Направления, в которых я отвечал за организацию работ, управление командами и достижение проектных целей."/>
          <div className="project-list">{projects.map(p=><article className="project-card" key={p.number}><div className="project-number">{p.number}</div><div className="project-content"><span className="project-company">{p.company}</span><h3>{p.title}</h3><p>{p.description}</p><div className="project-result"><Check size={16}/><span>{p.result}</span></div><div className="tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div></div><ArrowUpRight className="project-arrow" size={22}/></article>)}</div>
        </section>

        <section className="section" id="experience">
          <Heading eyebrow="03 / КАРЬЕРНЫЙ ПУТЬ" title="От инженера до руководителя." text="Развитие от технической экспертизы и эксплуатации до управления инфраструктурой и комплексными ИТ-проектами."/>
          <div className="timeline">{experience.map((e,i)=><article className="timeline-item" key={e[0]}><div className="timeline-year">{e[0]}</div><div className="timeline-marker"><span/></div><div className="timeline-content"><span className="timeline-index">0{i+1}</span><h3>{e[1]}</h3><b>{e[2]}</b><p>{e[3]}</p></div></article>)}</div>
        </section>

        <section className="section skills-section" id="skills">
          <div><Heading eyebrow="04 / КОМПЕТЕНЦИИ" title="Широкий взгляд на ИТ." text="Сочетаю управленческие компетенции с практическим пониманием инфраструктуры, корпоративных систем и разработки."/><div className="skills-icons"><Server/><Database/><Workflow/><Building2/></div></div>
          <div className="skill-cloud">{skills.map(s=><span key={s}>{s}</span>)}</div>
        </section>

        <section className="education-band">
          <div>
            <span className="eyebrow">ОБРАЗОВАНИЕ И РАЗВИТИЕ</span>
            <h3>Постоянное развитие управленческих практик.</h3>
          </div>
          <div className="education-items">
            <p>
              <b>PMI PMBoK · Agile · Риски</b>
              <span>Управление проектной деятельностью, 2023</span>
            </p>
            <p>
              <b>ITIL</b>
              <span>Управление ИТ-службой и сервисами, 2018</span>
            </p>
            <p>
              <b>Информационные ресурсы предприятия</b>
              <span>Эффективное управление, 2008</span>
            </p>
            <p>
              <b>Высшее образование</b>
              <span>Рудненский индустриальный институт, 1992</span>
            </p>
          </div>
        </section>

        {/* 04 / ТЕХНОЛОГИИ + ЛИЧНЫЙ ПРОЕКТ — продолжение раздела компетенций */}
        <section className="tech-project-section" id="tech">


          <div className="project-feature">
            <span className="eyebrow">ЛИЧНЫЙ ПРОЕКТ</span>
            <a className="vavilon-card" href="https://budget.paulislava.space/" target="_blank" rel="noopener noreferrer">
              <Image 
                className="vavilon-preview" 
                src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/babylon3.png`}
                alt="ВАВИЛОН.ФИНАНСЫ" 
                width={640} 
                height={360}
                sizes="(max-width: 800px) 90vw, 45vw"
              />
              <div className="vavilon-info">
                <h3>ВАВИЛОН.ФИНАНСЫ</h3>
                <p>Спроектировал и разработал веб-приложение для учёта личных финансов: доходы и расходы, инвестиции, кредиты и кредитные карты, аналитика финансовых потоков.</p>
                <span className="vavilon-open">Открыть сайт <ArrowUpRight size={16}/></span>
              </div>
            </a>
          </div>
          <div className="project-feature">
            <div className="tech-block">
              <span className="eyebrow">ТЕХНОЛОГИИ</span>
              <div className="tech-grid">{techs.map(t=><span className="tech-badge" key={t}>{t}</span>)}</div>
            </div>
          </div>

        </section>

        <section className="contact-section" id="contacts">
          <div className="contact-glow"/>
          <div className="contact-inner">
            <span className="eyebrow">05 / КОНТАКТЫ</span>
            <h2>Обсудим задачи,<br/><span>которые важно решить.</span></h2>
            <p>Открыт к предложениям о позициях ИТ-директора, руководителя ИТ и руководителя крупных ИТ-проектов, а также к профессиональному сотрудничеству. Быстрее всего отвечаю в Telegram и MAX.</p>
            <div className="contact-actions">
              <a className="button button-outline button-msgr-tg" href={CONTACTS.telegram} target="_blank" rel="noopener noreferrer"><TelegramIcon size={17}/> Telegram <ArrowUpRight size={16}/></a>
              <a className="button button-outline button-msgr-max" href={CONTACTS.max} target="_blank" rel="noopener noreferrer"><MaxIcon size={18}/> MAX <ArrowUpRight size={16}/></a>
              <a className="button button-outline" href={`tel:${CONTACTS.phone}`}><Phone size={17}/> {CONTACTS.phoneLabel}</a>
              <a className="button button-outline" href={`mailto:${CONTACTS.email}`} onClick={handleEmail}><Mail size={17}/> Напишите мне <ArrowUpRight size={16}/></a>
            </div>
            <div className="contact-foot">
              <span><MapPin size={15}/> Екатеринбург, Россия</span>
              <a href={`mailto:${CONTACTS.email}`} onClick={handleEmail}>{CONTACTS.email} <ArrowUpRight size={14}/></a>
            </div>
          </div>
        </section>
        <footer className="site-footer"><a className="brand" href="#top"><span className="brand-mark">ОК</span><span>ОЛЕГ КОНДРАТОВ</span></a><span>© {new Date().getFullYear()} · Персональный сайт</span><a href="#top">Наверх ↑</a></footer>
      </main>;
      {toast && (
        <div className="site-toast" role="status">
          <Check size={15}/> {toast}
        </div>
      )}
    </>
  );
}
