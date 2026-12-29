// 사이트의 모든 문구를 한 곳에서 관리합니다. (ko / en)

export const NAV_IDS = ["about", "career", "projects", "education", "contact"];

export const content = {
  ko: {
    label: "한국어",
    htmlLang: "ko",
    nav: {
      about: "소개",
      career: "경력 사항",
      projects: "프로젝트",
      education: "교육 · 활동",
      contact: "연락처",
    },
    a11y: {
      toTop: "맨 위로 이동",
      toggleTheme: "테마 전환",
      toggleLang: "언어 전환",
      openMenu: "메뉴 열기",
      closeMenu: "메뉴 닫기",
    },
    brand: { name: "윤지환", role: "프론트엔드 개발자" },
    hero: {
      greeting: "안녕하세요,",
      role: "프론트엔드 개발자",
      name: "윤지환",
      suffix: "입니다.",
      cta: { primary: "경력 보기", secondary: "연락하기" },
      scroll: "Scroll",
    },
    about: {
      title: "소개",
      lead: [
        "레거시를 실제로 굴러가는 제품으로 옮기는",
        "프론트엔드 개발자입니다.",
      ],
      body: [
        "매일 쓰는 사내 그룹웨어를 JSP에서 React로 옮기고, React Native로 모바일 버전까지 개발했습니다. 화면마다 제각각이던 데이터 호출은 React Query로 통일했습니다.",
        "만든 뒤에는 오래 켜 두었을 때를 봅니다. 초 단위로 갱신되는 수자원공사 댐·보 관제 화면에서 갱신마다 쌓이던 setInterval 누수를 정리했고, 같은 구조를 재현해 측정한 결과 retained heap이 8.6MB에서 0.56MB로 줄었습니다. 개인 프로젝트에서는 Lighthouse로 직접 계측해 Performance를 74에서 86으로, LCP를 6.0초에서 3.5초로 개선했습니다.",
        "화면 바깥의 문제도 코드로 해결합니다. 패션 브랜드 자사몰에서 결제 완료 시점의 런타임 에러로 구매 데이터 58%가 유실되던 원인을 실주문 대조와 GTM 컨테이너 역분석으로 찾아, 추적 태그를 재개발했습니다. 수정 대상 주문 262건 중 257건(98.1%)이 기록되는 것을 확인했습니다.",
      ],
    },
    career: {
      title: "경력 사항",
      lead: ["다양한 업무와 프로젝트를 통해", "경험과 노하우를 쌓고 있습니다."],
      toggleOpen: "주요 업무 내용 보기",
      toggleClose: "접기",
      storyLabels: { problem: "문제", approach: "해결", result: "결과" },
      items: [
        {
          id: "freelance-analytics",
          period: "2026.06 -",
          company: "프리랜서",
          role: "프론트엔드 개발 · 자사몰 개선",
          details: [
            {
              title: "패션 브랜드 자사몰 GA4 구매 데이터 누락 복구",
              points: [
                "약 40일간의 실주문과 GA4를 일자·채널·소재별로 대조해, 구매 7,310건 중 3,079건만 기록되는 58% 누락을 특정",
                "게시된 GTM 컨테이너 코드를 역분석해 카페24 API 호출 한도 초과(429)와 예외 처리 누락을 원인으로 규명",
                "주문완료 추적 태그를 재설계해 게시하고, 조치 후 3일간 주문 334건을 주문번호 단위로 1:1 대조해 검증",
                "조치 후 모바일·PC 주문 262건 중 257건(98.1%) 기록, 매출 기록률 97.5% 확인",
                "장바구니 수량 변경 시 전체 페이지를 새로 불러오던 구조(클릭 1회당 요청 183건·6.5MB·약 1.2초)를 수정",
                "퍼널 이벤트 누락, 간편결제 주문형 집계, 취소 주문 매출 미차감, 유입 채널 왜곡 등 후속 과제 도출",
              ],
              stories: [
                {
                  title: "GA4 구매가 실매출보다 68% 적게 집계되는 문제",
                  printTitle: "GA4 구매 이벤트의 58%가 누락되는 문제",
                  problem:
                    "약 40일간 GA4 구매 매출이 10.8억 원인 실매출의 32.5%(3.5억 원)만 집계돼, 광고 성과와 채널별 매출을 판단할 기준 데이터를 믿을 수 없는 상태였습니다. 결제 과정의 콘솔에는 리뷰 위젯 403 오류도 함께 보여 원인이 불분명했습니다.",
                  approach:
                    "두 데이터를 대조해 금액 차이가 아니라 구매 이벤트 자체가 58% 빠지고 있다는 것부터 특정했습니다. 403은 꺼진 리뷰 위젯의 응답이라 무관함을 확인했고, GTM 코드를 역추적해 원인을 찾았습니다. 주문서에서 상품 정보를 만들 때 API를 동시에 다량 호출하다 429로 실패하면, 주문완료 태그가 null 참조로 멈춰 purchase를 보내지 않는 구조였습니다. 상품 정보가 없어도 주문번호와 매출은 항상 보내고, 주문완료 페이지 데이터로 상품을 복원하며, 주문번호 기준으로 중복 전송을 막도록 태그를 다시 개발했습니다.",
                  result:
                    "게시 후 3일간 주문 334건을 주문번호 단위로 1:1 대조했습니다. 수정 대상이던 모바일·PC 주문은 262건 중 257건(98.1%)이 기록됐고 매출 기록률은 97.5%였으며, 금액이 맞은 244건은 전부 '결제금액 − 배송비'와 원 단위까지 일치했습니다. 다건 주문일수록 더 많이 빠져 객단가가 23% 낮게 보이던 왜곡도 함께 사라졌습니다. 전체 주문의 약 22%를 차지하는 간편결제 주문형은 집계 구조가 달라 별도 과제로 남겼습니다.",
                },
              ],
            },
          ],
        },
        {
          id: "soltech",
          period: "2024.09 - 2026.05",
          company: "솔텍시스템",
          role: "프론트엔드 개발",
          details: [
            {
              title: "사내 그룹웨어 JSP → React 마이그레이션",
              points: [
                "매일 사용하는 사내 그룹웨어의 JSP 레거시 화면을 React 컴포넌트 단위로 재구성하고 UI/UX를 다시 설계",
                "React Native(Expo)로 모바일 버전을 개발하고, 모바일에서 화면이 잘리던 문제를 화면 너비에 따라 배치를 바꿔 해결",
                "서버 데이터 호출을 React Query로 통일해 캐시와 재요청 조건을 쿼리 정의에서 관리",
                "Deferred 스켈레톤 로딩을 공통 컴포넌트로 분리해 여러 화면에 동일하게 적용",
                "기존 레거시 CSS를 정리하고 반응형 디자인 적용, 데이터 시각화 고도화",
                "Docker Compose를 활용해 WAS, DB, 프록시 서버 등 멀티 컨테이너 환경 구성",
              ],
              stories: [
                {
                  title: "JSP 레거시를 React로 마이그레이션",
                  problem:
                    "그룹웨어가 JSP로 개발되어 있어, 화면을 손볼 때마다 손이 많이 가고 사용성을 개선하기 어려운 상태였습니다. 매일 쓰는 사내 도구라 손대기 어려운 채로 쌓여 있었습니다.",
                  approach:
                    "React로 마이그레이션하면서 화면을 컴포넌트 단위로 다시 나누고, UI/UX를 리디자인했습니다. 얽혀 있던 레거시 CSS도 함께 정리하며 반응형 디자인을 적용했습니다.",
                  result:
                    "화면 단위로 묶여 있던 코드를 재사용 가능한 컴포넌트로 정리해, 이후 기능 추가와 사용성 개선이 훨씬 수월해졌습니다.",
                },
                {
                  title:
                    "화면마다 제각각이던 서버 데이터 호출을 React Query로 통일",
                  problem:
                    "화면마다 호출·로딩·에러 처리를 각자 방식대로 짜 두어, 같은 데이터를 쓰는 화면들이 따로 요청하고 로딩 상태도 화면 코드마다 다르게 관리되고 있었습니다.",
                  approach:
                    "서버 데이터 호출을 React Query로 모았습니다. 캐시와 재요청 조건을 화면 코드가 아니라 쿼리 정의에서 관리하도록 바꾸고, 로딩과 에러 처리도 쿼리 단위로 통일했습니다.",
                  result:
                    "같은 데이터를 쓰는 화면들이 캐시를 공유하게 됐고, 새 화면을 붙일 때 호출 로직을 다시 쓰지 않아도 되도록 정리됐습니다.",
                },
                {
                  title: "데이터가 늦게 올 때 빈 화면이 길게 남던 문제",
                  problem:
                    "그룹웨어 특성상 지난 기록을 한데 모아 보여 주는 화면이 많아, 데이터가 늦게 도착하면 빈 화면이 길게 남았습니다.",
                  approach:
                    "Deferred 스켈레톤 로딩 컴포넌트를 만들어 실제 콘텐츠와 같은 크기의 자리가 먼저 잡히도록 했습니다. 공통 컴포넌트로 분리해 다른 화면에서도 같은 방식으로 쓰도록 했습니다.",
                  result:
                    "데이터가 도착하기 전에도 화면 구조가 먼저 자리를 잡아, 무엇이 채워질지 보이도록 했습니다. 공통 컴포넌트라 새 화면에도 같은 로딩 방식을 바로 적용할 수 있게 됐습니다.",
                },
              ],
            },
            {
              title: "한국수자원공사 댐·보 실시간 모니터링 웹 고도화",
              points: [
                "9개 댐과 16개 보의 계측 데이터를 초 단위로 갱신하는 반응형 관제 웹 개발, 시계열 차트는 Apache ECharts로 구현",
                "종일 켜 두는 관제 화면에서 setInterval 누수를 찾아 타이머 해제 구조를 정리",
                "9개 댐·16개 보의 DB를 직접 조회해 느리던 구조를 EAI 연계로 데이터를 받아오도록 바꿔 성능과 안정성 개선",
                "코드 리팩토링 및 모듈화로 유지보수 용이성 및 코드 가독성 향상",
              ],
              stories: [
                {
                  title: "실시간 모니터링 화면의 메모리 누수 해결",
                  problem:
                    "9개 댐의 계측값을 초 단위로 전송받아 그리는 화면에서 메모리 누수가 발생했습니다. 관제 화면 특성상 하루 종일 켜 두는 화면이라, 시간이 지날수록 브라우저가 무거워지는 문제로 이어졌습니다.",
                  approach:
                    "화면을 갱신할 때마다 새로 거는 setInterval이 기존 타이머를 정리하지 않은 채 계속 쌓이는 구조였습니다. 타이머 핸들을 변수에 보관해 두고 다시 걸기 전과 화면을 벗어날 때 clearInterval로 해제하도록 바꿔, 타이머 콜백이 붙잡고 있던 참조까지 함께 풀리도록 정리했습니다.",
                  result:
                    "갱신을 반복해도 타이머가 하나만 유지되도록 바로잡아, 종일 켜 두는 관제 화면에서도 같은 상태로 동작하게 했습니다. 당시 수치를 남겨 두지 못해 같은 구조를 재현해 다시 계측했고, 화면 60회 재갱신 후 retained heap이 8.6MB에서 0.56MB로 줄어드는 것을 확인했습니다.",
                },
              ],
            },
            {
              title: "삼성 디스플레이 고도화",
              points: [
                "기상 데이터를 보여주는 반응형 웹 개발",
                "모델을 REST API 형태로 패키징하고 Docker 이미지로 컨테이너화하여 배포",
                "Microsoft Azure 클라우드 인프라 구성 및 사용자·개발자 환경 이중화",
              ],
              stories: [
                {
                  title: "모델 실행 환경을 컨테이너로 묶어 안정성 확보",
                  problem:
                    "기상 데이터를 수집하는 모델이 상시 동작해야 하는 시스템이었습니다. 모델이 돌아가는 실행 환경을 그대로 유지하는 일이 곧 서비스 안정성과 직결되는 구조였습니다.",
                  approach:
                    "학습한 모델을 REST API 형태로 패키징한 뒤 Docker 이미지로 컨테이너화하고, Microsoft Azure에 클라우드 인프라를 구성해 배포했습니다.",
                  result:
                    "실행 환경이 이미지 단위로 고정되고 사용자·개발자 환경을 이중으로 구성해, 배포와 운영 전반의 안정성을 높였습니다.",
                },
              ],
            },
          ],
        },
        {
          id: "paradise",
          period: "2022.08 - 2023.08",
          company: "파라다이스 시티",
          role: "데이터전략팀 · 서비스 기획",
          details: [
            {
              title: "고객 맞춤형 카드 서비스 개발 및 상용화",
              points: [
                "고객 데이터 분석 및 통계 기반의 맞춤형 카드 서비스 기획 및 구현",
                "matplotlib·Seaborn을 활용한 고객 데이터 시각화",
                "NFC 태그 시 시각화 자료와 맞춤형 이벤트 정보를 함께 제공",
                "고객 서비스 만족 부문 우수 사원 선정",
              ],
              stories: [
                {
                  title: "NFC 태그로 열어 보는 개인화 시각화 서비스",
                  problem:
                    "그전까지 고객은 자신의 이용 기록을 눈으로 확인할 방법이 없었고, 이벤트 정보도 따로 찾아봐야 했습니다. 분석 결과가 내부 보고서 안에만 머물러 고객에게 닿지 않는 상태였습니다.",
                  approach:
                    "고객 데이터를 분석해 matplotlib·Seaborn으로 시각화하고, 카드를 NFC로 태그하면 자신의 시각화 자료와 맞춤형 이벤트 정보가 바로 뜨도록 서비스를 기획하고 구현했습니다.",
                  result:
                    "내부 보고서에 머물던 분석 결과가 고객이 직접 보는 화면까지 이어졌고, 이 일로 고객 서비스 만족 부문 우수 사원에 선정됐습니다.",
                },
                {
                  title: "시각화 응답 속도 개선",
                  problem:
                    "처음에는 matplotlib으로 그래프를 그렸는데, 태그할 때마다 원본 데이터를 전부 읽어 그래프를 새로 그리다 보니 화면이 뜨기까지 지연이 있었습니다. 고객이 카드를 대고 기다리는 자리라 그 지연이 그대로 체감됐습니다.",
                  approach:
                    "병목이 그리기 자체보다 매번 전체 데이터를 읽고 집계하는 데 있다고 보고, 자주 조회되는 구간은 미리 집계해 둔 요약 데이터를 바라보도록 바꿨습니다. 반복되던 집계·스타일 코드는 Seaborn으로 옮겨 짧게 유지했고, 요청마다 새로 만들던 그래프는 결과를 재사용하도록 정리했습니다.",
                  result:
                    "태그할 때마다 전체 데이터를 다시 읽던 구조를 걷어내고, 집계된 결과를 바로 내려주도록 바꿨습니다.",
                },
              ],
            },
          ],
        },
        {
          id: "gkl",
          period: "2019.10 - 2020.03",
          company: "그랜드 코리아 레저",
          role: "인턴 · 데이터 분석",
          details: [
            {
              title: "실시간 게임 데이터 수집 및 현황 대시보드 개발",
              points: [
                "다양한 시스템으로부터 플레이어의 실시간 게임 데이터를 효율적으로 수집하는 파이프라인을 구축·관리",
                "분석된 데이터를 실시간으로 로딩해 게임 현황을 확인할 수 있는 대시보드 화면 개발",
                "기존 분석 도구로 그리던 차트를 Python matplotlib 기반으로 전환",
                "데이터를 쉽게 이해하고 활용할 수 있도록 보고서 형태로도 정리해 전달",
              ],
              stories: [
                {
                  title:
                    "차트 생성을 matplotlib으로 옮겨 대시보드 개발 비용 낮추기",
                  problem:
                    "실시간 게임 현황 대시보드는 분석된 데이터를 화면에 계속 로딩해 보여 주는 구조였는데, 정작 차트는 파이썬이 아닌 별도 분석 도구로 그리고 있었습니다. 수집·분석은 파이썬으로 해 놓고 시각화만 다른 도구를 거치다 보니, 차트를 하나 바꾸려 해도 손이 많이 갔습니다.",
                  approach:
                    "차트 생성을 Python matplotlib으로 옮겨, 데이터를 수집·분석하는 코드와 같은 흐름 안에서 그래프를 그리도록 화면을 바꿨습니다.",
                  result:
                    "차트를 그리고 수정하는 일이 훨씬 수월해졌고, 분석 결과가 실시간 화면까지 끊김 없이 이어지도록 정리했습니다.",
                },
              ],
            },
          ],
        },
      ],
    },
    projects: {
      title: "프로젝트",
      lead: ["프로젝트 세부 사항"],
      items: [
        {
          title: "모바일 청첩장",
          meta: "개인 프로젝트 · 2026",
          body: "React와 TypeScript로 기획부터 배포까지 혼자 완성한 모바일 청첩장입니다. 데이터 파일 하나만 바꾸면 새 청첩장이 되는 템플릿 구조로 설계하고, 카카오맵·카카오톡 공유를 연동했으며, Supabase RLS로 방명록과 참석 여부의 읽기·쓰기 권한을 분리했습니다. 배포 후 Lighthouse로 직접 계측해 병목을 찾고 개선했습니다.",
          metrics: {
            caption: "Lighthouse 12 · 모바일 · 같은 빌드를 같은 환경에서 측정",
            items: [
              { label: "Performance", before: "74", after: "86" },
              { label: "Accessibility", before: "83", after: "100" },
              { label: "LCP", before: "6.0s", after: "3.5s" },
              { label: "전송량", before: "2.0MB", after: "1.0MB" },
            ],
          },
          work: [
            "LCP 지연의 61%가 커버 이미지 Load Delay였습니다. preload와 fetchpriority로 요청 시점을 앞당겼습니다.",
            "56px로 표시되는 썸네일 6장이 1600px 원본을 그대로 받고 있었습니다. 전용 썸네일(160px)을 분리하고 WebP·JPG 폴백 구조를 만들어 이미지 전송량을 1,421KB에서 390KB로 줄였습니다.",
            "모든 이미지에 width/height를 명시해 CLS를 0으로 고정했습니다.",
            "썸네일 버튼의 접근 가능한 이름, select 라벨 연결, 색 대비를 고쳐 접근성 100점을 만들었습니다.",
          ],
          tags: [
            "React",
            "TypeScript",
            "Tailwind CSS",
            "Supabase",
            "Kakao API",
            "Vercel",
          ],
          links: {
            demo: "https://wedding-invitation-eta-virid-85.vercel.app",
            github: "https://github.com/hwan0309/Wedding_invitation",
          },
        },
        {
          title: "사내 그룹웨어 JSP → React 마이그레이션",
          meta: "솔텍시스템 · 2024 - 2026",
          body: "매일 쓰는 사내 그룹웨어의 JSP 레거시 화면을 React 컴포넌트 단위로 재구성했습니다. 화면마다 제각각이던 서버 데이터 호출을 React Query로 통일하고, Deferred 스켈레톤 로딩을 공통 컴포넌트로 분리해 데이터가 도착하기 전에도 화면 구조가 먼저 자리를 잡도록 했습니다.",
          work: [
            "화면 단위로 묶여 있던 JSP 코드를 재사용 가능한 React 컴포넌트로 나누고 UI/UX를 다시 설계했습니다.",
            "호출·로딩·에러 처리를 쿼리 단위로 모아, 캐시와 재요청 조건을 화면 코드가 아니라 쿼리 정의에서 관리하도록 바꿨습니다. 같은 데이터를 쓰는 화면들이 캐시를 공유하게 됐습니다.",
            "Deferred 스켈레톤 로딩을 공통 컴포넌트로 분리해, 지난 기록을 모아 보여 주는 화면들에 같은 방식으로 적용했습니다.",
            "얽혀 있던 레거시 CSS를 정리하고 반응형 디자인을 적용했으며, Docker Compose로 WAS·DB·프록시 멀티 컨테이너 환경을 구성했습니다.",
          ],
          tags: [
            "React",
            "React Query",
            "레거시 마이그레이션",
            "Docker Compose",
          ],
        },
        {
          title: "실시간 댐·보 모니터링 웹",
          meta: "솔텍시스템 · 2024 - 2026",
          body: "9개 댐과 16개 보의 실시간 데이터를 다루는 반응형 웹을 개발하고, 병목이 있던 기존 서버 구조를 분석해 함께 정리했습니다. 종일 켜 두는 관제 화면에서 시간이 지날수록 메모리가 늘어나는 문제를 찾아 해결했습니다.",
          metrics: {
            caption:
              "같은 누수 구조를 최소 재현해 Chrome 헤드리스로 계측 · 화면 60회 재갱신 후 GC를 강제한 시점의 retained heap · 3회 반복, 편차 0.1% 이내",
            items: [
              { label: "Retained heap", before: "8.6MB", after: "0.56MB" },
              { label: "증가량", before: "+8.07MB", after: "+0.03MB" },
            ],
          },
          work: [
            "화면을 갱신할 때마다 새로 거는 setInterval이 기존 타이머를 정리하지 않은 채 쌓이는 구조였습니다. 타이머가 살아 있으면 콜백 클로저가 수신 버퍼와 DOM 참조를 계속 붙잡아, 화면에서 이미 제거된 노드까지 회수되지 않습니다.",
            "타이머 핸들을 변수에 보관해 두고 다시 걸기 전과 화면을 벗어날 때 clearInterval로 해제하도록 바꿨습니다.",
            "당시 수치를 남겨 두지 못해, 동일한 구조를 최소 재현한 하네스를 만들어 Chrome 헤드리스에서 다시 계측했습니다. 위 수치는 그 재현 환경의 값입니다.",
          ],
          tags: ["JavaScript", "JSP", "반응형", "메모리 프로파일링"],
        },
        {
          title: "기상 예측 모델 · 클라우드 배포",
          meta: "삼성 디스플레이 · 솔텍시스템",
          body: "기상 데이터를 수집하는 모델을 REST API로 패키징하고, Docker 이미지로 실행 환경을 고정한 뒤 Azure에 사용자·개발자 환경을 이중으로 구성해 배포했습니다.",
          tags: ["TypeScript", "REST API", "Docker", "Azure"],
        },
        {
          title: "고객 맞춤형 NFC 카드 서비스",
          meta: "파라다이스 시티 · 2022 - 2023",
          body: "고객 데이터를 matplotlib·Seaborn으로 시각화하고, NFC 태그 한 번에 자신의 기록과 맞춤 이벤트 정보가 함께 뜨도록 기획·구현했습니다.",
          tags: ["데이터 시각화", "matplotlib", "Seaborn", "NFC"],
        },
        {
          title: "실시간 게임 현황 대시보드",
          meta: "그랜드 코리아 레저 · 2019 - 2020",
          body: "차트 생성을 matplotlib으로 옮겨, 분석된 데이터를 실시간으로 로딩해 게임 현황을 한 화면에서 확인할 수 있는 대시보드 화면을 개발했습니다.",
          tags: ["Python", "matplotlib", "데이터 시각화", "대시보드"],
        },
      ],
    },
    education: {
      title: "교육 · 활동",
      items: [
        {
          period: "2024.07 - 2024.09",
          name: "Google.org 수행과제",
          role: "팀 리드 (6명)",
          points: [
            "AI를 활용한 비행 이상체 감시 체계 구축 아이디어 기획 및 발표",
            "6명 팀을 이끌며 주제 선정, 역할 분배, 일정 관리 담당",
          ],
        },
        {
          period: "2023.12 - 2024.05",
          name: "EZ Academy",
          role: "풀스택 과정 · 웹 프론트엔드 개발",
          points: [
            "HTML, CSS, JavaScript, React.js, Next.js를 활용한 웹 UI 구현",
            "학습한 기술을 바탕으로 웹 서비스 프로젝트 개발",
          ],
        },
        {
          period: "2020.03 - 2022.02",
          name: "백석대학교",
          role: "경영학 전공 · 졸업",
          points: ["동아리 활동으로 카지노 게임을 소개하는 웹 화면 제작"],
        },
      ],
    },
    contact: {
      title: "감사합니다",
      lead: ["더 궁금한 점이 있다면", "편하게 연락주세요."],
      items: [
        {
          label: "Email",
          value: "protmxk@naver.com",
          href: "mailto:protmxk@naver.com",
        },
        {
          label: "GitHub",
          value: "@hwan0309",
          href: "https://github.com/hwan0309",
        },
        {
          label: "Blog",
          value: "jhyoon97.tistory.com",
          href: "https://jhyoon97.tistory.com/",
        },
      ],
      footnote: "© 2026 윤지환. Built with React & Vite.",
    },
  },

  en: {
    label: "English",
    htmlLang: "en",
    nav: {
      about: "About",
      career: "Experience",
      projects: "Projects",
      education: "Education",
      contact: "Contact",
    },
    a11y: {
      toTop: "Back to top",
      toggleTheme: "Toggle theme",
      toggleLang: "Toggle language",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    brand: { name: "Jihwan Yoon", role: "Frontend Developer" },
    hero: {
      greeting: "Hello, I am",
      role: "a frontend developer,",
      name: "Jihwan Yoon",
      suffix: ".",
      cta: { primary: "View experience", secondary: "Get in touch" },
      scroll: "Scroll",
    },
    about: {
      title: "About",
      lead: [
        "A frontend developer who turns legacy code",
        "into products that actually run.",
      ],
      body: [
        "I moved an internal groupware used every day from JSP to React and built its mobile version with React Native. I also unified its scattered data fetching on React Query.",
        "After shipping, I look at what happens when a screen stays open. I fixed a setInterval leak that grew with every refresh in a K-water dam and weir monitoring view; in a reproduction of the same structure, retained heap fell from 8.6MB to 0.56MB. On a personal project, I measured with Lighthouse and improved Performance from 74 to 86 and LCP from 6.0s to 3.5s.",
        "I solve problems beyond the screen with code, too. A runtime error at checkout completion was losing 58% of a fashion storefront's purchase data; I found the cause by reconciling real orders and reverse-engineering the GTM container, then rebuilt the tracking tag. 257 of the 262 targeted orders (98.1%) were recorded.",
      ],
    },
    career: {
      title: "Experience",
      lead: ["Building know-how through", "a range of products and projects."],
      toggleOpen: "See key responsibilities",
      toggleClose: "Collapse",
      storyLabels: {
        problem: "Problem",
        approach: "Approach",
        result: "Result",
      },
      items: [
        {
          id: "freelance-analytics",
          period: "2026.06",
          company: "Freelance",
          role: "Frontend Developer · Storefront Improvements",
          details: [
            {
              title:
                "Recovering missing GA4 purchase data for a fashion brand store",
              points: [
                "Reconciled roughly 40 days of orders against GA4 by day, channel and ad creative: only 3,079 of 7,310 purchases were recorded, a 58% loss",
                "Reverse-engineered the published GTM container and traced the cause to Cafe24 API rate limiting (429) plus missing error handling",
                "Redesigned and shipped the order-complete tag, then reconciled 334 orders over the next three days one-to-one by order ID",
                "After the fix: 257 of 262 mobile and desktop orders recorded (98.1%), revenue capture 97.5%",
                "Fixed the cart quantity control, which had reloaded the whole page on every click (183 requests, 6.5MB, ~1.2s)",
                "Scoped follow-up work: lost funnel events, click-time express-pay purchases, uncredited cancellations and skewed traffic sources",
              ],
              stories: [
                {
                  title: "GA4 reporting 68% less revenue than actual sales",
                  printTitle: "58% of GA4 purchase events missing",
                  problem:
                    "Over roughly 40 days GA4 recorded only 32.5% of the store's actual Cafe24 revenue — 351M of 1.08B KRW — so the data behind ad performance and channel revenue decisions could not be trusted. A review-widget 403 error in the checkout console muddied the picture further.",
                  approach:
                    "Comparing the two sources showed the gap was not in amounts but in purchase events themselves — 58% of them were missing. I confirmed the 403 came from a disabled review widget and was unrelated, then traced the GTM code to the real cause: the checkout page fired a burst of API calls to build product data, and when they hit 429 the order-complete tag crashed on a null reference and never sent the purchase. I rebuilt the tag so the order ID and revenue are always sent even without product data, products are restored from the order-complete page, and duplicates are blocked by order ID.",
                  result:
                    "After shipping, I reconciled 334 orders over three days one-to-one by order ID. Of the mobile and desktop orders the fix targeted, 257 of 262 were recorded (98.1%) with 97.5% revenue capture, and all 244 matched orders agreed to the won with 'payment minus shipping'. The 23% understatement in average order value disappeared with it, since multi-item orders had been the ones most often dropped. Express-pay order types, about 22% of all orders, run on a different tracking path and were scoped as separate work.",
                },
              ],
            },
          ],
        },
        {
          id: "soltech",
          period: "2024.09 - 2026.05",
          company: "Soltech System",
          role: "Frontend Developer",
          details: [
            {
              title: "Groupware: JSP to React migration",
              points: [
                "Rebuilt the JSP legacy screens of an internal groupware used every day into React components, with a redesigned UI/UX",
                "Built the mobile version with React Native (Expo), and fixed layouts that were cut off on phones by switching the arrangement based on screen width",
                "Unified server data fetching on React Query, moving cache and refetch rules into query definitions",
                "Extracted Deferred skeleton loading into a shared component reused across screens",
                "Cleaned up legacy CSS, applied a responsive design, and improved the data visualizations",
                "Composed a multi-container environment (WAS, DB, proxy) with Docker Compose",
              ],
              stories: [
                {
                  title: "Migrating JSP legacy code to React",
                  problem:
                    "The groupware was built on JSP, so every screen change took significant effort and usability was hard to improve \u2014 and people depended on it every day.",
                  approach:
                    "I migrated it to React, splitting screens back into components and redesigning the UI/UX. Tangled legacy CSS was cleaned up in the same pass, with a responsive layout applied.",
                  result:
                    "Code that had been locked into whole screens became reusable components, making later features and usability work far easier.",
                },
                {
                  title: "Unifying scattered server calls on React Query",
                  problem:
                    "Each screen wrote its own fetching, loading and error handling, so screens using the same data requested it separately and tracked loading state in their own way.",
                  approach:
                    "I moved server data fetching onto React Query, putting cache and refetch rules in the query definition rather than in screen code, and unified loading and error handling per query.",
                  result:
                    "Screens that use the same data now share a cache, and adding a new screen no longer means rewriting its fetching logic.",
                },
                {
                  title: "Long empty screens when data arrived late",
                  problem:
                    "Groupware screens often gather past records in one place, so when that data was slow to arrive the page sat empty for a long stretch.",
                  approach:
                    "I built a Deferred skeleton loading component that reserves space the same size as the real content, and extracted it as a shared component so other screens could use the same approach.",
                  result:
                    "The structure of the page is in place before the data lands, showing what is coming. Because it is shared, new screens get the same loading behavior immediately.",
                },
              ],
            },
            {
              title: "K-water dam & weir real-time monitoring web",
              points: [
                "Built a responsive operations web app refreshing readings from 9 dams and 16 weirs every few seconds, with time-series charts in Apache ECharts",
                "Found and fixed a setInterval leak on an operations screen left open all day",
                "Replaced slow direct database queries across 9 dams and 16 weirs with data received through EAI (enterprise application integration), improving performance and stability",
                "Improved maintainability and readability through refactoring and modularization",
              ],
              stories: [
                {
                  title:
                    "Fixing a memory leak in the real-time monitoring view",
                  problem:
                    "The view that streams readings from 9 dams every few seconds leaked memory. Because it is an operations screen left open all day, the browser grew heavier the longer it ran.",
                  approach:
                    "Each refresh started a new setInterval without clearing the previous one, so timers stacked up indefinitely. I kept the timer handle in a variable and cleared it with clearInterval before re-scheduling and when leaving the view, which also released the references its callback had been holding on to.",
                  result:
                    "Repeated refreshes now leave exactly one timer alive, so the all-day operations screen keeps behaving the same way it did at startup. No figures were kept at the time, so I reproduced the structure and measured it again: after 60 redraws, retained heap fell from 8.6MB to 0.56MB.",
                },
              ],
            },
            {
              title: "Samsung Display system modernization",
              points: [
                "Built a responsive web view for the weather data",
                "Packaged the model as a REST API and containerized it as a Docker image for deployment",
                "Configured Microsoft Azure cloud infrastructure with separate user and developer environments",
              ],
              stories: [
                {
                  title: "Containerizing the model runtime for stability",
                  problem:
                    "The system ran a model that continuously collects weather data, so keeping its runtime environment intact was directly tied to the stability of the service.",
                  approach:
                    "I packaged the trained model as a REST API, containerized it as a Docker image, and deployed it on Microsoft Azure cloud infrastructure.",
                  result:
                    "Pinning the runtime to an image and splitting user and developer environments made deployment and day-to-day operation noticeably more stable.",
                },
              ],
            },
          ],
        },
        {
          id: "paradise",
          period: "2022.08 - 2023.08",
          company: "Paradise City",
          role: "Data Strategy · Service Planning",
          details: [
            {
              title: "Personalized card service — development & launch",
              points: [
                "Planned and implemented a personalized card service based on customer data analysis and statistics",
                "Visualized customer data with matplotlib and Seaborn",
                "Surfaced the visualization together with tailored event information on NFC tap",
                "Recognized as a top performer for customer service satisfaction",
              ],
              stories: [
                {
                  title: "Personalized visualizations, opened by an NFC tap",
                  problem:
                    "Customers had no way to see their own usage history, and had to look up events separately. The analysis lived inside internal reports and never reached the people it described.",
                  approach:
                    "I analyzed customer data, visualized it with matplotlib and Seaborn, and designed and built a service where tapping the card over NFC immediately brings up that customer’s own charts alongside tailored event information.",
                  result:
                    "Analysis that had lived only in internal reports now reached the customers it described, and the work earned recognition as a top performer for customer service satisfaction.",
                },
                {
                  title: "Speeding up how fast the visualization appears",
                  problem:
                    "The charts were first drawn with matplotlib, re-reading the full dataset and redrawing on every tap — so there was a visible wait before anything appeared. With the customer standing there holding their card, that delay was felt directly.",
                  approach:
                    "I traced the bottleneck to reading and aggregating the whole dataset each time rather than to drawing itself, and pointed frequently requested views at pre-aggregated summaries. Repeated aggregation and styling code moved to Seaborn to stay compact, and charts rebuilt on every request were reworked to reuse their results.",
                  result:
                    "The full-dataset read on every tap was removed, so the view is served straight from pre-aggregated results.",
                },
              ],
            },
          ],
        },
        {
          id: "gkl",
          period: "2019.10 - 2020.03",
          company: "Grand Korea Leisure",
          role: "Intern · Data Analysis",
          details: [
            {
              title: "Real-time game data collection & status dashboard",
              points: [
                "Built and maintained a pipeline that efficiently collects real-time player game data from multiple systems",
                "Developed a dashboard that streams analyzed data live to show current game activity",
                "Moved chart generation off a separate analytics tool onto Python matplotlib",
                "Packaged the data into reports so it could be understood and acted on easily",
              ],
              stories: [
                {
                  title:
                    "Moving chart generation to matplotlib to cut dashboard effort",
                  problem:
                    "The real-time dashboard continuously streamed analyzed data onto the screen, yet the charts themselves were drawn in a separate analytics tool rather than in Python. Collection and analysis lived in Python while visualization detoured through another tool, so changing a single chart took far more effort than it should have.",
                  approach:
                    "I moved chart generation to Python matplotlib so graphs are drawn in the same flow as the code that collects and analyzes the data.",
                  result:
                    "Creating and adjusting charts became much easier, and analysis results now flow through to the live screen without a detour.",
                },
              ],
            },
          ],
        },
      ],
    },
    projects: {
      title: "Projects",
      lead: ["Project details"],
      items: [
        {
          title: "Mobile wedding invitation",
          meta: "Personal project · 2026",
          body: "A mobile wedding invitation I built solo from planning to deployment with React and TypeScript. Designed as a template where one data file produces a new invitation, integrated Kakao Maps and KakaoTalk sharing, and separated read/write permissions for the guestbook and RSVP with Supabase RLS. After launch I profiled it with Lighthouse and fixed what the numbers pointed at.",
          metrics: {
            caption: "Lighthouse 12 · mobile · same build, same environment",
            items: [
              { label: "Performance", before: "74", after: "86" },
              { label: "Accessibility", before: "83", after: "100" },
              { label: "LCP", before: "6.0s", after: "3.5s" },
              { label: "Transfer", before: "2.0MB", after: "1.0MB" },
            ],
          },
          work: [
            "61% of the LCP delay was load delay on the cover image; preload and fetchpriority moved the request earlier.",
            "Six thumbnails rendered at 56px were downloading the full 1600px originals. Dedicated 160px thumbnails with a WebP/JPG fallback cut image transfer from 1,421KB to 390KB.",
            "Width and height on every image pinned CLS to 0.",
            "Accessible names on thumbnail buttons, a label for the select, and darker colour tokens brought accessibility to 100.",
          ],
          tags: [
            "React",
            "TypeScript",
            "Tailwind CSS",
            "Supabase",
            "Kakao API",
            "Vercel",
          ],
          links: {
            demo: "https://wedding-invitation-eta-virid-85.vercel.app",
            github: "https://github.com/hwan0309/Wedding_invitation",
          },
        },
        {
          title: "Groupware: JSP to React migration",
          meta: "Soltech System · 2024 - 2026",
          body: "Rebuilt the JSP legacy screens of an internal groupware used every day into React components. I unified scattered server data fetching on React Query and extracted Deferred skeleton loading into a shared component, so the structure of a page is in place before its data arrives.",
          work: [
            "Split JSP code that had been locked into whole screens into reusable React components, with a redesigned UI/UX.",
            "Gathered fetching, loading and error handling per query, moving cache and refetch rules out of screen code and into query definitions. Screens using the same data now share a cache.",
            "Extracted Deferred skeleton loading into a shared component and applied it across the screens that gather past records.",
            "Cleaned up tangled legacy CSS, applied a responsive design, and composed a WAS/DB/proxy multi-container environment with Docker Compose.",
          ],
          tags: ["React", "React Query", "Legacy migration", "Docker Compose"],
        },
        {
          title: "Real-time dam & weir monitoring web",
          meta: "Soltech System · 2024 - 2026",
          body: "Built a responsive web app handling real-time data from 9 dams and 16 weirs, and analyzed the bottlenecked legacy server structure alongside it. Tracked down why the all-day operations screen kept growing heavier over time.",
          metrics: {
            caption:
              "Minimal reproduction of the same leak, measured in headless Chrome · retained heap after 60 screen redraws with GC forced · 3 runs, within 0.1%",
            items: [
              { label: "Retained heap", before: "8.6MB", after: "0.56MB" },
              { label: "Growth", before: "+8.07MB", after: "+0.03MB" },
            ],
          },
          work: [
            "Each redraw started a new setInterval without clearing the previous one. While a timer lives, its callback closure keeps hold of the incoming buffer and DOM references, so nodes already removed from the page are never collected.",
            "I kept the timer handle in a variable and cleared it with clearInterval before re-scheduling and when leaving the view.",
            "No figures were recorded at the time, so I rebuilt the structure as a minimal harness and measured it again in headless Chrome. The numbers above come from that reproduction.",
          ],
          tags: ["JavaScript", "JSP", "Responsive", "Memory profiling"],
        },
        {
          title: "Weather prediction model & cloud delivery",
          meta: "Samsung Display · Soltech System",
          body: "Packaged the weather-collection model as a REST API, pinned its runtime in a Docker image, and deployed it on Azure with separate user and developer environments.",
          tags: ["TypeScript", "REST API", "Docker", "Azure"],
        },
        {
          title: "Personalized NFC card service",
          meta: "Paradise City · 2022 - 2023",
          body: "Visualized customer data with matplotlib and Seaborn, and designed the flow so a single NFC tap brings up your own history next to tailored offers.",
          tags: ["Data visualization", "matplotlib", "Seaborn", "NFC"],
        },
        {
          title: "Real-time game status dashboard",
          meta: "Grand Korea Leisure · 2019 - 2020",
          body: "Moved chart generation to matplotlib and built a dashboard that streams analyzed data live, showing current game activity on a single screen.",
          tags: ["Python", "matplotlib", "Data visualization", "Dashboard"],
        },
      ],
    },
    education: {
      title: "Education & Activities",
      items: [
        {
          period: "2024.07 - 2024.09",
          name: "Google.org project",
          role: "Team lead (6 people)",
          points: [
            "Planned and presented a concept for an AI-driven aerial anomaly monitoring system",
            "Led a team of six: topic selection, role allocation and scheduling",
          ],
        },
        {
          period: "2023.12 - 2024.05",
          name: "EZ Academy",
          role: "Web frontend development",
          points: [
            "Built web UIs with HTML, CSS, JavaScript, React.js and Next.js",
            "Developed web service projects applying what the course covered",
          ],
        },
        {
          period: "2020.03 - 2022.02",
          name: "Baekseok University",
          role: "B.A. in Business Administration · Graduated",
          points: [
            "Built a web page introducing casino games as a student club project",
          ],
        },
      ],
    },
    contact: {
      title: "Thank you",
      lead: ["If you would like to know more,", "feel free to reach out."],
      items: [
        {
          label: "Email",
          value: "protmxk@naver.com",
          href: "mailto:protmxk@naver.com",
        },
        {
          label: "GitHub",
          value: "@hwan0309",
          href: "https://github.com/hwan0309",
        },
        {
          label: "Blog",
          value: "jhyoon97.tistory.com",
          href: "https://jhyoon97.tistory.com/",
        },
      ],
      footnote: "© 2026 Jihwan Yoon. Built with React & Vite.",
    },
  },
};
