import mainBg from '../../images/main_bg_new.jpg';
import profileImage from '../../images/jmh.jpg';
import yang from '../../images/yang.png';
import ace from '../../images/ace.png';
import rain from '../../images/rain.png';
import bong from '../../images/bong.png';
import mung from '../../images/mung.png';
import dam from '../../images/dam.png';
import bnf from '../../images/bnf.png';

const skills = ['HTML', 'CSS', 'SCSS', 'JavaScript', 'jQuery', 'Figma', 'Jira', 'Git', 'Slack', 'Gulp', 'Photoshop'];
const works = [
  { name: '양재성모안과', title: '양재성모안과 모바일', description: '21.01. 메인/상세페이지/유지보수운영', stack: 'HTML / CSS / jQuery / JavaScript / PHP', image: yang, url: 'http://yjeye.co.kr?ps_mobile=on' },
  { name: '에이스 여성의원', title: '에이스 여성의원', description: '21.02. 메인/상세페이지/게시판/유지보수운영', stack: 'HTML/CSS/JQUERY/JAVASCRIPT/PHP', image: ace, url: 'http://www.acewomen.co.kr' },
  { name: '무지개세무법인', title: '무지개세무법인', description: '21.03 ~ 04. 메인/상세페이지/게시판/유지보수운영', stack: 'HTML/CSS/JQUERY/JAVASCRIPT/PHP', image: rain, url: 'http://www.taxclinic.co.kr' },
  { name: '봉봉성형외과', title: '봉봉성형외과', description: '21.04 ~ 05. 메인/상세페이지/게시판/유지보수운영', stack: 'HTML/CSS/JQUERY/JAVASCRIPT/PHP', image: bong, url: 'http://www.bongbongclinic.com' },
  { name: '명진단영상검진센터', title: '명진단영상검진센터', description: '21.06 ~ 07. 메인/상세페이지/게시판/유지보수운영', stack: 'HTML/CSS/JQUERY/JAVASCRIPT/PHP', image: mung, url: 'http://mdrc.co.kr' },
  { name: '담청', title: '담청', description: '21.08 ~ 09. 메인/상세페이지/게시판/유지보수운영', stack: 'HTML/CSS/JQUERY/JAVASCRIPT/PHP', image: dam, url: 'http://troutmarket.co.kr' },
  { name: '비엔에프솔루션', title: '비엔에프솔루션', description: '21.10. 메인/상세페이지/게시판/유지보수운영', stack: 'HTML/CSS/JQUERY/JAVASCRIPT/PHP', image: bnf, url: 'http://bnfsolution.co.kr' },
];

export function Home() {
  return (
    <section className="home" id="home" aria-labelledby="home-title">
      <h2 id="home-title" className="visually-hidden">홈</h2>
      <img src={mainBg} alt="" className="home__bg" aria-hidden="true" decoding="async" />
      <div className="home__text">
        <p className="home__kicker">HELLO.</p>
        <p className="home__title">WEB PUBLISHER.</p>
      </div>
      <div className="home__scroll-indicator" aria-hidden="true"><span /></div>
    </section>
  );
}

export function About() {
  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="about__inner">
        <h2 className="section-title" id="about-title">About Me</h2>
        <div className="profile">
          <span className="profile__bg-text profile__bg-text--01" aria-hidden="true">나로 말할 것 같으면</span>
          <span className="profile__bg-text profile__bg-text--02" aria-hidden="true">저는 이런걸 잘해요!</span>
          <div className="profile__content">
            <figure className="profile__image">
              <img src={profileImage} alt="조미현의 프로필 사진" loading="lazy" decoding="async" />
              <figcaption className="visually-hidden">프로필 사진</figcaption>
            </figure>
            <div className="profile__info">
              <h3 className="profile__title">배움이 즐거운 웹퍼블리셔 조미현입니다.</h3>
              <p className="profile__desc">
                새로운 것을 배우는 건 매우 설레는 일입니다.<br className="mo" aria-hidden="true" />
                항상 설레는 마음으로 배움에 감사하며 업무에 임하겠습니다.
              </p>
            </div>
          </div>
          <section className="skills" aria-labelledby="skills-title">
            <h3 className="skills__title" id="skills-title">My Skill</h3>
            <ul className="skills__list">{skills.map((skill) => <li className="skills__item" key={skill}><span>{skill}</span></li>)}</ul>
          </section>
        </div>
      </div>
    </section>
  );
}

export function Works() {
  return (
    <section className="work" id="work" aria-labelledby="work-title">
      <div className="work__inner">
        <h2 className="section-title" id="work-title">WORKS.</h2>
        <div className="work__list">
          {works.map((work) => (
            <article className="work-card" key={work.name}>
              <span className="work-card__bg-text">{work.name}</span>
              <div className="work-card__image"><img src={work.image} alt={work.name} loading="lazy" decoding="async" /></div>
              <div className="work-card__info">
                <p className="work-card__title">{work.title}</p>
                <p className="work-card__desc">{work.description}</p>
                <p className="work-card__stack">{work.stack}</p>
                <a className="work-card__link" href={work.url} target="_blank" rel="noopener noreferrer">
                  Learn More<i className="fi-rr-arrow-right" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <footer className="footer contact" id="contact" aria-labelledby="contact-title">
      <h2 className="section-title" id="contact-title">Contact.</h2>
      <a href="mailto:wga717@naver.com" className="contact__email">wga717@naver.com</a>
      <p className="contact__notice">
        2022 All right reserved<br />
        본 사이트는 상업적 목적이 아닌 개인 포트폴리오 사이트로 제작되었습니다.
      </p>
    </footer>
  );
}
