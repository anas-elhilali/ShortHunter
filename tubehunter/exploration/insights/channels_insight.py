import sqlite3
import os 

def get_top_channels_per_avg_video():
    conn = sqlite3.connect("database/tubhunter.db")
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    with open("exploration/queries/channels.sql", 'r') as f:
        query = f.read()
        
    cursor.execute(query)
    rows = cursor.fetchall()
    conn.close()

    return [dict(row) for row in rows]