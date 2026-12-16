// =====================================================
// Этап 0 — скачивание оформленного шаблона отчёта
// =====================================================
document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('downloadTemplateBtn');
    if (!btn) return;

    btn.addEventListener('click', () => {
        const content = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office"
      xmlns:w="urn:schemas-microsoft-com:office:word"
      xmlns="http://www.w3.org/TR/REC-html40">
<head>
<meta charset="utf-8">
<title>Отчёт по этапу 0</title>
<style>
    body {
        font-family: 'Calibri', 'Inter', Arial, sans-serif;
        color: #1a2233;
        line-height: 1.5;
        margin: 0;
        padding: 0;
    }
    .doc {
        max-width: 720px;
        margin: 0 auto;
        padding: 24px 32px;
    }
    .header {
        border-bottom: 4px solid #ff7a1a;
        padding-bottom: 14px;
        margin-bottom: 22px;
    }
    .header .badge {
        display: inline-block;
        background: #ff7a1a;
        color: #fff;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 1px;
        padding: 4px 12px;
        border-radius: 20px;
        margin-bottom: 8px;
    }
    .header h1 {
        font-size: 22px;
        margin: 4px 0 0;
        color: #1a2233;
    }
    .header .sub {
        color: #6b7488;
        font-size: 12px;
        margin-top: 4px;
    }
    h2 {
        font-size: 14px;
        text-transform: uppercase;
        letter-spacing: 1px;
        color: #c45a12;
        margin: 22px 0 10px;
        padding-bottom: 4px;
        border-bottom: 1px solid #ffe0c4;
    }
    table {
        width: 100%;
        border-collapse: collapse;
        margin: 8px 0 14px;
        font-size: 13px;
    }
    td, th {
        border: 1px solid #e3e7ef;
        padding: 8px 10px;
        text-align: left;
        vertical-align: top;
    }
    th {
        background: #fff4ea;
        color: #c45a12;
        font-weight: 700;
    }
    .fill {
        color: #ff7a1a;
        font-weight: 700;
    }
    .line {
        display: inline-block;
        border-bottom: 1px dotted #9aa3b2;
        min-width: 220px;
    }
    .checklist td:first-child {
        width: 28px;
        text-align: center;
        font-size: 16px;
        color: #ff7a1a;
    }
    .note {
        background: #fff8f1;
        border-left: 4px solid #ff7a1a;
        padding: 10px 14px;
        font-size: 12px;
        color: #5a3e2a;
        margin: 16px 0;
    }
    .footer {
        margin-top: 26px;
        padding-top: 12px;
        border-top: 1px solid #e3e7ef;
        font-size: 11px;
        color: #8b93a7;
        text-align: center;
    }
    .sign {
        margin-top: 30px;
        font-size: 13px;
    }
    .sign .row {
        margin: 10px 0;
    }
</style>
</head>
<body>
<div class="doc">
    <div class="header">
        <span class="badge">ЭТАП 0 • ОЧИСТКА ДАННЫХ</span>
        <h1>Отчёт «Очистим шёрстку»</h1>
        <div class="sub">Проект «Не грузи енота» • сортировка данных</div>
    </div>

    <h2>1. Команда</h2>
    <table>
        <tr><th style="width: 40%;">Поле</th><th>Значение</th></tr>
        <tr><td>Название команды</td><td><span class="line">&nbsp;</span></td></tr>
        <tr><td>Участники</td><td><span class="line" style="min-width: 340px;">&nbsp;</span></td></tr>
        <tr><td>Тема проекта</td><td><span class="line" style="min-width: 340px;">&nbsp;</span></td></tr>
        <tr><td>Дата выполнения</td><td><span class="line">&nbsp;</span></td></tr>
    </table>

    <h2>2. Исходные данные</h2>
    <table>
        <tr><th style="width: 40%;">Показатель</th><th>Значение</th></tr>
        <tr><td>Количество записей до очистки</td><td><span class="line">&nbsp;</span></td></tr>
        <tr><td>Источник данных</td><td><span class="line" style="min-width: 340px;">&nbsp;</span></td></tr>
        <tr><td>Тип данных (например, успеваемость, библиотека)</td><td><span class="line" style="min-width: 340px;">&nbsp;</span></td></tr>
    </table>

    <h2>3. Выполненные действия</h2>
    <table class="checklist">
        <tr><td>☐</td><td>Удалено дубликатов</td><td><span class="fill">______</span></td></tr>
        <tr><td>☐</td><td>Исправлено опечаток и ошибок</td><td><span class="fill">______</span></td></tr>
        <tr><td>☐</td><td>Заполнено пропусков</td><td><span class="fill">______</span></td></tr>
        <tr><td>☐</td><td>Приведены к единому формату даты/числа</td><td><span class="fill">______</span></td></tr>
        <tr><td>☐</td><td>Удалены пустые строки</td><td><span class="fill">______</span></td></tr>
    </table>

    <h2>4. Результат</h2>
    <table>
        <tr><th style="width: 40%;">Показатель</th><th>Значение</th></tr>
        <tr><td>Количество записей после очистки</td><td><span class="line">&nbsp;</span></td></tr>
        <tr><td>Доля чистых данных</td><td><span class="line">&nbsp;</span></td></tr>
    </table>

    <div class="note">
        <strong>Проблемный вопрос:</strong> почему нельзя доверять сортировку данных «еноту» (хаотично, вручную, без системы)?<br>
        <span class="line" style="min-width: 100%;">&nbsp;</span><br>
        <span class="line" style="min-width: 100%;">&nbsp;</span>
    </div>

    <h2>5. Приложения</h2>
    <table class="checklist">
        <tr><td>☐</td><td>Исходная таблица (Excel / Google Sheets)</td><td>приложена</td></tr>
        <tr><td>☐</td><td>Очищенная таблица</td><td>приложена</td></tr>
        <tr><td>☐</td><td>Скриншот «до / после» (по желанию)</td><td>приложен</td></tr>
    </table>

    <div class="sign">
        <div class="row">Капитан команды: <span class="line">&nbsp;</span> / <span class="line">&nbsp;</span></div>
        <div class="row">Дата сдачи: <span class="line">&nbsp;</span></div>
    </div>

    <div class="footer">
        «Не грузи енота» — учебный проект по информатике • 10 класс<br>
        Отправьте отчёт на maksimzaborovskij0@gmail.com с темой «Команда. Этап 0»
    </div>
</div>
</body>
</html>`;

        const blob = new Blob([content], { type: 'application/msword;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'Отчёт_этап0_очистка_данных.doc';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(url), 100);
    });
});