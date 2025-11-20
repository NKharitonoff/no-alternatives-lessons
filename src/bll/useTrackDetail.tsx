import {useState, useEffect} from "react";
import {getTrack, type TrackDetailResource} from "../dal/api";

export function useTrackDetail(trackId: string | null) {

    const [trackDetails, setTrackDetails] = useState<TrackDetailResource | null>(null)

    useEffect(() => {
        if (!trackId) {
            setTrackDetails(null)
            return;
        }

        getTrack(trackId)
            .then(json => setTrackDetails(json.data))
    }, [trackId])

    return {
        trackDetails
    }

}