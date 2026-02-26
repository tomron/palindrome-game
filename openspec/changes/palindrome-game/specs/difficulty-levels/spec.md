## ADDED Requirements

### Requirement: Three difficulty levels
The system SHALL provide three selectable difficulty levels — Low, Medium, and Hard — that the player chooses before starting a game.

#### Scenario: Player selects difficulty before game
- **WHEN** the player is on the start screen and selects a difficulty
- **THEN** that difficulty is stored as the active setting for the upcoming game

#### Scenario: Difficulty cannot change mid-game
- **WHEN** a game is in progress
- **THEN** the difficulty selector is not accessible until the game ends or is reset

### Requirement: Plate length by difficulty
The system SHALL set the plate length to 5 digits for Low, 6 digits for Medium, and 7 digits for Hard.

#### Scenario: Low difficulty produces 5-digit plate
- **WHEN** a puzzle is generated at Low difficulty
- **THEN** the plate contains exactly 5 digits

#### Scenario: Medium difficulty produces 6-digit plate
- **WHEN** a puzzle is generated at Medium difficulty
- **THEN** the plate contains exactly 6 digits

#### Scenario: Hard difficulty produces 7-digit plate
- **WHEN** a puzzle is generated at Hard difficulty
- **THEN** the plate contains exactly 7 digits

### Requirement: Unsolvable plate probability by difficulty
The system SHALL use a 0% probability of unsolvable plates at Low difficulty and a 10% probability at Medium and Hard difficulty.

#### Scenario: Low difficulty never generates unsolvable plate
- **WHEN** any number of puzzles are generated at Low difficulty
- **THEN** every generated plate is solvable

#### Scenario: Medium and Hard may generate unsolvable plate
- **WHEN** a puzzle is generated at Medium or Hard difficulty
- **THEN** the plate is unsolvable with approximately 10% probability (each puzzle independently)
