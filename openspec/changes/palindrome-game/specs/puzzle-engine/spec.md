## ADDED Requirements

### Requirement: Generate solvable puzzle
The system SHALL generate a puzzle where the digit sequence can be rearranged into a palindrome via swaps, using the plate length for the current difficulty.

#### Scenario: Generated plate is solvable
- **WHEN** a new solvable puzzle is requested
- **THEN** the resulting digit array passes the palindrome-solvability parity check

#### Scenario: Generated plate is not already a palindrome
- **WHEN** a new puzzle is generated
- **THEN** the digit array MUST NOT already be a palindrome (the player must make at least one swap)

### Requirement: Generate unsolvable puzzle
The system SHALL generate a digit sequence that cannot be rearranged into a palindrome when an unsolvable puzzle is requested (medium/hard only).

#### Scenario: Generated plate fails solvability check
- **WHEN** a new unsolvable puzzle is requested
- **THEN** the digit array fails the parity check (more than one digit with odd frequency for odd-length plates, or any digit with odd frequency for even-length plates)

### Requirement: Solvability parity check
The system SHALL determine whether a digit array can form a palindrome using a digit-frequency parity rule: for odd-length arrays at most one digit may have an odd frequency; for even-length arrays no digit may have an odd frequency.

#### Scenario: Odd-length array with one odd-frequency digit is solvable
- **WHEN** the solvability check is run on an odd-length array where exactly one digit has an odd frequency
- **THEN** the check returns solvable

#### Scenario: Even-length array with any odd-frequency digit is unsolvable
- **WHEN** the solvability check is run on an even-length array where at least one digit has an odd frequency
- **THEN** the check returns unsolvable

#### Scenario: Array with two or more odd-frequency digits is unsolvable
- **WHEN** the solvability check is run on an array where two or more digits each have an odd frequency
- **THEN** the check returns unsolvable

### Requirement: Apply swap
The system SHALL apply a swap of two positions to the current plate, returning the updated digit array.

#### Scenario: Swap changes two positions
- **WHEN** a swap is applied between position i and position j (i ≠ j)
- **THEN** the digit at position i moves to position j and vice versa, all other positions unchanged

### Requirement: Detect win condition
The system SHALL detect when the current plate is a palindrome and signal a win.

#### Scenario: Palindrome detected after swap
- **WHEN** a swap is applied and the resulting array reads the same forwards and backwards
- **THEN** the engine signals a win

#### Scenario: Non-palindrome not flagged as win
- **WHEN** a swap is applied and the resulting array is not a palindrome
- **THEN** no win signal is emitted
