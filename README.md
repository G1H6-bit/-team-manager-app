# Team Manager App

An Angular application for managing a team of members — add, filter, and toggle
availability, with switchable Card / List views. Built with Angular's modern
standalone components and built-in control flow (`@for`, `@if`, `@switch`).

## Features

- **Display team members** (name, age, department, availability)
- **Add new members** via a validated form (`[(ngModel)]` two-way binding)
- **Filter by department** (All / Development / Marketing / Design)
- **Switch views**: Card View and List View (`@switch`)
- **Toggle availability** per member with a single click
- Empty-state messages (no members / no filter matches)
- Distinct styling for available vs. unavailable members

## Tech

- Angular 18 (standalone components, no `NgModule` needed)
- `@for`, `@if`, `@switch` control flow syntax
- `FormsModule` + `[(ngModel)]` for two-way binding

## Getting Started

```bash
npm install
npm start
```

Then open http://localhost:4200.

## Project Structure

```
src/
  app/
    models/
      team-member.model.ts   # TeamMember interface
    app.component.ts         # Component state & logic
    app.component.html       # Template (control flow)
    app.component.css        # Styles
  main.ts                    # Bootstrap
  index.html
  styles.css
```

## Pushing to GitHub

This project is already a local git repo with an initial commit. To publish it:

```bash
# Create a new empty repo on GitHub first (via github.com/new), then:
git remote add origin https://github.com/<your-username>/<your-repo>.git
git branch -M main
git push -u origin main
```
