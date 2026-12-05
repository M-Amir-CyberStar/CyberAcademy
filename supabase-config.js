
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://vekgysqomcggwzroghou.supabase.co';

const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_SJilJDkU9i36EdC34JYYwQ_-hA8hP-_';

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);
