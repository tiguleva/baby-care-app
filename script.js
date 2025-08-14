// URL для получения данных
const API_URL = 'https://script.google.com/macros/s/AKfycbyyEwA-mPJXkyWfFtTHWTbD_XUzW730xIe9wJzHyx35mLV9-xHbNJOoxSJR_5gur4Bn/exec';

// Элементы DOM
const loadingElement = document.getElementById('loading');
const errorElement = document.getElementById('error');
const dataContainer = document.getElementById('data-container');

// Функция для получения данных
async function fetchData() {
    try {
        loadingElement.style.display = 'block';
        errorElement.style.display = 'none';
        dataContainer.style.display = 'none';

        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        displayData(data);
        
    } catch (error) {
        console.error('Ошибка загрузки данных:', error);
        showError();
    } finally {
        loadingElement.style.display = 'none';
    }
}

// Функция для отображения данных
function displayData(data) {
    dataContainer.innerHTML = '';
    
    if (!Array.isArray(data) || data.length === 0) {
        dataContainer.innerHTML = '<p>Данные не найдены</p>';
        dataContainer.style.display = 'block';
        return;
    }

    data.forEach((item, index) => {
        if (item.Раздел || item['Основной текст'] || item['Красные флажки']) {
            const itemElement = document.createElement('div');
            itemElement.className = 'data-item';
            
            let content = '';
            
            if (item.Раздел && item.Раздел !== '-') {
                content += `<h2>${item.Раздел}</h2>`;
            }
            
            if (item.Подраздел && item.Подраздел !== '-') {
                content += `<h3>${item.Подраздел}</h3>`;
            }
            
            if (item.Тема && item.Тема !== '-') {
                content += `<h4>${item.Тема}</h4>`;
            }
            
            if (item['Основной текст'] && item['Основной текст'] !== '-') {
                content += `<div class="main-text">${formatText(item['Основной текст'])}</div>`;
            }
            
            if (item['Красные флажки'] && item['Красные флажки'] !== '-') {
                content += `<div class="red-flags"><strong>⚠️ Важно:</strong><br>${formatText(item['Красные флажки'])}</div>`;
            }
            
            if (content) {
                itemElement.innerHTML = content;
                dataContainer.appendChild(itemElement);
            }
        }
    });
    
    dataContainer.style.display = 'block';
}

// Функция для форматирования текста
function formatText(text) {
    return text
        .replace(/\\n/g, '<br>')
        .replace(/\n/g, '<br>')
        .replace(/•/g, '•');
}

// Функция для отображения ошибки
function showError() {
    errorElement.style.display = 'block';
    dataContainer.style.display = 'none';
}

// Загрузка данных при загрузке страницы
document.addEventListener('DOMContentLoaded', fetchData);


