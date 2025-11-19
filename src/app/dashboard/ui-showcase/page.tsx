'use client';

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
 * Demonstrates all UI components from the design system.
 * This page is for development/testing purposes.
 */
export default function UIShowcasePage() {
  const tabItems: TabItem[] = [
    {
      key: 'buttons-inputs',
      label: 'Buttons & Inputs',
      content: (
        <div className="space-y-component">
          {/* Buttons Section */}
          <Card variant="glass" padding="lg">
            <h2 className="text-3xl font-bold mb-6">Buttons</h2>
            
            <div className="space-y-6">
              {/* Button Variants */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Variants</h3>
                <ButtonGroup>
                  <Button variant="primary">Primary</Button>
                  <Button variant="secondary">Secondary</Button>
                  <Button variant="accent">Accent</Button>
                  <Button variant="outline">Outline</Button>
                  <Button variant="ghost">Ghost</Button>
                  <Button variant="danger">Danger</Button>
                </ButtonGroup>
              </div>

              {/* Button Sizes */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Sizes</h3>
                <ButtonGroup>
                  <Button variant="primary" size="sm">Small</Button>
                  <Button variant="primary" size="md">Medium</Button>
                  <Button variant="primary" size="lg">Large</Button>
                </ButtonGroup>
              </div>

              {/* Button States */}
              <div>
                <h3 className="text-xl font-semibold mb-4">States</h3>
                <ButtonGroup>
                  <Button variant="primary">Normal</Button>
                  <Button variant="primary" loading>Loading</Button>
                  <Button variant="primary" disabled>Disabled</Button>
                </ButtonGroup>
              </div>

              {/* Full Width */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Full Width</h3>
                <Button variant="primary" fullWidth>
                  Full Width Button
                </Button>
              </div>
            </div>
          </Card>

          {/* Inputs Section */}
          <Card variant="glass" padding="lg">
            <h2 className="text-3xl font-bold mb-6">Form Inputs</h2>
            
            <div className="space-y-6 max-w-2xl">
              {/* Text Input */}
              <Input
                label="Text Input"
                placeholder="Enter text..."
                helperText="This is helper text"
                fullWidth
              />

              {/* Input with Error */}
              <Input
                label="Input with Error"
                error="This field is required"
                fullWidth
              />

              {/* Textarea */}
              <Textarea
                label="Textarea"
                placeholder="Enter description..."
                rows={4}
                helperText="Maximum 500 characters"
                fullWidth
              />

              {/* Select */}
              <Select
                label="Select Dropdown"
                options={[
                  { value: 'option1', label: 'Option 1' },
                  { value: 'option2', label: 'Option 2' },
                  { value: 'option3', label: 'Option 3' },
                ]}
                fullWidth
              />

              {/* Input Sizes */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Input Sizes</h3>
                <div className="space-y-3">
                  <Input size="sm" placeholder="Small input" fullWidth />
                  <Input size="md" placeholder="Medium input" fullWidth />
                  <Input size="lg" placeholder="Large input" fullWidth />
                </div>
              </div>
            </div>
          </Card>
        </div>
      ),
    },
    {
      key: 'cards-badges',
      label: 'Cards & Badges',
      content: (
        <div className="space-y-component">
          {/* Cards Section */}
          <Card variant="glass" padding="lg">
            <h2 className="text-3xl font-bold mb-6">Cards</h2>

            <CardGrid columns={3}>
              <Card variant="default" padding="md">
                <h3 className="text-lg font-bold mb-2">Default Card</h3>
                <p className="text-muted">Solid background with border</p>
              </Card>

              <Card variant="glass" padding="md">
                <h3 className="text-lg font-bold mb-2">Glass Card</h3>
                <p className="text-muted">Glassmorphism with backdrop blur</p>
              </Card>

              <Card variant="elevated" padding="md">
                <h3 className="text-lg font-bold mb-2">Elevated Card</h3>
                <p className="text-muted">Enhanced shadow effect</p>
              </Card>
            </CardGrid>

            <div className="mt-6">
              <h3 className="text-xl font-semibold mb-4">Structured Card</h3>
              <Card variant="default">
                <CardHeader>
                  <h4 className="text-xl font-bold">Card with Header</h4>
                </CardHeader>
                <CardBody>
                  <p className="text-muted">
                    This card has a header, body, and footer section for structured content.
                  </p>
                </CardBody>
                <CardFooter>
                  <ButtonGroup>
                    <Button variant="primary" size="sm">Action</Button>
                    <Button variant="outline" size="sm">Cancel</Button>
                  </ButtonGroup>
                </CardFooter>
              </Card>
            </div>
          </Card>

          {/* Badges Section */}
          <Card variant="glass" padding="lg">
            <h2 className="text-3xl font-bold mb-6">Badges</h2>

            <div className="space-y-6">
              {/* Badge Variants */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Variants (Solid)</h3>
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

              {/* Badge Styles */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Styles</h3>
                <BadgeGroup>
                  <Badge variant="success" style="solid">Solid</Badge>
                  <Badge variant="success" style="outline">Outline</Badge>
                  <Badge variant="success" style="soft">Soft</Badge>
                </BadgeGroup>
              </div>

              {/* Badge Sizes */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Sizes</h3>
                <BadgeGroup>
                  <Badge variant="primary" size="sm">Small</Badge>
                  <Badge variant="primary" size="md">Medium</Badge>
                  <Badge variant="primary" size="lg">Large</Badge>
                </BadgeGroup>
              </div>

              {/* Status Badges */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Status Badges</h3>
                <BadgeGroup>
                  <StatusBadge variant="success">Online</StatusBadge>
                  <StatusBadge variant="warning">Away</StatusBadge>
                  <StatusBadge variant="danger">Offline</StatusBadge>
                </BadgeGroup>
              </div>

              {/* Count Badges */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Count Badges</h3>
                <BadgeGroup>
                  <CountBadge count={5} />
                  <CountBadge count={42} variant="primary" />
                  <CountBadge count={150} max={99} variant="success" />
                </BadgeGroup>
              </div>

              {/* Removable Badges */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Removable Badges</h3>
                <BadgeGroup>
                  <Badge variant="primary" onRemove={() => alert('Removed!')}>
                    React
                  </Badge>
                  <Badge variant="primary" onRemove={() => alert('Removed!')}>
                    TypeScript
                  </Badge>
                  <Badge variant="primary" onRemove={() => alert('Removed!')}>
                    Next.js
                  </Badge>
                </BadgeGroup>
              </div>
            </div>
          </Card>
        </div>
      ),
    },
    {
      key: 'design-tokens',
      label: 'Design Tokens',
      content: (
        <div className="space-y-component">
          {/* Corner Radius Section */}
          <Card variant="glass" padding="lg">
            <h2 className="text-3xl font-bold mb-6">Corner Radius</h2>

            <div className="space-y-6">
              {/* All Radius Values */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Border Radius Values</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {/* rounded-none */}
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto bg-gradient-to-br from-blue-500 to-sky-500 rounded-none mb-3"></div>
                    <p className="font-mono text-sm font-semibold">rounded-none</p>
                    <p className="text-xs text-muted">0px</p>
                  </div>

                  {/* rounded-sm */}
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto bg-gradient-to-br from-blue-500 to-sky-500 rounded-sm mb-3"></div>
                    <p className="font-mono text-sm font-semibold">rounded-sm</p>
                    <p className="text-xs text-muted">0.125rem (2px)</p>
                  </div>

                  {/* rounded */}
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto bg-gradient-to-br from-blue-500 to-sky-500 rounded mb-3"></div>
                    <p className="font-mono text-sm font-semibold">rounded</p>
                    <p className="text-xs text-muted">0.25rem (4px)</p>
                  </div>

                  {/* rounded-md */}
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto bg-gradient-to-br from-blue-500 to-sky-500 rounded-md mb-3"></div>
                    <p className="font-mono text-sm font-semibold">rounded-md</p>
                    <p className="text-xs text-muted">0.375rem (6px)</p>
                  </div>

                  {/* rounded-lg */}
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto bg-gradient-to-br from-blue-500 to-sky-500 rounded-lg mb-3"></div>
                    <p className="font-mono text-sm font-semibold">rounded-lg</p>
                    <p className="text-xs text-muted">0.5rem (8px)</p>
                  </div>

                  {/* rounded-xl */}
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto bg-gradient-to-br from-blue-500 to-sky-500 rounded-xl mb-3"></div>
                    <p className="font-mono text-sm font-semibold">rounded-xl</p>
                    <p className="text-xs text-muted">0.75rem (12px)</p>
                  </div>

                  {/* rounded-2xl */}
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto bg-gradient-to-br from-blue-500 to-sky-500 rounded-2xl mb-3"></div>
                    <p className="font-mono text-sm font-semibold">rounded-2xl</p>
                    <p className="text-xs text-muted">1rem (16px)</p>
                  </div>

                  {/* rounded-3xl */}
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto bg-gradient-to-br from-blue-500 to-sky-500 rounded-3xl mb-3"></div>
                    <p className="font-mono text-sm font-semibold">rounded-3xl</p>
                    <p className="text-xs text-muted">1.5rem (24px)</p>
                  </div>

                  {/* rounded-full */}
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto bg-gradient-to-br from-blue-500 to-sky-500 rounded-full mb-3"></div>
                    <p className="font-mono text-sm font-semibold">rounded-full</p>
                    <p className="text-xs text-muted">9999px</p>
                  </div>
                </div>
              </div>

              {/* Individual Corner Radius */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Individual Corners</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {/* Top Left */}
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto bg-gradient-to-br from-emerald-500 to-teal-500 rounded-tl-3xl mb-3"></div>
                    <p className="font-mono text-sm font-semibold">rounded-tl-3xl</p>
                    <p className="text-xs text-muted">Top Left</p>
                  </div>

                  {/* Top Right */}
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto bg-gradient-to-br from-emerald-500 to-teal-500 rounded-tr-3xl mb-3"></div>
                    <p className="font-mono text-sm font-semibold">rounded-tr-3xl</p>
                    <p className="text-xs text-muted">Top Right</p>
                  </div>

                  {/* Bottom Right */}
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto bg-gradient-to-br from-emerald-500 to-teal-500 rounded-br-3xl mb-3"></div>
                    <p className="font-mono text-sm font-semibold">rounded-br-3xl</p>
                    <p className="text-xs text-muted">Bottom Right</p>
                  </div>

                  {/* Bottom Left */}
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto bg-gradient-to-br from-emerald-500 to-teal-500 rounded-bl-3xl mb-3"></div>
                    <p className="font-mono text-sm font-semibold">rounded-bl-3xl</p>
                    <p className="text-xs text-muted">Bottom Left</p>
                  </div>
                </div>
              </div>

              {/* Side Combinations */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Side Combinations</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {/* Top */}
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto bg-gradient-to-br from-purple-500 to-pink-500 rounded-t-3xl mb-3"></div>
                    <p className="font-mono text-sm font-semibold">rounded-t-3xl</p>
                    <p className="text-xs text-muted">Top</p>
                  </div>

                  {/* Right */}
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto bg-gradient-to-br from-purple-500 to-pink-500 rounded-r-3xl mb-3"></div>
                    <p className="font-mono text-sm font-semibold">rounded-r-3xl</p>
                    <p className="text-xs text-muted">Right</p>
                  </div>

                  {/* Bottom */}
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto bg-gradient-to-br from-purple-500 to-pink-500 rounded-b-3xl mb-3"></div>
                    <p className="font-mono text-sm font-semibold">rounded-b-3xl</p>
                    <p className="text-xs text-muted">Bottom</p>
                  </div>

                  {/* Left */}
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto bg-gradient-to-br from-purple-500 to-pink-500 rounded-l-3xl mb-3"></div>
                    <p className="font-mono text-sm font-semibold">rounded-l-3xl</p>
                    <p className="text-xs text-muted">Left</p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      ),
    },
    {
      key: 'examples',
      label: 'Examples',
      content: (
        <div className="space-y-component">
          {/* Complex Example */}
          <Card variant="glass" padding="lg">
            <h2 className="text-3xl font-bold mb-6">Complex Example</h2>

            <Card variant="elevated">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold">User Profile</h3>
                  <StatusBadge variant="success">Active</StatusBadge>
                </div>
              </CardHeader>

              <CardBody>
                <div className="space-y-4">
                  <Input
                    label="Full Name"
                    placeholder="John Doe"
                    fullWidth
                  />

                  <Input
                    label="Email"
                    type="email"
                    placeholder="john@example.com"
                    fullWidth
                  />

                  <Select
                    label="Role"
                    options={[
                      { value: 'admin', label: 'Administrator' },
                      { value: 'user', label: 'User' },
                      { value: 'guest', label: 'Guest' },
                    ]}
                    fullWidth
                  />

                  <div>
                    <label className="block text-sm font-semibold mb-2">Skills</label>
                    <BadgeGroup>
                      <Badge variant="primary" style="soft">React</Badge>
                      <Badge variant="primary" style="soft">TypeScript</Badge>
                      <Badge variant="primary" style="soft">Node.js</Badge>
                      <Badge variant="primary" style="soft">Next.js</Badge>
                    </BadgeGroup>
                  </div>
                </div>
              </CardBody>

              <CardFooter>
                <ButtonGroup>
                  <Button variant="primary">Save Changes</Button>
                  <Button variant="outline">Cancel</Button>
                  <Button variant="danger">Delete Account</Button>
                </ButtonGroup>
              </CardFooter>
            </Card>
          </Card>

          {/* Practical Examples */}
          <Card variant="glass" padding="lg">
            <h2 className="text-3xl font-bold mb-6">Practical Examples</h2>

            <div className="space-y-4">
              {/* Card-like elements */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Card Variations</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
                    <h4 className="font-bold mb-2">rounded-lg</h4>
                    <p className="text-sm text-muted">Standard card radius</p>
                  </div>
                  <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl border border-gray-200 dark:border-gray-700">
                    <h4 className="font-bold mb-2">rounded-2xl</h4>
                    <p className="text-sm text-muted">Premium card radius</p>
                  </div>
                  <div className="bg-white dark:bg-gray-800 p-6 rounded-3xl border border-gray-200 dark:border-gray-700">
                    <h4 className="font-bold mb-2">rounded-3xl</h4>
                    <p className="text-sm text-muted">Extra soft radius</p>
                  </div>
                </div>
              </div>

              {/* Button-like elements */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Button Variations</h3>
                <div className="flex flex-wrap gap-3">
                  <button className="px-6 py-2 bg-gradient-to-r from-blue-600 to-sky-600 text-white rounded-md font-semibold">
                    rounded-md
                  </button>
                  <button className="px-6 py-2 bg-gradient-to-r from-blue-600 to-sky-600 text-white rounded-lg font-semibold">
                    rounded-lg
                  </button>
                  <button className="px-6 py-2 bg-gradient-to-r from-blue-600 to-sky-600 text-white rounded-xl font-semibold">
                    rounded-xl
                  </button>
                  <button className="px-6 py-2 bg-gradient-to-r from-blue-600 to-sky-600 text-white rounded-full font-semibold">
                    rounded-full
                  </button>
                </div>
              </div>

              {/* Image placeholders */}
              <div>
                <h3 className="text-xl font-semibold mb-4">Image Placeholders</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="aspect-square bg-gradient-to-br from-orange-400 to-red-500 rounded-lg"></div>
                  <div className="aspect-square bg-gradient-to-br from-orange-400 to-red-500 rounded-xl"></div>
                  <div className="aspect-square bg-gradient-to-br from-orange-400 to-red-500 rounded-2xl"></div>
                  <div className="aspect-square bg-gradient-to-br from-orange-400 to-red-500 rounded-full"></div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50/30 to-sky-50/40 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 py-section">
      <div className="max-w-page mx-auto px-6">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-black mb-3 tracking-tight">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500">
              UI Component
            </span>
            <span className="text-slate-800 dark:text-slate-100"> Showcase</span>
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            Resume256 Design System Components
          </p>
        </div>

        {/* Tabs */}
        <Tabs items={tabItems} />
      </div>
    </div>
  );
}
