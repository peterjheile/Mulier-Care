import * as migration_20261207_014305_baseline from './20261207_014305_baseline';
import * as migration_20261207_015206_add_legal_statement from './20261207_015206_add_legal_statement';

export const migrations = [
  {
    up: migration_20261207_014305_baseline.up,
    down: migration_20261207_014305_baseline.down,
    name: '20261207_014305_baseline',
  },
  {
    up: migration_20261207_015206_add_legal_statement.up,
    down: migration_20261207_015206_add_legal_statement.down,
    name: '20261207_015206_add_legal_statement'
  },
];
