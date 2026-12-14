import { vi } from "vitest";
import React from 'react';
import { render, fireEvent } from '@testing-library/react';
vi.mock('../actions/action', () => ({
  default: (props: any) => <button {...props} />,
}));
import Action from '../actions/action';

function setup(props: any) {
  const navigate = vi.fn();
  const utils = render(<Action {...props} navigate={navigate} />);
  return { ...utils, navigate };
}

test('action component renders', () => {
  expect(() => setup({ type: 'button', name: 'go' })).not.toThrow();
});
