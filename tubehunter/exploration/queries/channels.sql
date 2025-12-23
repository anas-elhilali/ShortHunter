WITH GlobalStats AS (
    SELECT AVG(views) as global_avg_views FROM videos
)
SELECT 
    c.channel_id,
    c.channel_name,
    total_videos,
    c.subscriber_count,
    AVG(v.views) as actual_avg,
    -- Bayesian Formula
    (
        (COUNT(v.video_id) * AVG(v.views)) + (10 * (SELECT global_avg_views FROM GlobalStats))
    ) / (COUNT(v.video_id) + 10) AS weighted_rank
FROM channels c
JOIN videos v ON c.channel_id = v.channel_id
WHERE total_videos < 100
GROUP BY c.channel_id, c.channel_name
-- We use 10 as a "smoothing factor" to dampen outliers
HAVING COUNT(v.video_id) >= 5
ORDER BY weighted_rank DESC
LIMIT 50;