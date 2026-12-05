# FontCraft · integrated development history

## 한국어
### 시작과 확장
2026-09-05 최초 커밋 d199a5b는 Kotlin과 Compose 기반 글꼴 가져오기, 메타데이터 파싱, 미리보기, 패키징, 복구 화면을 구성했다. 0d7fac9는 Gradle wrapper JAR를 추가했으나 현재 APK 빌드 성공을 보증하지 않는다. 965bf47는 위치 타임라인과 GPK 기록, 3642a0a는 OSM 타일과 EXIF, b1cae2e는 SVG 브랜드·백그라운드 사진 검색·오프라인 지도·다중 포맷 내보내기, c4fe4c6는 osmdroid 네이티브 뷰를 도입했다. 6d0075c는 Kotlin 오류 로그를 추가했고 8122d58은 워크플로를 텍스트로 보존했다. da9d61c는 컴파일러 세션 파일을 제거했다.
### 글꼴과 권한
FontParser는 sfnt 테이블에서 name 및 fvar를 찾는다. TTC 컬렉션 헤더 분기나 엄격한 범위 검증은 확인되지 않으며 예외 시 기본 메타데이터로 돌아간다. CustomFontScreen의 미리보기는 크기·행간·굵기 등을 조정하지만 가져온 글꼴의 실제 렌더링 호환성은 미검증이다. SDK 최소 26, 대상 및 컴파일 34는 설정값이지 기기 호환성 실측값이 아니다. 독립 내보내기와 시스템 전체 교체는 구분해야 한다. README의 완전한 Shizuku 배제 주장과 달리 Gradle·Manifest·RootShellExecutor에는 관련 의존성 또는 참조가 남아 있다. SettingsScreen은 복구 결과를 확인하지 않고 성공 메시지를 표시할 수 있다. 실제 시스템 변경이나 복구 시험은 승인된 기기에서만 수행해야 한다.
### 디자인, 개인정보, 권리
Color.kt와 Theme.kt의 인디고·슬레이트 색상, 다크 기본값을 문서 디자인에 반영했다. SVG 로고는 경로와 추가 이력만 확인했으며 화면 재현은 미완료다. 위치·사진 권한은 글꼴 기능과 별개의 개인정보 경계다. 앱의 Apache-2.0 라이선스는 외부 글꼴의 재배포 허락을 뜻하지 않는다. FontRepository의 6개 프리셋 라이선스는 카탈로그 주장이고 개별 배포본의 원문 조건은 미검증이다.
### 검증과 교훈
원본 Android 동작은 변경하지 않는다. 독립 문서는 단일 Markdown에서 언어별 TSX를 재생성하고 텍스트를 이스케이프한다. 실제 기기·APK·복구·외부 라이선스·전체 역사와 시각 검증이 남아 있으며 과거 릴리스 주장을 현재 시험 결과로 간주하지 않는다.

## English
### Origin and expansion
On 2026-09-05, initial commit d199a5b established Kotlin and Compose font import, metadata parsing, preview, packaging and recovery screens. 0d7fac9 added the Gradle wrapper JAR, not proof of a current APK build. 965bf47 introduced location timelines and GPK recording; 3642a0a added OSM tiles and EXIF; b1cae2e added SVG branding, background photo scanning, offline maps and multi-format export; c4fe4c6 introduced the native osmdroid view. 6d0075c added a Kotlin error log and 8122d58 preserved the workflow as text. da9d61c removed a compiler session file.
### Fonts and permissions
FontParser looks for name and fvar in sfnt tables. A TTC collection header branch and strict bounds validation were not found; exceptions fall back to default metadata. CustomFontScreen adjusts size, line spacing and weight, but actual imported-font rendering compatibility is unverified. Minimum SDK 26 and target/compile SDK 34 are configuration values, not device measurements. Standalone export is distinct from system-wide replacement. Despite the README claiming complete removal of Shizuku, related dependencies or references remain in Gradle, the manifest and RootShellExecutor. SettingsScreen can show success without checking recovery results. System modification and recovery tests require an authorized device.
### Design, privacy and rights
The documentation adapts the indigo/slate colors and default dark scheme of Color.kt and Theme.kt. SVG paths and addition history were checked, not visual reproduction. Location and photo permissions are a separate privacy boundary from font features. The application's Apache-2.0 license does not grant redistribution rights for third-party fonts. The 6 preset license labels in FontRepository are catalog claims; the actual distribution terms remain unverified.
### Verification and lessons
Android behavior is unchanged. The independent documentation regenerates language-specific TSX from one Markdown file and escapes text. Device, APK, recovery, external license, full historical and visual verification remain outstanding; release claims are not current test results.

## 日本語
### 始まりと拡張
2026-09-05 の初回コミット d199a5b は Kotlin と Compose によるフォント取り込み、メタデータ解析、プレビュー、パッケージ化、復元画面を構成した。0d7fac9 は Gradle wrapper JAR を追加したが、現在の APK ビルド成功の証明ではない。965bf47 は位置タイムラインと GPK 記録、3642a0a は OSM タイルと EXIF、b1cae2e は SVG ブランド、バックグラウンド写真検索、オフライン地図、多形式出力、c4fe4c6 は osmdroid ネイティブビューを導入した。6d0075c は Kotlin エラーログを追加し、8122d58 はワークフローをテキストとして保存した。da9d61c はコンパイラのセッションファイルを削除した。
### フォントと権限
FontParser は sfnt テーブルから name と fvar を探す。TTC コレクションヘッダーの分岐と厳密な境界検証は確認できず、例外時は既定のメタデータに戻る。CustomFontScreen はサイズ、行間、太さを調整するが、取り込んだフォントの実際の描画互換性は未検証である。最小 SDK 26、対象・コンパイル SDK 34 は設定値であり実機測定ではない。単独エクスポートとシステム全体の置換は区別する。README の Shizuku 完全排除という主張に反し、Gradle、マニフェスト、RootShellExecutor に関連依存関係または参照が残る。SettingsScreen は復元結果を確認せず成功を表示する可能性がある。システム変更と復元の試験は許可された端末でのみ行う。
### デザイン、プライバシー、権利
Color.kt と Theme.kt のインディゴ、スレート、既定のダーク配色を文書に反映した。SVG のパスと追加履歴は確認したが、画面再現は未完了である。位置情報と写真の権限はフォント機能とは別のプライバシー境界である。アプリの Apache-2.0 ライセンスは第三者フォントの再配布を許可するものではない。FontRepository の 6 個のプリセットのライセンス表示はカタログ上の主張で、配布物の条件は未検証である。
### 検証と教訓
Android の動作は変更しない。独立文書は単一 Markdown から言語別 TSX を再生成し、テキストをエスケープする。実機、APK、復元、外部ライセンス、全履歴、視覚検証は残っており、過去のリリースの主張は現在の試験結果ではない。
