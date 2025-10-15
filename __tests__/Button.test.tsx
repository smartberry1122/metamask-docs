import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Button from '../src/components/Button';

describe('Button', () => {
  it('renders the button with the correct text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('disables the button when the disabled prop is true', () => {
    render(<Button disabled>Click me</Button>);
    expect(screen.getByText('Click me')).toBeDisabled();
  });

  it('shows a loading spinner when the isLoading prop is true', () => {
    render(<Button isLoading>Click me</Button>);
    expect(screen.getByRole('img')).toBeInTheDocument();
  });

  it('renders as a link when the href prop is provided', () => {
    render(<Button href="https://metamask.io">Click me</Button>);
    expect(screen.getByRole('link')).toHaveAttribute('href', 'https://metamask.io');
  });

  it('calls the onClick handler when the button is clicked', () => {
    const onClick = jest.fn();
    render(<Button onClick={onClick}>Click me</Button>);
    fireEvent.click(screen.getByText('Click me'));
    expect(onClick).toHaveBeenCalled();
  });

  it('does not call the onClick handler when the button is disabled', () => {
    const onClick = jest.fn();
    render(<Button onClick={onClick} disabled>Click me</Button>);
    fireEvent.click(screen.getByText('Click me'));
    expect(onClick).not.toHaveBeenCalled();
  });

  it('applies the thin class when the thin prop is true', () => {
    render(<Button thin>Click me</Button>);
    expect(screen.getByText('Click me')).toHaveClass('thin');
  });

  it('applies the danger class when the type prop is danger', () => {
    render(<Button type="danger">Click me</Button>);
    expect(screen.getByText('Click me')).toHaveClass('danger');
  });

  it('applies the secondary class when the variant prop is secondary', () => {
    render(<Button variant="secondary">Click me</Button>);
    expect(screen.getByText('Click me')).toHaveClass('secondary');
  });

  it('applies the nowrap class when the wrapText prop is false', () => {
    render(<Button wrapText={false}>Click me</Button>);
    expect(screen.getByText('Click me')).toHaveClass('nowrap');
  });

  it('applies the textLight class when the textColor prop is light', () => {
    render(<Button textColor="light">Click me</Button>);
    expect(screen.getByText('Click me')).toHaveClass('textLight');
  });
});
