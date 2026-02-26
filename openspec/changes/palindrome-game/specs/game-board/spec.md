## ADDED Requirements

### Requirement: Display license plate
The system SHALL render the current puzzle as a horizontal row of digit tiles styled to resemble a license plate, showing exactly N digits where N is determined by the current difficulty level.

#### Scenario: Plate renders on game start
- **WHEN** a new puzzle is started
- **THEN** the plate displays the correct number of digit tiles, each showing a single digit 0–9

#### Scenario: Plate updates after a swap
- **WHEN** the player completes a valid swap
- **THEN** the two swapped digit tiles display their new values immediately

### Requirement: Select first digit for swap
The system SHALL allow the player to select one digit tile as the first target of a swap by tapping or clicking it, visually indicating the selection.

#### Scenario: First digit selected
- **WHEN** the player taps or clicks a digit tile and no tile is currently selected
- **THEN** the tapped tile is highlighted with a distinct selected style

#### Scenario: First digit deselected
- **WHEN** the player taps or clicks the already-selected tile
- **THEN** the selection is cleared and the tile returns to its normal style

### Requirement: Execute swap on second digit selection
The system SHALL swap the digits at the two selected positions when the player taps or clicks a second (different) digit tile while one tile is already selected.

#### Scenario: Valid swap executed
- **WHEN** a tile is selected and the player taps or clicks a different tile
- **THEN** the two digits are swapped, the selection is cleared, and the move counter increments

#### Scenario: Same tile tapped twice does not count as swap
- **WHEN** a tile is selected and the player taps or clicks that same tile again
- **THEN** the selection is cleared and the move counter is NOT incremented

### Requirement: Touch interaction support
The system SHALL support tap-to-select on touch devices using the same two-tap model as mouse click, without requiring drag-and-drop.

#### Scenario: Touch selects a digit
- **WHEN** the player taps a digit tile on a touch device
- **THEN** the tile is selected (or swapped if another is already selected), identical to mouse behavior

### Requirement: Disable board during end states
The system SHALL prevent any further digit interaction once the puzzle reaches a terminal state (won, time-up, or correct flag).

#### Scenario: Board is non-interactive after win
- **WHEN** the puzzle is solved (plate is a palindrome)
- **THEN** all digit tiles become non-interactive and a win indication is shown

#### Scenario: Board is non-interactive after time-up
- **WHEN** the Challenge mode timer reaches zero
- **THEN** all digit tiles become non-interactive
