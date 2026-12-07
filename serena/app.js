const icons = {
  grid: '▦',
  receipt: '▤',
  chart: '◴',
  wallet: '▣',
  bell: '🔔',
  help: '?',
  food: '🍴',
  basket: '🛒',
  bus: '🚌',
  ticket: '🎟',
  heart: '♡',
  home: '⌂',
  edit: '✎',
};
const icon = (name, classes = '') =>
  `<span class="icon ${classes}" aria-hidden="true">${icons[name]}</span>`;
const money = value => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const categoryIcons = { 'Alimentação': 'food', Transporte: 'bus', Lazer: 'ticket', Saúde: 'heart', Moradia: 'home' };
const expenses = [
 { description: 'Almoço', category: 'Alimentação', date: '2026-10-13', amount: 45, fresh: true },
 { description: 'Mercado da semana', category: 'Alimentação', date: '2026-10-12', amount: 255, icon: 'basket' },
 { description: 'Transporte do mês', category: 'Transporte', date: '2026-10-10', amount: 300 },
 { description: 'Cinema e passeios', category: 'Lazer', date: '2026-10-09', amount: 200 },
 { description: 'Farmácia', category: 'Saúde', date: '2026-10-07', amount: 100 },
 { description: 'Compras do mês', category: 'Alimentação', date: '2026-10-05', amount: 500, icon: 'basket' },
 { description: 'Aluguel', category: 'Moradia', date: '2026-10-01', amount: 1000 },
];
const $ = id => document.getElementById(id);
const escapeHTML = value => value.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
$('navigation').innerHTML = [['grid','Início'],['receipt','Gastos'],['chart','Resumo mensal'],['wallet','Orçamentos'],['bell','Notificações']].map(([name,label],i) => `<button class="nav-link w-full ${i === 0 ? 'active' : ''}" ${i === 0 ? 'aria-current="page"' : ''} data-section="${i}">${icon(name)}${label}${i === 4 ? '<span class="text-brand">•</span>' : ''}</button>`).join('');
function render() {
 $('expenses').innerHTML = expenses.map((e,i) => `<tr class="${e.fresh ? 'bg-soft/40' : 'bg-white'}"><td><span class="flex items-center gap-3 font-medium">${icon(e.icon || categoryIcons[e.category], 'h-4 w-4 text-brand')}<span>${escapeHTML(e.description)}</span>${e.fresh ? '<span class="text-[10px] text-brand">Novo</span>' : ''}</span></td><td class="text-muted">${e.category}</td><td class="text-muted">${e.date.split('-').reverse().join('/')}</td><td class="whitespace-nowrap text-right font-semibold">${money(e.amount)}</td><td class="w-12 sm:pl-0"><button class="edit" data-edit="${i}" aria-label="Editar ${escapeHTML(e.description)}">${icon('edit','h-4 w-4')}</button></td></tr>`).join('');
 $('total').textContent = money(expenses.reduce((total,e) => total + e.amount, 0));
 $('count').textContent = `${expenses.length} registros`;
 $('categories').textContent = new Set(expenses.map(e => e.category)).size;
}
let editing = null;
function openForm(index = null) {
 editing = index; $('expense-form').reset();
 $('dialog-title').textContent = index === null ? 'Novo gasto' : 'Editar gasto';
 if (index !== null) { const e = expenses[index]; ['description','amount','date','category'].forEach(key => $(key).value = e[key]); }
 $('expense-dialog').showModal();
}
$('new-expense').onclick = () => openForm();
$('cancel').onclick = () => $('expense-dialog').close();
$('expenses').onclick = event => { const button = event.target.closest('[data-edit]'); if (button) openForm(Number(button.dataset.edit)); };
$('expense-form').onsubmit = event => {
 event.preventDefault();
 const entry = { description: $('description').value.trim(), amount: Number($('amount').value), date: $('date').value, category: $('category').value, fresh: editing === null };
 if (!entry.description) { $('description').setCustomValidity('Informe uma descrição.'); $('description').reportValidity(); return; }
 if (editing === null) expenses.unshift(entry); else expenses[editing] = entry;
 render(); $('expense-dialog').close();
 $('status-message').textContent = `Gasto ${editing === null ? 'salvo' : 'atualizado'}. ${entry.description} de ${money(entry.amount)} já está na lista e no total do mês.`;
};
$('description').oninput = () => $('description').setCustomValidity('');
$('menu').onclick = () => { const open = $('menu').getAttribute('aria-expanded') !== 'true'; $('sidebar').classList.toggle('hidden', !open); $('sidebar').classList.toggle('flex', open); $('sidebar').style.top = open ? '80px' : ''; $('menu').setAttribute('aria-expanded', String(open)); $('menu').setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu'); };
function notice(text) { $('status-message').textContent = text; }
$('navigation').onclick = event => { const button = event.target.closest('[data-section]'); if (!button) return; const section = Number(button.dataset.section); if (section === 1) { $('expenses-heading').scrollIntoView({ behavior: 'smooth' }); } else if (section === 4) { notice('Alimentação atingiu 80% do limite mensal. Você ainda tem R$ 200,00 disponíveis.'); } else if (section > 1) { notice('Esta demonstração reproduz a tela inicial. Os dados do resumo e do orçamento estão nos cartões acima.'); } else { window.scrollTo({ top: 0, behavior: 'smooth' }); } if (window.innerWidth < 1024 && $('menu').getAttribute('aria-expanded') === 'true') $('menu').click(); };
$('notifications').onclick = () => notice('Alimentação atingiu 80% do limite mensal. Você ainda tem R$ 200,00 disponíveis.');
$('help').onclick = () => notice('Use “Novo Gasto” para registrar uma despesa ou o ícone de lápis para editar. Os dados desta demonstração ficam disponíveis enquanto a página estiver aberta.');
render();
