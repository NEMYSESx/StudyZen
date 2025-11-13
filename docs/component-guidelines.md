# Component Development Guidelines

## Component Structure

Every component should follow this structure:

```typescript
// 1. Imports (external libraries first, then internal)
import React from 'react';
import { cn } from '@/lib/utils';

// 2. Types and interfaces
interface ComponentProps {
  // Props definition
}

// 3. Component implementation
export function Component({ ...props }: ComponentProps) {
  // Component logic
  return (
    // JSX
  );
}

// 4. Default export (if needed)
export default Component;
```

## Naming Conventions

- **Components**: PascalCase (`Button`, `LoadingSpinner`)
- **Files**: kebab-case (`loading-spinner.tsx`)
- **Folders**: kebab-case (`common/`, `sections/`)
- **Props**: camelCase (`isLoading`, `onClick`)
- **CSS Classes**: kebab-case (`btn-primary`)

## Component Categories

### 1. UI Components (`/components/ui/`)
- Basic building blocks (Button, Input, Card)
- No business logic
- Highly reusable
- Well-documented props

### 2. Common Components (`/components/common/`)
- Shared across multiple pages
- May contain some business logic
- Examples: LoadingSpinner, ErrorBoundary

### 3. Layout Components (`/components/layout/`)
- Page structure components
- Navigation, Footer, Sidebar
- Handle responsive design

### 4. Section Components (`/components/sections/`)
- Page-specific sections
- Hero, Features, Testimonials
- Can be composed of multiple components

### 5. Form Components (`/components/forms/`)
- Form-related components
- Input validation
- Form state management

## Performance Guidelines

### 1. Memoization
```typescript
import { memo } from 'react';

export const ExpensiveComponent = memo(function ExpensiveComponent({ data }) {
  // Expensive calculations
  return <div>{/* JSX */}</div>;
});
```

### 2. Lazy Loading
```typescript
import { lazy, Suspense } from 'react';

const LazyComponent = lazy(() => import('./LazyComponent'));

function App() {
  return (
    <Suspense fallback={<LoadingSpinner />}>
      <LazyComponent />
    </Suspense>
  );
}
```

### 3. Code Splitting
- Use dynamic imports for large components
- Split by routes and features
- Monitor bundle sizes

## Accessibility Guidelines

1. **Semantic HTML**: Use proper HTML elements
2. **ARIA Labels**: Add descriptive labels
3. **Keyboard Navigation**: Ensure all interactive elements are keyboard accessible
4. **Color Contrast**: Meet WCAG guidelines
5. **Screen Readers**: Test with screen readers

## Testing Guidelines

1. **Unit Tests**: Test component logic
2. **Integration Tests**: Test component interactions
3. **Accessibility Tests**: Use testing-library/jest-dom
4. **Visual Tests**: Consider Storybook for visual testing

## Documentation Template

```typescript
/**
 * LoadingSpinner - A reusable loading spinner component
 * 
 * @param size - Size of the spinner ('sm' | 'md' | 'lg')
 * @param className - Additional CSS classes
 * @param text - Optional loading text
 * 
 * @example
 * <LoadingSpinner size="lg" text="Loading data..." />
 */
export function LoadingSpinner({ size, className, text }: LoadingSpinnerProps) {
  // Implementation
}
```

## State Management

### Local State
- Use `useState` for component-specific state
- Use `useReducer` for complex state logic

### Global State
- Use Zustand store for app-wide state
- Keep stores focused and small
- Use selectors to prevent unnecessary re-renders

### Server State
- Use React Query/SWR for server state
- Implement proper caching strategies
- Handle loading and error states

## Error Handling

1. **Error Boundaries**: Wrap components in error boundaries
2. **Graceful Degradation**: Provide fallback UI
3. **Error Reporting**: Log errors to monitoring service
4. **User Feedback**: Show meaningful error messages

## Best Practices

1. **Single Responsibility**: One component, one purpose
2. **Composition over Inheritance**: Use composition patterns
3. **Props Interface**: Define clear prop interfaces
4. **Default Props**: Provide sensible defaults
5. **TypeScript**: Use strict TypeScript configuration
6. **Performance**: Profile and optimize when needed
7. **Testing**: Write tests for critical functionality
8. **Documentation**: Document complex components
