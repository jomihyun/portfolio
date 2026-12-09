const images = import.meta.glob('../../images/optimized/{ace,bnf,bong,dam,mung,rain,yang}-{660,1320}.jpg', {
  eager: true,
  import: 'default',
  query: '?url',
});

export const projectStack = ['HTML', 'CSS', 'jQuery', 'JavaScript', 'PHP'];
export const portfolioRepository = 'https://github.com/jomihyun/portfolio';

const projects = [
  ['bnf', '비엔에프솔루션', '기업 웹사이트', '2021.10'],
  ['bong', '봉봉성형외과', '의료기관 웹사이트', '2021.04–05'],
  ['mung', '명진단영상검진센터', '의료기관 웹사이트', '2021.06–07'],
  ['dam', '담청', '웹사이트', '2021.08–09'],
  ['rain', '무지개세무법인', '세무법인 웹사이트', '2021.03–04'],
  ['ace', '에이스 여성의원', '의료기관 웹사이트', '2021.02'],
  ['yang', '양재성모안과 모바일', '의료기관 모바일 웹사이트', '2021.01'],
];
const projectUrls = {
  bnf: 'http://bnfsolution.co.kr',
  bong: 'http://www.bongbongclinic.com',
  mung: 'http://mdrc.co.kr',
  dam: 'http://troutmarket.co.kr',
  rain: 'http://www.taxclinic.co.kr',
  ace: 'http://www.acewomen.co.kr',
  yang: 'http://yjeye.co.kr?ps_mobile=on',
};

export const works = projects.map(([id, title, type, period]) => ({
  id,
  title,
  type,
  period,
  url: projectUrls[id],
  scope: id === 'yang'
    ? ['메인 페이지', '상세 페이지', '운영·유지보수']
    : ['메인 페이지', '상세 페이지', '게시판', '운영·유지보수'],
  smallImage: images[`../../images/optimized/${id}-660.jpg`],
  largeImage: images[`../../images/optimized/${id}-1320.jpg`],
}));
