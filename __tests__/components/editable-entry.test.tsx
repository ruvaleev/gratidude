import EditableEntry from '@/components/editable-entry';
import { fireEvent, render } from '@testing-library/react-native';
import React from 'react';
import { entry } from '../utils';

describe('EditableEntry', () => {
  const renderEntry = (onSave = jest.fn(), onFocus?: () => void) => {
    const onDelete = jest.fn();
    const utils = render(
      <EditableEntry
        item={entry('walked the dog')}
        onSave={onSave}
        onDelete={onDelete}
        onFocus={onFocus}
        testID="row"
      />
    );
    return { ...utils, onSave, onDelete };
  };

  it('shows the text without a field until tapped', () => {
    const { getByText, queryByTestId } = renderEntry();

    expect(getByText('walked the dog')).toBeTruthy();
    expect(queryByTestId('rowInput')).toBeNull();
  });

  it('opens the field prefilled with the current text', () => {
    const { getByTestId } = renderEntry();

    fireEvent.press(getByTestId('row'));

    expect(getByTestId('rowInput').props.value).toBe('walked the dog');
  });

  it('saves the trimmed text and closes', () => {
    const { getByTestId, queryByTestId, onSave } = renderEntry();

    fireEvent.press(getByTestId('row'));
    fireEvent.changeText(getByTestId('rowInput'), '  walked the dog twice ');
    fireEvent.press(getByTestId('rowSave'));

    expect(onSave).toHaveBeenCalledWith('walked the dog twice');
    expect(queryByTestId('rowInput')).toBeNull();
  });

  it('saves on the keyboard submit key too', () => {
    const { getByTestId, onSave } = renderEntry();

    fireEvent.press(getByTestId('row'));
    fireEvent.changeText(getByTestId('rowInput'), 'fed the cat');
    fireEvent(getByTestId('rowInput'), 'submitEditing');

    expect(onSave).toHaveBeenCalledWith('fed the cat');
  });

  it('does not report a save when nothing changed', () => {
    const { getByTestId, queryByTestId, onSave } = renderEntry();

    fireEvent.press(getByTestId('row'));
    fireEvent.press(getByTestId('rowSave'));

    expect(onSave).not.toHaveBeenCalled();
    expect(queryByTestId('rowInput')).toBeNull();
  });

  it('refuses to save an empty line', () => {
    const { getByTestId, onSave } = renderEntry();

    fireEvent.press(getByTestId('row'));
    fireEvent.changeText(getByTestId('rowInput'), '   ');
    fireEvent.press(getByTestId('rowSave'));

    expect(onSave).not.toHaveBeenCalled();
    expect(getByTestId('rowInput')).toBeTruthy();
  });

  it('drops the draft on cancel, and the next edit starts from the saved text', () => {
    const { getByTestId, getByText, onSave } = renderEntry();

    fireEvent.press(getByTestId('row'));
    fireEvent.changeText(getByTestId('rowInput'), 'something else');
    fireEvent.press(getByTestId('rowCancel'));

    expect(onSave).not.toHaveBeenCalled();
    expect(getByText('walked the dog')).toBeTruthy();

    fireEvent.press(getByTestId('row'));
    expect(getByTestId('rowInput').props.value).toBe('walked the dog');
  });

  it('reports focus so the screen can lift the field above the keyboard', () => {
    const onFocus = jest.fn();
    const { getByTestId } = renderEntry(jest.fn(), onFocus);

    fireEvent.press(getByTestId('row'));
    fireEvent(getByTestId('rowInput'), 'focus');

    expect(onFocus).toHaveBeenCalled();
  });

  describe('delete', () => {
    it('is hidden until the entry is opened', () => {
      const { queryByTestId } = renderEntry();

      expect(queryByTestId('rowDelete')).toBeNull();
    });

    it('is offered in the open form and reports the deletion', () => {
      const { getByTestId, onDelete, onSave } = renderEntry();

      fireEvent.press(getByTestId('row'));
      fireEvent.press(getByTestId('rowDelete'));

      expect(onDelete).toHaveBeenCalledTimes(1);
      expect(onSave).not.toHaveBeenCalled();
    });
  });
});
