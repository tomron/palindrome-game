## ADDED Requirements

### Requirement: Display move counter
The system SHALL display a visible move counter showing the total number of swaps the player has made on the current puzzle.

#### Scenario: Counter starts at zero
- **WHEN** a new puzzle begins
- **THEN** the move counter displays 0

#### Scenario: Counter increments on each swap
- **WHEN** the player executes a valid swap (two different tiles selected and swapped)
- **THEN** the move counter increments by 1

### Requirement: Counter resets on new puzzle
The system SHALL reset the move counter to 0 when a new puzzle is loaded.

#### Scenario: Counter resets after win
- **WHEN** the player solves a puzzle and the next puzzle is presented
- **THEN** the move counter resets to 0

#### Scenario: Counter resets after correct flag
- **WHEN** the player correctly flags an unsolvable plate and the next puzzle is presented
- **THEN** the move counter resets to 0

### Requirement: Counter is not affected by wrong flags
The system SHALL leave the move counter unchanged when the player makes an incorrect "Cannot be palindrome" flag.

#### Scenario: Counter unchanged on wrong flag
- **WHEN** the player incorrectly flags a solvable plate
- **THEN** the move counter value is unchanged
