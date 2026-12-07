# 2026-12-07 README 검토 / README review

## 범위 / Scope

- 기준 / Base: `main` · `aab3c51dd319436a1da278cf0c51b672ba8f86db`.
- 작업 브랜치 / Work branch: `chatgpt/20261207-readme-review`.
- 파일 / Files: `README.md`, `docs/2026-12-07-readme-review.md`.
- 담당 / Editor: ChatGPT.
- 목적: 사용 방법과 개발 기록으로 가는 길, 현재 구현과 검증 범위의 설명을 확인한다.
- Purpose: review usable entry points, development-history links and statements about implementation and verification.

## 변경 / Changes

- 실제 저장소 주소 hslcrb/fontchanger로 clone·cd 명령을 고쳤다.
- 현재 tree의 android-build.yml.txt를 확인해 자동 APK 빌드가 활성화되었다는 설명을 바로잡았다.
- 앱 내부 미리보기·패키징과 시스템 폰트 적용을 구별했다. Shizuku 의존성·특권 셸 참조, TTC 파서 범위, 복구 화면이 반환 결과를 확인하지 않는 동작을 원문과 대조했다.
- 모든 기기 호환, 무중단 기록, 거의 없는 배터리 소모와 언제든 복구 성공이라는 미검증 보장을 제거하고 현재 구현과 실기기 확인 범위를 적었다.
- release 설정이 데모용 debug 서명이라는 점과 통합개발기 링크를 추가했다. Android 코드는 수정하지 않았다.

Corrected the repository clone path and inactive workflow description. Separated in-app preview/packaging from privileged system replacement, described the parser and recovery limits, and removed unverified universal compatibility, uninterrupted recording and resource-use guarantees. Product code and build configuration are unchanged.

## 읽은 근거 / Evidence read

- [검토한 README / Reviewed README](../README.md)
- [통합 개발기 / Integrated history](../docs/integrated-history.md)
- [app/build.gradle.kts](../app/build.gradle.kts)
- [app/src/main/java/com/openfont/changer/engine/FontParser.kt](../app/src/main/java/com/openfont/changer/engine/FontParser.kt)
- [app/src/main/java/com/openfont/changer/engine/RootShellExecutor.kt](../app/src/main/java/com/openfont/changer/engine/RootShellExecutor.kt)
- [app/src/main/java/com/openfont/changer/ui/screens/SettingsScreen.kt](../app/src/main/java/com/openfont/changer/ui/screens/SettingsScreen.kt)
- [CONTRIBUTING.md](../CONTRIBUTING.md)

## 실제 확인 / Verification performed

- README 전체와 해당 지침을 읽고 기준 커밋의 재귀 tree를 대조했다.
- 수정 README의 상대 경로 6개가 기준 tree에 있으며 로컬 `file://` 링크가 남지 않는지 확인했다.
- 제품 README에 다른 비공개 작업공간이나 개인 지원서 링크를 추가하지 않았다.
- README 저장 커밋: [67ae7425](https://github.com/hslcrb/fontchanger/commit/67ae7425b003c3174e28c666eb97f7de6ac250a0).

Read the complete README and applicable instructions, checked repository-relative targets against the base tree, and reviewed the bounded diff. This is a documentation check, not a runtime or security certification. Final remote file equality, the commit tree and the two-file change scope are checked for integration after this log is stored.

## 실행하지 않은 것과 인계 / Limits and handoff

제품 빌드·앱 실행·기기 또는 브라우저 종단간 시험·배포는 이번 README 작업에서 실행하지 않았다. 기존 개발기의 시험 결과는 당시 기록이며 이번 시험 성공으로 다시 쓰지 않는다. 새 GitHub Actions 워크플로나 PR을 만들지 않았고, 기본 브랜치 병합은 별도 통합 담당자가 양쪽 SHA를 다시 확인한 뒤 수행한다.

No product build, runtime, device/browser end-to-end test or deployment was run for this documentation change. Historical test reports remain historical. No workflow or pull request was created. The integration owner must recheck both branch tips before merging; this editor does not update the default branch.
