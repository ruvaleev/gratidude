import { editGratitude, removeGratitude } from '@/store/slices/gratitudesSlice';
import { editPraise, removePraise } from '@/store/slices/praisesSlice';
import { createStore, entry, textsOf } from '../../utils';

describe('edit', () => {
  const date = '05.03.2026';

  it('rewrites the text of one praise and leaves its points alone', () => {
    const store = createStore({
      praises: { items: { [date]: [entry('ran', 3), entry('read')] } },
    });

    store.dispatch(editPraise({ date, id: 'test-ran', text: 'ran 10 km' }));

    const day = store.getState().praises.items[date];
    expect(textsOf(day)).toEqual(['ran 10 km', 'read']);
    expect(day[0].points).toBe(3);
  });

  it('works the same for gratitudes', () => {
    const store = createStore({
      gratitudes: { items: { [date]: [entry('sun')] } },
    });

    store.dispatch(editGratitude({ date, id: 'test-sun', text: 'warm sun' }));

    expect(textsOf(store.getState().gratitudes.items[date])).toEqual(['warm sun']);
  });

  it('ignores an unknown date or id', () => {
    const store = createStore({
      praises: { items: { [date]: [entry('ran')] } },
    });

    store.dispatch(editPraise({ date: '06.03.2026', id: 'test-ran', text: 'x' }));
    store.dispatch(editPraise({ date, id: 'missing', text: 'x' }));

    expect(store.getState().praises.items).toEqual({ [date]: [entry('ran')] });
  });
});

describe('remove', () => {
  const date = '05.03.2026';

  it('drops one praise and keeps the rest of the day', () => {
    const store = createStore({
      praises: { items: { [date]: [entry('ran'), entry('read')] } },
    });

    store.dispatch(removePraise({ date, id: 'test-ran' }));

    expect(textsOf(store.getState().praises.items[date])).toEqual(['read']);
  });

  it('drops the day itself once its last gratitude is gone', () => {
    const store = createStore({
      gratitudes: { items: { [date]: [entry('sun')] } },
    });

    store.dispatch(removeGratitude({ date, id: 'test-sun' }));

    expect(store.getState().gratitudes.items).toEqual({});
  });
});
