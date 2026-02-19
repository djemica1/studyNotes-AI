#!/bin/bash

# Script de démarrage pour StudyNotes AI
# Lance le backend et le frontend en parallèle

echo "=== StudyNotes AI ==="
echo "Démarrage du backend et du frontend..."
echo ""

# Vérifier les dépendances
echo "📦 Installation des dépendances..."
cd backend && npm install --silent
cd ../frontend && npm install --silent

echo ""
echo "✅ Tout est prêt!"
echo ""
echo "Pour démarrer:"
echo ""
echo "Terminal 1 (Backend):"
echo "  cd backend"
echo "  npm run dev"
echo ""
echo "Terminal 2 (Frontend):"
echo "  cd frontend"
echo "  npm run dev -- --host 0.0.0.0 --port 5173 --strictPort"
echo ""
echo "Notes importantes:"
echo "- Assure-toi d'avoir OPENAI_API_KEY dans backend/.env"
echo "- Le frontend se connecte à http://localhost:8000"
echo "- Ouvre l'URL Codespaces pour accéder au frontend"
