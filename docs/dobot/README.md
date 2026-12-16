# 철거대장 1단계 — OCR 기반 Dobot 로봇 자동화 시스템

> 프로젝트 결과보고서 재구성본 · 2인 팀 프로젝트(팀명: GG, 공동 팀장) · 2026.06
> 원본 결과보고서(HWP)를 바탕으로 다시 정리했으며, 팀원 실명과 연락처는 제외했습니다.
> 다음 단계: [철거대장 2단계 · TIKI-MINI 자율주행](../demolition/) (2026.11) — 철거할 대상까지 로봇이 스스로 이동하도록 확장

| PASS·Destroy 표식 인식 | Destroy 인식 → 블록 제거 |
|---|---|
| ![PASS와 Destroy 표식](../../assets/projects/dobot/pass-destroy-setup.jpg) | ![Destroy 블록 제거](../../assets/projects/dobot/destroy-remove.jpg) |
| ![Destroy 인식](../../assets/projects/dobot/destroy-detect.jpg) | ![PASS 블록 보존](../../assets/projects/dobot/pass-keep.jpg) |

## 1. 목표

- DobotLab OCR 블록으로 `pass` / `destroy` 문자 인식 기능 구현
- 인식 결과에 따른 조건 분기 로직을 블록코딩으로 설계
- **인식 → 판단 → 행동** 3단계 자동화 흐름을 완성도 있게 시연

## 2. 동작 흐름

1. 카메라가 바닥에 붙은 텍스트 표식을 실시간으로 촬영·인식합니다.
2. DobotLab OCR 블록이 `pass` / `destroy` 문자를 판별합니다.
3. `pass`면 블록을 그대로 두고, `destroy`면 블록을 제거합니다.
4. 조건 분기 블록코딩으로 인식 결과에 따라 동작이 자동으로 바뀝니다.
5. Dobot Magician Lite 암의 위치를 제어해 정밀하게 움직입니다.
6. 인식·판단·행동 전 과정을 하나의 반복 루틴으로 묶었습니다.

## 3. 구현 (블록코딩)

<img src="../../assets/projects/dobot/block-code.png" alt="DobotLab 블록코딩" width="420">

- 초기 위치 설정 → OCR 인식 → 조건 분기(`pass` / `destroy`) → 암 이동 및 집기·제거 → 반복

## 4. 목표 대비 달성도

| 추진 목표 | 달성 내용 | 달성도 |
|---|---|---|
| OCR 문자 인식 | `pass` / `destroy` 인식 기능 구현 | 80% |
| 조건 분기 로직 블록코딩 | 설계 및 동작 구현 | 100% |
| 위치 제어로 블록 제거 | 블록 제거 동작 구현 | 100% |

## 5. 고찰

- OCR 인식 정확도가 조명과 글자 크기에 민감해서, 안정적으로 인식하려면 환경 조건을 맞추는 것이 중요했습니다.
- `pass`와 `destroy`를 확실히 구분하도록 표식의 글자 크기와 배치 위치를 여러 번 조정했습니다.
