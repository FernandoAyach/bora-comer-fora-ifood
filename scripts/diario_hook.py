#!/usr/bin/env python3
"""Hook Stop do Claude Code: acrescenta o último turno (prompt + resposta) ao diário de bordo.

Estrutura: docs/diario/DD-MM/sessao-N-tema/conversa.md
O tema vem das primeiras palavras do primeiro prompt. A pasta pode ser renomeada
à vontade: ela é achada pelo arquivo .session_id dentro dela.
"""
import json
import re
import sys
import unicodedata
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "docs" / "diario"


def text_of(content):
    if isinstance(content, str):
        return content
    return "\n".join(b.get("text", "") for b in content if b.get("type") == "text")


def last_turn(transcript):
    prompt, answer = None, []
    for line in open(transcript, encoding="utf-8"):
        entry = json.loads(line)
        content = entry.get("message", {}).get("content")
        if not content:
            continue
        text = text_of(content).strip()
        if entry.get("type") == "user" and not entry.get("isMeta") and text:
            prompt, answer = text, []
        elif entry.get("type") == "assistant" and prompt and text:
            answer.append(text)
    return prompt, "\n\n".join(answer)


def slug(text, words=5):
    text = re.sub(r"<[^>]+>", " ", text)  # tira tags de mensagens encaminhadas
    text = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode().lower()
    return "-".join(re.findall(r"[a-z0-9]+", text)[:words]) or "sem-tema"


def session_dir(session_id, prompt):
    day = ROOT / datetime.now().strftime("%d-%m")
    day.mkdir(parents=True, exist_ok=True)
    for folder in day.glob("sessao-*"):
        marker = folder / ".session_id"
        if marker.exists() and marker.read_text().strip() == session_id:
            return folder
    numbers = (int(m.group(1)) for f in day.iterdir() if (m := re.match(r"sessao-(\d+)", f.name)))
    folder = day / f"sessao-{max(numbers, default=0) + 1}-{slug(prompt)}"
    folder.mkdir()
    (folder / ".session_id").write_text(session_id)
    return folder


def main():
    hook = json.load(sys.stdin)
    prompt, answer = last_turn(hook["transcript_path"])
    if not prompt:
        return
    log = session_dir(hook["session_id"], prompt) / "conversa.md"
    if not log.exists():
        log.write_text(f"# {log.parent.name}\n\n", encoding="utf-8")
    with open(log, "a", encoding="utf-8") as f:
        f.write(f"## {datetime.now():%H:%M}\n\n**Usuário:**\n\n{prompt}\n\n"
                f"**Claude:**\n\n{answer or '_(sem texto)_'}\n\n---\n\n")


if __name__ == "__main__":
    try:
        main()
    except Exception as e:  # o diário nunca deve travar a sessão
        print(f"diario: {e}", file=sys.stderr)
