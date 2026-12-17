# 프로젝트 시연 페이지

InvMgmt와 MstChgMgmt의 시연 페이지를 담은 GitHub Pages용 정적 사이트입니다. 로컬에서는 `index.html`을 열어 확인할 수 있습니다.

## 촬영 후 영상 연결

`media` 폴더를 만들고 촬영본을 아래 경로에 넣습니다. 페이지는 영상 파일을 찾으면 재생기를 표시합니다. 게시 전에는 프로젝트의 기존 공개 화면 이미지와 ‘시연 영상 준비 중’ 안내를 보여줍니다.

| 프로젝트 | 영상 파일 |
| --- | --- |
| InvMgmt | `media/invmgmt.mp4` |
| MstChgMgmt | `media/mstchgmgmt.mp4` |

## GitHub Pages에 게시

1. 공개 저장소를 예를 들어 `PortfolioDemos`라는 이름으로 준비합니다. 이 폴더의 **내용 전체**를 저장소 루트에 올립니다.
2. 저장소의 **Settings → Pages**에서 **Deploy from a branch**를 선택한 뒤 `main` 브랜치의 `/(root)`를 게시 원본으로 설정합니다.
3. 배포가 끝나면 Pages 설정 화면에서 사이트 주소를 확인합니다. 프로젝트별 주소는 아래와 같습니다. 계정과 저장소 이름에 맞춰 확인합니다.

| 연결 위치 | 사이트 경로 |
| --- | --- |
| 프로젝트 시연 목록 | `/PortfolioDemos/` |
| 포트폴리오 25번 InvMgmt | `/PortfolioDemos/invmgmt/` |
| 포트폴리오 26번 MstChgMgmt | `/PortfolioDemos/mstchgmgmt/` |

게시 후에는 로그인하지 않은 상태에서 각 URL을 열어 영상이 재생되는지 확인합니다. [GitHub Pages 설정 안내](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
