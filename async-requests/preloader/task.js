const loader = document.getElementById('loader');
const items = document.getElementById('items');

async function loadCurrencies() {
  loader.classList.add('loader_active');
  items.replaceChildren();

  try {
    const response = await fetch(
      'http://localhost:3333/slow-get-courses'
    );

    if (!response.ok) {
      throw new Error(`Ошибка HTTP: ${response.status}`);
    }

    const data = await response.json();

    const currencies = Object.values(data.response.Valute);
    const fragment = document.createDocumentFragment();

    for (const currency of currencies) {
      const item = document.createElement('div');
      item.classList.add('item');

      const code = document.createElement('div');
      code.classList.add('item__code');
      code.textContent = currency.CharCode;

      const value = document.createElement('div');
      value.classList.add('item__value');
      value.textContent = currency.Value;

      const unit = document.createElement('div');
      unit.classList.add('item__currency');
      unit.textContent = 'руб.';

      item.append(code, value, unit);
      fragment.append(item);
    }

    items.replaceChildren(fragment);
  } catch (error) {
    console.error('Ошибка загрузки курсов валют:', error);
    items.textContent =
      'Не удалось загрузить курсы валют. Попробуйте обновить страницу.';
  } finally {
    loader.classList.remove('loader_active');
  }
}

loadCurrencies();