from script import get_channel_stats

if __name__ == "__main__":
    channel_ids = ['UC5OGTU15c5cOQzvP4fs64yg', 'UCmLthSK3e2WWTDU8u1foSlw']
    channel_stats, channel_videos = get_channel_stats(channel_ids)
    
    print(f"Channels: {len(channel_stats)}")
    print(f"Videos: {len(channel_videos)}")

    print("\nFirst channel:")
    print(channel_stats[0])

    print("\nFirst video:")
    print(channel_videos[0])

    