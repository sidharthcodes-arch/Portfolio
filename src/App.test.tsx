import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import { HarmonizedImage } from './components/ui/HarmonizedImage';
import {
  getCategoryBadgeStyle,
  getSpecializationDotClass,
  getTechBadgeStyle,
} from './data/colorTokens';

describe('Sidharth Pradhan Portfolio', () => {
  it('renders core identity, hero copy, and navigation links', () => {
    render(<App />);

    expect(screen.getAllByText(/Sidharth Pradhan/i).length).toBeGreaterThan(0);
    expect(screen.getByText('Full-Stack Developer')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 1, name: /Building Scalable\s*Web Solutions/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /View My Projects/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Hire Me/i })).toBeInTheDocument();
  });

  it('toggles mobile navigation drawer open and closed', () => {
    render(<App />);

    const menuButton = screen.getByRole('button', { name: /Open navigation menu/i });
    expect(menuButton).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(menuButton);

    expect(screen.getByRole('button', { name: /Close navigation menu/i })).toHaveAttribute(
      'aria-expanded',
      'true',
    );
    expect(screen.getByRole('navigation', { name: /Mobile Navigation/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Close navigation menu/i }));
    expect(screen.queryByRole('navigation', { name: /Mobile Navigation/i })).not.toBeInTheDocument();
  });

  it('filters projects by category and opens project detail modal', () => {
    render(<App />);

    const mernTab = screen.getByRole('tab', { name: 'MERN' });
    fireEvent.click(mernTab);
    expect(mernTab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getAllByText('Bigri Batta').length).toBeGreaterThan(0);

    const allTab = screen.getByRole('tab', { name: 'All' });
    fireEvent.click(allTab);
    expect(screen.getByText('RoomFind')).toBeInTheDocument();
    expect(screen.queryByText('Analytics Dashboard')).not.toBeInTheDocument();
    expect(screen.queryByText('StockFlow ERP')).not.toBeInTheDocument();
    expect(screen.queryByText('Pulse Webhook Hub')).not.toBeInTheDocument();

    const ordraButton = screen.getAllByRole('button', { name: /Ordra/i })[0];
    fireEvent.click(ordraButton);

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText(/The Challenge/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Close project details/i }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('validates contact form fields before submission', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /Send Message/i }));
    expect(screen.getByRole('alert')).toHaveTextContent(
      /Please complete your name, email, and project brief/i,
    );
  });

  it('maps semantic color tokens for categories, tech badges, and specializations', () => {
    expect(getCategoryBadgeStyle('Laravel')).toContain('#ff857a');
    expect(getCategoryBadgeStyle('MERN')).toContain('violet');
    expect(getCategoryBadgeStyle('Full-Stack')).toContain('emerald');
    expect(getTechBadgeStyle('React')).toContain('sky');
    expect(getTechBadgeStyle('UnknownTool')).toContain('neutral');
    expect(getSpecializationDotClass('MERN Stack')).toContain('sky');
  });

  it('renders HarmonizedImage with accessible alt and decorative gradient overlays', () => {
    const { container } = render(
      <HarmonizedImage
        src="/images/project-roomfind.jpg"
        alt="RoomFind preview"
        tone="centered-light-ui"
        meltHex="#121216"
        interactive
      />,
    );

    expect(screen.getByRole('img', { name: 'RoomFind preview' })).toBeInTheDocument();
    const vignette = container.querySelector('[data-overlay="vignette"]');
    expect(vignette).toBeInTheDocument();
    expect(vignette).toHaveAttribute('aria-hidden', 'true');
  });
});
