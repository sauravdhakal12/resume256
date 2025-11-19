'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Feature, isFeatureEnabled } from '@/lib/config/features';
import {
  Button,
  ButtonGroup,
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  CardGrid,
  Input,
  Textarea,
  Select,
  Badge,
  BadgeGroup,
  StatusBadge,
  CountBadge,
  Tabs,
  TabItem,
} from '@/components/ui';

/**
 * UI Component Showcase
 *
 * Demonstrates all UI components and design tokens from the Resume256 design system.
 * This page is for development/testing purposes.
 */
export default function UIShowcasePage() {
  const router = useRouter();

  // Check if UI_LIBRARY feature is enabled
  useEffect(() => {
    if (!isFeatureEnabled(Feature.UI_LIBRARY)) {
      router.push('/dashboard');
    }
  }, [router]);
  const tabItems: TabItem[] = [
    // ============================================
    // COMPONENTS TAB
    // ============================================
    {
      key: 'components',
      label: 'Components',
      content: (
        <div className="space-y-12">
          {/* Buttons */}
          <section>
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">Buttons</h2>
              <p className="text-muted">Interactive button components with multiple variants and states</p>
            </div>

            <Card variant="elevated" padding="lg">
              <div className="space-y-8">
                {/* Variants */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-300">Variants</h3>
                  <ButtonGroup>
                    <Button variant="primary">Primary</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="accent">Accent</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                    <Button variant="danger">Danger</Button>
                    <Button variant="neutral">Neutral</Button>
                  </ButtonGroup>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700"></div>

                {/* Sizes */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-300">Sizes</h3>
                  <ButtonGroup>
                    <Button variant="primary" size="sm">Small</Button>
                    <Button variant="primary" size="md">Medium</Button>
                    <Button variant="primary" size="lg">Large</Button>
                  </ButtonGroup>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700"></div>

                {/* States */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-300">States</h3>
                  <ButtonGroup>
                    <Button variant="primary">Normal</Button>
                    <Button variant="primary" loading>Loading</Button>
                    <Button variant="primary" disabled>Disabled</Button>
                  </ButtonGroup>
                </div>
              </div>
            </Card>
          </section>

          {/* Cards */}
          <section>
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">Cards</h2>
              <p className="text-muted">Container components with different visual styles</p>
            </div>

            <CardGrid columns={2}>
              <Card variant="default" padding="md">
                <h3 className="text-lg font-bold mb-2">Default Card</h3>
                <p className="text-muted">Solid background with border and shadow</p>
              </Card>

              <Card variant="glass" padding="md">
                <h3 className="text-lg font-bold mb-2">Glass Card</h3>
                <p className="text-muted">Glassmorphism with backdrop blur</p>
              </Card>

              <Card variant="elevated" padding="md">
                <h3 className="text-lg font-bold mb-2">Elevated Card</h3>
                <p className="text-muted">Enhanced shadow for depth</p>
              </Card>

              <Card variant="outline" padding="md">
                <h3 className="text-lg font-bold mb-2">Outline Card</h3>
                <p className="text-muted">Transparent with border only</p>
              </Card>
            </CardGrid>

            <div className="mt-6">
              <Card variant="elevated" padding="none">
                <CardHeader className="p-6">
                  <h3 className="text-xl font-bold">Card with Sections</h3>
                </CardHeader>
                <CardBody className="p-6">
                  <p className="text-muted">This card demonstrates CardHeader, CardBody, and CardFooter components for structured content.</p>
                </CardBody>
                <CardFooter className="p-6">
                  <ButtonGroup>
                    <Button variant="primary" size="sm">Save</Button>
                    <Button variant="outline" size="sm">Cancel</Button>
                  </ButtonGroup>
                </CardFooter>
              </Card>
            </div>
          </section>

          {/* Badges */}
          <section>
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">Badges</h2>
              <p className="text-muted">Labels and status indicators</p>
            </div>

            <Card variant="elevated" padding="lg">
              <div className="space-y-8">
                {/* Variants - Solid */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-300">Variants (Solid)</h3>
                  <BadgeGroup>
                    <Badge variant="primary">Primary</Badge>
                    <Badge variant="secondary">Secondary</Badge>
                    <Badge variant="success">Success</Badge>
                    <Badge variant="warning">Warning</Badge>
                    <Badge variant="danger">Danger</Badge>
                    <Badge variant="info">Info</Badge>
                    <Badge variant="neutral">Neutral</Badge>
                  </BadgeGroup>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700"></div>

                {/* Styles */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-300">Styles</h3>
                  <BadgeGroup>
                    <Badge variant="success" style="solid">Solid</Badge>
                    <Badge variant="success" style="outline">Outline</Badge>
                    <Badge variant="success" style="soft">Soft</Badge>
                  </BadgeGroup>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700"></div>

                {/* Sizes */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-300">Sizes</h3>
                  <BadgeGroup>
                    <Badge variant="primary" size="sm">Small</Badge>
                    <Badge variant="primary" size="md">Medium</Badge>
                    <Badge variant="primary" size="lg">Large</Badge>
                  </BadgeGroup>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700"></div>

                {/* Special Badges */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-300">Special Badges</h3>
                  <BadgeGroup>
                    <StatusBadge variant="success">Online</StatusBadge>
                    <StatusBadge variant="warning">Away</StatusBadge>
                    <StatusBadge variant="danger">Offline</StatusBadge>
                    <CountBadge count={5} variant="danger" />
                    <CountBadge count={99} max={99} variant="primary" />
                  </BadgeGroup>
                </div>
              </div>
            </Card>
          </section>

          {/* Form Inputs */}
          <section>
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">Form Inputs</h2>
              <p className="text-muted">Text inputs, textareas, and select dropdowns</p>
            </div>

            <Card variant="elevated" padding="lg">
              <div className="space-y-6 max-w-2xl">
                <Input
                  label="Text Input"
                  placeholder="Enter text..."
                  helperText="This is helper text"
                  fullWidth
                />

                <Input
                  label="Input with Error"
                  error="This field is required"
                  fullWidth
                />

                <Textarea
                  label="Textarea"
                  placeholder="Enter description..."
                  rows={4}
                  helperText="Maximum 500 characters"
                  fullWidth
                />

                <Select
                  label="Select Dropdown"
                  options={[
                    { value: 'option1', label: 'Option 1' },
                    { value: 'option2', label: 'Option 2' },
                    { value: 'option3', label: 'Option 3' },
                  ]}
                  fullWidth
                />
              </div>
            </Card>
          </section>
        </div>
      ),
    },
    // ============================================
    // DESIGN TOKENS TAB
    // ============================================
    {
      key: 'design-tokens',
      label: 'Design Tokens',
      content: (
        <div className="space-y-12">
          {/* Colors */}
          <section>
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">Colors</h2>
              <p className="text-muted">Brand, semantic, and UI color tokens</p>
            </div>

            <Card variant="elevated" padding="lg">
              <div className="space-y-8">
                {/* Brand Colors */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-300">Brand Colors</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <div className="h-20 rounded-lg bg-brand-primary mb-2"></div>
                      <p className="font-mono text-sm">--color-brand-primary</p>
                      <p className="text-xs text-muted">#3b82f6</p>
                    </div>
                    <div>
                      <div className="h-20 rounded-lg bg-brand-secondary mb-2"></div>
                      <p className="font-mono text-sm">--color-brand-secondary</p>
                      <p className="text-xs text-muted">#0ea5e9</p>
                    </div>
                    <div>
                      <div className="h-20 rounded-lg bg-brand-accent mb-2"></div>
                      <p className="font-mono text-sm">--color-brand-accent</p>
                      <p className="text-xs text-muted">#a855f7</p>
                    </div>
                    <div>
                      <div className="h-20 rounded-lg bg-[#14b8a6] mb-2"></div>
                      <p className="font-mono text-sm">--color-brand-tertiary</p>
                      <p className="text-xs text-muted">#14b8a6</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700"></div>

                {/* Semantic Colors */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-300">Semantic Colors</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <div className="h-20 rounded-lg bg-success mb-2"></div>
                      <p className="font-mono text-sm">--color-success</p>
                      <p className="text-xs text-muted">#10b981</p>
                    </div>
                    <div>
                      <div className="h-20 rounded-lg bg-warning mb-2"></div>
                      <p className="font-mono text-sm">--color-warning</p>
                      <p className="text-xs text-muted">#f59e0b</p>
                    </div>
                    <div>
                      <div className="h-20 rounded-lg bg-danger mb-2"></div>
                      <p className="font-mono text-sm">--color-danger</p>
                      <p className="text-xs text-muted">#ef4444</p>
                    </div>
                    <div>
                      <div className="h-20 rounded-lg bg-info mb-2"></div>
                      <p className="font-mono text-sm">--color-info</p>
                      <p className="text-xs text-muted">#06b6d4</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700"></div>

                {/* Gradients */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-300">Gradients</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <div className="h-20 rounded-lg bg-gradient-to-r from-blue-600 to-sky-500 mb-2"></div>
                      <p className="font-mono text-sm">--gradient-primary</p>
                      <p className="text-xs text-muted">blue → sky</p>
                    </div>
                    <div>
                      <div className="h-20 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 mb-2"></div>
                      <p className="font-mono text-sm">--gradient-secondary</p>
                      <p className="text-xs text-muted">emerald → teal</p>
                    </div>
                    <div>
                      <div className="h-20 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 mb-2"></div>
                      <p className="font-mono text-sm">--gradient-accent</p>
                      <p className="text-xs text-muted">purple → pink</p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </section>

          {/* Typography */}
          <section>
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">Typography</h2>
              <p className="text-muted">Font sizes, weights, and line heights</p>
            </div>

            <Card variant="elevated" padding="lg">
              <div className="space-y-8">
                {/* Font Sizes */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-300">Font Sizes</h3>
                  <div className="space-y-3">
                    <div className="flex items-baseline gap-4">
                      <span className="text-xs font-mono w-24">text-xs</span>
                      <span className="text-xs">The quick brown fox jumps over the lazy dog</span>
                      <span className="text-xs text-muted ml-auto">12px</span>
                    </div>
                    <div className="flex items-baseline gap-4">
                      <span className="text-xs font-mono w-24">text-sm</span>
                      <span className="text-sm">The quick brown fox jumps over the lazy dog</span>
                      <span className="text-xs text-muted ml-auto">14px</span>
                    </div>
                    <div className="flex items-baseline gap-4">
                      <span className="text-xs font-mono w-24">text-base</span>
                      <span className="text-base">The quick brown fox jumps over the lazy dog</span>
                      <span className="text-xs text-muted ml-auto">16px</span>
                    </div>
                    <div className="flex items-baseline gap-4">
                      <span className="text-xs font-mono w-24">text-lg</span>
                      <span className="text-lg">The quick brown fox jumps over the lazy dog</span>
                      <span className="text-xs text-muted ml-auto">20px</span>
                    </div>
                    <div className="flex items-baseline gap-4">
                      <span className="text-xs font-mono w-24">text-xl</span>
                      <span className="text-xl">The quick brown fox</span>
                      <span className="text-xs text-muted ml-auto">25px</span>
                    </div>
                    <div className="flex items-baseline gap-4">
                      <span className="text-xs font-mono w-24">text-2xl</span>
                      <span className="text-2xl">The quick brown fox</span>
                      <span className="text-xs text-muted ml-auto">31px</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700"></div>

                {/* Font Weights */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-300">Font Weights</h3>
                  <div className="space-y-2">
                    <p className="font-light">font-light (300) - The quick brown fox</p>
                    <p className="font-normal">font-normal (400) - The quick brown fox</p>
                    <p className="font-medium">font-medium (500) - The quick brown fox</p>
                    <p className="font-semibold">font-semibold (600) - The quick brown fox</p>
                    <p className="font-bold">font-bold (700) - The quick brown fox</p>
                    <p className="font-black">font-black (900) - The quick brown fox</p>
                  </div>
                </div>
              </div>
            </Card>
          </section>

          {/* Spacing */}
          <section>
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">Spacing</h2>
              <p className="text-muted">Consistent spacing scale for layout</p>
            </div>

            <Card variant="elevated" padding="lg">
              <div className="space-y-4">
                {[
                  { name: 'space-1', value: '4px', class: 'w-1' },
                  { name: 'space-2', value: '8px', class: 'w-2' },
                  { name: 'space-3', value: '12px', class: 'w-3' },
                  { name: 'space-4', value: '16px', class: 'w-4' },
                  { name: 'space-6', value: '24px', class: 'w-6' },
                  { name: 'space-8', value: '32px', class: 'w-8' },
                  { name: 'space-12', value: '48px', class: 'w-12' },
                  { name: 'space-16', value: '64px', class: 'w-16' },
                ].map((space) => (
                  <div key={space.name} className="flex items-center gap-4">
                    <span className="font-mono text-sm w-32">{space.name}</span>
                    <div className={`${space.class} h-8 bg-gradient-to-r from-blue-500 to-sky-500 rounded`}></div>
                    <span className="text-sm text-muted">{space.value}</span>
                  </div>
                ))}
              </div>
            </Card>
          </section>

          {/* Shadows */}
          <section>
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">Shadows</h2>
              <p className="text-muted">Elevation and depth system</p>
            </div>

            <Card variant="elevated" padding="lg">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
                  <p className="font-mono text-sm mb-2">shadow-sm</p>
                  <p className="text-xs text-muted">Small shadow</p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
                  <p className="font-mono text-sm mb-2">shadow-md</p>
                  <p className="text-xs text-muted">Medium shadow</p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                  <p className="font-mono text-sm mb-2">shadow-lg</p>
                  <p className="text-xs text-muted">Large shadow</p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl">
                  <p className="font-mono text-sm mb-2">shadow-xl</p>
                  <p className="text-xs text-muted">Extra large shadow</p>
                </div>
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-2xl">
                  <p className="font-mono text-sm mb-2">shadow-2xl</p>
                  <p className="text-xs text-muted">2XL shadow</p>
                </div>
              </div>
            </Card>
          </section>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50/30 to-sky-50/40 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 py-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <h1 className="text-4xl sm:text-5xl font-black mb-4 tracking-tight">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500">
                  UI Library
                </span>
              </h1>
              <p className="text-slate-600 dark:text-slate-400 text-lg max-w-2xl">
                Resume256 UI components and design tokens. A comprehensive showcase of our design system primitives and components.
              </p>
            </div>

            {/* Quick Links */}
            <div className="flex gap-2">
              <a
                href="/dashboard/design-tokens-debug"
                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white text-sm font-semibold rounded-lg transition-colors shadow-lg hover:shadow-xl"
              >
                Debug Tokens
              </a>
              <a
                href="/dashboard/color-debug"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg transition-colors shadow-lg hover:shadow-xl"
              >
                Color Debug
              </a>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs items={tabItems} />
      </div>
    </div>
  );
}
