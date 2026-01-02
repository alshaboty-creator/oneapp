import '@testing-library/jest-dom'

// Mock next/router
jest.mock('next/router', () => ({
  useRouter() => ({
    push: jest.fn(),
    replace: jest.fn(),
    prefetch: jest.fn(),
  }),
  usePathname() => '/',
}))

// Mock next/navigation
jest.mock('next/navigation', () => ({
  useRouter() => ({
    push: jest.fn(),
    replace: jest.fn(),
    refresh: jest.fn(),
  }),
  usePathname() => '/',
  useSearchParams() => new URLSearchParams(),
}))

// Mock next/image
jest.mock('next/image', () => ({
  default: ({ src, alt, ...props }: any) => <img src={src} alt={alt} {...props} />,
  __esModule: true,
}))

// Global test timeout
jest.setTimeout(10000)
