# KIPRIS API 연동 특허 선행조사 도구

이 도구는 실제 KIPRIS API를 사용하여 한국 특허 데이터베이스에서 특허 정보를 검색하고 분석하는 웹 애플리케이션입니다.

## 🚀 주요 기능

- **실제 KIPRIS API 연동**: 가짜 데이터가 아닌 실제 한국 특허 데이터베이스 검색
- **키워드 자동 생성**: 발명 데이터를 분석하여 특허 검색에 최적화된 키워드 생성
- **IPC 분류 자동 추출**: 검색 결과에서 실제 IPC 분류코드 추출
- **특허 분석**: 검색된 특허의 관련성 점수 계산 및 분석
- **종합 보고서 생성**: 분석 결과를 바탕으로 특허 선행조사 보고서 생성

## 📋 사전 준비

### 1. KIPRIS API 키 발급
1. [KIPRIS Plus](https://plus.kipris.or.kr) 회원가입
2. API 키 발급 신청
3. 발급받은 API 키: `UTrkJiNOXnIxtn4OO/fF73LV4WsvRgNxzy4lfTOtfKg=`

### 2. 개발 환경 설정

#### 방법 1: 로컬 프록시 서버 사용 (권장)
```bash
# 의존성 설치
npm install

# 프록시 서버 실행
npm start

# 브라우저에서 http://localhost:3000 접속
```

#### 방법 2: 직접 사용
```bash
# index.html을 브라우저에서 직접 열기
# (CORS 제한으로 일부 기능 제한될 수 있음)
```

## 🛠️ 사용 방법

### 1. 기본 사용법
1. `index.html`을 브라우저에서 열기
2. 1단계에서 발명 정보 입력
3. 2단계에서 "실제 특허 검색" 버튼 클릭
4. 3단계에서 키워드로 직접 검색
5. 4단계에서 결과 분석 및 필터링
6. 5단계에서 보고서 생성 및 내보내기

### 2. API 테스트
```bash
# 테스트 페이지 실행
open test_kipris.html

# 또는 브라우저에서 직접 열기
```

## 🔧 기술 스택

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **API**: KIPRIS Open API
- **Backend**: Node.js + Express (프록시 서버)
- **CORS 해결**: 로컬 프록시 서버 또는 CORS 프록시

## 📁 파일 구조

```
├── index.html              # 메인 애플리케이션
├── test_kipris.html        # KIPRIS API 테스트 페이지
├── server.js               # 프록시 서버
├── package.json            # Node.js 의존성
├── js/
│   ├── kipris.js          # KIPRIS API 클라이언트
│   ├── app.js             # 메인 애플리케이션 로직
│   ├── ai-fallback.js     # AI Fallback 시스템
│   ├── search.js          # 검색 기능
│   ├── export.js          # 내보내기 기능
│   └── ui.js              # UI 관리
└── styles.css             # 스타일시트
```

## 🔍 API 엔드포인트

### KIPRIS API 서비스
- `patentInfoSearchService/getPatentList`: 특허 목록 검색
- `patentInfoSearchService/getPatentDetailInfo`: 특허 상세 정보
- `ipcSearchService/getIpcList`: IPC 분류 검색

### 프록시 서버 API
- `GET /api/kipris/:service`: KIPRIS API 프록시
- `GET /health`: 서버 상태 확인

## 🚨 문제 해결

### CORS 오류
```bash
# 프록시 서버 실행
npm start

# 브라우저에서 localhost:3000 접속
```

### API 키 오류
1. KIPRIS Plus에서 API 키 확인
2. API 키 권한 설정 확인
3. 일일 사용량 한도 확인

### 검색 결과 없음
1. 검색 키워드 변경
2. 검색 범위 확대
3. IPC 분류 코드 확인

## 📊 사용 예시

### 반도체 관련 특허 검색
1. 검색어: "반도체"
2. 결과: 실제 KIPRIS 데이터베이스에서 반도체 관련 특허 검색
3. 분석: IPC 분류, 출원인, 출원년도 등 실제 데이터 분석

### AI 음성 인식 특허 검색
1. 발명 제목: "AI 기반 음성 인식 시스템"
2. 키워드 생성: 실제 특허 데이터 기반 키워드 추출
3. IPC 분류: G10L, G06N 등 실제 분류코드 추출

## 🔒 보안 주의사항

- API 키는 클라이언트에 하드코딩되어 있으므로 프로덕션 환경에서는 환경변수 사용 권장
- 프록시 서버는 개발용이므로 프로덕션 환경에서는 적절한 보안 설정 필요

## 📞 지원

- KIPRIS API 문의: [KIPRIS Plus 고객지원](https://plus.kipris.or.kr)
- 기술 문의: GitHub Issues

## 📄 라이선스

MIT License

