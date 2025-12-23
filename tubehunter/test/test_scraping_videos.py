from script import get_videos

if __name__ == "__main__":
    videos = get_videos("the reason you", "US", "en", 2)
    
    i = 1
    test_examples = 10
    for v in videos:
        print(f"video {v['title']}: \n")
        print(f"         views: {v['views']}")
        print(f"         url: https://www.youtube.com/watch?v={v['video_id']}")

        if i == test_examples:
            break
        i = i+1