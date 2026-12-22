# Trang 1 — Git & GitHub: Introduction

## How do Git and GitHub differ?

Git is a Distributed Version Control System (DVCS) that runs on your local machine, used to track changes in code over time and to go back to previous versions (history); Git is an open-source tool and needs to be installed. GitHub is a cloud platform (an online service, no installation needed) for hosting Git repositories, supporting collaboration, code review, and project management. GitHub also provides tools such as Issues, Pull Requests, and Actions. In short: Git handles version control locally, and GitHub is where repositories are hosted and shared for collaboration.

# Trang 2 — Git Workflow & Basic Commands

## What steps does the basic Git workflow consist of, with the corresponding commands?

The Git workflow passes through 4 areas: the Working Directory (where you edit files), the Staging Area (where you add the changes you want to commit), the Local Repository (where commits are stored safely locally), and the Remote Repository on GitHub (where you push changes to share them with others). The corresponding commands: `git init` initializes a new repository, `git status` checks the status of changes, `git add .` adds all changes to the staging area (or `git add <file>` for a specific file), and `git commit -m "msg"` commits the changes with a message. After that, `git push origin <branch>` pushes to GitHub and `git pull origin <branch>` fetches the latest changes; `git log` is used to view the commit history.

## What is the `.gitignore` file used for, and what does it typically list?

The `.gitignore` file tells Git which files and folders to ignore, helping keep the repository tidy and preventing unnecessary or sensitive files from being pushed. Examples on the page include: `node_modules/` to ignore the dependencies folder, `*.log` to ignore log files, and `.env` to ignore environment files containing sensitive information. Thanks to this, those files are not tracked by Git and are not pushed to the remote.

# Trang 3 — Staging Area & Undoing Changes

## Distinguish the undo commands: `git restore`, `git restore --staged`, `git reset --soft`, and `git reset --hard`.

For unstaged changes in the working directory, use `git restore <file>` to discard that change. For staged changes, use `git restore --staged <file>` to unstage the file (remove it from the staging area). For the most recent commit, `git reset --soft HEAD~1` undoes the commit but keeps the changes staged, while `git reset --hard HEAD~1` undoes the commit and discards all the changes. The page warns to be careful with `--hard` because it deletes changes permanently; and for commits that have already been pushed, you should use `git revert <commit_id>` to create a new commit that undoes that change.

# Trang 4 — File States, Merge vs Rebase, Conflicts

## What states can a file in Git be in?

The page lists 5 file states. Untracked: a new file that Git is not tracking yet. Unmodified: a tracked file with no changes. Modified: a tracked file with changes that are not staged yet. Staged: the changes have been added to the staging area. Committed: the changes have been saved into the local repository. These states correspond to the flow Working Directory → Staging Area → Local Repo.

## How do `git merge` and `git rebase` differ, and when should each be used?

Merge combines the entire history, keeps all the commits, and creates a merge commit; it is safe and easy to use, so it suits public branches. Rebase moves your commits on top of a different base, giving a linear history and a tidier commit graph, but it rewrites history, so it requires care and should only be used for personal branches. The rule on the page: use Merge for public branches, use Rebase for personal (local) branches.

## When a merge conflict occurs, what steps are needed to resolve it?

When a conflict occurs, Git marks the conflict right in the file with conflict markers: `<<<<<<< HEAD` is your change, `=======` is the separator, and `>>>>>>> branch-name` is the change coming from the other branch. You open the file, find these markers, edit the file and keep the correct part, then save the file. After that, run `git add <file>` and `git commit -m "Resolved conflict"` to finish resolving the conflict. The page notes that conflicts are normal, so just handle them calmly.

# Trang 5 — Remote, Stash & Tag

## How does `git fetch` differ from `git pull`, and what is `origin`?

The command `git fetch origin` only fetches the latest changes from the remote without merging them into the current branch. The command `git pull origin <branch>` includes both steps: fetching and merging the changes from the remote into the current branch. And `origin` is the default name of the remote repository — the page states clearly that you can give the remote any name, and use `git remote -v` to view remote details and `git remote add origin <url>` to add a new remote.

## What is `git stash` used for? How does `git stash apply` differ from `git stash pop`?

The command `git stash` temporarily saves changes you do not need to commit yet, which is useful when you need to switch branches and helps keep the working directory clean — the page likens the stash to a "parking lot" for your work. The command `git stash apply` reapplies the most recent stash but keeps that stash in the list. The command `git stash pop` also applies the stash but deletes that stash at the same time; in addition, `git stash list` lists the stashes and `git stash drop` deletes a stash.

# Trang 6 — Pull Requests & GitHub Actions

## What is a Pull Request (PR), and what does a good PR need?

A Pull Request is a way to propose your changes from your branch to be merged into the main branch: you share the changes to be reviewed and receive feedback, discuss improvements, and only merge after approval — thereby keeping code quality high. A good PR needs: a clear title, a full description, a link to the related issue, and to be small and focused, easy to review. The page also mentions the collaboration flow through the remote: Clone → Make Changes → Commit Changes → Push to Remote → Create Pull Request → Review & Merge.

# Trang 9 — Git Hooks

## What are Git Hooks, and what are they typically used for?

Git Hooks are scripts that run automatically when a certain Git event occurs, used for things such as checking code quality, running tests, linting, and sending notifications. Commonly used hooks include `pre-commit`, `commit-msg`, `pre-push`, and `post-merge`. Usage examples on the page: running tests before committing, checking code style, preventing overly large files, and sending notifications. Thanks to hooks, repetitive tasks are automated and time is saved.

# Trang 10 — Reset, Revert, Restore & Conventions

## Distinguish `git reset`, `git revert`, and `git restore` — when a commit has already been pushed to the remote, which command should be used to undo it?

These three undo commands differ in what they act on. `git reset` undoes a commit by moving HEAD: `--soft` keeps the changes staged (the safest of the three reset levels), `--mixed` unstages the changes, and `--hard` discards all changes, making it the least safe. `git revert <commit>` undoes a commit by creating a new commit, so the history stays safe. `git restore <file>` only discards changes in the working directory, acting at the file level. The page gives the advice: if in doubt, use `revert`; if you are certain, use `reset`; if it is only one file, use `restore` — therefore, for a commit that has already been pushed, `git revert` is the safe choice because it does not rewrite shared history.
