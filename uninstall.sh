#!/usr/bin/env bash
set -euo pipefail

TARGET_DIR="${1:-.}"

echo "=========================================="
echo " Antigravity Dev Flow Auto-Uninstaller"
echo "=========================================="
echo ""

if [ ! -d "$TARGET_DIR" ]; then
    echo "Erro: O diretório alvo '$TARGET_DIR' não existe."
    exit 1
fi

echo "-> Removendo Workflows em: $TARGET_DIR/.agents/workflows"
WORKFLOWS=("research.md" "plan.md" "implement.md" "review.md" "debug.md" "document.md" "commit.md")

for wf in "${WORKFLOWS[@]}"; do
    if [ -f "$TARGET_DIR/.agents/workflows/$wf" ]; then
        rm "$TARGET_DIR/.agents/workflows/$wf"
        echo "   Removido: $wf"
    fi
done

# Tenta remover os diretórios caso fiquem vazios
rmdir "$TARGET_DIR/.agents/workflows" 2>/dev/null || true
rmdir "$TARGET_DIR/.agents" 2>/dev/null || true

echo "-> Removendo ANTIGRAVITY.md..."
if [ -f "$TARGET_DIR/ANTIGRAVITY.md" ]; then
    rm "$TARGET_DIR/ANTIGRAVITY.md"
    echo "   Removido: ANTIGRAVITY.md"
fi

# Restaura o backup antigo, se existir
if [ -f "$TARGET_DIR/ANTIGRAVITY.md.bak" ]; then
    mv "$TARGET_DIR/ANTIGRAVITY.md.bak" "$TARGET_DIR/ANTIGRAVITY.md"
    echo "   [!] ANTIGRAVITY.md antigo restaurado a partir do backup (.bak)"
fi

echo ""
echo "Desinstalação Completa do target: $TARGET_DIR"
