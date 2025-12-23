import sqlite3

def create_database():
    """create database using sqlite3
    contains:
    channels
    videos
    search
    search_results"""
    
    conn = sqlite3.connect('database/tubhunter.db')
    cursor = conn.cursor()
    cursor.execute("PRAGMA foreign_keys = ON;")

    # create table channels
    cursor.execute('''
                   Create table IF NOT EXISTS channels(
                   channel_id TEXT PRIMARY KEY,
                   channel_name TEXT,
                   subscriber_count INTEGER,
                   first_video_date TIMESTAMP,
                   total_videos INTEGER,
                   last_updated TEXT  DEFAULT CURRENT_TIMESTAMP
                   )''')
    # create table videos
    cursor.execute('''
                   Create table IF NOT EXISTS videos(
                   video_id TEXT PRIMARY KEY,
                   channel_id TEXT,
                   title TEXT,
                   views INTEGER,
                   likes INTEGER,
                   duration INTEGER,
                   published_at TEXT,
                   FOREIGN KEY (channel_id) REFERENCES channels(channel_id) 
                    )''')
    
    # create table searches 
    cursor.execute('''
                   Create table IF NOT EXISTS searches(
                   search_id INTEGER PRIMARY KEY AUTOINCREMENT,
                   query TEXT,
                   region_code TEXT,
                   executed_at TEXT  DEFAULT CURRENT_TIMESTAMP
                   )''')
    # create table search_results 
    cursor.execute('''
                   Create table IF NOT EXISTS search_results(
                   id INTEGER PRIMARY KEY AUTOINCREMENT,
                   search_id INTEGER,
                   video_id TEXT,
                   position INTEGER,
                   FOREIGN KEY (search_id) REFERENCES searches(search_id),
                   FOREIGN KEY (video_id) REFERENCES videos(video_id),
                   UNIQUE(search_id, video_id)
                   )''')
    cursor.executescript('''
                    CREATE INDEX IF NOT EXISTS idx_channels_id
                    ON channels(channel_id);
                    -- fast join videos → channels
                    CREATE INDEX IF NOT EXISTS idx_videos_channel
                    ON videos(channel_id);
                    -- fast analytics (top videos)
                    CREATE INDEX IF NOT EXISTS idx_videos_views
                    ON videos(views);
                    CREATE INDEX IF NOT EXISTS idx_videos_published
                    ON videos(published_at);
                    CREATE INDEX IF NOT EXISTS idx_search_results_search
                    ON search_results(search_id);

                    CREATE INDEX IF NOT EXISTS idx_search_results_video
                    ON search_results(video_id);

                   ''')
    cursor.execute('''
                   create table IF NOT EXISTS keyword(
                       key_id INTEGER PRIMARY KEY AUTOINCREMENT,
                       search_id INTEGER,
                       FOREIGN KEY (search_id) REFERENCES searches.search_id

                   )
                   ''')
    conn.commit()
    conn.close()