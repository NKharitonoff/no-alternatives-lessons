import {type TrackListItemResource} from "../dal/api";
import styles from "./TracksList.module.css";
import { clsx } from "clsx";

type Props = {
    onSelect: (trackId: string) => void
    track: TrackListItemResource
    isSelected: boolean
}

export function TrackItem({onSelect, track, isSelected}: Props) {

    const handleClick = () => onSelect?.(track.id)

    const className = clsx({
        [styles.track]: true,
        [styles.selected]: isSelected,
    })

    return <li className={className} key={track.id}>
        <div onClick={handleClick}>
            {track.attributes.title.toUpperCase()}
        </div>
        <audio src={track.attributes.attachments[0].url} controls></audio>
    </li>
}