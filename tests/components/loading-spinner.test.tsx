import { render, screen } from '../utils/test-utils';
import { LoadingSpinner } from '@/components/common/loading-spinner';

describe('LoadingSpinner', () => {
  it('renders with default props', () => {
    render(<LoadingSpinner />);
    
    const spinner = screen.getByRole('img', { hidden: true });
    expect(spinner).toBeInTheDocument();
    expect(spinner).toHaveClass('w-6 h-6'); // default md size
  });

  it('renders with custom size', () => {
    render(<LoadingSpinner size="lg" />);
    
    const spinner = screen.getByRole('img', { hidden: true });
    expect(spinner).toHaveClass('w-8 h-8');
  });

  it('renders with text', () => {
    const text = 'Loading data...';
    render(<LoadingSpinner text={text} />);
    
    expect(screen.getByText(text)).toBeInTheDocument();
  });

  it('applies custom className', () => {
    const customClass = 'custom-spinner';
    render(<LoadingSpinner className={customClass} />);
    
    const container = screen.getByText('').closest('div');
    expect(container).toHaveClass(customClass);
  });
});
