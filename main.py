"""Byte golf: swap every adjacent pair on each line.

Reads the test file under /input; on every line swaps the
characters at positions 1-2, 3-4, ... (odd last character
stays), preserves line structure, ends with a single
trailing newline. Writes /output/output.txt plus aliases.
"""
import os


def swap_line(line: str) -> str:
    chars = list(line)
    for i in range(0, len(chars) - 1, 2):
        chars[i], chars[i + 1] = chars[i + 1], chars[i]
    return "".join(chars)


def read_input() -> str:
    candidates = ["/input/input.txt", "/input.txt", "/input/data.txt"]
    if os.path.isdir("/input"):
        for name in sorted(os.listdir("/input")):
            path = os.path.join("/input", name)
            if os.path.isfile(path):
                candidates.append(path)
    for path in candidates:
        if os.path.isfile(path):
            with open(path, encoding="utf-8") as fh:
                return fh.read()
    return ""


def main() -> None:
    text = read_input()
    lines = text.split("\n")
    if lines and lines[-1] == "":
        lines.pop()
    body = "\n".join(swap_line(line) for line in lines)
    if lines:
        body += "\n"
    os.makedirs("/output", exist_ok=True)
    for name in ("output.txt", "entry.txt", "result.txt"):
        with open(os.path.join("/output", name), "w", encoding="utf-8") as fh:
            fh.write(body)
    print(f"swapped {len(lines)} lines into /output/output.txt")


if __name__ == "__main__":
    main()
