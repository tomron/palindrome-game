## ADDED Requirements

### Requirement: Cannot-be-palindrome button
The system SHALL display a "Cannot be palindrome" button when the active difficulty is Medium or Hard, allowing the player to flag the current plate as unsolvable.

#### Scenario: Button is visible on medium and hard
- **WHEN** a game is in progress at Medium or Hard difficulty
- **THEN** the "Cannot be palindrome" button is visible and interactive

#### Scenario: Button is hidden on low difficulty
- **WHEN** a game is in progress at Low difficulty
- **THEN** the "Cannot be palindrome" button is not displayed

### Requirement: Correct flag is accepted
The system SHALL accept the player's flag as correct and advance to the next puzzle when the current plate is genuinely unsolvable.

#### Scenario: Player correctly flags unsolvable plate
- **WHEN** the player clicks "Cannot be palindrome" and the plate is indeed unsolvable
- **THEN** the current puzzle is marked as solved (counts as one point in Challenge mode), and the next puzzle is presented

### Requirement: Wrong flag shows feedback
The system SHALL display a feedback message and keep the current puzzle active when the player flags a solvable plate as unsolvable.

#### Scenario: Player incorrectly flags solvable plate
- **WHEN** the player clicks "Cannot be palindrome" and the plate is solvable
- **THEN** a message is displayed telling the player their guess is wrong, and the current puzzle remains active with the board still interactive

#### Scenario: Feedback message is temporary
- **WHEN** the wrong-flag feedback message is displayed
- **THEN** the message disappears after a short fixed duration (e.g., 2 seconds) or on the player's next interaction

### Requirement: Wrong flag does not consume a move
The system SHALL NOT increment the move counter when the player makes a wrong "Cannot be palindrome" flag.

#### Scenario: Move counter unchanged after wrong flag
- **WHEN** the player incorrectly flags a solvable plate
- **THEN** the move counter retains its value before the flag attempt
