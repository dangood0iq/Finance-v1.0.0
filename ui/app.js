'use strict'

const icons = {
  logo: '<path d="M4 16.5 9 11l4 3 7-8M15 6h5v5"/><path d="M4 20h16"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  swap: '<path d="M3 7h17m-4-4 4 4-4 4M21 17H4m4-4-4 4 4 4"/>',
  wallet: '<path d="M20 8V6a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v10H5a2 2 0 0 1-2-2V6m18 6h-5a2 2 0 0 0 0 4h5"/><path d="M16 14h.01"/>',
  settings: '<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5" fill="var(--sidebar)"/><circle cx="15" cy="17" r="2.5" fill="var(--sidebar)"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  left: '<path d="m14 7-5 5 5 5"/>',
  right: '<path d="m10 7 5 5-5 5"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18m-13 5h2m4 0h2"/>',
  income: '<path d="M5 16 16 5m-7 0h7v7"/>',
  expense: '<path d="m5 6 11 11m0-7v7H9"/>',
  edit: '<path d="m14 6 4 4M4 20l5-1L20 8a2.8 2.8 0 0 0-4-4L5 15z"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  download: '<path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4"/>',
  demo: '<path d="M12 2.5 14.5 9l7 3-7 2.5-2.5 7-2.5-7-7-2.5 7-3z"/>',
  lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>'
}
function icon(name) {
  return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">'+icons[name]+'</svg>'
}
const $ = selector => document.querySelector(selector)
document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon))
const categories = {
  income: ['Фриланс и проекты','Зарплата','Блог и контент','Продажи','Прочие доходы'],
  expense: ['ИИ и подписки','Хостинг и софт','Блог и реклама','Еда и покупки','Транспорт','Учёба','Дом и связь','Прочие расходы']
}
const english = Object.freeze({
  "Обзор": "Overview",
  "Операции": "Transactions",
  "Бюджет": "Budget",
  "Финансы": "Finance",
  "Разделы": "Sections",
  "Данные и настройки": "Data and settings",
  "Мои финансы": "My finances",
  "Локальный профиль": "Local profile",
  "Личные финансы": "Personal finance",
  "Предыдущий месяц": "Previous month",
  "Следующий месяц": "Next month",
  "Язык интерфейса": "Interface language",
  "Офлайн-трекер доходов, расходов и бюджета.": "Offline income, expense, and budget tracker.",
  "Программа не сохранила изменения на диск. Сделай копию в настройках.": "Changes could not be saved. Export a backup in Settings.",
  "Открыт пример с тестовыми данными": "Demo data is open",
  "Открыты личные финансы": "Personal finances are open",
  "Доходы, расходы и остаток за месяц.": "Monthly income, expenses, and balance.",
  "История поступлений и трат за выбранный месяц.": "Income and expenses for the selected month.",
  "Лимиты по категориям и сколько ещё можно потратить.": "Category limits and how much you have left to spend.",
  "Остаток за месяц": "Monthly balance",
  "Доходы минус расходы": "Income minus expenses",
  "Доходы": "Income",
  "Расходы": "Expenses",
  "Поступлений · ": "Income entries · ",
  "Списаний · ": "Expense entries · ",
  "Остальное": "Other",
  "Куда уходят деньги": "Spending breakdown",
  "Расходы по категориям": "Expenses by category",
  "Расходов пока нет": "No expenses yet",
  "Движение денег": "Cash flow",
  "Накопительный итог по дням месяца": "Cumulative totals by day",
  "График накопительных доходов и расходов за месяц": "Chart of cumulative income and expenses for the month",
  "За этот месяц пока нет операций": "No transactions for this month yet",
  "За этот месяц пока нет операций.": "No transactions for this month yet.",
  "Операции по этим фильтрам не найдены.": "No transactions match these filters.",
  "Операция": "Transaction",
  "Категория": "Category",
  "Дата": "Date",
  "Сумма": "Amount",
  "Изменить операцию": "Edit transaction",
  "Лимиты расходов": "Spending limits",
  "Лимиты задаются отдельно на каждый месяц.": "Set limits separately for each month.",
  "Изменить": "Edit",
  "Задать лимит": "Set limit",
  "Потрачено ": "Spent ",
  " из ": " of ",
  "Осталось ": "Remaining ",
  "Превышение на ": "Over by ",
  "Лимит не задан": "No limit set",
  "Демо-режим": "Demo mode",
  "Личные данные": "Personal data",
  "Последние операции": "Recent transactions",
  "Все операции": "All transactions",
  "Журнал операций": "Transaction history",
  "Поиск операций": "Search transactions",
  "Поиск по описанию и категории": "Search by description or category",
  "Тип операции": "Transaction type",
  "Все типы": "All types",
  "Закрыть": "Close",
  "Отмена": "Cancel",
  "Добавить операцию": "Add transaction",
  "Тип": "Type",
  "Расход": "Expense",
  "Доход": "Income",
  "Сумма, ₽": "Amount, ₽",
  "Описание": "Description",
  "Например, оплата за разработку бота": "For example, bot development payment",
  "Удалить": "Delete",
  "Сохранить": "Save",
  "Введи сумму больше нуля, до двух знаков после запятой.": "Enter a positive amount with up to two decimal places.",
  "Введи корректную дату.": "Enter a valid date.",
  "Изменения сохранены": "Changes saved",
  "Операция добавлена": "Transaction added",
  "Удалить операцию?": "Delete this transaction?",
  "Операция удалена": "Transaction deleted",
  "Лимит на месяц": "Monthly limit",
  "Введи 0, чтобы убрать лимит.": "Enter 0 to remove the limit.",
  "Введи сумму от 0, до двух знаков после запятой.": "Enter a nonnegative amount with up to two decimal places.",
  "Лимит сохранён": "Limit saved",
  "Лимит снят": "Limit removed",
  "Выбрать месяц": "Choose month",
  "Месяц": "Month",
  "Год": "Year",
  "Показать": "Show",
  "Сумма (₽)": "Amount (RUB)",
  "CSV выгружен": "CSV exported",
  "Перейти к личным финансам?": "Open personal finances?",
  "Открыть демо-режим?": "Open demo mode?",
  "Личный журнал открывается отдельно от тестовых операций. Данные сохраняются на этом компьютере.": "Your personal journal is separate from the demo transactions and is stored on this computer.",
  "Демо содержит вымышленные операции. Личный журнал можно открыть снова через эту кнопку.": "The demo uses sample transactions. Use this button to reopen your personal journal.",
  "Открыть личные данные": "Open personal data",
  "Открыть демо": "Open demo",
  "Личные операции и лимиты сохраняются на этом компьютере в профиле Windows.": "Personal transactions and limits are saved in your Windows profile.",
  " Программа не смогла прочитать или записать файл данных.": " The app could not read or save your data file.",
  " Резервная копия переносит оба раздела.": " A backup includes both transactions and limits.",
  " Скачать резервную копию": " Download backup",
  " Восстановить из копии": " Restore from backup",
  "Копия выгружена": "Backup exported",
  "Файл резервной копии превышает 20 МБ.": "The backup file exceeds 20 MB.",
  "Файл не похож на резервную копию этого трекера.": "This file is not a valid backup for this tracker.",
  "Восстановить личные данные?": "Restore personal data?",
  "Копия заменит личные операции и лимиты на этом компьютере. Операций в копии: ": "This backup will replace your personal transactions and limits on this computer. Transactions in the backup: ",
  "Восстановить": "Restore",
  "Личные данные восстановлены": "Personal data restored",
  "Фриланс и проекты": "Freelance and projects",
  "Зарплата": "Salary",
  "Блог и контент": "Blog and content",
  "Продажи": "Sales",
  "Прочие доходы": "Other income",
  "ИИ и подписки": "AI and subscriptions",
  "Хостинг и софт": "Hosting and software",
  "Блог и реклама": "Blog and advertising",
  "Еда и покупки": "Food and shopping",
  "Транспорт": "Transport",
  "Учёба": "Education",
  "Дом и связь": "Home and utilities",
  "Прочие расходы": "Other expenses",
  "Разработка Telegram-бота": "Telegram bot development",
  "Подписка на ИИ": "AI subscription",
  "Хостинг проекта": "Project hosting",
  "Продукты на неделю": "Weekly groceries",
  "Доработка сайта": "Website updates",
  "Оформление канала": "Channel design",
  "Интернет и связь": "Internet and phone",
  "Поездки по городу": "Local travel",
  "Интеграция в блоге": "Blog sponsorship",
  "Лимит API": "API credits",
  "Покупки на неделю": "Weekly shopping",
  "Продвижение поста": "Post promotion",
  "Продажа шаблона": "Template sale"
})
const t = text => language === 'en' && Object.hasOwn(english,text) ? english[text] : text
const colors = ['#ff9977','#c6a6ff','#8bdac1','#eec586','#95b5f8','#ec9cbb','#a7aaec','#b4c094']
const locales = {ru:'ru-RU',en:'en-US'}
const locale = () => locales[language]
const formats = Object.fromEntries(Object.entries(locales).map(([id,tag])=>[id,{
  money:new Intl.NumberFormat(tag,{style:'currency',currency:'RUB',maximumFractionDigits:2,minimumFractionDigits:0}),
  month:new Intl.DateTimeFormat(tag,{month:'long',year:'numeric'}),
  day:new Intl.DateTimeFormat(tag,{day:'numeric',month:'short'})
}]))
const decimalSeparator = () => language==='en'?'.':','
const inputAmount = cents => String(cents/100).replace('.',decimalSeparator())
const clock = new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Moscow',year:'numeric',month:'2-digit',day:'2-digit'})
const today = () => clock.format(new Date())
const monthKey = () => today().slice(0,7)
const format = cents => formats[language].money.format(cents / 100)
const dateAt = (month,day=1) => new Date(month+'-'+String(day).padStart(2,'0')+'T12:00:00')
const keyAt = date => String(date.getFullYear()).padStart(4,'0')+'-'+String(date.getMonth()+1).padStart(2,'0')
const html = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const amountNumber = value => {
  const normalized = value.trim().replace(/\s/g,'').replace(',','.')
  return /^\d{1,9}(?:\.\d{1,2})?$/.test(normalized) ? Math.round(Number(normalized)*100) : NaN
}
const uid = () => globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)
let language = 'ru'
let personal = {items:[], budgets:{}}
const defaultDemo = false
let demo = defaultDemo
let storageAvailable = true
try {
  const data = window.financeData.read()
  if (!data.ok) throw new Error('read failed')
  if (data.value) {
    const parsed = JSON.parse(data.value)
    personal = validateBackup({ ...parsed.personal, version: 1 })
    demo = parsed.demo === true
    if (parsed.language === 'en') language = 'en'
  }
} catch { storageAvailable = false }

function sample() {
  const rows = [
    [3,'income',32000,'Фриланс и проекты','Разработка Telegram-бота'],
    [4,'expense',2190,'ИИ и подписки','Подписка на ИИ'],
    [5,'expense',1190,'Хостинг и софт','Хостинг проекта'],
    [8,'expense',3890,'Еда и покупки','Продукты на неделю'],
    [11,'income',18000,'Фриланс и проекты','Доработка сайта'],
    [12,'expense',2700,'Блог и реклама','Оформление канала'],
    [14,'expense',1600,'Дом и связь','Интернет и связь'],
    [17,'expense',1440,'Транспорт','Поездки по городу'],
    [20,'income',12500,'Блог и контент','Интеграция в блоге'],
    [21,'expense',890,'ИИ и подписки','Лимит API'],
    [23,'expense',3550,'Еда и покупки','Покупки на неделю'],
    [27,'expense',4500,'Блог и реклама','Продвижение поста'],
    [28,'income',9000,'Продажи','Продажа шаблона']
  ]
  const items = []
  const budgets = {}
  for (let offset=0; offset<3; offset++) {
    const date = dateAt(monthKey())
    date.setMonth(date.getMonth()-offset)
    const m = keyAt(date)
    const last = new Date(date.getFullYear(),date.getMonth()+1,0).getDate()
    rows.forEach(([day,type,amount,category,note],i) => {
      items.push({id:'sample-'+offset+'-'+i,date:m+'-'+String(Math.min(day,last)).padStart(2,'0'),type,amount:Math.floor(amount*(1-offset*.09))*100,category,note,sampleNote:true})
    })
    budgets[m] = {'ИИ и подписки':450000,'Хостинг и софт':300000,'Еда и покупки':1200000,'Блог и реклама':850000}
  }
  return {items,budgets}
}
let example = sample()
let month = monthKey()
let view = 'overview'
let filter = 'all'
let query = ''
let toastTimer
let chartObserver
const dialog = $('#dialog')
const model = () => demo ? example : personal
const entries = () => model().items.filter(row=>row.date.startsWith(month+'-')).reverse().sort((a,b)=>b.date.localeCompare(a.date))
const noteText = row => row.sampleNote ? t(row.note) : row.note
const total = rows => rows.reduce((sum,row)=>sum+row.amount,0)
const expenseBy = rows => {
  const sums = {}
  rows.filter(row=>row.type==='expense').forEach(row=>sums[row.category]=(sums[row.category]??0)+row.amount)
  return sums
}
function toast(message) {
  $('#toast').textContent = message
  clearTimeout(toastTimer)
  toastTimer = setTimeout(()=>$('#toast').textContent='',4200)
}
function persist() {
  try {
    if (!window.financeData.write(JSON.stringify({personal,demo,language}))) throw new Error('write failed')
    storageAvailable = true
    return true
  } catch {
    storageAvailable = false
    toast(t("Программа не сохранила изменения на диск. Сделай копию в настройках."))
    return false
  }
}
function changed(message) {
  if (demo || persist()) toast(message)
  render()
}
function setMode() {
  demo = !demo
  month = monthKey()
  dialog.close()
  if (persist()) toast(demo?t("Открыт пример с тестовыми данными"):t("Открыты личные финансы"))
  render()
}
function selectView(nextView) {
  view = nextView
  filter = 'all'
  query = ''
  render()
}
function stepMonth(offset) {
  const d = dateAt(month)
  d.setMonth(d.getMonth()+offset)
  month = keyAt(d)
  render()
}
const titles = () => ({
  overview:[t("Обзор"),t("Доходы, расходы и остаток за месяц.")],
  operations:[t("Операции"),t("История поступлений и трат за выбранный месяц.")],
  budget:[t("Бюджет"),t("Лимиты по категориям и сколько ещё можно потратить.")]
})
function stat(title,amount,detail,tone) {
  const symbol = tone==='hero'?'wallet':tone
  return '<section class="card stat '+tone+'"><div class="stat-head">'+title+'<span class="stat-icon '+tone+'">'+icon(symbol)+'</span></div><div class="stat-value '+(tone==='hero'?'':tone)+'">'+format(amount)+'</div><small>'+detail+'</small></section>'
}
function stats(rows) {
  const incoming=rows.filter(row=>row.type==='income')
  const outgoing=rows.filter(row=>row.type==='expense')
  const gain=total(incoming), cost=total(outgoing)
  return '<div class="stats">'+stat(t("Остаток за месяц"),gain-cost,t("Доходы минус расходы"),'hero')+stat(t("Доходы"),gain,t("Поступлений · ")+incoming.length,'income')+stat(t("Расходы"),cost,t("Списаний · ")+outgoing.length,'expense')+'</div>'
}
function breakdown(rows) {
  const pairs=Object.entries(expenseBy(rows)).sort((a,b)=>b[1]-a[1])
  const sorted=pairs.length>4?[...pairs.slice(0,3),["Остальное",pairs.slice(3).reduce((sum,pair)=>sum+pair[1],0)]]:pairs
  const sum=pairs.reduce((n,pair)=>n+pair[1],0)
  let start=0
  const stops=sorted.map((pair,i)=>{
    const previous=start
    start+=pair[1]/sum*100
    return colors[i]+' '+previous+'% '+start+'%'
  })
  const slices=sorted.map(([name,value],i)=>'<div class="slice-row"><span class="slice-label"><i class="dot" style="--dot:'+colors[i]+'"></i>'+html(t(name))+'</span><b>'+format(value)+'</b></div>').join('')
  return `<section class="card"><header class="card-head"><div><h2>${t("Куда уходят деньги")}</h2><p>${t("Расходы по категориям")}</p></div></header><div class="slices"><div class="donut" aria-hidden="true" style="--slices:`+(stops.length?'conic-gradient('+stops.join(',')+')':'var(--raised)')+'"></div>'+(slices||`<p>${t("Расходов пока нет")}</p>`)+'</div></section>'
}
function chartCard() {
  return `<section class="card"><header class="card-head"><div><h2>${t("Движение денег")}</h2><p>${t("Накопительный итог по дням месяца")}</p></div></header><div class="chart-wrap"><canvas class="chart" role="img" aria-label="${t("График накопительных доходов и расходов за месяц")}"></canvas><div class="legend"><span><i class="dot" style="--dot:var(--accent)"></i>${t("Доходы")}</span><span><i class="dot" style="--dot:var(--purple)"></i>${t("Расходы")}</span></div></div></section>`
}
function drawChart(canvas,rows) {
  if (!canvas.isConnected) return
  const width=canvas.clientWidth, height=canvas.clientHeight
  if (!width || !height) return
  const ratio=window.devicePixelRatio||1
  canvas.width=width*ratio
  canvas.height=height*ratio
  const ctx=canvas.getContext('2d')
  ctx.scale(ratio,ratio)
  const date=dateAt(month)
  const days=new Date(date.getFullYear(),date.getMonth()+1,0).getDate()
  const series={income:Array(days+1).fill(0),expense:Array(days+1).fill(0)}
  for (const row of rows) series[row.type][Number(row.date.slice(-2))]+=row.amount
  for (const values of Object.values(series)) for (let i=1;i<=days;i++) values[i]+=values[i-1]
  const maximum=Math.max(series.income[days],series.expense[days],10000)/100
  const magnitude=10**Math.floor(Math.log10(maximum))
  const step=magnitude/2, top=Math.ceil(maximum/step)*step*100
  const compact=new Intl.NumberFormat(locale(),{notation:'compact',maximumFractionDigits:1})
  ctx.font='12px system-ui'
  const labelWidth=Math.max(...Array.from({length:5},(_,i)=>ctx.measureText(compact.format(top*i/400)).width))
  const left=Math.ceil(labelWidth)+12, right=width-12, bottom=height-23
  const x=day=>left+(right-left)*day/days
  const y=value=>bottom-(bottom-10)*value/top
  ctx.strokeStyle='#403547'
  ctx.fillStyle='#aea3b4'
  ctx.textAlign='right'
  for (let i=0;i<=4;i++) {
    const value=top*i/4
    ctx.beginPath()
    ctx.moveTo(left,y(value))
    ctx.lineTo(right,y(value))
    ctx.stroke()
    ctx.fillText(compact.format(value/100),left-8,y(value)+4)
  }
  ctx.textAlign='center'
  for (const day of [1,5,10,15,20,25,days]) ctx.fillText(day,x(day),height-4)
  for (const [type,color] of [['income','#ff9977'],['expense','#c4a5ff']]) {
    const values=series[type]
    if (!values[days]) continue
    ctx.beginPath()
    values.forEach((value,i)=>i?ctx.lineTo(x(i),y(value)):ctx.moveTo(x(0),y(value)))
    if (type==='income') {
      ctx.lineTo(right,bottom)
      ctx.lineTo(left,bottom)
      ctx.closePath()
      const fill=ctx.createLinearGradient(0,10,0,bottom)
      fill.addColorStop(0,'#ff997744')
      fill.addColorStop(1,'#ff997705')
      ctx.fillStyle=fill
      ctx.fill()
      ctx.beginPath()
      values.forEach((value,i)=>i?ctx.lineTo(x(i),y(value)):ctx.moveTo(x(0),y(value)))
    }
    ctx.strokeStyle=color
    ctx.lineWidth=2.5
    ctx.lineJoin='round'
    ctx.stroke()
  }
  if (!rows.length) {
    ctx.fillStyle='#aea3b4'
    ctx.textAlign='center'
    ctx.fillText(t("За этот месяц пока нет операций"),(left+right)/2, height/2)
  }
}
function table(rows) {
  if (!rows.length) return '<div class="empty">'+(query||filter!=='all'?t("Операции по этим фильтрам не найдены."):t("За этот месяц пока нет операций."))+'</div>'
  return `<div class="table-wrap"><table><thead><tr><th scope="col">${t("Операция")}</th><th scope="col">${t("Категория")}</th><th scope="col">${t("Дата")}</th><th scope="col">${t("Сумма")}</th></tr></thead><tbody>`+rows.map(row=>
    '<tr><td><div class="entry"><span class="row-icon '+row.type+'">'+icon(row.type)+'</span><b>'+html(noteText(row)||t(row.category))+'</b></div></td><td class="category">'+html(t(row.category))+'</td><td class="date">'+html(formats[language].day.format(dateAt(row.date.slice(0,7),Number(row.date.slice(-2)))))+'</td><td><span class="amount '+row.type+'">'+(row.type==='income'?'+':'−')+format(row.amount)+'</span><button class="row-edit" data-edit="'+html(row.id)+`" aria-label="${t("Изменить операцию")}" title="${t("Изменить операцию")}">`+icon('edit')+'</button></td></tr>'
  ).join('')+'</tbody></table></div>'
}
function filtered(rows) {
  const q=query.trim().toLocaleLowerCase(locale())
  return rows.filter(row=>(filter==='all'||row.type===filter)&&(!q||(noteText(row)+' '+t(row.category)+' '+row.category+' '+format(row.amount)).toLocaleLowerCase(locale()).includes(q)))
}
function budgets(rows) {
  const limits=model().budgets[month]??{}, spent=expenseBy(rows)
  return `<section class="card budget-intro"><div class="card-head"><div><h2>${t("Лимиты расходов")}</h2><p>${t("Лимиты задаются отдельно на каждый месяц.")}</p></div></div></section><div class="budget-grid">`+categories.expense.map(category=>{
    const used=spent[category]??0,limit=limits[category]??0, ratio=limit?Math.round(used/limit*100):0
    const left=limit-used
    return '<section class="card budget-item"><header><h3>'+html(t(category))+'</h3><button data-budget="'+html(category)+'">'+(limit?t("Изменить"):t("Задать лимит"))+`</button></header><p>${t("Потрачено ")}<b>`+format(used)+'</b>'+(limit?t(" из ")+format(limit):'')+'</p><div class="progress '+(ratio>100?'over':'')+'"><span style="width:'+Math.min(ratio,100)+'%"></span></div><p>'+(limit?(left>=0?t("Осталось ")+format(left):t("Превышение на ")+format(-left)):t("Лимит не задан"))+'</p></section>'
  }).join('')+'</div>'
}
function render() {
  chartObserver?.disconnect()
  const [title,description] = titles()[view]
  document.documentElement.lang=language
  $('meta[name="description"]').content=t("Офлайн-трекер доходов, расходов и бюджета.")
  document.querySelectorAll('[data-i18n]').forEach(el=>el.textContent=t(el.dataset.i18n))
  document.querySelectorAll('[data-i18n-label]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.i18nLabel)))
  $('#period').title=t("Выбрать месяц")
  $('#language').value=language
  $('#page-title').textContent=title
  $('#page-description').textContent=description
  $('#month-label').textContent=formats[language].month.format(dateAt(month)).replace(/\s?г\.$/,'')
  $('#prev').disabled=month<='1900-01'
  $('#next').disabled=month>='9999-12'
  const mode=$('#mode')
  mode.classList.toggle('live',!demo)
  mode.innerHTML=icon(demo?'demo':'lock')+(demo?t("Демо-режим"):t("Личные данные"))
  document.querySelectorAll('[data-view]').forEach(button=>{
    const active=button.dataset.view===view
    button.classList.toggle('current',active)
    if (active) button.setAttribute('aria-current','page')
    else button.removeAttribute('aria-current')
  })
  const rows=entries()
  const panel=$('#view')
  if (view==='overview') {
    panel.innerHTML=stats(rows)+'<div class="analytics">'+chartCard()+breakdown(rows)+`</div><section class="card"><header class="card-head"><h2>${t("Последние операции")}</h2><button data-action="all">${t("Все операции")}</button></header>`+table(rows.slice(0,5))+'</section>'
    const canvas=$('.chart')
    chartObserver=new ResizeObserver(()=>drawChart(canvas,rows))
    chartObserver.observe(canvas)
  } else if (view==='operations') {
    panel.innerHTML=`<section class="card"><header class="card-head"><h2>${t("Журнал операций")}</h2><button data-action="csv">`+icon('download')+` CSV</button></header><div class="filters"><input id="search" type="search" aria-label="${t("Поиск операций")}" placeholder="${t("Поиск по описанию и категории")}"><select id="filter" aria-label="${t("Тип операции")}"><option value="all">${t("Все типы")}</option><option value="income">${t("Доходы")}</option><option value="expense">${t("Расходы")}</option></select></div><div id="table">`+table(filtered(rows))+'</div></section>'
    $('#search').value=query
    $('#filter').value=filter
  } else panel.innerHTML=budgets(rows)
}
function openDialog(title,markup) {
  dialog.innerHTML='<header class="card-head"><h2 id="dialog-title">'+title+`</h2><button type="button" class="icon-btn" data-close aria-label="${t("Закрыть")}">`+icon('close')+'</button></header>'+markup
  dialog.setAttribute('aria-labelledby','dialog-title')
  if (!dialog.open) dialog.showModal()
  else dialog.querySelector('input,select,button[data-close]')?.focus()
}
const cancel=()=>`<button type="button" data-close>${t("Отмена")}</button>`
const error='<p class="form-error" role="alert" hidden></p>'
function showError(message) {
  const target=dialog.querySelector('.form-error')
  target.textContent=message
  target.hidden=false
}
function validDate(value) {
  if (!/^(19\d{2}|[2-9]\d{3})-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(value)) return false
  return dateAt(value.slice(0,7),Number(value.slice(-2))).getDate()===Number(value.slice(-2))
}
function operation(row) {
  openDialog(row?t("Изменить операцию"):t("Добавить операцию"),
    `<form id="operation"><div class="form-row"><label>${t("Тип")}<select name="type"><option value="expense">${t("Расход")}</option><option value="income">${t("Доход")}</option></select></label><label>${t("Сумма, ₽")}<input name="amount" inputmode="decimal" maxlength="15" placeholder="0${decimalSeparator()}00" required value="`+(row?inputAmount(row.amount):'')+'"></label></div>'+
    `<div class="form-row"><label>${t("Дата")}<input name="date" type="date" min="1900-01-01" max="9999-12-31" required value="`+(row?.date??(month===monthKey()?today():month+'-01'))+`"></label><label>${t("Категория")}<select name="category"></select></label></div>`+
    `<label>${t("Описание")} <input name="note" maxlength="120" placeholder="${t("Например, оплата за разработку бота")}" value="`+html(row?noteText(row):'')+'"></label>'+error+
    '<div class="actions">'+(row?`<button class="danger" type="button" id="delete-row">${t("Удалить")}</button>`:'')+cancel()+`<button class="primary">${t("Сохранить")}</button></div></form>`)
  const form=$('#operation')
  const fields=form.elements
  fields.type.value=row?.type??'expense'
  const options=()=>{
    fields.category.innerHTML=categories[fields.type.value].map(name=>'<option value="'+html(name)+'">'+html(t(name))+'</option>').join('')
  }
  options()
  if (row) fields.category.value=row.category
  fields.type.addEventListener('change',options)
  fields.amount.focus()
  form.addEventListener('submit',event=>{
    event.preventDefault()
    const amount=amountNumber(fields.amount.value)
    if (!(amount>0)) return showError(t("Введи сумму больше нуля, до двух знаков после запятой."))
    if (!validDate(fields.date.value)) return showError(t("Введи корректную дату."))
    const record={id:row?.id??uid(),amount,date:fields.date.value,type:fields.type.value,category:fields.category.value,note:fields.note.value.trim()}
    const items=model().items
    const index=items.findIndex(item=>item.id===record.id)
    if (index>=0) items[index]=record
    else items.push(record)
    month=record.date.slice(0,7)
    if (view==='operations') { query='';filter='all' }
    dialog.close()
    changed(row?t("Изменения сохранены"):t("Операция добавлена"))
  })
  $('#delete-row')?.addEventListener('click',()=>{
    openDialog(t("Удалить операцию?"),'<p>'+html(noteText(row)||t(row.category))+' · '+format(row.amount)+'</p><div class="actions">'+cancel()+`<button id="confirm-delete" class="danger">${t("Удалить")}</button></div>`)
    $('#confirm-delete').addEventListener('click',()=>{
      model().items=model().items.filter(item=>item.id!==row.id)
      dialog.close()
      changed(t("Операция удалена"))
    })
  })
}
function editBudget(category) {
  const limits=model().budgets[month]??{}
  openDialog(t("Лимит на месяц"),'<form id="limit-form"><label>'+html(t(category))+', ₽<input name="amount" inputmode="decimal" maxlength="15" placeholder="'+('0'+decimalSeparator()+'00')+'" required value="'+(limits[category]?inputAmount(limits[category]):'')+`"></label><p>${t("Введи 0, чтобы убрать лимит.")}</p>`+error+'<div class="actions">'+cancel()+`<button class="primary">${t("Сохранить")}</button></div></form>`)
  const form=$('#limit-form')
  form.elements.amount.focus()
  form.addEventListener('submit',event=>{
    event.preventDefault()
    const amount=amountNumber(form.elements.amount.value)
    if (!Number.isFinite(amount)) return showError(t("Введи сумму от 0, до двух знаков после запятой."))
    if (amount) limits[category]=amount
    else delete limits[category]
    model().budgets[month]=limits
    dialog.close()
    changed(amount?t("Лимит сохранён"):t("Лимит снят"))
  })
}
function chooseMonth() {
  const current=dateAt(month)
  const months=Array.from({length:12},(_,i)=>new Intl.DateTimeFormat(locale(),{month:'long'}).format(new Date(2020,i,1)))
  openDialog(t("Выбрать месяц"),`<form id="month-form"><div class="form-row"><label>${t("Месяц")}<select name="month">`+months.map((name,i)=>'<option value="'+(i+1)+'">'+name+'</option>').join('')+`</select></label><label>${t("Год")}<input name="year" type="number" min="1900" max="9999" required value="`+current.getFullYear()+'"></label></div><div class="actions">'+cancel()+`<button class="primary">${t("Показать")}</button></div></form>`)
  const form=$('#month-form')
  form.elements.month.value=current.getMonth()+1
  form.addEventListener('submit',event=>{
    event.preventDefault()
    month=String(form.elements.year.valueAsNumber)+'-'+String(form.elements.month.value).padStart(2,'0')
    dialog.close()
    render()
  })
}
function download(filename,content,type) {
  const url=URL.createObjectURL(new Blob([content],{type}))
  const link=document.createElement('a')
  link.href=url
  link.download=filename
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(()=>URL.revokeObjectURL(url),1000)
}
function exportCsv() {
  const cell=value=>{
    const str=String(value)
    const safe=/^[\s\u0000-\u001f]*[=+\-@]/.test(str)?"'"+str:str
    return '"'+safe.replaceAll('"','""')+'"'
  }
  const lines=[[t("Дата"),t("Тип"),t("Категория"),t("Описание"),t("Сумма (₽)")],...filtered(entries()).map(row=>[row.date,row.type==='income'?t("Доход"):t("Расход"),t(row.category),noteText(row),(row.amount/100).toFixed(2).replace('.',decimalSeparator())])]
  download('finance-'+(demo?'demo-':'')+month+'.csv','\uFEFF'+lines.map(line=>line.map(cell).join(';')).join('\r\n'),'text/csv;charset=utf-8')
  toast(t("CSV выгружен"))
}
function modeDialog() {
  openDialog(demo?t("Перейти к личным финансам?"):t("Открыть демо-режим?"),
    '<p>'+(demo?t("Личный журнал открывается отдельно от тестовых операций. Данные сохраняются на этом компьютере."):t("Демо содержит вымышленные операции. Личный журнал можно открыть снова через эту кнопку."))+'</p><div class="actions">'+cancel()+'<button class="primary" id="switch-mode">'+(demo?t("Открыть личные данные"):t("Открыть демо"))+'</button></div>')
  $('#switch-mode').addEventListener('click',setMode)
}
function validateBackup(backup) {
  if (!backup || backup.version!==1 || !Array.isArray(backup.items) || !backup.budgets || typeof backup.budgets!=='object' || Array.isArray(backup.budgets)) throw Error()
  const items=[]
  const ids=new Set()
  const validAmount=amount=>Number.isSafeInteger(amount)&&amount>0&&amount<=99999999999
  for (const row of backup.items) {
    if (!row || typeof row.id!=='string' || !row.id || row.id.length>80 || ids.has(row.id) || !['expense','income'].includes(row.type) || !categories[row.type].includes(row.category) || typeof row.date!=='string' || !validDate(row.date) || !validAmount(row.amount) || typeof row.note!=='string' || row.note.length>120) throw Error()
    ids.add(row.id)
    items.push({id:row.id,type:row.type,category:row.category,date:row.date,amount:row.amount,note:row.note})
  }
  const budgets={}
  for (const [period,limits] of Object.entries(backup.budgets)) {
    if (!validDate(period+'-01') || !limits || typeof limits!=='object' || Array.isArray(limits)) throw Error()
    budgets[period]={}
    for (const [category,value] of Object.entries(limits)) {
      if (!categories.expense.includes(category) || !validAmount(value)) throw Error()
      budgets[period][category]=value
    }
  }
  return {items,budgets}
}
function settings() {
  openDialog(t("Данные и настройки"),`<p>${t("Личные операции и лимиты сохраняются на этом компьютере в профиле Windows.")}`+(storageAvailable?'':t(" Программа не смогла прочитать или записать файл данных."))+`${t(" Резервная копия переносит оба раздела.")}</p><div class="settings-list"><button id="settings-mode">`+icon(demo?'lock':'demo')+(demo?t("Открыть личные данные"):t("Открыть демо"))+'</button><button id="backup">'+icon('download')+`${t(" Скачать резервную копию")}</button><button id="restore">`+icon('wallet')+`${t(" Восстановить из копии")}</button></div><input id="backup-file" type="file" accept=".json,application/json" hidden>`+error)
  $('#settings-mode').addEventListener('click',modeDialog)
  $('#backup').addEventListener('click',()=>{
    download('dangood-finance-'+today()+'.json',JSON.stringify({version:1,...personal},null,2),'application/json')
    toast(t("Копия выгружена"))
  })
  const fileInput=$('#backup-file')
  $('#restore').addEventListener('click',()=>fileInput.click())
  fileInput.addEventListener('change',async()=>{
    const file=fileInput.files[0]
    if (!file) return
    fileInput.value=''
    if (file.size > 20 * 1024 * 1024) {
      showError(t("Файл резервной копии превышает 20 МБ."))
      return
    }
    let imported
    try { imported=validateBackup(JSON.parse(await file.text())) }
    catch { if (fileInput.isConnected&&dialog.open) showError(t("Файл не похож на резервную копию этого трекера."));return }
    if (!fileInput.isConnected||!dialog.open) return
    openDialog(t("Восстановить личные данные?"),`<p>${t("Копия заменит личные операции и лимиты на этом компьютере. Операций в копии: ")}`+imported.items.length+'.</p><div class="actions">'+cancel()+`<button id="confirm-restore" class="primary">${t("Восстановить")}</button></div>`)
    $('#confirm-restore').addEventListener('click',()=>{
      personal=imported
      demo=false
      month=monthKey()
      dialog.close()
      changed(t("Личные данные восстановлены"))
    })
  })
}
document.querySelectorAll('[data-view]').forEach(button=>button.addEventListener('click',()=>selectView(button.dataset.view)))
$('#add').addEventListener('click',()=>operation())
$('#prev').addEventListener('click',()=>stepMonth(-1))
$('#next').addEventListener('click',()=>stepMonth(1))
$('#period').addEventListener('click',chooseMonth)
$('#mode').addEventListener('click',modeDialog)
$('#settings').addEventListener('click',settings)
$('#language').addEventListener('change',event=>{
  language=event.target.value==='en'?'en':'ru'
  if (storageAvailable) persist()
  render()
})
dialog.addEventListener('click',event=>{
  if (event.target.closest('[data-close]')) dialog.close()
})
$('#view').addEventListener('click',event=>{
  const button=event.target.closest('button')
  if (!button) return
  const {action,edit,budget}=button.dataset
  if (action==='all') selectView('operations')
  if (action==='csv') exportCsv()
  if (edit) {
    const row=model().items.find(item=>item.id===edit)
    if (row) operation(row)
  }
  if (budget) editBudget(budget)
})
$('#view').addEventListener('input',event=>{
  if (event.target.id==='search') query=event.target.value
  else if (event.target.id==='filter') filter=event.target.value
  else return
  $('#table').innerHTML=table(filtered(entries()))
})
render()
