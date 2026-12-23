const TYPES = {
  flutter: { name: 'Flutter', accent: '#02569B', pale: '#e3f2fa', logo: 'flutter', lead: '어디서든 자연스럽게 어울리는 유연한 연결자', reason: '당신은 새로운 환경에 들어가도 사람들과 금세 호흡을 맞춥니다. 서로 다른 생각을 한데 모아 보기 좋은 결과로 만드는 것을 즐기죠. 다양한 환경에서 하나의 경험을 만들어 내는 Flutter처럼, 당신의 장점은 유연함과 조화로움이에요.', description: 'Google이 만든 앱 개발 도구예요. 하나의 코드로 iOS, Android, 웹 등 여러 플랫폼에서 앱 화면과 기능을 만들 수 있어요.', tags: ['적응력', '협업', '균형감'] },
  javascript: { name: 'JavaScript', accent: '#E0C919', pale: '#f7edcb', logo: 'javascript', lead: '생각보다 행동이 빠른 에너지 메이커', reason: '떠오른 아이디어를 오래 묵혀 두기보다 일단 움직여 보는 편이에요. 상황에 맞춰 빠르게 반응하고 주변 분위기까지 생기 있게 만들죠. 웹에 활기를 더하는 JavaScript처럼, 당신은 어디서든 새로운 가능성을 시작합니다.', description: '웹페이지에 동작과 상호작용을 더하는 프로그래밍 언어예요. 브라우저뿐 아니라 서버와 여러 앱 환경에서도 사용돼요.', tags: ['실행력', '호기심', '순발력'] },
  typescript: { name: 'TypeScript', accent: '#3178C6', pale: '#e4edf7', logo: 'typescript', lead: '배려 깊은 기준으로 함께 오래 가는 설계자', reason: '작은 약속을 소중히 여기고, 모두가 이해할 수 있도록 생각을 정리합니다. 서두르기보다 실수를 줄일 방법을 먼저 살피죠. 분명한 기준으로 협업을 돕는 TypeScript처럼, 당신이 있으면 일이 한층 든든해집니다.', description: 'JavaScript에 타입 표기를 더한 프로그래밍 언어예요. 코드를 실행하기 전에 오류를 찾고, 규모가 큰 프로그램도 더 명확하게 관리하도록 도와줘요.', tags: ['명확함', '신뢰', '계획성'] },
  react: { name: 'React', accent: '#58C4DC', pale: '#e7f7fa', logo: 'react', lead: '작은 조각을 연결해 살아 있는 경험을 만드는 사람', reason: '큰 문제도 작은 부분으로 나누면 더 선명하게 보입니다. 사람들의 반응을 살피며 필요한 부분을 고치고, 각자의 역할을 연결해 하나의 흐름으로 만들죠. 작은 구성 요소를 모아 화면을 만드는 React처럼, 당신은 변화에 맞춰 경험을 다듬어 갑니다.', description: '사용자 인터페이스를 만드는 JavaScript 라이브러리예요. 화면을 재사용 가능한 컴포넌트로 나누고, 데이터가 바뀌면 필요한 화면을 갱신해요.', tags: ['연결력', '관찰력', '유연함'] },
  java: { name: 'Java', accent: '#E76F00', pale: '#fbe9dc', logo: 'java', lead: '꾸준한 원칙으로 복잡한 일을 체계화하는 사람', reason: '일을 시작할 때 기준과 역할부터 명확히 정해요. 같은 일을 반복할 때도 일정한 품질을 유지할 수 있는 방법을 찾죠. 여러 부분을 객체로 나누어 큰 프로그램을 구성하는 Java처럼, 당신은 오래 이어갈 수 있는 체계를 만듭니다.', description: '객체 지향 프로그래밍을 지원하는 언어예요. Java 가상 머신을 통해 여러 환경에서 실행할 수 있고 서버와 기업용 소프트웨어 등에 쓰여요.', tags: ['일관성', '체계성', '지속성'] },
  github: { name: 'GitHub', accent: '#24292F', pale: '#e9edf1', logo: 'github', lead: '함께한 과정을 기록하고 성장을 나누는 사람', reason: '작은 변화도 함께 기억할 수 있도록 남겨요. 다른 사람의 의견을 받아들이고 내가 배운 것도 기꺼이 공유하죠. 코드와 작업 과정을 함께 관리하는 GitHub처럼, 당신은 서로의 경험을 연결해 더 좋은 결과를 만들어요.', description: 'Git 저장소를 온라인에서 관리하고 개발자들이 협업할 수 있도록 돕는 플랫폼이에요. 코드 공유, 변경 검토, 이슈 관리 등에 사용해요.', tags: ['공유', '협업', '기록'] },
  cpp: { name: 'C++', accent: '#00599C', pale: '#e5f1f9', logo: 'cpp', lead: '어려운 과제의 가능성을 끝까지 넓히는 도전가', reason: '복잡한 과제를 만나면 오히려 흥미를 느껴요. 여러 방법을 직접 비교하고 필요한 기술을 조합해 더 나은 결과를 만들죠. 성능과 다양한 구현 방식을 제공하는 C++처럼, 당신은 어려운 문제에서도 가능성을 넓혀 가요.', description: 'C에서 발전한 범용 프로그래밍 언어예요. 객체 지향과 제네릭 프로그래밍을 지원하며 게임 엔진, 시스템 소프트웨어와 고성능 프로그램에 쓰여요.', tags: ['도전', '응용력', '정교함'] },
  swift: { name: 'Swift', accent: '#F05138', pale: '#fce9e5', logo: 'swift', lead: '복잡한 과정을 간결하게 다듬는 실용적인 제작자', reason: '필요한 것이 무엇인지 먼저 생각하고, 복잡한 과정은 간단하게 풀어내요. 익숙한 방법도 더 편리하게 바꿀 수 있다면 기꺼이 손을 대죠. 읽기 쉽고 안전한 코드 작성을 돕는 Swift처럼, 당신은 실용적인 아이디어를 완성도 높은 결과로 만들어요.', description: 'Apple이 개발한 프로그래밍 언어예요. iPhone, iPad, Mac 앱뿐 아니라 서버와 여러 플랫폼의 프로그램에도 활용할 수 있어요.', tags: ['간결함', '실용성', '완성도'] },
  c: { name: 'C', accent: '#00599C', pale: '#e5f1f9', logo: 'c', lead: '원리를 파고들어 필요한 것을 직접 만드는 탐구자', reason: '익숙한 방법도 왜 그렇게 작동하는지 궁금해합니다. 겉으로 보이는 결과보다 안쪽의 흐름을 이해하고, 필요한 도구를 직접 만들어 보며 배웁니다. 기본 요소를 조합해 프로그램의 동작을 세밀하게 다루는 C처럼, 당신은 문제의 바탕부터 이해하려는 사람입니다.', description: '컴퓨터의 동작을 비교적 가까이에서 다룰 수 있는 프로그래밍 언어예요. 운영체제, 임베디드 기기, 성능이 중요한 프로그램 등을 만드는 데 쓰여요.', tags: ['원리 탐구', '직접 제어', '기초 체력'] },
  python: { name: 'Python', accent: '#3776AB', pale: '#e7eef5', logo: 'python', lead: '복잡한 이야기도 쉽게 풀어내는 다정한 탐험가', reason: '새로운 분야를 배우는 데 거리낌이 없고, 어려운 생각도 쉬운 말로 나눌 줄 압니다. 궁금한 것이 생기면 차근차근 파고들죠. 여러 분야에서 쓰이는 Python처럼, 당신의 가능성은 한곳에 머물지 않아요.', description: '읽기 쉬운 문법으로 다양한 프로그램을 만들 수 있는 프로그래밍 언어예요. 자동화, 데이터 분석, 인공지능, 웹 개발 등 여러 분야에서 쓰여요.', tags: ['배움', '설명력', '개방성'] },
  rust: { name: 'Rust', accent: '#6a4c3c', pale: '#f3e8e0', logo: 'rust', lead: '보이지 않는 부분까지 믿음직하게 챙기는 수호자', reason: '빨리 끝내는 것보다 제대로 해내는 데 마음이 갑니다. 문제가 생기기 전에 작은 징후를 알아보고, 한번 맡은 일은 끝까지 책임지죠. 안정적인 기반을 중시하는 Rust처럼, 당신은 곁에 있는 사람에게 신뢰를 줍니다.', description: '속도와 메모리 안전성을 중요하게 다루는 프로그래밍 언어예요. 운영체제나 개발 도구처럼 성능과 안정성이 필요한 소프트웨어를 만드는 데 쓰여요.', tags: ['책임감', '집중력', '안정감'] },
  css: { name: 'CSS', accent: '#663399', pale: '#f0e7f7', logo: 'css', lead: '평범한 순간을 나답게 바꾸는 감각가', reason: '다른 사람이 지나치는 작은 차이를 잘 발견합니다. 같은 내용이라도 어떻게 전하느냐에 따라 느낌이 달라진다는 걸 알죠. 화면의 인상을 만드는 CSS처럼, 당신은 일상에 자기만의 결을 더합니다.', description: '웹페이지의 모양과 배치를 정하는 스타일 언어예요. 색상, 글꼴, 간격, 화면 크기에 따른 레이아웃을 조절해요.', tags: ['관찰력', '표현력', '감각'] },
  html: { name: 'HTML', accent: '#E34F26', pale: '#fbe9e2', logo: 'html', lead: '모두가 길을 찾을 수 있게 뼈대를 세우는 사람', reason: '복잡한 이야기를 만나면 먼저 중요한 내용을 골라 순서를 잡습니다. 누구나 쉽게 이해하고 다음 단계로 나아갈 수 있도록 길을 만들어 주죠. 페이지의 구조를 세우는 HTML처럼, 당신은 좋은 시작을 만드는 사람이에요.', description: '웹페이지의 제목, 문단, 링크, 이미지 같은 내용과 구조를 만드는 마크업 언어예요. 브라우저가 무엇을 보여주고 각 요소가 어떤 역할인지 이해하도록 도와줘요.', tags: ['구조화', '명료함', '기초'] },
  sql: { name: 'SQL', accent: '#0F766E', pale: '#e5f2f0', logo: 'sql', lead: '흩어진 정보에서 핵심을 찾아내는 분석가', reason: '복잡한 이야기를 들으면 먼저 정보를 나누고, 무엇이 중요한지 차근차근 살펴봅니다. 서로 다른 조각 사이에서 반복되는 흐름과 답을 찾아내죠. 데이터를 묻고 정리해 필요한 결과를 찾는 SQL처럼, 당신은 중요한 단서를 놓치지 않는 분석가예요.', description: '데이터베이스의 정보를 조회하고 정리하는 데 쓰는 언어예요. 조건에 맞는 데이터를 찾거나 새 정보를 추가·수정할 수 있어요.', tags: ['분석력', '정리력', '핵심 파악'] }
};

const TYPE_INSIGHTS = {
  flutter: '새로운 자리에서도 사람들의 리듬을 금세 맞춰요.',
  javascript: '떠오른 아이디어를 오래 묵히지 않고 바로 움직여요.',
  typescript: '작은 약속을 지키고, 함께 이해할 기준을 세워요.',
  react: '작은 부분을 연결하고, 반응을 보며 계속 다듬어요.',
  java: '반복되는 일에도 일관된 기준을 만들어 적용해요.',
  github: '함께한 작업의 과정과 배운 점을 기록하고 공유해요.',
  cpp: '난도가 높은 과제일수록 새로운 시도를 해보고 싶어져요.',
  swift: '복잡한 과정에서 불필요한 단계를 덜어 내요.',
  c: '익숙한 도구라도 어떻게 작동하는지 궁금해해요.',
  python: '낯선 주제도 자기만의 속도로 쉽게 풀어내요.',
  rust: '작은 위험을 먼저 살피고, 맡은 일은 끝까지 지켜요.',
  css: '남들이 놓친 작은 디테일로 평범한 순간을 바꿔요.',
  html: '복잡한 내용도 누구나 따라올 수 있게 순서를 세워요.',
  sql: '복잡한 이야기에서 중요한 단서를 먼저 찾아내요.'
};

const TYPE_LEARNING = {
  flutter: { use: '하나의 코드로 휴대전화와 웹에서 쓸 앱을 만들 때 사용해요. 화면을 작은 위젯으로 조립하는 방식이 핵심이에요.', concept: '위젯', example: "Text('안녕, Flutter!')", outcome: 'Text 위젯이 화면에 “안녕, Flutter!”라는 글자를 보여줘요.' },
  javascript: { use: '버튼을 눌렀을 때 화면이 바뀌거나, 입력에 맞춰 내용을 보여주는 웹 기능에 쓰여요.', concept: '변수', example: 'const name = "JavaScript";\nconsole.log(name);', outcome: 'name에 저장한 JavaScript가 콘솔에 출력돼요.' },
  typescript: { use: '여러 사람이 함께 만드는 웹 서비스에서 값의 종류를 미리 정해 실수를 줄일 때 유용해요.', concept: '타입', example: 'const count: number = 3;\nconsole.log(count);', outcome: 'count는 숫자라는 약속을 갖고, 실행하면 3이 출력돼요.' },
  react: { use: '상태에 따라 내용이 달라지는 웹 화면을 만들 때 사용해요. 버튼, 카드 같은 부분을 컴포넌트로 나누어 다시 쓸 수 있어요.', concept: '컴포넌트', example: 'function Greeting() {\n  return <h1>안녕하세요!</h1>;\n}', outcome: 'Greeting 컴포넌트를 화면에 넣으면 인사말 제목이 보여요.' },
  java: { use: '웹 서비스의 서버나 업무 시스템처럼 오래 관리할 프로그램을 개발할 때 사용해요.', concept: '클래스', example: 'class Main {\n  public static void main(String[] args) {\n    System.out.println("Java");\n  }\n}', outcome: 'Main 클래스의 main 메서드가 실행되어 Java를 출력해요.' },
  github: { use: '프로젝트를 공유하고 Pull Request로 변경 내용을 검토하거나 이슈로 할 일을 관리할 때 사용해요.', concept: 'README', example: '# My Project\n\n작업한 내용을 기록하고 공유해요.', outcome: '저장소의 README.md가 프로젝트 소개 페이지에 표시돼요.' },
  cpp: { use: '게임이나 처리 속도가 중요한 프로그램에서 복잡한 기능을 효율적으로 구현할 때 사용해요.', concept: '출력', example: '#include <iostream>\nint main() {\n  std::cout << "C++";\n  return 0;\n}', outcome: '표준 출력 스트림을 통해 C++가 출력돼요.' },
  swift: { use: 'Apple 기기용 앱의 기능을 만들거나 SwiftUI와 함께 앱 화면을 구성할 때 사용해요.', concept: '상수', example: 'let name = "Swift"\nprint(name)', outcome: 'name에 저장한 Swift가 콘솔에 출력돼요.' },
  c: { use: '기기의 동작을 제어하거나 속도와 메모리 사용을 세밀하게 다뤄야 할 때 사용해요.', concept: '함수', example: '#include <stdio.h>\nint main(void) {\n  printf("안녕하세요!\\n");\n  return 0;\n}', outcome: 'main 함수가 실행되면서 인사말을 출력해요.' },
  python: { use: '반복되는 일을 자동화하거나 데이터를 정리하고 분석할 때 자주 사용해요.', concept: '반복문', example: 'for name in ["CSS", "SQL"]:\n    print(name)', outcome: 'CSS와 SQL이 차례로 한 줄씩 출력돼요.' },
  rust: { use: '빠른 속도와 메모리 안전성이 중요한 개발 도구나 시스템 프로그램을 만들 때 사용해요.', concept: '변수와 타입', example: 'let count: i32 = 3;\nprintln!("{count}");', outcome: 'count를 정수로 선언하고 3을 출력해요.' },
  css: { use: '웹페이지의 색, 글꼴, 여백과 화면 크기에 따른 배치를 꾸밀 때 사용해요.', concept: '선택자', example: '.card {\n  color: rebeccapurple;\n}', outcome: 'card 클래스를 가진 요소의 글자색이 보라색으로 바뀌어요.' },
  html: { use: '웹사이트의 글과 이미지, 버튼, 링크를 의미에 맞게 배치해 페이지의 기본 구조를 만들 때 사용해요.', concept: '요소', example: '<h1>안녕, HTML!</h1>\n<p>첫 번째 페이지예요.</p>', outcome: '큰 제목과 그 아래 문단이 화면에 나타나요.' },
  sql: { use: '쇼핑몰의 상품이나 도서관의 책처럼 저장된 데이터 중 필요한 항목을 찾을 때 사용해요.', concept: '조건 조회', example: 'SELECT name\nFROM books\nWHERE available = TRUE;', outcome: '대출 가능한 책의 이름만 조회해요.' }
};

const LIGHTFRAME_PROJECTS = {
  flutter: { title: 'FlutterDemo', role: 'Dart와 Flutter로 앱 화면을 만드는 실험을 했어요.', url: 'https://github.com/justcallmelightt/FlutterDemo' },
  javascript: { title: 'TYPE / TECH', role: '질문 전환과 결과 계산, 공유 기능을 JavaScript로 만들었어요.', url: 'https://github.com/justcallmelightt/TYPE-TECH', site: 'https://justcallmelightt.github.io/TYPE-TECH/', more: [{ title: 'Skillstudio', role: '스킬 작성 화면의 상호작용을 JavaScript로 만들었어요.', url: 'https://github.com/justcallmelightt/Skillstudio', site: 'https://skillstudio0.vercel.app/' }] },
  typescript: { title: 'Storyframe', role: '이야기 편집 화면의 동작과 상태를 TypeScript로 구성했어요.', url: 'https://github.com/justcallmelightt/Storyframe', site: 'https://storyframe0.vercel.app/', more: [{ title: 'Light Intelligence', role: 'AI 대화 화면의 인터페이스를 TypeScript로 만들었어요.', url: 'https://github.com/justcallmelightt/Light-intelligence', site: 'https://light-intelli.vercel.app/' }] },
  react: { title: 'Storyframe', role: '이야기 편집 화면을 React 컴포넌트로 구성했어요.', url: 'https://github.com/justcallmelightt/Storyframe', site: 'https://storyframe0.vercel.app/', more: [{ title: 'Light Intelligence', role: 'AI 대화와 위키 화면을 React 컴포넌트로 만들었어요.', url: 'https://github.com/justcallmelightt/Light-intelligence', site: 'https://light-intelli.vercel.app/' }] },
  github: { title: 'TYPE / TECH', role: 'GitHub에 소스와 변경 이력을 공유하고 GitHub Pages로 사이트를 공개하고 있어요.', url: 'https://github.com/justcallmelightt/TYPE-TECH', site: 'https://justcallmelightt.github.io/TYPE-TECH/' },
  swift: { title: 'EcoCheck', role: 'iOS 앱의 화면과 지도 기능을 Swift와 SwiftUI로 구현했어요.', url: 'https://github.com/justcallmelightt/EcoCheck' },
  c: { title: 'C-Languages', role: '기본 문법과 알고리즘을 C로 직접 구현하며 익혔어요.', url: 'https://github.com/justcallmelightt/C-Languages' },
  python: { title: 'EcoCheck', role: '서울시 수거함 원본 데이터를 서비스용 형식으로 바꾸는 스크립트에 Python을 사용했어요.', url: 'https://github.com/justcallmelightt/EcoCheck' },
  css: { title: 'CSSLetter', role: '편지를 꾸미고 읽는 화면의 색과 배치를 CSS로 만들었어요.', url: 'https://github.com/justcallmelightt/CSSLetter', site: 'https://cssletter.vercel.app/', more: [{ title: 'Lightframe', role: '브랜드 소개 화면의 타이포그래피와 레이아웃을 CSS로 표현했어요.', url: 'https://github.com/justcallmelightt/Lightframe.', site: 'https://lightframe0.vercel.app/' }] },
  html: { title: 'CSSLetter', role: '편지 작성과 감상 화면의 내용 구조를 HTML로 만들었어요.', url: 'https://github.com/justcallmelightt/CSSLetter', site: 'https://cssletter.vercel.app/', more: [{ title: 'Lightframe', role: '브랜드 소개 페이지의 콘텐츠 구조를 HTML로 만들었어요.', url: 'https://github.com/justcallmelightt/Lightframe.', site: 'https://lightframe0.vercel.app/' }] },
  sql: { title: 'EcoCheck', role: '수거함 위치 데이터를 저장하고 조회하는 SQL을 작성했어요.', url: 'https://github.com/justcallmelightt/EcoCheck' }
};

function supportingReason(reason) {
  const firstSentenceEnd = reason.indexOf('. ');
  return firstSentenceEnd === -1 ? reason : reason.slice(firstSentenceEnd + 2);
}

const QUESTIONS = [
  { title: '새로운 모임에 처음 갔을 때, 나는?', weight: 7, answers: [
    ['먼저 말을 걸며 분위기를 연다', 'javascript', 'react'], ['사람들의 대화를 듣고 자연스럽게 섞인다', 'flutter', 'react'], ['한 사람씩 반응을 살피며 대화를 이어 준다', 'react', 'flutter'], ['눈에 띄는 작은 디테일에 관심이 간다', 'css', 'html'], ['함께 나눈 이야기나 약속을 정리하고 공유한다', 'github', 'flutter']
  ]},
  { title: '친구들과 여행을 준비한다면?', weight: 7, answers: [
    ['후기와 조건을 비교해 효율적인 동선을 짠다', 'sql', 'html'], ['처음 보는 장소를 찾아 제안한다', 'python', 'c'], ['날짜와 장소를 한눈에 볼 계획표로 정리한다', 'html', 'sql'], ['이동 경로를 직접 따라가며 막히는 지점을 찾는다', 'c', 'html'], ['준비할 일을 역할별로 나누고 공통 기준을 정한다', 'java', 'typescript']
  ]},
  { title: '갑자기 계획이 바뀌었어요. 내 반응은?', weight: 8, answers: [
    ['괜찮아! 새로운 방법을 바로 시도한다', 'javascript', 'flutter'], ['변경된 조건을 정리하고 다시 계획한다', 'typescript', 'rust'], ['다들 편한 방향으로 빠르게 맞춘다', 'flutter', 'react'], ['놓친 것은 없는지 먼저 확인한다', 'rust', 'c'], ['바뀐 내용을 기록하고 모두에게 공유한다', 'github', 'sql']
  ]},
  { title: '마음에 드는 취미를 발견하면?', weight: 6, answers: [
    ['쉽고 편하게 즐길 나만의 방법을 만든다', 'swift', 'javascript'], ['기본부터 차례대로 배워 나만의 순서를 만든다', 'html', 'c'], ['도구의 작동 원리부터 직접 파고든다', 'c', 'html'], ['내 취향대로 조금씩 꾸며 간다', 'css', 'react'], ['더 어려운 기술을 익히고 여러 방법을 조합해 본다', 'cpp', 'c']
  ]},
  { title: '팀에서 내가 가장 편한 역할은?', weight: 9, answers: [
    ['서로 다른 의견을 이어 주는 사람', 'flutter', 'react'], ['여러 의견에서 공통점과 핵심을 찾는 사람', 'sql', 'python'], ['문제의 원인을 직접 찾아 고치는 사람', 'c', 'sql'], ['새로운 방향을 제안하는 사람', 'javascript', 'swift'], ['일하는 규칙을 정해 모두가 꾸준히 따를 수 있게 돕는 사람', 'java', 'html']
  ]},
  { title: '친구가 고민을 털어놓았어요. 나는?', weight: 8, answers: [
    ['마음을 듣고 함께 생각을 풀어 본다', 'python', 'react'], ['상황을 차분히 정리해 준다', 'typescript', 'html'], ['그 친구만의 마음을 섬세하게 읽는다', 'css', 'react'], ['도움이 필요할 때 끝까지 곁에 있는다', 'rust', 'c'], ['가능한 해결 방법을 여럿 비교해 새로운 대안을 찾는다', 'cpp', 'python']
  ]},
  { title: '완성한 결과물을 볼 때 먼저 보이는 것은?', weight: 9, answers: [
    ['사람들이 어디서 막히고 어떻게 반응하는지', 'react', 'flutter'], ['필요한 내용이 빠짐없이 잘 정리됐는지', 'html', 'typescript'], ['숫자와 기록을 보고 실제 효과를 확인한다', 'sql', 'python'], ['불필요한 과정 없이 편하게 쓸 수 있는지', 'swift', 'python'], ['함께한 과정과 발전한 내용을 공유할 수 있는지', 'github', 'react']
  ]},
  { title: '나에게 가장 기분 좋은 순간은?', weight: 7, answers: [
    ['새로운 것을 이해했을 때', 'python', 'c'], ['서로 같은 그림을 보고 움직일 때', 'typescript', 'html'], ['믿고 맡겨도 된다는 말을 들을 때', 'rust', 'c'], ['복잡했던 일을 간단하게 해결했을 때', 'swift', 'react'], ['정해 둔 방식으로 꾸준히 좋은 결과를 냈을 때', 'java', 'rust']
  ]}
];

// Each answer has a main match and a smaller related match. Normalize by the
// opportunities each type has across the questionnaire, not by answer order.
const SCORE_PROFILES = Object.fromEntries(Object.keys(TYPES).map(id => {
  let expected = 0;
  let variance = 0;
  for (const question of QUESTIONS) {
    const values = question.answers.map(([, primary, related]) =>
      question.weight * (3 * Number(primary === id) + Number(related === id)));
    const mean = values.reduce((sum, value) => sum + value, 0) / values.length;
    expected += mean;
    variance += values.reduce((sum, value) => sum + (value - mean) ** 2, 0) / values.length;
  }
  return [id, { expected, spread: Math.sqrt(variance) }];
}));

function calculateResult(answers) {
  const scores = Object.fromEntries(Object.keys(TYPES).map(id => [id, 0]));
  const directMatches = Object.fromEntries(Object.keys(TYPES).map(id => [id, 0]));
  answers.forEach((answerIndex, questionIndex) => {
    if (answerIndex === null) return;
    const [, primary, related] = QUESTIONS[questionIndex].answers[answerIndex];
    const weight = QUESTIONS[questionIndex].weight;
    scores[primary] += weight * 3;
    scores[related] += weight;
    directMatches[primary] += 1;
  });
  return Object.keys(TYPES).filter(id => directMatches[id] > 0).sort((a, b) => {
    const fitA = (scores[a] - SCORE_PROFILES[a].expected) / SCORE_PROFILES[a].spread;
    const fitB = (scores[b] - SCORE_PROFILES[b].expected) / SCORE_PROFILES[b].spread;
    return fitB - fitA || directMatches[b] - directMatches[a] || scores[b] - scores[a];
  })[0];
}

const app = document.querySelector('#app');
const themeToggle = document.querySelector('#theme-toggle');
const themeMeta = document.querySelector('meta[name="theme-color"]');
function syncThemeToggle() {
  const dark = document.documentElement.dataset.theme === 'dark';
  themeToggle.setAttribute('aria-label', dark ? '라이트 모드로 전환' : '다크 모드로 전환');
  themeToggle.setAttribute('aria-pressed', String(dark));
  themeToggle.querySelector('.theme-toggle-label').textContent = dark ? '라이트 모드' : '다크 모드';
  themeMeta.content = dark ? '#000000' : '#ffffff';
}
themeToggle.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = nextTheme;
  try { localStorage.setItem('type-tech-theme', nextTheme); } catch { /* Storage may be unavailable in local browsing. */ }
  syncThemeToggle();
});
syncThemeToggle();
const state = { screen: 'intro', index: 0, answers: Array(QUESTIONS.length).fill(null), result: null, typesReturn: 'intro', depth: 0 };
let renderedScreen = null;
let renderedQuizIndex = null;
let pendingAdvance = null;
let introRevealObserver = null;
let introTypesResizeObserver = null;

function cancelPendingAdvance() {
  if (pendingAdvance !== null) clearTimeout(pendingAdvance);
  pendingAdvance = null;
}

function initializeIntroReveal() {
  introRevealObserver?.disconnect();
  introRevealObserver = null;
  const intro = app.querySelector('.intro');
  if (!intro || !('IntersectionObserver' in window)) return;

  const elements = [...intro.querySelectorAll('.intro-content h1, .intro-copy, .intro-side, .intro-types')];
  intro.classList.add('intro-motion-ready');
  elements.forEach(element => element.classList.add('intro-reveal'));

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    elements.forEach(element => element.classList.add('is-revealed'));
    return;
  }

  introRevealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-revealed');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.15 });
  elements.forEach(element => introRevealObserver.observe(element));
}

function initializeIntroTypesPan() {
  introTypesResizeObserver?.disconnect();
  const viewport = app.querySelector('.intro-types-list');
  const track = viewport?.querySelector('.intro-types-track');
  if (!viewport || !track) return;
  const update = () => {
    const distance = Math.max(0, track.scrollWidth - viewport.clientWidth);
    viewport.classList.toggle('is-overflowing', distance > 1);
    viewport.style.setProperty('--pan-distance', `${distance}px`);
    viewport.style.setProperty('--pan-duration', `${Math.max(10, distance / 24 + 4)}s`);
  };
  update();
  if ('ResizeObserver' in window) {
    introTypesResizeObserver = new ResizeObserver(update);
    introTypesResizeObserver.observe(viewport);
    introTypesResizeObserver.observe(track);
  } else window.addEventListener('resize', update, { passive: true, once: true });
}

function initializeResultArtReveal() {
  const result = app.querySelector('.result');
  const art = result?.querySelector('.result-art');
  if (!result || !art) return;

  result.classList.add('result-motion-ready');
  art.classList.add('result-art-reveal');
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    art.classList.add('is-revealed');
    return;
  }

  requestAnimationFrame(() => requestAnimationFrame(() => art.classList.add('is-revealed')));
}

function snapshot() {
  return { screen: state.screen, index: state.index, answers: [...state.answers], result: state.result, typesReturn: state.typesReturn, depth: state.depth };
}

function restoreSnapshot(saved) {
  if (!saved || !['intro', 'quiz', 'types', 'result'].includes(saved.screen)) return false;
  if (!Array.isArray(saved.answers) || saved.answers.length !== QUESTIONS.length) return false;
  if (!saved.answers.every((value, index) => value === null || (Number.isInteger(value) && value >= 0 && value < QUESTIONS[index].answers.length))) return false;
  if (!Number.isInteger(saved.index) || saved.index < 0 || saved.index >= QUESTIONS.length) return false;
  if (saved.result !== null && !Object.hasOwn(TYPES, saved.result)) return false;
  if (saved.screen === 'result' && !saved.result) return false;
  state.screen = saved.screen;
  state.index = saved.index;
  state.answers = [...saved.answers];
  state.result = saved.result;
  state.typesReturn = saved.typesReturn === 'result' ? 'result' : 'intro';
  state.depth = Number.isInteger(saved.depth) && saved.depth >= 0 ? saved.depth : 0;
  return true;
}

function goBack(fallbackScreen) {
  cancelPendingAdvance();
  if (state.depth > 0) window.history.back();
  else {
    if (state.screen === 'quiz' && state.index > 0) state.index -= 1;
    else state.screen = fallbackScreen;
    render();
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

function highlightExample(code, typeKey) {
  const keywords = new Set(['const', 'for', 'in', 'let', 'return', 'function', 'class', 'public', 'static', 'SELECT', 'FROM', 'WHERE', 'TRUE']);
  const types = new Set(['number', 'i32', 'int', 'void', 'String']);
  const functions = new Set(['Text', 'print', 'println', 'printf', 'log', 'main', 'cout']);
  const tokens = /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][A-Za-z_0-9]*\b|[^\w\s]/g;
  let highlighted = '';
  let position = 0;

  for (const match of code.matchAll(tokens)) {
    const token = match[0];
    highlighted += escapeHtml(code.slice(position, match.index));
    let kind = '';
    if (/^["']/.test(token)) kind = 'string';
    else if (/^\d/.test(token)) kind = 'number';
    else if (keywords.has(token)) kind = 'keyword';
    else if (types.has(token)) kind = 'type';
    else if (functions.has(token)) kind = 'function';
    else if (['html', 'react'].includes(typeKey) && ['h1', 'p'].includes(token)) kind = 'selector';
    else if (typeKey === 'css' && code[match.index - 1] === '.') kind = 'selector';
    else if (typeKey === 'css' && token === 'color') kind = 'property';
    else if (typeKey === 'css' && token === 'rebeccapurple') kind = 'string';
    highlighted += kind ? `<span class="code-token code-token--${kind}">${escapeHtml(token)}</span>` : escapeHtml(token);
    position = match.index + token.length;
  }

  return highlighted + escapeHtml(code.slice(position));
}

function rollingNumber(value) {
  return `<span class="rolling-number" aria-hidden="true">${[Math.floor(value / 10), value % 10].map((digit, place) => `<span class="rolling-window"><span class="rolling-track" data-place="${place}" style="transform:translateY(-${digit}em)">${Array.from({ length: 10 }, (_, number) => `<span>${number}</span>`).join('')}</span></span>`).join('')}</span>`;
}

function setRollingNumber(value) {
  const digits = [Math.floor(value / 10), value % 10];
  document.querySelectorAll('.rolling-track').forEach(track => {
    track.style.transform = `translateY(-${digits[Number(track.dataset.place)]}em)`;
  });
  document.querySelector('#question-counter-announcement').textContent = `${value} / ${QUESTIONS.length}`;
}

function animateQuestionText(element, delay = 0, direction = 1) {
  if (!element?.animate) return;
  element.getAnimations().forEach(animation => animation.cancel());
  const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  element.animate(
    reduced ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, transform: `translateY(${direction * 9}px)` }, { opacity: 1, transform: 'translateY(0)' }],
    { duration: reduced ? 150 : 320, delay: reduced ? 0 : delay, easing: 'cubic-bezier(.22, .8, .2, 1)', fill: 'backwards' }
  );
}

function renderIntro() {
  app.innerHTML = `<section class="intro" aria-labelledby="intro-title">
    <div class="intro-content"><h1 id="intro-title" tabindex="-1">당신은 어떤<br><em>기술 유형일까요?</em></h1>
      <p class="intro-copy">일상 속 선택 여덟 가지로 나와 닮은 기술을 찾아보세요. 코딩을 몰라도 편하게 답할 수 있어요.</p>
      <div class="intro-side"><div class="action-row"><button class="primary-button" id="start" type="button"><span>검사 시작하기</span><span class="button-arrow" aria-hidden="true">↗</span></button><button class="link-button" id="show-types" type="button">유형 먼저 보기 <span aria-hidden="true">→</span></button></div></div>
    </div>
    <div class="intro-types"><span class="intro-types-label">어떤 유형이 있을까요</span><div class="intro-types-list"><div class="intro-types-track">${Object.entries(TYPES).map(([id, type]) => `<div class="intro-type type--${id}" style="--type-color:${type.accent}"><img src="assets/logos/${type.logo}.svg" alt="" width="36" height="36"><span class="type-name">${type.name}</span></div>`).join('')}</div></div></div>
  </section>`;
  document.querySelector('#start').addEventListener('click', () => { state.screen = 'quiz'; state.index = 0; state.answers.fill(null); state.result = null; render(); });
  document.querySelector('#show-types').addEventListener('click', () => { state.typesReturn = 'intro'; state.screen = 'types'; render(); });
  initializeIntroReveal();
  initializeIntroTypesPan();
}

function renderTypes() {
  app.innerHTML = `<section class="types-view" aria-labelledby="types-title">
    <div class="types-heading"><div><p class="eyebrow"><span class="eyebrow-number">02 / 03</span> 유형 둘러보기</p><h1 id="types-title" tabindex="-1">서로 다른<br><span class="types-gradient">열네 가지 방식.</span></h1></div><p class="types-intro">정답에 가까운 유형은 없어요. 저마다 다른 강점을 기술 이름으로 표현했습니다.</p></div>
    <div class="types-list">${Object.entries(TYPES).map(([id, type], index) => `<article class="type-row type--${id}" style="--type-color:${type.accent};--row-delay:${70 + index * 45}ms"><span class="type-number">${String(index + 1).padStart(2, '0')}</span><div class="type-logo"><img src="assets/logos/${type.logo}.svg" alt="" width="56" height="56"></div><div class="type-description"><h2 class="type-name">${type.name}</h2><p>${type.lead}</p></div><div class="tag-row">${type.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}</div></article>`).join('')}</div>
    <div class="types-actions"><button class="primary-button" id="types-start" type="button"><span>검사 시작하기</span><span class="button-arrow" aria-hidden="true">↗</span></button><button class="link-button" id="types-back" type="button">${state.typesReturn === 'result' ? '내 결과로 돌아가기' : '처음으로 돌아가기'} <span aria-hidden="true">→</span></button></div>
  </section>`;
  document.querySelector('#types-start').addEventListener('click', () => { state.index = 0; state.answers.fill(null); state.result = null; state.screen = 'quiz'; render(); });
  document.querySelector('#types-back').addEventListener('click', () => goBack(state.typesReturn));
}

function renderQuiz() {
  const question = QUESTIONS[state.index];
  app.innerHTML = `<section class="quiz" aria-labelledby="question-title">
    <div class="quiz-top"><span class="quiz-top-label">나를 닮은 기술 찾기</span><span class="question-count">${rollingNumber(state.index + 1)}<span class="count-denominator" aria-hidden="true"> / ${String(QUESTIONS.length).padStart(2, '0')}</span><span class="sr-only" id="question-counter-announcement" aria-live="polite">${state.index + 1} / ${QUESTIONS.length}</span></span></div>
    <div class="progress" role="progressbar" aria-label="검사 진행률" aria-valuenow="${state.index + 1}" aria-valuemin="1" aria-valuemax="${QUESTIONS.length}">${QUESTIONS.map((_, index) => `<span class="progress-segment ${index <= state.index ? 'is-filled' : ''}"></span>`).join('')}</div>
    <div class="quiz-body"><div class="question-block"><p class="question-label">Question ${rollingNumber(state.index + 1)}</p><h1 id="question-title" tabindex="-1">${escapeHtml(question.title)}</h1><p class="question-help">지금의 나에게 가장 가까운 답을 골라주세요.</p></div>
    <div class="answer-block"><div class="answers">${question.answers.map(([label], answerIndex) => `<button class="answer ${state.answers[state.index] === answerIndex ? 'selected' : ''}" type="button" data-answer="${answerIndex}" aria-pressed="${state.answers[state.index] === answerIndex}"><span class="answer-index">${String.fromCharCode(65 + answerIndex)}</span><span class="answer-text">${escapeHtml(label)}</span><span class="answer-arrow" aria-hidden="true">↗</span></button>`).join('')}</div><div class="quiz-nav"><button class="text-button" id="back" type="button">← ${state.index === 0 ? '이전 화면' : '이전 질문'}</button><span class="quiz-hint">답을 고르면 다음으로 넘어갑니다</span></div></div></div>
  </section>`;
  document.querySelectorAll('[data-answer]').forEach(button => button.addEventListener('click', () => {
    cancelPendingAdvance();
    state.answers[state.index] = Number(button.dataset.answer);
    document.querySelectorAll('[data-answer]').forEach(answer => {
      const selected = answer === button;
      answer.classList.toggle('selected', selected);
      answer.setAttribute('aria-pressed', String(selected));
    });
    pendingAdvance = setTimeout(() => {
      pendingAdvance = null;
      if (state.index === QUESTIONS.length - 1) { state.result = calculateResult(state.answers); state.screen = 'result'; }
      else state.index += 1;
      render();
    }, 140);
  }));
  document.querySelector('#back').addEventListener('click', () => goBack(state.index > 0 ? 'quiz' : 'intro'));
  renderedQuizIndex = state.index;
  animateQuestionText(document.querySelector('#question-title'));
  document.querySelectorAll('.answer-text').forEach((label, index) => animateQuestionText(label, 24 + index * 28));
}

function updateQuiz() {
  const question = QUESTIONS[state.index];
  const changed = renderedQuizIndex !== state.index;
  const direction = state.index < renderedQuizIndex ? -1 : 1;
  setRollingNumber(state.index + 1);
  const progress = document.querySelector('.progress');
  progress.setAttribute('aria-valuenow', state.index + 1);
  progress.querySelectorAll('.progress-segment').forEach((segment, index) => segment.classList.toggle('is-filled', index <= state.index));
  const title = document.querySelector('#question-title');
  title.textContent = question.title;
  if (changed) animateQuestionText(title, 0, direction);
  document.querySelectorAll('[data-answer]').forEach((button, index) => {
    const selected = state.answers[state.index] === index;
    const label = button.querySelector('.answer-text');
    label.textContent = question.answers[index][0];
    if (changed) animateQuestionText(label, 24 + index * 28, direction);
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  document.querySelector('#back').textContent = `← ${state.index === 0 ? '이전 화면' : '이전 질문'}`;
  renderedQuizIndex = state.index;
}

function renderResult() {
  const type = TYPES[state.result];
  const learning = TYPE_LEARNING[state.result];
  const project = LIGHTFRAME_PROJECTS[state.result];
  const projectEntries = project ? [project, ...(project.more || [])] : [];
  const projectParticle = ['python', 'html', 'sql'].includes(state.result) ? '과' : '와';
  const subjectParticle = ['python', 'html', 'sql'].includes(state.result) ? '은' : '는';
  app.innerHTML = `<section class="result type--${state.result}" style="--type-color:${type.accent}" aria-labelledby="result-title">
    <div class="result-top"><p class="eyebrow"><span class="eyebrow-number">03 / 03</span> 당신의 유형</p><span class="result-seal">Result</span></div>
    <div class="result-layout"><div class="result-identity"><div class="result-art" aria-hidden="true"><img src="assets/logos/${type.logo}.svg" alt="" width="116" height="116"></div><h1 id="result-title" tabindex="-1">당신은<br><span class="type-name">${type.name}</span> 유형입니다</h1><p class="result-lead">${type.lead}</p><div class="result-story"><p class="result-interpretation">${TYPE_INSIGHTS[state.result]} ${supportingReason(type.reason)}</p><div class="tag-row">${type.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}</div></div><p class="result-note">재미로 보는 유형 해석이며, 사람을 하나의 유형으로 단정하지 않아요.</p></div>
    <div class="result-detail"><details class="tech-explainer"><summary><span>${type.name}${subjectParticle} 어떤 기술인가요?</span><span class="tech-explainer-icon" aria-hidden="true"></span></summary><p>${type.description}</p></details><details class="tech-explainer"><summary><span>${type.name}${subjectParticle} 어디에 쓰이나요?</span><span class="tech-explainer-icon" aria-hidden="true"></span></summary><p>${learning.use}</p></details><details class="tech-explainer"><summary><span>${type.name}${subjectParticle} 어떻게 쓰나요?</span><span class="tech-explainer-icon" aria-hidden="true"></span></summary><p class="tech-example-label">${learning.concept}</p><pre class="tech-example"><code>${highlightExample(learning.example, state.result)}</code></pre><p>${learning.outcome}</p></details><details class="tech-explainer lightframe-explainer"><summary><span>${type.name}${projectParticle} Lightframe</span><span class="tech-explainer-icon" aria-hidden="true"></span></summary>${projectEntries.length ? `<div class="lightframe-project-list">${projectEntries.map(item => `<p><strong>${item.title}</strong> · ${item.role} <span class="lightframe-project-links"><a class="lightframe-project-link" href="${item.url}" target="_blank" rel="noopener noreferrer" aria-label="GitHub에서 ${item.title} 프로젝트 보기 (새 창)">GitHub</a>${item.site ? `<a class="lightframe-project-link" href="${item.site}" target="_blank" rel="noopener noreferrer" aria-label="${item.title} 사이트 보기 (새 창)">사이트</a>` : ''}</span></p>`).join('')}</div>` : '<p>아직 공개한 ' + type.name + ' 프로젝트는 없어요.</p>'}</details></div></div>
    <div class="result-actions"><button class="primary-button" id="share" type="button"><span>결과 공유하기</span><span class="button-arrow" aria-hidden="true">↗</span></button><button class="secondary-button" id="all-types" type="button">다른 유형 보기 <span aria-hidden="true">→</span></button><button class="secondary-button" id="restart" type="button">다시 해보기 <span aria-hidden="true">↺</span></button></div><p class="share-note" id="share-note" role="status"></p>
  </section>`;
  initializeResultArtReveal();
  app.querySelectorAll('.tech-explainer-icon').forEach(closeIcon => {
    closeIcon.addEventListener('pointerenter', () => closeIcon.classList.remove('is-leaving'));
    closeIcon.addEventListener('pointerleave', () => { if (closeIcon.closest('details').open) closeIcon.classList.add('is-leaving'); });
  });
  document.querySelector('#all-types').addEventListener('click', () => { state.typesReturn = 'result'; state.screen = 'types'; render(); });
  document.querySelector('#restart').addEventListener('click', () => { state.screen = 'intro'; state.index = 0; state.answers.fill(null); state.result = null; render(); });
  document.querySelector('#share').addEventListener('click', async () => {
    const resultUrl = /^https?:$/.test(location.protocol) ? new URL(location.href) : null;
    if (resultUrl) {
      resultUrl.search = '';
      resultUrl.hash = '';
      resultUrl.searchParams.set('result', state.result);
    }
    const publicUrl = resultUrl?.toString() ?? '';
    const shareTitle = `나는 ${type.name} 유형이야!`;
    const shareDescription = `${type.lead}.`;
    const shareData = { title: shareTitle, text: shareDescription, ...(publicUrl ? { url: publicUrl } : {}) };
    const shareText = [[shareTitle, shareDescription].join(' '), publicUrl].filter(Boolean).join('\n');
    const note = document.querySelector('#share-note');
    try {
      if (navigator.share) await navigator.share(shareData);
      else if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(shareText); note.textContent = publicUrl ? '결과 문구와 링크를 복사했어요.' : '결과 문구를 복사했어요.'; }
      else { const field = document.createElement('textarea'); field.value = shareText; document.body.append(field); field.select(); const copied = document.execCommand('copy'); field.remove(); note.textContent = copied ? '결과 문구를 복사했어요.' : '이 브라우저에서는 복사를 지원하지 않아요.'; }
    } catch (error) { if (error.name !== 'AbortError') note.textContent = '공유하지 못했어요. 다시 시도해 주세요.'; }
  });
}

function render(recordHistory = true, focusHeading = true) {
  if (state.screen !== 'intro') {
    introRevealObserver?.disconnect();
    introRevealObserver = null;
  }
  if (recordHistory) {
    state.depth += 1;
    const nextUrl = state.screen !== 'result' && location.protocol !== 'file:'
      ? (() => { const url = new URL(location.href); url.searchParams.delete('result'); return `${url.pathname}${url.search}${url.hash}`; })()
      : undefined;
    try { window.history.pushState({ typeTech: snapshot() }, '', nextUrl); }
    catch { state.depth -= 1; }
  }
  const sameQuiz = state.screen === 'quiz' && renderedScreen === 'quiz';
  if (sameQuiz) updateQuiz();
  else {
    if (state.screen === 'intro') renderIntro();
    else if (state.screen === 'quiz') renderQuiz();
    else if (state.screen === 'types') renderTypes();
    else renderResult();
    renderedScreen = state.screen;
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
  if (focusHeading) document.querySelector('main h1')?.focus({ preventScroll: true });
}

const sharedResult = new URLSearchParams(window.location.search).get('result');
if (Object.hasOwn(TYPES, sharedResult)) {
  state.screen = 'result';
  state.result = sharedResult;
  state.depth = 0;
  try { window.history.replaceState({ typeTech: snapshot() }, ''); } catch { /* Local browsing can disable history state. */ }
} else if (!restoreSnapshot(window.history.state?.typeTech)) {
  try { window.history.replaceState({ typeTech: snapshot() }, ''); } catch { /* Local browsing can disable history state. */ }
}
window.addEventListener('popstate', event => {
  cancelPendingAdvance();
  if (restoreSnapshot(event.state?.typeTech)) render(false);
  else { state.screen = 'intro'; state.index = 0; state.answers.fill(null); state.result = null; state.depth = 0; render(false); }
});
document.querySelector('.brand')?.addEventListener('click', event => {
  event.preventDefault();
  cancelPendingAdvance();
  state.screen = 'intro'; state.index = 0; state.answers.fill(null); state.result = null;
  render();
});
render(false, false);
