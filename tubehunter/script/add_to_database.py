import sqlite3


def add_channels_to_database(channels):
    conn = sqlite3.connect('database/tubhunter.db')
    cursor = conn.cursor()
    for c in channels:
        cursor.execute('''
                       INSERT OR REPLACE INTO channels
                       (channel_id, channel_name, subscriber_count, first_video_date, total_videos)
                       VALUES (?, ?, ?, ?, ?)
                       ''', (
                        c.get('channel_id', 'unknown'),
                        c.get('channel_name', 'Unknown'),
                        c.get('subscribers', 0),
                        c.get('first_video_date'),
                        c.get('totalVideos', 0)
                             ))
    conn.commit()
    conn.close()
def add_videos_to_database(videos):
    conn = sqlite3.connect('database/tubhunter.db')
    cursor = conn.cursor()
    for v in videos:
        cursor.execute('''
            INSERT OR REPLACE INTO videos 
            (video_id, channel_id, title, views, likes, duration, published_at)
            VALUES (?, ?, ?, ?, ?, ?, ?)
            ''', (
                v['video_id'],
                v.get('channel_id', 'unknown'),
                v['title'],
                v.get('views', 0),
                v.get('likes', 0),
                v.get('duration', 0),
                v.get('published_at', '')
            ))
    conn.commit()
    conn.close()