// OrbitVariants.tsx
// Три полных варианта блока <div className="hero-visual">.
// Вставьте нужный JSX вместо текущего hero-visual в Home.tsx или импортируйте компонент.
import { Cpu } from "lucide-react";
import type { CSSProperties } from "react";

/* ─────────────────────────── ВАРИАНТ 1 ───────────────────────────
   outer: -135 / -45 / 45 / 135 (углы)
   inner: -90 / 30 / 150 (равносторонний треугольник вершиной вверх) */
export function OrbitVariantOne() {
  return (
    <div className="hero-visual">
      <div className="hero-stars" aria-hidden="true" />
      <div className="visual-orbit orbit-one" aria-hidden="true" />
      <div className="visual-orbit orbit-two" aria-hidden="true" />

      <div className="orbit-system outer-system" aria-label="Внешняя орбита: направления работы">
        <div className="orbit-rotor">
          <div className="orbit-track" style={{ "--angle": "-135deg", "--i": 0 } as CSSProperties}>
            <div className="orbit-position">
              <div className="orbit-counter">
                <div className="floating-card orbit-planet"><Cpu size={17} aria-hidden="true" /><span>ИТ-стратегия и развитие</span></div>
              </div>
            </div>
          </div>
          <div className="orbit-track" style={{ "--angle": "-45deg", "--i": 1 } as CSSProperties}>
            <div className="orbit-position">
              <div className="orbit-counter">
                <div className="floating-card orbit-planet"><Cpu size={17} aria-hidden="true" /><span>Управление ИТ-проектами</span></div>
              </div>
            </div>
          </div>
          <div className="orbit-track" style={{ "--angle": "45deg", "--i": 2 } as CSSProperties}>
            <div className="orbit-position">
              <div className="orbit-counter">
                <div className="floating-card orbit-planet"><Cpu size={17} aria-hidden="true" /><span>Цифровая трансформация</span></div>
              </div>
            </div>
          </div>
          <div className="orbit-track" style={{ "--angle": "135deg", "--i": 3 } as CSSProperties}>
            <div className="orbit-position">
              <div className="orbit-counter">
                <div className="floating-card orbit-planet"><Cpu size={17} aria-hidden="true" /><span>Оптимизация бизнес-процессов</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="orbit-system inner-system" aria-label="Внутренняя орбита: направления работы">
        <div className="orbit-rotor">
          <div className="orbit-track" style={{ "--angle": "30deg", "--i": 4 } as CSSProperties}>
            <div className="orbit-position">
              <div className="orbit-counter">
                <div className="floating-card orbit-planet"><Cpu size={17} aria-hidden="true" /><span>Корпоративные информационные системы</span></div>
              </div>
            </div>
          </div>
          <div className="orbit-track" style={{ "--angle": "150deg", "--i": 5 } as CSSProperties}>
            <div className="orbit-position">
              <div className="orbit-counter">
                <div className="floating-card orbit-planet"><Cpu size={17} aria-hidden="true" /><span>ECM и электронный документооборот</span></div>
              </div>
            </div>
          </div>
          <div className="orbit-track" style={{ "--angle": "-90deg", "--i": 6 } as CSSProperties}>
            <div className="orbit-position">
              <div className="orbit-counter">
                <div className="floating-card orbit-planet"><Cpu size={17} aria-hidden="true" /><span>ИТ-инфраструктура и АСУТП</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────── ВАРИАНТ 2 ───────────────────────────
   outer: -135 / -45 / 45 / 135 (углы)
   inner: 0 / 180 / 90 (бока + низ, верх свободен) */
export function OrbitVariantTwo() {
  return (
    <div className="hero-visual">
      <div className="hero-stars" aria-hidden="true" />
      <div className="visual-orbit orbit-one" aria-hidden="true" />
      <div className="visual-orbit orbit-two" aria-hidden="true" />

      <div className="orbit-system outer-system" aria-label="Внешняя орбита: направления работы">
        <div className="orbit-rotor">
          <div className="orbit-track" style={{ "--angle": "-135deg", "--i": 0 } as CSSProperties}>
            <div className="orbit-position">
              <div className="orbit-counter">
                <div className="floating-card orbit-planet"><Cpu size={17} aria-hidden="true" /><span>ИТ-стратегия и развитие</span></div>
              </div>
            </div>
          </div>
          <div className="orbit-track" style={{ "--angle": "-45deg", "--i": 1 } as CSSProperties}>
            <div className="orbit-position">
              <div className="orbit-counter">
                <div className="floating-card orbit-planet"><Cpu size={17} aria-hidden="true" /><span>Управление ИТ-проектами</span></div>
              </div>
            </div>
          </div>
          <div className="orbit-track" style={{ "--angle": "45deg", "--i": 2 } as CSSProperties}>
            <div className="orbit-position">
              <div className="orbit-counter">
                <div className="floating-card orbit-planet"><Cpu size={17} aria-hidden="true" /><span>Цифровая трансформация</span></div>
              </div>
            </div>
          </div>
          <div className="orbit-track" style={{ "--angle": "135deg", "--i": 3 } as CSSProperties}>
            <div className="orbit-position">
              <div className="orbit-counter">
                <div className="floating-card orbit-planet"><Cpu size={17} aria-hidden="true" /><span>Оптимизация бизнес-процессов</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="orbit-system inner-system" aria-label="Внутренняя орбита: направления работы">
        <div className="orbit-rotor">
          <div className="orbit-track" style={{ "--angle": "0deg", "--i": 4 } as CSSProperties}>
            <div className="orbit-position">
              <div className="orbit-counter">
                <div className="floating-card orbit-planet"><Cpu size={17} aria-hidden="true" /><span>Корпоративные информационные системы</span></div>
              </div>
            </div>
          </div>
          <div className="orbit-track" style={{ "--angle": "180deg", "--i": 5 } as CSSProperties}>
            <div className="orbit-position">
              <div className="orbit-counter">
                <div className="floating-card orbit-planet"><Cpu size={17} aria-hidden="true" /><span>ECM и электронный документооборот</span></div>
              </div>
            </div>
          </div>
          <div className="orbit-track" style={{ "--angle": "90deg", "--i": 6 } as CSSProperties}>
            <div className="orbit-position">
              <div className="orbit-counter">
                <div className="floating-card orbit-planet"><Cpu size={17} aria-hidden="true" /><span>ИТ-инфраструктура и АСУТП</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────── ВАРИАНТ 3 ───────────────────────────
   outer: -135 / -45 / 45 / 135 (углы)
   inner: 0 / 180 (бока) + «ядро» в центре композиции */
export function OrbitVariantThree() {
  return (
    <div className="hero-visual">
      <div className="hero-stars" aria-hidden="true" />
      <div className="visual-orbit orbit-one" aria-hidden="true" />
      <div className="visual-orbit orbit-two" aria-hidden="true" />

      <div className="orbit-system outer-system" aria-label="Внешняя орбита: направления работы">
        <div className="orbit-rotor">
          <div className="orbit-track" style={{ "--angle": "-135deg", "--i": 0 } as CSSProperties}>
            <div className="orbit-position">
              <div className="orbit-counter">
                <div className="floating-card orbit-planet"><Cpu size={17} aria-hidden="true" /><span>ИТ-стратегия и развитие</span></div>
              </div>
            </div>
          </div>
          <div className="orbit-track" style={{ "--angle": "-45deg", "--i": 1 } as CSSProperties}>
            <div className="orbit-position">
              <div className="orbit-counter">
                <div className="floating-card orbit-planet"><Cpu size={17} aria-hidden="true" /><span>Управление ИТ-проектами</span></div>
              </div>
            </div>
          </div>
          <div className="orbit-track" style={{ "--angle": "45deg", "--i": 2 } as CSSProperties}>
            <div className="orbit-position">
              <div className="orbit-counter">
                <div className="floating-card orbit-planet"><Cpu size={17} aria-hidden="true" /><span>Цифровая трансформация</span></div>
              </div>
            </div>
          </div>
          <div className="orbit-track" style={{ "--angle": "135deg", "--i": 3 } as CSSProperties}>
            <div className="orbit-position">
              <div className="orbit-counter">
                <div className="floating-card orbit-planet"><Cpu size={17} aria-hidden="true" /><span>Оптимизация бизнес-процессов</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="orbit-system inner-system" aria-label="Внутренняя орбита: направления работы">
        <div className="orbit-rotor">
          <div className="orbit-track" style={{ "--angle": "0deg", "--i": 4 } as CSSProperties}>
            <div className="orbit-position">
              <div className="orbit-counter">
                <div className="floating-card orbit-planet"><Cpu size={17} aria-hidden="true" /><span>Корпоративные информационные системы</span></div>
              </div>
            </div>
          </div>
          <div className="orbit-track" style={{ "--angle": "180deg", "--i": 5 } as CSSProperties}>
            <div className="orbit-position">
              <div className="orbit-counter">
                <div className="floating-card orbit-planet"><Cpu size={17} aria-hidden="true" /><span>ECM и электронный документооборот</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="orbit-core floating-card" style={{ "--i": 6 } as CSSProperties}>
        <Cpu size={17} aria-hidden="true" />
        <span>ИТ-инфраструктура и АСУТП</span>
      </div>
    </div>
  );
}