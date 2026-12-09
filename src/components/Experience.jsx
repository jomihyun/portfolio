import { useEffect, useRef } from 'react';
import { experience } from '../data/experience.js';
import SectionTitle from './SectionTitle.jsx';

function ExperienceProjects({ projects }) {
  return (
    <details className="experience__group">
      <summary className="experience__toggle">
        <span className="experience__show">프로젝트 {projects.length}건 보기</span>
        <span className="experience__hide">프로젝트 접기</span>
        <span className="experience__chevron" aria-hidden="true" />
      </summary>
      <ul className="experience__projects" role="list">
        {projects.map(({ name, period, contribution, work, implementation }) => (
          <li className="experience__project" key={name}>
            <p className="experience__project-period">{period}</p>
            <div>
              <h4>{name}</h4>
              <p className="experience__contribution">{contribution}</p>
              <dl className="experience__project-facts">
                <div><dt>담당 업무</dt><dd>{work}</dd></div>
                <div><dt>구현 및 기술</dt><dd>{implementation}</dd></div>
              </dl>
            </div>
          </li>
        ))}
      </ul>
    </details>
  );
}

export default function Experience() {
  const timelineRef = useRef(null);

  useEffect(() => {
    const timeline = timelineRef.current;
    let frame = 0;
    let previousProgress;

    function updateProgress() {
      frame = 0;
      const { top, height } = timeline.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (window.innerHeight * 0.55 - top) / Math.max(1, height)));
      if (progress === previousProgress) return;
      previousProgress = progress;
      timeline.style.setProperty('--experience-progress', progress);
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(updateProgress);
    }

    const resize = 'ResizeObserver' in window ? new ResizeObserver(scheduleUpdate) : null;
    resize?.observe(timeline);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    scheduleUpdate();

    return () => {
      resize?.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.cancelAnimationFrame(frame);
      timeline.style.removeProperty('--experience-progress');
    };
  }, []);

  return (
    <section className="experience section-space" id="experience" aria-labelledby="experience-title">
      <div className="shell">
        <div className="section-heading">
          <SectionTitle id="experience-title" text="Experience." />
        </div>
        <ol className="experience__timeline" ref={timelineRef} role="list">
          {experience.map(({ company, start, end, summary, projects }) => (
            <li className="experience__entry" key={company}>
              <p className="experience__period">
                <time dateTime={start}>{start.replace('-', '.')}</time>
                <span aria-hidden="true">—</span>
                <span className="visually-hidden">부터 </span>
                {end ? <time dateTime={end}>{end.replace('-', '.')}</time> : '현재'}
              </p>
              <div className="experience__content" data-reveal>
                <h3>{company}</h3>
                <p className="experience__role">웹 퍼블리셔</p>
                <p className="experience__summary">{summary}</p>
                <ExperienceProjects projects={projects} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
