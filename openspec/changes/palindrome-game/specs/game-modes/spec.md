## ADDED Requirements

### Requirement: Classic mode
The system SHALL provide a Classic mode in which the player solves one puzzle at a time with no time limit.

#### Scenario: Classic mode starts with one puzzle
- **WHEN** the player starts a game in Classic mode
- **THEN** a single puzzle is presented with no countdown timer visible

#### Scenario: Next puzzle on solve in Classic mode
- **WHEN** the player solves the current puzzle in Classic mode
- **THEN** a win screen or indication is shown, and the player can choose to play the next puzzle

#### Scenario: Classic mode has no time pressure
- **WHEN** a Classic mode game is in progress
- **THEN** no countdown timer is displayed and the puzzle does not expire

### Requirement: Challenge mode
The system SHALL provide a Challenge mode in which the player solves as many puzzles as possible within 60 seconds.

#### Scenario: Challenge mode starts 60-second timer
- **WHEN** the player starts a game in Challenge mode
- **THEN** a countdown timer initialised to 60 seconds begins counting down immediately

#### Scenario: New puzzle on solve in Challenge mode
- **WHEN** the player solves a puzzle or correctly flags an unsolvable plate during Challenge mode
- **THEN** the score increments by 1 and a new puzzle is presented immediately without pausing the timer

#### Scenario: Challenge mode ends when timer expires
- **WHEN** the countdown timer reaches zero
- **THEN** the current puzzle is frozen, the board becomes non-interactive, and the final score is displayed

### Requirement: Challenge mode score display
The system SHALL display the number of puzzles solved (score) during Challenge mode, updating it in real time.

#### Scenario: Score shown during play
- **WHEN** Challenge mode is in progress
- **THEN** the current score (number of puzzles solved so far) is visible on screen

#### Scenario: Final score shown at end
- **WHEN** Challenge mode ends
- **THEN** the final score is prominently displayed on the end screen

### Requirement: Challenge mode countdown display
The system SHALL display the remaining time in whole seconds during Challenge mode, updating at least once per second.

#### Scenario: Timer counts down visibly
- **WHEN** Challenge mode is running
- **THEN** the displayed seconds value decreases from 60 toward 0 as time passes

#### Scenario: Timer shows 0 at expiry
- **WHEN** the 60-second period elapses
- **THEN** the display shows 0 before the end state is triggered
