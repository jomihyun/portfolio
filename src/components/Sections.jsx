import { useEffect, useRef, useState } from 'react';
import profileImage from '../../images/optimized/jmh-600.jpg';
import { projectStack, works } from '../data/portfolio.js';
import ProjectDetail from './ProjectDetail.jsx';
import SectionTitle, { RevealLetters } from './SectionTitle.jsx';
import useWorkGallery from '../hooks/useWorkGallery.js';

const expertise = [
  {
    title: '화면 구현',
    description: '시맨틱 마크업과 유연한 레이아웃으로 반응형 화면을 구현합니다. 키보드 탐색과 읽기 순서도 함께 고려합니다.',
    tools: 'HTML · CSS · SCSS · 반응형 웹 · 웹 접근성',
  },
  {
    title: '인터랙션',
    description: '화면 전환과 요소의 상태 변화를 구현하고, 터치 환경과 모션 설정에 맞춰 움직임을 조정합니다.',
    tools: 'JavaScript · jQuery · GSAP',
  },
  {
    title: '협업과 운영',
    description: '디자인과 개발 사이의 구현 사항을 조율하고, 페이지와 게시판 구축부터 운영·유지보수까지 맡아왔습니다.',
    tools: 'Git · Figma · Jira · Slack · Gulp · Photoshop',
  },
];

export function Home() {
  return (
    <section className="home" id="home" aria-labelledby="home-title">
      <div className="home__marquee" aria-hidden="true">
        <div className="home__marquee-track">
          <span>WEB PUBLISHER · PORTFOLIO ·</span>
          <span>WEB PUBLISHER · PORTFOLIO ·</span>
        </div>
      </div>
      <div className="shell home__inner">
        <h1 className="home__title home__enter" id="home-title" lang="en">
          <span>JOMIHYUN</span>
          <span>PORTFOLIO</span>
        </h1>
        <div className="home__description home__enter">
          <p>안녕하세요. 웹에이전시 경력 5년 차 웹 퍼블리셔 조미현입니다.</p>
          <p>반응형 화면 구현부터 웹 접근성, 인터랙션과 운영까지 함께합니다.</p>
        </div>
      </div>
    </section>
  );
}

function WorkCard({ project, index, onOpen }) {
  return (
    <article className="work-card">
      <div className="work-card__image">
        <img
          src={project.smallImage}
          srcSet={`${project.smallImage} 660w, ${project.largeImage} 1320w`}
          sizes="(min-width: 80rem) 736px, (min-width: 58rem) 64vw, 88vw"
          width="660"
          height="400"
          alt={`${project.title} 작업 화면`}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="work-card__info">
        <div>
          <p className="work-card__meta">
            <span className="work-card__number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            {project.type} · {project.period}
          </p>
          <h3>{project.title}</h3>
          <p className="work-card__scope">{project.scope.join(' · ')}</p>
          <p className="work-card__stack">{projectStack.join(' · ')}</p>
        </div>
        <button
          className="work-card__button"
          type="button"
          aria-label={`${project.title} 프로젝트 상세 보기`}
          aria-haspopup="dialog"
          onClick={(event) => onOpen(project, event.currentTarget)}
        />
      </div>
    </article>
  );
}

export function Works() {
  const { stageRef, viewportRef, edges, move } = useWorkGallery();
  const [selected, setSelected] = useState(null);
  const triggerRef = useRef(null);

  function openProject(project, trigger) {
    triggerRef.current = trigger;
    setSelected(project);
  }

  function closeProject() {
    setSelected(null);
    triggerRef.current?.focus();
  }

  return (
    <section className="work section-space" id="work" aria-labelledby="work-title">
      <div className="shell">
        <div className="work-stage" ref={stageRef}>
          <div className="work-stage__sticky">
            <div className="section-heading">
              <SectionTitle id="work-title" text="Selected" emphasis="works." />
              <p>메인 화면부터 상세 페이지, 게시판과 운영까지 담당한 웹에이전시 프로젝트입니다.</p>
            </div>
            <div className="work__toolbar">
              <p>{works.length}개 프로젝트</p>
              <div className="work__controls" role="group" aria-label="프로젝트 탐색">
                <button
                  type="button"
                  aria-label="이전 프로젝트"
                  aria-disabled={edges.start}
                  onClick={() => !edges.start && move(-1)}
                >
                  ←
                </button>
                <button
                  type="button"
                  aria-label="다음 프로젝트"
                  aria-disabled={edges.end}
                  onClick={() => !edges.end && move(1)}
                >
                  →
                </button>
              </div>
            </div>
            <div className="work__viewport" ref={viewportRef}>
              <div className="work__list">
                {works.map((project, index) => (
                  <WorkCard key={project.id} project={project} index={index} onOpen={openProject} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      {selected && <ProjectDetail project={selected} onClose={closeProject} />}
    </section>
  );
}

export function About() {
  return (
    <section className="about section-space" id="about" aria-labelledby="about-title">
      <div className="shell">
        <div className="section-heading">
          <SectionTitle id="about-title" text="About" emphasis="me." />
        </div>
        <div className="profile">
          <figure className="profile__image" data-reveal>
            <img
              src={profileImage}
              alt="프로필 사진"
              width="600"
              height="800"
              loading="lazy"
              decoding="async"
            />
          </figure>
          <div className="profile__content">
            <div className="profile__info" data-reveal>
              <h3>조미현</h3>
              <p className="profile__role">웹에이전시 5년 차 웹 퍼블리셔</p>
              <p>새로운 기술을 배우는 즐거움을 바탕으로, 디자인 의도를 다양한 화면에 옮기고 운영 과정에서도 다루기 쉬운 코드를 작성합니다.</p>
            </div>
            {expertise.map(({ title, description, tools }) => (
              <article className="profile__expertise" key={title} data-reveal>
                <h3>{title}</h3>
                <div>
                  <p>{description}</p>
                  <p className="profile__tools">{tools}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const email = 'wga717@naver.com';
const emailHref = `mailto:${email}`;

function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    function updateVisibility() {
      setIsVisible(window.scrollY >= window.innerHeight / 2);
    }

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility);
    return () => {
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, []);

  return (
    <a className="back-to-top" href="#top" aria-label="맨 위로" data-visible={isVisible}>
      <span aria-hidden="true">↑</span>
    </a>
  );
}

export function Contact() {
  return (
    <footer className="contact" id="contact" aria-labelledby="contact-title">
      <div className="shell">
        <div className="contact__main">
          <h2 id="contact-title" data-reveal>같이 만들 웹사이트가 있나요?</h2>
          <a className="contact__address" href={emailHref} aria-label={email} data-reveal-letters>
            <RevealLetters text={email} />
          </a>
          <div className="contact__message" data-reveal>
            <p>협업 제안이나 포트폴리오에 관해 궁금한 점이 있다면 편하게 연락해 주세요.</p>
            <a className="contact__cta" href={emailHref}>메일 보내기</a>
          </div>
        </div>
        <div className="contact__bottom">
          <p>© 2026 조미현</p>
        </div>
      </div>
      <BackToTop />
    </footer>
  );
}
