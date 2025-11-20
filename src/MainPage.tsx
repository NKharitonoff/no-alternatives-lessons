import {TracksList} from "./ui/TracksList";
import {TrackDetail} from "./ui/TrackDetail";
import {useState} from "react";
import {useTrackSelection} from "./bll/useTrackSelection";

export function MainPage() {

    const { trackId, setTrackId } = useTrackSelection()

    const handleTrackSelect = (id: string | null) : void => {
        setTrackId(id)
    }

    return (
    <>
        <div style={{display: "flex", gap: "30px", margin: "10px"}}>
            <TracksList
                selectedTrackId={trackId}
                onTrackSelect={handleTrackSelect}/>
            <TrackDetail trackId={trackId}/>
        </div>
    </>
    )
}