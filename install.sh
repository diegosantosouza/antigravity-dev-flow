#!/usr/bin/env bash
set -euo pipefail

REPO_DIR="$(cd "$(dirname "$0")" && pwd)"
TARGET_DIR="${1:-.}"

echo "======================================"
echo " Antigravity Dev Flow Auto-Installer  "
echo "======================================"
echo ""

if [ ! -d "$TARGET_DIR" ]; then
    echo "Erro: O diretório alvo '$TARGET_DIR' não existe."
    exit 1
fi

echo "-> Instalando Workflows em: $TARGET_DIR/.agents/workflows"
mkdir -p "$TARGET_DIR/.agents/workflows"

# Copiando os workflows base
cp -r "$REPO_DIR/.agents/workflows"/* "$TARGET_DIR/.agents/workflows/"

echo "-> Instalando ANTIGRAVITY.md..."
if [ -f "$TARGET_DIR/ANTIGRAVITY.md" ]; then
    echo "   [!] ANTIGRAVITY.md já existe na raiz. Criando backup como ANTIGRAVITY.md.bak"
    mv "$TARGET_DIR/ANTIGRAVITY.md" "$TARGET_DIR/ANTIGRAVITY.md.bak"
fi

# Copiando o template como md
cp "$REPO_DIR/ANTIGRAVITY.md.template" "$TARGET_DIR/ANTIGRAVITY.md"

echo ""
echo "Instalação Completa!"
echo "Abra o arquivo ANTIGRAVITY.md na raiz do seu projeto e preencha as suas diretrizes de Tech Stack e Foco Atual."
echo "Próximos comandos suportados pelo Agente: /research, /plan, /implement, /review, /commit, /debug, /document"
