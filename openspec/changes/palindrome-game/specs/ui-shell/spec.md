## ADDED Requirements

### Requirement: Lemon-inspired color palette
The system SHALL use a color palette built around yellow-greens inspired by lemons: bright yellows, lime greens, and off-white accents, creating a fresh and energetic visual feel.

#### Scenario: Primary colors are yellow-green
- **WHEN** the app is rendered
- **THEN** the dominant hues are lemon yellow and lime green with neutral or white backgrounds

#### Scenario: Interactive elements use palette colors
- **WHEN** a digit tile is in its default, selected, or won state
- **THEN** each state uses a distinct shade from the lemon palette (e.g., neutral/yellow/green)

### Requirement: Responsive mobile layout
The system SHALL render correctly and remain fully usable on screens as narrow as 320 px, with digit tiles large enough to tap comfortably (minimum 44 × 44 px touch target).

#### Scenario: Plate fits on narrow screen
- **WHEN** the app is viewed at 320 px width
- **THEN** all digit tiles are visible without horizontal scrolling and each tile is at least 44 px wide

#### Scenario: Layout adapts to wider screens
- **WHEN** the app is viewed at 768 px width or wider
- **THEN** the layout expands appropriately, centering the plate and controls

### Requirement: Start screen with mode and difficulty selection
The system SHALL present a start screen where the player selects game mode (Classic / Challenge) and difficulty (Low / Medium / Hard) before the first puzzle is shown.

#### Scenario: Start screen displayed on load
- **WHEN** the app first loads
- **THEN** the start screen is shown with mode and difficulty options, and no puzzle is active

#### Scenario: Game starts after selection
- **WHEN** the player chooses a mode and difficulty and confirms
- **THEN** the game board is shown with the first puzzle

### Requirement: End screen after game over
The system SHALL display an end screen when a game concludes (Classic win or Challenge time-up) showing relevant stats and a play-again option.

#### Scenario: Classic win shows moves and play-again
- **WHEN** the player solves a puzzle in Classic mode
- **THEN** an end/win screen shows the number of moves used and a button to play again or next

#### Scenario: Challenge end shows final score and play-again
- **WHEN** Challenge mode ends
- **THEN** an end screen shows the total puzzles solved and a play-again button

### Requirement: Stats display during game
The system SHALL show the move counter (always) and the Challenge-mode countdown and score (in Challenge mode only) in a clearly visible HUD area above or below the plate.

#### Scenario: Move counter always visible during puzzle
- **WHEN** a puzzle is active in either mode
- **THEN** the move counter is visible in the HUD

#### Scenario: Timer and score visible only in Challenge mode
- **WHEN** a Challenge mode game is in progress
- **THEN** both the countdown timer and current score are visible in the HUD

#### Scenario: Timer and score hidden in Classic mode
- **WHEN** a Classic mode game is in progress
- **THEN** neither the countdown timer nor a score counter is displayed
