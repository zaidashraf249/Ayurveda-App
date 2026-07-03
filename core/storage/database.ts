import { Database } from '@nozbe/watermelondb';
import SQLiteAdapter from '@nozbe/watermelondb/adapters/sqlite';
import { appSchema, tableSchema } from '@nozbe/watermelondb';

// Temporary empty schema for Phase 1
const schema = appSchema({
  version: 1,
  tables: [
    tableSchema({
      name: 'sync_queue',
      columns: [
        { name: 'type', type: 'string' },
        { name: 'payload', type: 'string' },
        { name: 'created_at', type: 'number' },
      ],
    }),
  ],
});

const adapter = new SQLiteAdapter({
  schema,
  dbName: 'amrutam_db',
});

export const database = new Database({
  adapter,
  modelClasses: [], // To be added per module
});
