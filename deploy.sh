#!/bin/bash

echo "🚀 Развертывание игры на GitHub Pages..."

# Проверяем, что мы в правильной директории
if [ ! -f "index.html" ]; then
    echo "❌ Ошибка: index.html не найден. Запустите скрипт из папки проекта."
    exit 1
fi

# Добавляем все файлы
echo "📁 Добавление файлов..."
git add .

# Коммитим изменения
echo "💾 Создание коммита..."
git commit -m "Deploy: $(date '+%Y-%m-%d %H:%M:%S')"

# Переименовываем ветку в main
echo "🌿 Настройка ветки..."
git branch -M main

# Добавляем remote origin
echo "🔗 Настройка удаленного репозитория..."
git remote remove origin 2>/dev/null || true
git remote add origin https://github.com/lethifold222/armenia-flags-game.git

# Пушим в GitHub
echo "📤 Загрузка в GitHub..."
git push -u origin main

echo ""
echo "✅ Файлы загружены в GitHub!"
echo ""
echo "🌐 Теперь включите GitHub Pages:"
echo "1. Перейдите в Settings репозитория"
echo "2. Прокрутите до раздела Pages"
echo "3. Source: Deploy from a branch"
echo "4. Branch: main, Folder: / (root)"
echo "5. Save"
echo ""
echo "🎉 Игра будет доступна по адресу:"
echo "https://lethifold222.github.io/armenia-flags-game/"
