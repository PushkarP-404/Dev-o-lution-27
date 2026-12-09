# Contributing to DEVOLUTION 2027

Thank you for contributing to the DEVOLUTION 2027 website! Please follow the workflow below so changes stay clean and easy to review.

## 1. Fork & Clone

1. **Fork** the repository to your GitHub account.
2. **Clone** your fork locally:

   ```bash
   git clone https://github.com/<your-username>/Dev-o-lution-27.git
   cd Dev-o-lution-27
   ```

3. Add the original repository as `upstream` to keep your fork up to date:

   ```bash
   git remote add upstream https://github.com/ossdaiict/Dev-o-lution-27.git
   ```

4. Install dependencies:

   ```bash
   npm install
   ```

## 2. Create a Branch

Always create a new branch from `main` before making changes:

```bash
git checkout main
git pull upstream main
git checkout -b <type>/<short-description>
```

Examples:

- `feat/schedule-section`
- `fix/mobile-navbar`
- `docs/update-readme`

## 3. How to Commit (Conventional Commits)

We use **Conventional Commits** so commit history is clear and consistent.

### Format

```text
<type>(<optional-scope>): <short description>
```

- **type**: What kind of change you are making:
  - `feat`: A new feature or section (e.g. `feat(hero): add GSAP scroll animation`)
  - `fix`: A bug fix (e.g. `fix(navbar): fix mobile menu toggle`)
  - `docs`: Documentation changes only (e.g. `docs: update CONTRIBUTORS.md`)
  - `style`: Formatting, whitespace, or CSS tweaks with no logic change
  - `refactor`: Code restructuring without changing behavior
  - `perf`: Performance improvements
  - `chore`: Maintenance tasks, dependency updates, config changes
- **scope** *(optional)*: The area or component affected (e.g. `hero`, `schedule`, `ui`).
- **description**: Use the imperative mood, lowercase, and no trailing period (e.g. `add speaker card component`, not `Added speaker card component.`).

### Step-by-Step Commit Commands

1. Check what files you changed:

   ```bash
   git status
   ```

2. Stage your changes:

   ```bash
   git add .
   ```

   *(Or stage specific files with `git add <file-path>`.)*
3. Commit with a conventional commit message:

   ```bash
   git commit -m "feat(speakers): add speaker grid layout"
   ```

## 4. Push & Open a Pull Request

1. Push your branch to your fork:

   ```bash
   git push -u origin <your-branch-name>
   ```

2. Open a **Pull Request** on GitHub from your branch into `ossdaiict/Dev-o-lution-27:development`.
Remember to create a PR to ``development`` branch, not main.

3. Make sure `npm run build` and `npm run lint` pass before requesting a review.
