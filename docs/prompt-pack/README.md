# Prompt Pack

## Purpose
Bộ prompt-ready này dùng để copy trực tiếp vào workflow điều phối hoặc giao cho từng agent riêng biệt.

## Contents
- [prompt-pack.yaml](prompt-pack.yaml)
- [master-prompt.md](master-prompt.md)
- [agents/planner.md](agents/planner.md)
- [agents/architecture-builder.md](agents/architecture-builder.md)
- [agents/task-breakdown.md](agents/task-breakdown.md)
- [agents/code-generation.md](agents/code-generation.md)
- [agents/testing.md](agents/testing.md)
- [agents/evaluation.md](agents/evaluation.md)
- [agents/documentation.md](agents/documentation.md)
- [agents/deploy.md](agents/deploy.md)
- [gates/requirement.md](gates/requirement.md)
- [gates/architecture.md](gates/architecture.md)
- [gates/task.md](gates/task.md)
- [gates/code.md](gates/code.md)
- [gates/testing.md](gates/testing.md)
- [gates/evaluation.md](gates/evaluation.md)
- [gates/documentation.md](gates/documentation.md)
- [gates/deploy.md](gates/deploy.md)

## How to Use
- Dùng `prompt-pack.yaml` khi workflow điều phối cần đọc trực tiếp một file machine-readable.
- Dùng `master-prompt.md` khi muốn điều phối toàn bộ pipeline.
- Dùng file trong `agents/` khi giao việc cho đúng một agent.
- Dùng file trong `gates/` khi cần kiểm tra/deny/approve một artifact.

## Variable Convention
- `{PROJECT_CONTEXT}`: ngữ cảnh repo, docs, branch, constraints.
- `{TASK_PACKET}`: task nhỏ đã chuẩn hóa.
- `{ARTIFACT}`: diff, test, docs, report, hoặc release artifact.
- `{REQUIREMENT}`: yêu cầu đầu vào ở mức người dùng.
- `{ACCEPTANCE_CRITERIA}`: tiêu chí hoàn thành.
- `{CONSTRAINTS}`: ràng buộc kỹ thuật và policy.
