
# Developer Profiles

## Project Name
lab11-profiles

## Description
A Developer Profiles application built using React and Vite.
It demonstrates JSX, functional components, props, CSS Modules,
inline styling and responsive layouts.

## How to Run

1. Install dependencies:

   npm install

2. Start development server:

   npm run dev

3. Build production version:

   npm run build

4. Run production preview:

   npm run preview

## Component Tree

App
├── Header
├── ProfileList
│   ├── ProfileCard
│   │   └── SkillList
│   │       └── SkillBadge
│   └── ProfileCard (repeated for five developers)
└── Footer

## Reflection Questions

### 1. What is JSX, and why can the browser not run it directly?
JSX is a syntax extension for JavaScript used in React.
Browsers cannot understand JSX directly, so Vite converts
it into regular JavaScript.

### 2. Why must a component start with a capital letter, and why can it return only one root element?
React uses capital letters to identify custom components.
A component must return one root element, but we can use
a Fragment to group multiple elements.

### 3. What is the difference between a prop and a normal variable? Why must a component never change its props?
Props are data passed from a parent component to a child.
Normal variables are declared inside JavaScript code.
Props should not be changed because React uses one-way data flow.

### 4. Why does every item in a map() list need a key?
Keys help React identify each item in a list.
Array indexes are poor keys when items are reordered because
the index may point to a different item.

### 5. When would you choose a CSS Module, and when an inline style?
CSS Modules are useful for component-specific styling
and prevent class name conflicts.
Inline styles are useful for dynamic styles such as
a progress bar width or a color passed through props.
