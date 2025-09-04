# Credit Card Eligibility App

A simple React app that helps users find out which credit cards they're eligible for based on their personal information.

## What This App Does

Think of this as a quick credit card eligibility checker. Users fill out a form with their details (name, income, job status, etc.), and the app instantly shows them which credit cards they can apply for. It's like a pre-screening tool that saves time before applying.

## The Three Credit Cards

We have three different credit cards with different requirements:

- **Anywhere Card** - The "everyone gets this one" card. No special requirements.
- **Liquid Card** - For people earning at least £16,000 per year. It's the "you need a decent income" card.
- **Student Card** - Only for students. If you're studying, you get this one regardless of income.

## How It Works (The Logic)

The app uses simple rules to decide who gets what:

1. **Everyone** gets the Anywhere Card - it's the basic option
2. **People earning £16,000+** also get the Liquid Card
3. **Students** get the Student Card (even if they earn less than £16,000)

So a student earning £15,000 would get both the Anywhere Card and Student Card, but not the Liquid Card.

## Tech Stack (What We Built It With)

- **React** - For the user interface
- **TypeScript** - To catch errors before they happen
- **Vite** - For fast development and building
- **Tailwind CSS** - For styling (makes it look nice)
- **React Hook Form** - For handling the form (makes forms easier)
- **Zod** - For validating form data (makes sure people enter valid info)

## Testing Strategy (How We Know It Works)

We test this app in three different ways:

### 1. Rule Tests (The Brain)
We test the core logic directly - like asking "if someone earns £20,000, what cards should they get?" We test this with the exact customer examples provided.

### 2. Card Data Tests (The Database)
We make sure all the card information is correct - APR rates, credit limits, offer periods, etc.

### 3. Form Tests (The User Experience)
We actually fill out the form like a real user would, click submit, and check that the right cards appear on screen.

## Real Customer Examples

We tested with three real customer profiles:

- **Mr. Ollie Murphree** (Full-time job, £34,000) → Gets Anywhere Card + Liquid Card
- **Miss Elizabeth Edmundson** (Student, £17,000) → Gets all three cards
- **Mr. Trevor Rieck** (Part-time job, £15,000) → Gets only Anywhere Card

## Why This Approach Works

**Simple but Thorough**: We test the business rules directly (no complex mocking) and also test the real user experience.

**Real Data Flow**: The form tests actually submit data and check what appears on screen - just like a real user would.

**Easy to Understand**: The code is organized so the business logic is separate from the UI, making it easy to change rules or add new cards.

## Running the App

```bash
# Install everything
npm install

# Start the app
npm run dev

# Run all tests
npm test
```

## The Bottom Line

This is a straightforward app that does one thing well: it tells people which credit cards they can apply for. The testing ensures it works correctly for real customers, and the code is organized so it's easy to maintain and update.