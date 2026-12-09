import { useRef } from 'react';
import { projectStack } from '../data/portfolio.js';

export default function ProjectDetail({ project, onClose }) {
  const dialogRef = useRef(null);

  return (
    <dialog
      className="project-detail"
      ref={(element) => {
        dialogRef.current = element;
        if (element && !element.open) element.showModal();
      }}
      aria-labelledby="project-detail-title"
      onClose={onClose}
    >
      <div className="project-detail__scroll">
        <div className="project-detail__top">
          <span>{project.type} · {project.period}</span>
          <button type="button" className="project-detail__close" aria-label="팝업 닫기" onClick={() => dialogRef.current.close()}>
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <div className="project-detail__body">
          <h2 id="project-detail-title">{project.title}</h2>
          <dl className="project-detail__facts">
            <div><dt>담당 역할</dt><dd>웹 퍼블리싱</dd></div>
            <div><dt>구현 및 운영 범위</dt><dd>{project.scope.join(' · ')}</dd></div>
            <div><dt>사용 기술</dt><dd>{projectStack.join(' · ')}</dd></div>
          </dl>
          <figure className="project-detail__figure">
            <a
              className="project-detail__image-link"
              href={project.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} 사이트 방문 (새 탭)`}
            >
              <img src={project.largeImage} width="1320" height="800" alt={`${project.title} 작업 화면`} decoding="async" />
            </a>
          </figure>
        </div>
      </div>
    </dialog>
  );
}
