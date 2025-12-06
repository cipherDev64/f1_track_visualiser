#!/bin/bash
echo "🏎️  Starting F1 Visualizer Demo..."
echo "Opening http://localhost:8000"

# Check if python3 is available
if command -v python3 &> /dev/null; then
    python3 -m http.server 8000
    exit 0
fi

# Check if python is available
if command -v python &> /dev/null; then
    python -m http.server 8000
    exit 0
fi

echo "❌ Python not found. Please run a local server manually (e.g. 'npx serve .')"
exit 1
