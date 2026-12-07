<p align="center">
  <img src="art/logo_full.svg" alt="FontCraft Logo" width="100%" />
</p>

> **안드로이드 글꼴 미리보기·패키징과 위치 타임라인을 다루는 오픈소스 앱**

[![License](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](https://opensource.org/licenses/Apache-2.0)
[![Android](https://img.shields.io/badge/Platform-Android%208.0%2B-green.svg)](https://android.com)
[![Kotlin](https://img.shields.io/badge/Kotlin-2.0.0-purple.svg)](https://kotlinlang.org)
[![Compose](https://img.shields.io/badge/Jetpack%20Compose-BOM%202024.06-brightgreen.svg)](https://developer.android.com/jetpack/compose)

FontCraft는 글꼴 파일의 정보를 읽고 미리보기와 설치용 패키지를 만들며, 위치 타임라인·GPK 기록·사진 EXIF·지도 및 내보내기 기능을 함께 개발하는 Android 앱입니다. 앱 안의 미리보기·패키지 생성과 기기 전체의 시스템 글꼴 교체는 서로 다른 작업입니다.

[한·영·일 통합 개발기](docs/integrated-history.md)에서 구현 근거와 남은 검증을 확인할 수 있습니다. 현재 문서 검토는 APK 빌드 성공, 모든 기기·글꼴 호환, 배터리 사용량 또는 복구 성공을 보증하지 않습니다.

---

## ✨ 구현 기능과 현재 범위 (Features and Scope)

### 1. 글꼴 가져오기·미리보기·패키징

- 글꼴 정보를 표시하고 크기·행간·굵기 등을 조절하는 화면이 있습니다.
- Magisk/KernelSU 모듈 및 Samsung FlipFont 패키지를 만드는 코드가 있습니다. 생성된 패키지의 설치와 시스템 적용은 기기·권한·플랫폼 조건에 따라 별도로 확인해야 합니다.
- Gradle과 특권 셸 코드에 Shizuku 관련 의존성 또는 참조가 남아 있으므로 모든 기능이 루팅·추가 소프트웨어 없이 동작한다고 설명하지 않습니다.

### 2. 글꼴 파서의 범위

- `FontParser`는 sfnt의 `name`·`fvar` 테이블에서 메타데이터를 읽습니다.
- TTC 컬렉션 전용 분기와 모든 파일의 렌더링 호환은 확인되지 않았습니다. 파싱 예외 시 기본 메타데이터로 돌아가는 동작과 실제 글꼴 적용 성공은 구별합니다.

### 3. 위치 타임라인과 내보내기

- 위치 기록 서비스, 일별·세션 GPK 보관, 사진 EXIF 정보 처리, OSM 지도와 오프라인 지도 관련 모듈, KML/GeoJSON 등 내보내기 코드가 있습니다.
- 백그라운드 기록의 연속성·배터리 사용량·오프라인 지도 범위는 실제 기기에서 검증할 항목입니다. 위치·사진 권한은 사용하는 기능에 맞춰 확인합니다.

### 4. 복구 화면과 확인할 점

- 폰트 모듈 제거·캐시 정리·재부팅을 요청하는 복구 화면이 있습니다.
- 현재 설정 화면은 일부 작업의 반환 결과를 확인하지 않고 완료 메시지를 표시합니다. 화면에 메시지가 떴다는 사실만으로 기기의 복구 성공을 판단하지 않습니다.

---

## 🏗️ 프로젝트 아키텍처 및 디렉토리 구조

```
fontchanger/
├── .github/workflows/
│   └── android-build.yml.txt    # 비활성화된 과거 워크플로 정의
├── app/
│   ├── build.gradle.kts         # 앱 모듈 빌드 스크립트 (Compose, Shizuku, Coroutines)
│   ├── proguard-rules.pro       # 프로가드 난독화 및 최적화 규칙
│   └── src/main/
│       ├── AndroidManifest.xml  # 권한, FileProvider, TTF/OTF 파일 Intent 필터
│       ├── res/                 # 아이콘, 컬러, 다크 테마, XML 리소스
│       └── java/com/openfont/changer/
│           ├── FontCraftApp.kt  # Application 클래스, Shizuku 바인더 확인
│           ├── MainActivity.kt  # 메인 액티비티, 탭 네비게이션 & 인텐트 수신
│           ├── data/
│           │   ├── model/       # FontMetadata, PresetFont, ApplyTarget 모델
│           │   └── repository/  # 프리텐다드, D2Coding, 마루부리 등 프리셋 카탈로그
│           ├── engine/
│           │   ├── FontParser.kt              # TTF/OTF 내부 Name 테이블 바이트 파서
│           │   ├── MagiskModuleGenerator.kt   # Systemless Zip 모듈 패키징 엔진
│           │   ├── SamsungFlipFontBuilder.kt  # One UI FlipFont 패키징 & 가이드
│           │   ├── RootShellExecutor.kt       # su / Shizuku 특권 셸 및 리부트 실행기
│           │   └── BackupRestoreManager.kt    # 모듈 제거 및 폰트 캐시 원상복구 관리자
│           └── ui/
│               ├── theme/       # Material3 테마, 색상, 타이포그래피
│               └── screens/
│                   ├── HomeScreen.kt          # 환경 진단 및 추천 폰트 리스트
│                   ├── CustomFontScreen.kt    # TTF 불러오기 & 실시간 타이포 튜너
│                   ├── ApplyMethodScreen.kt   # 모듈 생성, 공유, 플래시 마법사
│                   └── SettingsScreen.kt      # 순정 복구 & 캐시 청소
├── gradle/libs.versions.toml     # Gradle Version Catalog (최신 의존성 관리)
├── settings.gradle.kts
├── build.gradle.kts
├── CONTRIBUTING.md              # 커밋 컨벤션 (영어 접두어 + 한국어 메시지)
└── LICENSE                      # Apache License 2.0
```

---

## 📦 빌드 및 APK 생성 방법

### 사전 요구 사항
- Android Studio Hedgehog (2023.1.1) 이상 또는 JDK 17 이상
- Android SDK (Compile SDK: 34, Min SDK: 26)

### 로컬 빌드 명령어
```bash
# 저장소 클론
git clone https://github.com/hslcrb/fontchanger.git
cd fontchanger

# 디버그 APK 빌드 (app/build/outputs/apk/debug/app-debug.apk 생성)
./gradlew assembleDebug

# 릴리즈 APK 빌드
./gradlew assembleRelease
```

### 빌드 검증 상태

현재 워크플로는 `.github/workflows/android-build.yml.txt`로 보관되어 있어 Push/PR 자동 APK 빌드가 활성화된 상태가 아닙니다. 위 명령은 로컬 빌드 방법이며 이번 문서 점검에서 실행하지 않았습니다.

[앱 Gradle 설정](app/build.gradle.kts)의 release 빌드는 데모용 debug 서명을 사용합니다. 배포용 서명·실제 설치·기기 호환과 복구 결과는 별도로 확인할 항목입니다. 구현과 이전 조사 범위는 [통합 개발기](docs/integrated-history.md)에 기록되어 있습니다.

---

## 🤝 기여 안내 (Contributing)

이 프로젝트는 오픈소스 커뮤니티의 기여를 환영합니다!
기여 전 [CONTRIBUTING.md](CONTRIBUTING.md)의 **커밋 컨벤션**을 꼭 확인해 주세요.

- 커밋 메시지 규칙: `<type>: <한국어 기능 설명>` (예: `feat: 가변 폰트 축 실시간 조절 슬라이더 추가`)

---

## 📜 라이선스 (License)

FontCraft 프로젝트는 [Apache License 2.0](LICENSE) 하에 배포됩니다.
