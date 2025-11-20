type TrackDetailsAttributes ={
    title: string
    lyrics: string | null
}

export type TrackDetailResource = {
    id: string
    attributes: TrackDetailsAttributes
}

type GetTrackDetailsOutput = {
    data: TrackDetailResource
}

export const getTrack = (trackId: string) => {
    const promise: Promise<GetTrackDetailsOutput> = fetch(`https://musicfun.it-incubator.app/api/1.0/playlists/tracks/${trackId}`,
        {
            headers: {'api-key': '8e0c4af8-18b0-4283-b7ca-547e1efea7cc'}
        }).then(res => res.json())
    return promise
}

type TrackListItemAttributes = {
    title: string
    attachments: Array<AttachmentDto>
}

type AttachmentDto = {
    url: string
}

export type TrackListItemResource = {
    id: string
    attributes: TrackListItemAttributes
}

type GetTrackListOutput = {
    data: Array<TrackListItemResource>
}

export const getTracks = () => {
    const promise: Promise<GetTrackListOutput> = fetch('https://musicfun.it-incubator.app/api/1.0/playlists/tracks',
        {
            headers: {'api-key': '8e0c4af8-18b0-4283-b7ca-547e1efea7cc'}
        }).then(res => res.json())
    return promise
}

