import React, { useRef } from 'react';
import { Button } from './ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Switch } from './ui/switch';
import { Slider } from './ui/slider';
import { Progress } from './ui/progress';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Checkbox } from './ui/checkbox';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Alert, AlertTitle, AlertDescription } from './ui/alert';
import { Separator } from './ui/separator';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from './ui/accordion';
import { Calendar } from './ui/calendar';
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from './ui/breadcrumb';
import { Skeleton } from './ui/skeleton';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from './ui/table';
import { Tooltip, TooltipProvider, TooltipTrigger, TooltipContent } from './ui/tooltip';
import { 
  Home, Settings, Bell, Battery, MapPin, Shield, 
  Wind, BarChart3, ChevronRight, Info, Download 
} from 'lucide-react';

const ComponentShowcase = () => {
  const [date, setDate] = React.useState<Date | undefined>(new Date());

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Component Library</h1>
          <p className="text-lg text-slate-600 mb-6">Premium IoT Companion App - All UI Components</p>
          
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg p-6 mb-6">
            <h2 className="text-2xl font-bold mb-3">🎨 Easy Export Methods</h2>
            <div className="grid md:grid-cols-3 gap-4 text-left">
              <div className="bg-white/10 rounded p-4">
                <h3 className="font-bold mb-2">Method 1: Right-Click</h3>
                <p className="text-sm">Right-click any component card → "Save image as..."</p>
              </div>
              <div className="bg-white/10 rounded p-4">
                <h3 className="font-bold mb-2">Method 2: Chrome DevTools</h3>
                <p className="text-sm">Right-click → Inspect → Right-click element → "Capture node screenshot"</p>
              </div>
              <div className="bg-white/10 rounded p-4">
                <h3 className="font-bold mb-2">Method 3: Browser Extension</h3>
                <p className="text-sm">Use "Awesome Screenshot" or "GoFullPage" Chrome extension</p>
              </div>
            </div>
          </div>
        </div>

        {/* Buttons Section */}
        <Section title="Buttons" id="buttons">
          <ComponentCard title="Button Variants" id="button-variants">
            <div className="flex flex-wrap gap-3">
              <Button>Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="link">Link</Button>
            </div>
          </ComponentCard>

          <ComponentCard title="Button Sizes" id="button-sizes">
            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
              <Button size="icon"><Home className="h-4 w-4" /></Button>
            </div>
          </ComponentCard>

          <ComponentCard title="Icon Buttons" id="button-icons">
            <div className="flex flex-wrap gap-3">
              <Button size="icon"><Home className="h-4 w-4" /></Button>
              <Button size="icon" variant="outline"><Settings className="h-4 w-4" /></Button>
              <Button size="icon" variant="ghost"><Bell className="h-4 w-4" /></Button>
              <Button size="icon" variant="secondary"><Battery className="h-4 w-4" /></Button>
            </div>
          </ComponentCard>
        </Section>

        {/* Cards Section */}
        <Section title="Cards" id="cards">
          <ComponentCard title="Basic Card" id="card-basic">
            <Card className="w-[350px]">
              <CardHeader>
                <CardTitle>Card Title</CardTitle>
                <CardDescription>Card description goes here</CardDescription>
              </CardHeader>
              <CardContent>
                <p>Card content with some information about the component.</p>
              </CardContent>
              <CardFooter>
                <Button>Action</Button>
              </CardFooter>
            </Card>
          </ComponentCard>

          <ComponentCard title="Stats Card" id="card-stats">
            <Card className="w-[300px]">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Battery Level</CardTitle>
                <Battery className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">85%</div>
                <p className="text-xs text-muted-foreground">+5% from last week</p>
              </CardContent>
            </Card>
          </ComponentCard>
        </Section>

        {/* Badges Section */}
        <Section title="Badges" id="badges">
          <ComponentCard title="Badge Variants" id="badge-variants">
            <div className="flex flex-wrap gap-3">
              <Badge>Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="destructive">Destructive</Badge>
              <Badge variant="outline">Outline</Badge>
            </div>
          </ComponentCard>
        </Section>

        {/* Avatar Section */}
        <Section title="Avatars" id="avatars">
          <ComponentCard title="Avatar Examples" id="avatar-examples">
            <div className="flex flex-wrap gap-3 items-center">
              <Avatar>
                <AvatarImage src="https://github.com/shadcn.png" alt="User" />
                <AvatarFallback>CN</AvatarFallback>
              </Avatar>
              <Avatar>
                <AvatarFallback>JS</AvatarFallback>
              </Avatar>
              <Avatar className="h-12 w-12">
                <AvatarFallback>LG</AvatarFallback>
              </Avatar>
            </div>
          </ComponentCard>
        </Section>

        {/* Form Controls Section */}
        <Section title="Form Controls" id="forms">
          <ComponentCard title="Switch" id="form-switch">
            <div className="flex items-center space-x-2">
              <Switch id="airplane-mode" />
              <Label htmlFor="airplane-mode">Airplane Mode</Label>
            </div>
          </ComponentCard>

          <ComponentCard title="Checkbox" id="form-checkbox">
            <div className="flex items-center space-x-2">
              <Checkbox id="terms" />
              <Label htmlFor="terms">Accept terms and conditions</Label>
            </div>
          </ComponentCard>

          <ComponentCard title="Radio Group" id="form-radio">
            <RadioGroup defaultValue="option-one">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="option-one" id="option-one" />
                <Label htmlFor="option-one">Option One</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="option-two" id="option-two" />
                <Label htmlFor="option-two">Option Two</Label>
              </div>
            </RadioGroup>
          </ComponentCard>

          <ComponentCard title="Input" id="form-input">
            <div className="space-y-2 w-[300px]">
              <Label htmlFor="email">Email</Label>
              <Input type="email" id="email" placeholder="Email" />
            </div>
          </ComponentCard>

          <ComponentCard title="Slider" id="form-slider">
            <div className="w-[300px]">
              <Slider defaultValue={[50]} max={100} step={1} />
            </div>
          </ComponentCard>
        </Section>

        {/* Progress Section */}
        <Section title="Progress" id="progress">
          <ComponentCard title="Progress Bar" id="progress-bars">
            <div className="space-y-4 w-[300px]">
              <Progress value={33} />
              <Progress value={66} />
              <Progress value={100} />
            </div>
          </ComponentCard>
        </Section>

        {/* Alert Section */}
        <Section title="Alerts" id="alerts">
          <ComponentCard title="Alert" id="alert-info">
            <Alert className="w-[400px]">
              <Info className="h-4 w-4" />
              <AlertTitle>Heads up!</AlertTitle>
              <AlertDescription>
                You can add components to your app using the cli.
              </AlertDescription>
            </Alert>
          </ComponentCard>
        </Section>

        {/* Tabs Section */}
        <Section title="Tabs" id="tabs">
          <ComponentCard title="Tabs" id="tabs-component">
            <Tabs defaultValue="account" className="w-[400px]">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="account">Account</TabsTrigger>
                <TabsTrigger value="password">Password</TabsTrigger>
              </TabsList>
              <TabsContent value="account">
                <Card>
                  <CardHeader>
                    <CardTitle>Account</CardTitle>
                    <CardDescription>
                      Make changes to your account here.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="space-y-1">
                      <Label htmlFor="name">Name</Label>
                      <Input id="name" defaultValue="Pedro Duarte" />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="password">
                <Card>
                  <CardHeader>
                    <CardTitle>Password</CardTitle>
                    <CardDescription>
                      Change your password here.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="space-y-1">
                      <Label htmlFor="current">Current password</Label>
                      <Input id="current" type="password" />
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </ComponentCard>
        </Section>

        {/* Accordion Section */}
        <Section title="Accordion" id="accordion">
          <ComponentCard title="Accordion" id="accordion-component">
            <Accordion type="single" collapsible className="w-[400px]">
              <AccordionItem value="item-1">
                <AccordionTrigger>Is it accessible?</AccordionTrigger>
                <AccordionContent>
                  Yes. It adheres to the WAI-ARIA design pattern.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>Is it styled?</AccordionTrigger>
                <AccordionContent>
                  Yes. It comes with default styles that match the design system.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </ComponentCard>
        </Section>

        {/* Breadcrumb Section */}
        <Section title="Breadcrumb" id="breadcrumb">
          <ComponentCard title="Breadcrumb" id="breadcrumb-component">
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">Home</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbLink href="#">Components</BreadcrumbLink>
                </BreadcrumbItem>
                <BreadcrumbSeparator />
                <BreadcrumbItem>
                  <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
          </ComponentCard>
        </Section>

        {/* Skeleton Section */}
        <Section title="Skeleton" id="skeleton">
          <ComponentCard title="Skeleton Loader" id="skeleton-loader">
            <div className="flex items-center space-x-4">
              <Skeleton className="h-12 w-12 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-[250px]" />
                <Skeleton className="h-4 w-[200px]" />
              </div>
            </div>
          </ComponentCard>
        </Section>

        {/* Table Section */}
        <Section title="Table" id="table">
          <ComponentCard title="Table" id="table-component">
            <Table className="w-[500px]">
              <TableHeader>
                <TableRow>
                  <TableHead>Device</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Battery</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>IoT Device 1</TableCell>
                  <TableCell><Badge variant="outline">Active</Badge></TableCell>
                  <TableCell>85%</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>IoT Device 2</TableCell>
                  <TableCell><Badge variant="secondary">Idle</Badge></TableCell>
                  <TableCell>92%</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </ComponentCard>
        </Section>

        {/* Separator Section */}
        <Section title="Separator" id="separator">
          <ComponentCard title="Separator" id="separator-component">
            <div className="w-[300px] space-y-4">
              <div>
                <h4 className="text-sm font-medium">Section 1</h4>
                <p className="text-sm text-muted-foreground">Content here</p>
              </div>
              <Separator />
              <div>
                <h4 className="text-sm font-medium">Section 2</h4>
                <p className="text-sm text-muted-foreground">Content here</p>
              </div>
            </div>
          </ComponentCard>
        </Section>

        {/* Tooltip Section */}
        <Section title="Tooltip" id="tooltip">
          <ComponentCard title="Tooltip" id="tooltip-component">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline">Hover me</Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Add to library</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </ComponentCard>
        </Section>

        {/* Calendar Section */}
        <Section title="Calendar" id="calendar">
          <ComponentCard title="Calendar" id="calendar-component">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md border"
            />
          </ComponentCard>
        </Section>
      </div>
    </div>
  );
};

const Section = ({ title, id, children }: { title: string; id: string; children: React.ReactNode }) => {
  return (
    <section id={id} className="mb-12">
      <h2 className="text-2xl font-bold text-slate-800 mb-6 pb-2 border-b-2 border-slate-300">
        {title}
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {children}
      </div>
    </section>
  );
};

const ComponentCard = ({ title, id, children }: { title: string; id: string; children: React.ReactNode }) => {
  return (
    <div id={id} className="bg-white rounded-lg shadow-sm border border-slate-200 p-6">
      <h3 className="text-lg font-semibold text-slate-700 mb-4">{title}</h3>
      <div className="flex items-center justify-center min-h-[100px]">
        {children}
      </div>
    </div>
  );
};

export default ComponentShowcase;
