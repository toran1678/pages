# Pages

간단한 HTML/CSS/JS 정적 페이지를 공유하기 위한 **GitHub Pages** 저장소입니다.

## 폴더 구조

```text
.
├── index.html          # 전체 목록 또는 메인 페이지
├── <page-name>/        # 공유할 개별 페이지 폴더
│   ├── index.html
│   ├── style.css
│   ├── script.js       # 페이지별 스크립트
│   └── images/
└── README.md
```

## 배포 방법

1. 저장소에 HTML/CSS/JS 파일을 추가하고 푸시합니다.
2. GitHub **Settings → Pages**에서 Branch를 `main` / `/ (root)`로 설정합니다.
3. 배포된 `https://<username>.github.io/<repository-name>/` 주소로 접속합니다.
