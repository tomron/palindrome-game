## Why

There is no existing browser-based palindrome puzzle game that combines digit-swap mechanics with a license-plate theme, multiple difficulty levels, and a timed challenge mode. This project creates one from scratch as a standalone, mobile-responsive GitHub Pages app with a fresh lemon-inspired visual identity.

## What Changes

- **New project**: Greenfield frontend-only web application (HTML/CSS/JS or lightweight framework)
- Introduce a license-plate-style board where the player swaps pairs of digits to form a palindrome
- Add a move counter that tracks every swap the player makes
- Add three difficulty levels (low, medium, hard) controlling plate length and unsolvable-plate probability
- Add a 10% chance (medium/hard only) that a generated plate is intentionally unsolvable; player can flag it — wrong flags are penalised with a feedback message
- Add two game modes: Classic (solve one plate at a time) and Challenge (solve as many as possible in 60 seconds)
- Deploy to GitHub Pages as a static frontend

## Capabilities

### New Capabilities

- `game-board`: License-plate display, digit rendering, and swap-selection interaction (tap/click two digits to swap them)
- `puzzle-engine`: Palindrome puzzle generation, solvability validation, move application, and win detection
- `difficulty-levels`: Low / Medium / Hard settings that control plate length and unlock the unsolvable-plate mechanic
- `unsolvable-mechanic`: 10% probability (medium/hard) of generating an unsolvable plate; "Cannot be palindrome" button; wrong-guess feedback
- `move-counter`: Tracks and displays the number of swaps made on the current puzzle
- `game-modes`: Classic mode (one puzzle at a time, unlimited time) and Challenge mode (60-second timer, continuous puzzles, score counter)
- `ui-shell`: App layout, lemon-yellow-green color palette, responsive design for mobile and desktop, score/stats display

### Modified Capabilities

_(none — this is a new project with no existing specs)_

## Impact

- New repository content: all source files created from scratch
- Runtime dependencies: none expected beyond vanilla JS or a minimal framework (TBD in design)
- Build/deploy: GitHub Actions workflow to publish to `gh-pages` branch
- No backend, no API, no authentication
