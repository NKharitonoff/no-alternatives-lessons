import {TrackItem} from "./TrackItem";
import {useTracks} from "../bll/useTracks";
import styles from "./TracksList.module.css";

type Props = {
    selectedTrackId: string | null
    onTrackSelect: (id: string | null) => void
}


export function TracksList({selectedTrackId, onTrackSelect}: Props) {

    const {tracks} = useTracks()

    if (tracks === null) {
        return <div>
            <span>loading...</span>
        </div>
    }

    if (tracks.length === 0) {
        return <div>
            <span>No tracks</span>
        </div>
    }

    const handleResetClick = () => {
        onTrackSelect?.(null)
    }

    const handleClick = (trackId: string): void => {
        onTrackSelect?.(trackId)
    }

    return (
        <div>
            <button onClick={handleResetClick}>Reset selection
            </button>
            <hr/>
            <ul className={styles.tracks}>
                {
                    tracks.map((track) => {
                        return (
                            <TrackItem key={track.id}
                                       track={track}
                                       onSelect={handleClick}
                                       isSelected={track.id === selectedTrackId}
                            />
                        )
                    })}
            </ul>
        </div>
    )
}