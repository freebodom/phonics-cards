import { getVideoPath } from '../data/videoMap'

interface Props {
  phoneme: string | null
}

export default function VideoPlayer({ phoneme }: Props) {
  const videoPath = phoneme ? getVideoPath(phoneme) : null

  return (
    <div className="video-panel">
        {phoneme && videoPath ? (
          <>
            <div className="video-phoneme">{phoneme}</div>
            <video
              key={phoneme}
              className="video-element"
              src={videoPath}
              controls
              autoPlay
            />
          </>
        ) : (
          <div className="video-placeholder">
            <span>👄</span>
            <p>点击音标</p>
            <p>播放发音口型视频</p>
          </div>
        )}
    </div>
  )
}
